const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });
const { createPgPool } = require('../config/pgAdapter');

async function seedPostgres(existingPool = null) {
  const pool = existingPool || createPgPool(process.env.DATABASE_URL);
  const rawPool = pool._pgPool;

  try {
    console.log('1. Applying PostgreSQL schema to Supabase...');
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema_pg.sql'), 'utf-8');
    await rawPool.query(schemaSql);
    console.log('   Schema ready (15 tables).');

    // 1. Departments
    const depts = [
      ['CSE', 'Computer Science and Engineering'],
      ['EEE', 'Electrical and Electronic Engineering'],
      ['BBA', 'Business Administration'],
      ['ENG', 'Department of English'],
      ['LAW', 'Department of Law & Justice'],
    ];
    for (const [code, name] of depts) {
      await rawPool.query(
        `INSERT INTO Departments (department_code, department_name)
         VALUES ($1, $2) ON CONFLICT (department_code) DO NOTHING`,
        [code, name]
      );
    }
    const cseDept = (await rawPool.query(`SELECT department_id FROM Departments WHERE department_code = 'CSE'`)).rows[0].department_id;

    // 2. Demo Users (Password123!)
    const hash = await bcrypt.hash('Password123!', 10);
    const demoUsers = [
      ['ADMIN-001', 'Chief Administrator', 'admin@bubt.edu.bd', 'ADMIN', cseDept, null, null, '+8801711000001'],
      ['T-1001', 'Dr. Md. Shamsul Haque', 'shamsul@bubt.edu.bd', 'TEACHER', cseDept, null, null, '+8801711000002'],
      ['S-2001', 'Hasan Ali', 'staff.hasan@bubt.edu.bd', 'STAFF', cseDept, null, null, '+8801711000003'],
      ['20244203028', 'Kajal Mia', 'kajal@bubt.edu.bd', 'STUDENT', cseDept, 6, '1', '+8801700000004'],
      ['20244203017', 'Nirob Sarkar', 'nirob@bubt.edu.bd', 'STUDENT', cseDept, 6, '1', '+8801700000005'],
      ['20244203038', 'Abdullah Al Adnan', 'adnan@bubt.edu.bd', 'STUDENT', cseDept, 6, '1', '+8801700000006'],
      ['20244203046', 'Khadiza Akter Lima', 'khadiza@bubt.edu.bd', 'STUDENT', cseDept, 6, '1', '+8801700000007'],
    ];
    for (const u of demoUsers) {
      await rawPool.query(
        `INSERT INTO Users (university_id, full_name, email, password_hash, role, department_id, semester, section, phone)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (university_id) DO NOTHING`,
        [u[0], u[1], u[2], hash, u[3], u[4], u[5], u[6], u[7]]
      );
    }

    const getUserId = async (uid) => (await rawPool.query(`SELECT user_id FROM Users WHERE university_id = $1`, [uid])).rows[0].user_id;
    const adminId = await getUserId('ADMIN-001');
    const teacherId = await getUserId('T-1001');
    const staffId = await getUserId('S-2001');
    const kajalId = await getUserId('20244203028');
    const nirobId = await getUserId('20244203017');
    const khadizaId = await getUserId('20244203046');

    // 3. Courses
    const demoCourses = [
      ['CSE 300', 'System Development Project (SDP-03)', 3.0, cseDept, 6, teacherId, 'Full-stack mobile and backend university services platform development.'],
      ['CSE 311', 'Database Management Systems', 3.0, cseDept, 6, teacherId, 'Relational modeling, PostgreSQL/SQL, indexing, and transactions.'],
      ['CSE 327', 'Software Engineering', 3.0, cseDept, 6, teacherId, 'Agile SDLC, architecture, verification, and CI/CD pipelines.'],
      ['CSE 315', 'Computer Networks', 3.0, cseDept, 6, teacherId, 'TCP/IP stack, routing protocols, socket programming, and security.'],
      ['CSE 331', 'Operating Systems', 3.0, cseDept, 6, teacherId, 'Process scheduling, concurrency, memory management, and file systems.'],
    ];
    for (const c of demoCourses) {
      await rawPool.query(
        `INSERT INTO Courses (course_code, course_title, credits, department_id, semester, teacher_id, description)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (course_code) DO NOTHING`,
        c
      );
    }

    const getCourseId = async (code) => (await rawPool.query(`SELECT course_id FROM Courses WHERE course_code = $1`, [code])).rows[0].course_id;
    const c300 = await getCourseId('CSE 300');
    const c311 = await getCourseId('CSE 311');
    const c327 = await getCourseId('CSE 327');
    const c315 = await getCourseId('CSE 315');
    const c331 = await getCourseId('CSE 331');

    // 4. Enrollments
    for (const cid of [c300, c311, c327, c315, c331]) {
      await rawPool.query(
        `INSERT INTO CourseEnrollments (course_id, student_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [cid, kajalId]
      );
      await rawPool.query(
        `INSERT INTO CourseEnrollments (course_id, student_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [cid, khadizaId]
      );
    }
    for (const cid of [c300, c311, c327]) {
      await rawPool.query(
        `INSERT INTO CourseEnrollments (course_id, student_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`,
        [cid, nirobId]
      );
    }

    // 5. Notices (seed only if empty)
    const noticeCount = (await rawPool.query(`SELECT COUNT(*) AS cnt FROM Notices`)).rows[0].cnt;
    if (Number(noticeCount) === 0) {
      const demoNotices = [
        ['Midterm Examination Schedule - Fall 2026', 'All undergraduate students are notified that Fall 2026 Midterm Examinations begin next week. Collect your admit card from the CSE office.', 'Exam', 'Urgent', cseDept, adminId, 'https://www.bubt.edu.bd/assets/midterm-schedule-2026.pdf', new Date(Date.now() + 86400000 * 30)],
        ['Campus Wi-Fi Backbone Upgrade Notice', 'IT Support will perform scheduled maintenance on Campus Wi-Fi routers this Friday from 10:00 PM to 4:00 AM.', 'General', 'High', null, adminId, null, new Date(Date.now() + 86400000 * 14)],
        ['SDP-03 Project Defense & Live Demo Guidelines', 'All 6th Semester CSE teams must demonstrate live Supabase PostgreSQL CRUD operations during final defense.', 'Academic', 'Normal', cseDept, teacherId, null, new Date(Date.now() + 86400000 * 21)],
      ];
      for (const n of demoNotices) {
        await rawPool.query(
          `INSERT INTO Notices (title, content, category, priority, department_id, author_id, attachment_url, expires_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
          n
        );
      }
    }

    // 6. Class Routines (seed only if empty)
    const routineCount = (await rawPool.query(`SELECT COUNT(*) AS cnt FROM ClassRoutines`)).rows[0].cnt;
    if (Number(routineCount) === 0) {
      const demoRoutines = [
        [c300, teacherId, cseDept, 6, '1', 'Sunday', '09:00 AM', '10:30 AM', 'B2-504'],
        [c311, teacherId, cseDept, 6, '1', 'Sunday', '11:00 AM', '12:30 PM', 'B1-302'],
        [c327, teacherId, cseDept, 6, '1', 'Monday', '10:00 AM', '11:30 AM', 'B2-401'],
        [c315, teacherId, cseDept, 6, '1', 'Tuesday', '09:00 AM', '10:30 AM', 'B3-205'],
        [c300, teacherId, cseDept, 6, '1', 'Tuesday', '11:30 AM', '01:00 PM', 'Lab-3 (B2-601)'],
        [c311, teacherId, cseDept, 6, '1', 'Wednesday', '10:00 AM', '11:30 AM', 'B1-302'],
        [c331, teacherId, cseDept, 6, '1', 'Wednesday', '01:30 PM', '03:00 PM', 'B2-308'],
        [c327, teacherId, cseDept, 6, '1', 'Thursday', '02:00 PM', '03:30 PM', 'B2-404'],
      ];
      for (const r of demoRoutines) {
        await rawPool.query(
          `INSERT INTO ClassRoutines (course_id, teacher_id, department_id, semester, section, day_of_week, start_time, end_time, room_number)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          r
        );
      }
    }

    // 7. Learning Materials
    const matCount = (await rawPool.query(`SELECT COUNT(*) AS cnt FROM LearningMaterials`)).rows[0].cnt;
    if (Number(matCount) === 0) {
      const demoMaterials = [
        [c300, 'Lecture 01: Mobile-First Architecture & REST APIs', 'Slide deck covering React Native, Express REST design, JWT auth, and RBAC.', 'Architecture', 'https://reactnative.dev/docs/getting-started', 'PDF', teacherId],
        [c311, 'PostgreSQL Indexing & Query Optimization Guide', 'Worked examples of B-Tree indexes, normalization (1NF-BCNF), and ACID transactions.', 'Database Design', 'https://www.postgresql.org/docs/current/indexes.html', 'PDF', teacherId],
        [c327, 'Agile Scrum & Sprint Planning Handbook', 'Reference template for user stories, sprint backlogs, and release planning.', 'Agile & Scrum', 'https://scrumguides.org/scrum-guide.html', 'DOCX', teacherId],
      ];
      for (const m of demoMaterials) {
        await rawPool.query(
          `INSERT INTO LearningMaterials (course_id, title, description, topic, file_url, file_type, uploaded_by)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          m
        );
      }
    }

    // 8. Assignments & Submissions
    const assignCount = (await rawPool.query(`SELECT COUNT(*) AS cnt FROM Assignments`)).rows[0].cnt;
    if (Number(assignCount) === 0) {
      const a1 = (await rawPool.query(
        `INSERT INTO Assignments (course_id, title, description, due_date, total_marks, teacher_id)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING assignment_id`,
        [c300, 'SDP-03 Sprint 2: Supabase Database Integration', 'Connect backend APIs to Supabase PostgreSQL and verify all CRUD workflows.', new Date(Date.now() + 86400000 * 6), 100, teacherId]
      )).rows[0].assignment_id;

      await rawPool.query(
        `INSERT INTO Assignments (course_id, title, description, due_date, total_marks, teacher_id)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [c311, 'Lab Task 04: Complex SQL Joins & Views', 'Write relational queries for multi-table joins and role-based filtering.', new Date(Date.now() + 86400000 * 10), 50, teacherId]
      );

      await rawPool.query(
        `INSERT INTO AssignmentSubmissions (assignment_id, student_id, submission_text, file_url, status, marks_obtained, feedback, graded_at)
         VALUES ($1, $2, $3, $4, 'Graded', 94, 'Excellent PostgreSQL schema and clean REST architecture!', NOW())
         ON CONFLICT DO NOTHING`,
        [a1, nirobId, 'Completed Supabase schema and REST API integration.', 'https://github.com/kajalmia3490/CampusConnect']
      );
    }

    // 9. Campus Events & Registrations
    const eventCount = (await rawPool.query(`SELECT COUNT(*) AS cnt FROM CampusEvents`)).rows[0].cnt;
    if (Number(eventCount) === 0) {
      const e1 = (await rawPool.query(
        `INSERT INTO CampusEvents (title, description, organizer, event_date, venue, capacity, status, created_by)
         VALUES ($1, $2, $3, $4, $5, $6, 'Upcoming', $7) RETURNING event_id`,
        ['BUBT Intra-University Programming Contest 2026', 'Annual ICPC-style algorithmic coding competition organized by BUBT IT Club.', 'BUBT IT Club', new Date(Date.now() + 86400000 * 7), 'BUBT International Conference Hall', 150, adminId]
      )).rows[0].event_id;

      await rawPool.query(
        `INSERT INTO CampusEvents (title, description, organizer, event_date, venue, capacity, status, created_by)
         VALUES ($1, $2, $3, $4, $5, $6, 'Upcoming', $7)`,
        ['Cloud & Mobile App Architecture Seminar', 'Hands-on workshop on React Native, Node.js, and Supabase PostgreSQL.', 'Dept. of CSE', new Date(Date.now() + 86400000 * 14), 'Building 2, Auditorium (5th Floor)', 120, teacherId]
      );

      await rawPool.query(`INSERT INTO EventRegistrations (event_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`, [e1, kajalId]);
      await rawPool.query(`INSERT INTO EventRegistrations (event_id, user_id) VALUES ($1, $2) ON CONFLICT DO NOTHING`, [e1, nirobId]);
    }

    // 10. Complaints & Timelines
    const compCount = (await rawPool.query(`SELECT COUNT(*) AS cnt FROM Complaints`)).rows[0].cnt;
    if (Number(compCount) === 0) {
      const comp1 = (await rawPool.query(
        `INSERT INTO Complaints (title, category, priority, description, location, status, user_id, assigned_staff_id)
         VALUES ($1, $2, $3, $4, $5, 'In Progress', $6, $7) RETURNING complaint_id`,
        ['Projector Malfunction in Room B2-504', 'Classroom Facilities', 'High', 'Ceiling projector HDMI input flickers during morning lectures.', 'Building 2, Room 504', kajalId, staffId]
      )).rows[0].complaint_id;

      await rawPool.query(
        `INSERT INTO ComplaintTimelines (complaint_id, status, remarks, updated_by) VALUES ($1, 'Pending', 'Complaint ticket submitted by student.', $2)`,
        [comp1, kajalId]
      );
      await rawPool.query(
        `INSERT INTO ComplaintTimelines (complaint_id, status, remarks, updated_by) VALUES ($1, 'In Progress', 'Maintenance team inspected HDMI port; replacement cable scheduled.', $2)`,
        [comp1, staffId]
      );

      const comp2 = (await rawPool.query(
        `INSERT INTO Complaints (title, category, priority, description, location, status, user_id)
         VALUES ($1, $2, $3, $4, $5, 'Pending', $6) RETURNING complaint_id`,
        ['Wi-Fi Signal Drop in Central Library 3rd Floor', 'IT/Network', 'Medium', 'Students experience frequent disconnects in the east wing reading area.', 'Central Library, 3rd Floor', kajalId]
      )).rows[0].complaint_id;

      await rawPool.query(
        `INSERT INTO ComplaintTimelines (complaint_id, status, remarks, updated_by) VALUES ($1, 'Pending', 'Complaint ticket submitted by student.', $2)`,
        [comp2, kajalId]
      );
    }

    // 11. Lost & Found
    const lfCount = (await rawPool.query(`SELECT COUNT(*) AS cnt FROM LostAndFound`)).rows[0].cnt;
    if (Number(lfCount) === 0) {
      await rawPool.query(
        `INSERT INTO LostAndFound (type, title, category, description, location, item_date, contact_info, status, user_id)
         VALUES ($1, $2, $3, $4, $5, NOW(), $6, 'Active', $7)`,
        ['Lost', 'Casio fx-991EX Scientific Calculator', 'Electronics', 'Black scientific calculator with CSE sticker on back cover.', 'Building 1, Room 302', '01700-000004 (Kajal)', kajalId]
      );
      await rawPool.query(
        `INSERT INTO LostAndFound (type, title, category, description, location, item_date, contact_info, status, user_id)
         VALUES ($1, $2, $3, $4, $5, NOW(), $6, 'Active', $7)`,
        ['Found', 'BUBT Student ID Card (CSE Dept)', 'ID Card', 'Found near the main cafeteria entrance with blue lanyard.', 'Main Cafeteria Entrance', 'Campus Security Desk / 01711-000003', staffId]
      );
    }

    // 12. Notifications
    const notifCount = (await rawPool.query(`SELECT COUNT(*) AS cnt FROM Notifications`)).rows[0].cnt;
    if (Number(notifCount) === 0) {
      const demoNotifs = [
        [kajalId, 'Welcome to CampusConnect (Supabase Live)!', 'All academic routines, notices, assignments, and campus services are now connected to the live Supabase PostgreSQL database.', 'General'],
        [kajalId, 'Complaint Update: Projector Malfunction in Room B2-504', 'Status updated to In Progress by Hasan Ali.', 'Complaint'],
        [kajalId, 'New Assignment: SDP-03 Sprint 2', 'Dr. Md. Shamsul Haque posted a new assignment due in 6 days.', 'Assignment'],
      ];
      for (const n of demoNotifs) {
        await rawPool.query(
          `INSERT INTO Notifications (user_id, title, message, type) VALUES ($1, $2, $3, $4)`,
          n
        );
      }
    }

    console.log('Supabase PostgreSQL demo data seeded successfully!');
  } finally {
    if (!existingPool) {
      await rawPool.end();
    }
  }
}

if (require.main === module) {
  seedPostgres()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Seed error:', err);
      process.exit(1);
    });
}

module.exports = seedPostgres;
