const bcrypt = require('bcryptjs');

const PASSWORD_HASH = bcrypt.hashSync('Password123!', 10);

const departments = [
  { department_id: 1, department_code: 'CSE', department_name: 'Computer Science and Engineering', created_at: new Date() },
  { department_id: 2, department_code: 'EEE', department_name: 'Electrical and Electronic Engineering', created_at: new Date() },
  { department_id: 3, department_code: 'BBA', department_name: 'Business Administration', created_at: new Date() },
  { department_id: 4, department_code: 'ENG', department_name: 'Department of English', created_at: new Date() },
  { department_id: 5, department_code: 'LAW', department_name: 'Department of Law & Justice', created_at: new Date() },
];

const users = [
  {
    user_id: 1,
    university_id: 'ADMIN-001',
    full_name: 'Chief Administrator',
    email: 'admin@bubt.edu.bd',
    role: 'ADMIN',
    department_id: 1,
    semester: null,
    section: null,
    password_hash: PASSWORD_HASH,
    phone: '+8801711000001',
    avatar_url: null,
    is_active: true,
    created_at: new Date(Date.now() - 86400000 * 30),
  },
  {
    user_id: 2,
    university_id: 'T-1001',
    full_name: 'Dr. Md. Shamsul Haque',
    email: 'shamsul@bubt.edu.bd',
    role: 'TEACHER',
    department_id: 1,
    semester: null,
    section: null,
    password_hash: PASSWORD_HASH,
    phone: '+8801711000002',
    avatar_url: null,
    is_active: true,
    created_at: new Date(Date.now() - 86400000 * 28),
  },
  {
    user_id: 3,
    university_id: 'S-2001',
    full_name: 'Hasan Ali',
    email: 'staff.hasan@bubt.edu.bd',
    role: 'STAFF',
    department_id: 1,
    semester: null,
    section: null,
    password_hash: PASSWORD_HASH,
    phone: '+8801711000003',
    avatar_url: null,
    is_active: true,
    created_at: new Date(Date.now() - 86400000 * 25),
  },
  {
    user_id: 4,
    university_id: '20244203028',
    full_name: 'Kajal Mia',
    email: 'kajal@bubt.edu.bd',
    role: 'STUDENT',
    department_id: 1,
    semester: 6,
    section: '1',
    password_hash: PASSWORD_HASH,
    phone: '+8801700000004',
    avatar_url: null,
    is_active: true,
    created_at: new Date(Date.now() - 86400000 * 20),
  },
  {
    user_id: 5,
    university_id: '20244203017',
    full_name: 'Nirob Sarkar',
    email: 'nirob@bubt.edu.bd',
    role: 'STUDENT',
    department_id: 1,
    semester: 6,
    section: '1',
    password_hash: PASSWORD_HASH,
    phone: '+8801700000005',
    avatar_url: null,
    is_active: true,
    created_at: new Date(Date.now() - 86400000 * 19),
  },
];

const courses = [
  { course_id: 1, course_code: 'CSE 300', course_title: 'System Development Project (SDP-03)', credits: 3.0, department_id: 1, semester: 6, teacher_id: 2, description: 'Full-stack mobile and backend system development project.', created_at: new Date() },
  { course_id: 2, course_code: 'CSE 311', course_title: 'Database Management Systems', credits: 3.0, department_id: 1, semester: 6, teacher_id: 2, description: 'Relational database design, SQL, normalization, and transactions.', created_at: new Date() },
  { course_id: 3, course_code: 'CSE 327', course_title: 'Software Engineering', credits: 3.0, department_id: 1, semester: 6, teacher_id: 2, description: 'SDLC, agile methodologies, testing, and architecture.', created_at: new Date() },
  { course_id: 4, course_code: 'CSE 315', course_title: 'Computer Networks', credits: 3.0, department_id: 1, semester: 6, teacher_id: 2, description: 'TCP/IP, routing protocols, socket programming, and security.', created_at: new Date() },
];

const courseEnrollments = [
  { enrollment_id: 1, course_id: 1, student_id: 4, enrolled_at: new Date() },
  { enrollment_id: 2, course_id: 2, student_id: 4, enrolled_at: new Date() },
  { enrollment_id: 3, course_id: 3, student_id: 4, enrolled_at: new Date() },
  { enrollment_id: 4, course_id: 4, student_id: 4, enrolled_at: new Date() },
  { enrollment_id: 5, course_id: 1, student_id: 5, enrolled_at: new Date() },
  { enrollment_id: 6, course_id: 2, student_id: 5, enrolled_at: new Date() },
];

const notices = [
  {
    notice_id: 1,
    title: 'Midterm Examination Schedule - Fall 2026',
    content: 'All undergraduate students are hereby notified that Fall 2026 Midterm Examinations will start next week. Collect your admit cards from the CSE departmental office.',
    category: 'Exam',
    priority: 'Urgent',
    department_id: 1,
    attachment_url: 'https://www.bubt.edu.bd/assets/midterm-schedule-2026.pdf',
    author_id: 1,
    expires_at: new Date(Date.now() + 86400000 * 30),
    created_at: new Date(Date.now() - 3600000 * 4),
  },
  {
    notice_id: 2,
    title: 'Campus Wi-Fi Backbone Upgrade Notice',
    content: 'IT Support will perform scheduled maintenance on Campus Wi-Fi routers this Friday from 10:00 PM to 4:00 AM. High-speed connectivity will resume Saturday morning.',
    category: 'General',
    priority: 'High',
    department_id: null,
    attachment_url: null,
    author_id: 1,
    expires_at: new Date(Date.now() + 86400000 * 14),
    created_at: new Date(Date.now() - 3600000 * 24),
  },
  {
    notice_id: 3,
    title: 'SDP-03 Project Proposal & Defense Submission',
    content: 'All 6th Semester CSE teams must submit their final CampusConnect project proposals and live demo links by next Thursday.',
    category: 'Academic',
    priority: 'Normal',
    department_id: 1,
    attachment_url: null,
    author_id: 2,
    expires_at: new Date(Date.now() + 86400000 * 20),
    created_at: new Date(Date.now() - 3600000 * 48),
  },
];

const todayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date().getDay()];
const classRoutines = [
  { routine_id: 1, course_id: 1, teacher_id: 2, department_id: 1, semester: 6, section: '1', day_of_week: 'Sunday', start_time: '09:00 AM', end_time: '10:30 AM', room_number: 'B2-504' },
  { routine_id: 2, course_id: 2, teacher_id: 2, department_id: 1, semester: 6, section: '1', day_of_week: 'Sunday', start_time: '11:00 AM', end_time: '12:30 PM', room_number: 'B1-302' },
  { routine_id: 3, course_id: 3, teacher_id: 2, department_id: 1, semester: 6, section: '1', day_of_week: 'Monday', start_time: '10:00 AM', end_time: '11:30 AM', room_number: 'B2-401' },
  { routine_id: 4, course_id: 4, teacher_id: 2, department_id: 1, semester: 6, section: '1', day_of_week: 'Tuesday', start_time: '09:00 AM', end_time: '10:30 AM', room_number: 'B3-205' },
  { routine_id: 5, course_id: 1, teacher_id: 2, department_id: 1, semester: 6, section: '1', day_of_week: 'Tuesday', start_time: '11:30 AM', end_time: '01:00 PM', room_number: 'Lab-3 (B2-601)' },
  { routine_id: 6, course_id: 2, teacher_id: 2, department_id: 1, semester: 6, section: '1', day_of_week: 'Wednesday', start_time: '10:00 AM', end_time: '11:30 AM', room_number: 'B1-302' },
  { routine_id: 7, course_id: 3, teacher_id: 2, department_id: 1, semester: 6, section: '1', day_of_week: 'Thursday', start_time: '02:00 PM', end_time: '03:30 PM', room_number: 'B2-404' },
];
if (!classRoutines.some((r) => r.day_of_week === todayName) && todayName !== 'Friday') {
  classRoutines.push({
    routine_id: 8,
    course_id: 1,
    teacher_id: 2,
    department_id: 1,
    semester: 6,
    section: '1',
    day_of_week: todayName,
    start_time: '10:00 AM',
    end_time: '11:30 AM',
    room_number: 'B2-504',
  });
}

const learningMaterials = [
  {
    material_id: 1,
    course_id: 1,
    title: 'Lecture 01: Mobile-First Architecture & REST APIs',
    description: 'Complete slide deck covering React Native, Express REST design, JWT auth, and RBAC.',
    topic: 'Architecture',
    file_url: 'https://reactnative.dev/docs/getting-started',
    file_type: 'PDF',
    uploaded_by: 2,
    created_at: new Date(Date.now() - 86400000 * 5),
  },
  {
    material_id: 2,
    course_id: 2,
    title: 'Normalization & SQL Indexing Guide (1NF to BCNF)',
    description: 'Worked examples of functional dependencies, BCNF decomposition, and B-Tree indexing.',
    topic: 'Database Design',
    file_url: 'https://learn.microsoft.com/en-us/sql/relational-databases/',
    file_type: 'PDF',
    uploaded_by: 2,
    created_at: new Date(Date.now() - 86400000 * 3),
  },
  {
    material_id: 3,
    course_id: 3,
    title: 'Agile Scrum & Sprint Planning Template',
    description: 'Reference guide for user stories, sprint backlogs, and velocity tracking.',
    topic: 'Agile & Scrum',
    file_url: 'https://scrumguides.org/scrum-guide.html',
    file_type: 'DOCX',
    uploaded_by: 2,
    created_at: new Date(Date.now() - 86400000 * 2),
  },
];

const assignments = [
  {
    assignment_id: 1,
    course_id: 1,
    title: 'SDP-03 Sprint 1: System Proposal & ER Diagram',
    description: 'Submit your finalized CampusConnect ER diagram, API specification, and Sprint 1 progress report.',
    due_date: new Date(Date.now() + 86400000 * 5),
    total_marks: 100,
    attachment_url: null,
    teacher_id: 2,
    created_at: new Date(Date.now() - 86400000 * 4),
  },
  {
    assignment_id: 2,
    course_id: 2,
    title: 'Lab Assignment 03: Complex SQL Joins & Stored Procedures',
    description: 'Write SQL queries for multi-table joins, views, and role-based filtering on CampusConnectDB.',
    due_date: new Date(Date.now() + 86400000 * 9),
    total_marks: 50,
    attachment_url: null,
    teacher_id: 2,
    created_at: new Date(Date.now() - 86400000 * 2),
  },
];

const assignmentSubmissions = [
  {
    submission_id: 1,
    assignment_id: 1,
    student_id: 5,
    submission_text: 'Completed ER diagram and initial REST endpoint documentation.',
    file_url: 'https://github.com/bubt/campusconnect-sprint1',
    status: 'Graded',
    marks_obtained: 92,
    feedback: 'Well-structured schema and clear API design!',
    submitted_at: new Date(Date.now() - 86400000),
    graded_at: new Date(Date.now() - 3600000 * 12),
  },
];

const campusEvents = [
  {
    event_id: 1,
    title: 'BUBT Intra-University Programming Contest 2026',
    description: 'Annual ICPC-style algorithmic coding competition organized by BUBT IT Club. Exciting prizes and certificates for top teams!',
    organizer: 'BUBT IT Club',
    event_date: new Date(Date.now() + 86400000 * 7),
    venue: 'BUBT International Conference Hall',
    capacity: 150,
    banner_url: null,
    status: 'Upcoming',
    created_by: 1,
    created_at: new Date(Date.now() - 86400000 * 5),
  },
  {
    event_id: 2,
    title: 'Mobile App Development & Cloud Architecture Seminar',
    description: 'Hands-on workshop on React Native, Node.js, and deploying full-stack university apps to the cloud.',
    organizer: 'Dept. of CSE',
    event_date: new Date(Date.now() + 86400000 * 12),
    venue: 'Building 2, Auditorium (5th Floor)',
    capacity: 120,
    banner_url: null,
    status: 'Upcoming',
    created_by: 2,
    created_at: new Date(Date.now() - 86400000 * 3),
  },
];

const eventRegistrations = [
  { registration_id: 1, event_id: 1, user_id: 4, registered_at: new Date(Date.now() - 86400000 * 2) },
  { registration_id: 2, event_id: 1, user_id: 5, registered_at: new Date(Date.now() - 86400000) },
];

const complaints = [
  {
    complaint_id: 1,
    title: 'Projector Malfunction in Room B2-504',
    category: 'Classroom',
    priority: 'High',
    description: 'The HDMI cable and ceiling projector in B2-504 flicker intermittently during morning lectures.',
    location: 'Building 2, Room 504',
    image_url: null,
    status: 'In Progress',
    user_id: 4,
    assigned_staff_id: 3,
    created_at: new Date(Date.now() - 86400000 * 2),
    updated_at: new Date(Date.now() - 3600000 * 6),
  },
  {
    complaint_id: 2,
    title: 'Wi-Fi Dead Zone in Central Library 3rd Floor',
    category: 'IT & Wi-Fi',
    priority: 'Medium',
    description: 'Students cannot connect to BUBT-Student Wi-Fi on the east wing of the 3rd floor reading room.',
    location: 'Central Library, 3rd Floor',
    image_url: null,
    status: 'Pending',
    user_id: 4,
    assigned_staff_id: null,
    created_at: new Date(Date.now() - 86400000),
    updated_at: new Date(Date.now() - 86400000),
  },
];

const complaintTimelines = [
  { timeline_id: 1, complaint_id: 1, status: 'Pending', remarks: 'Complaint ticket submitted by student.', updated_by: 4, created_at: new Date(Date.now() - 86400000 * 2) },
  { timeline_id: 2, complaint_id: 1, status: 'In Progress', remarks: 'Maintenance team inspected HDMI port; replacement cable ordered.', updated_by: 3, created_at: new Date(Date.now() - 3600000 * 6) },
  { timeline_id: 3, complaint_id: 2, status: 'Pending', remarks: 'Complaint ticket submitted by student.', updated_by: 4, created_at: new Date(Date.now() - 86400000) },
];

const lostAndFound = [
  {
    item_id: 1,
    type: 'Lost',
    title: 'Casio fx-991EX Scientific Calculator',
    category: 'Electronics',
    description: 'Black scientific calculator with name sticker on the back cover.',
    location: 'Building 1, Room 302',
    item_date: new Date(Date.now() - 86400000),
    contact_info: '01700-000004 (Kajal)',
    image_url: null,
    status: 'Active',
    user_id: 4,
    created_at: new Date(Date.now() - 86400000),
  },
  {
    item_id: 2,
    type: 'Found',
    title: 'BUBT Student ID Card (CSE Dept)',
    category: 'ID Card',
    description: 'Found near the main cafeteria entrance with a blue lanyard.',
    location: 'Main Cafeteria Entrance',
    item_date: new Date(Date.now() - 3600000 * 8),
    contact_info: 'Campus Security Desk / 01711-000003',
    image_url: null,
    status: 'Active',
    user_id: 3,
    created_at: new Date(Date.now() - 3600000 * 8),
  },
];

const notifications = [
  {
    notification_id: 1,
    user_id: 4,
    title: 'Welcome to CampusConnect!',
    message: 'Access your BUBT routines, notices, courses, assignments, and campus services in one place.',
    type: 'General',
    reference_id: null,
    is_read: false,
    created_at: new Date(Date.now() - 3600000 * 12),
  },
  {
    notification_id: 2,
    user_id: 4,
    title: 'Complaint Update: Projector Malfunction in Room B2-504',
    message: 'Status updated to In Progress by Hasan Ali.',
    type: 'Complaint',
    reference_id: 1,
    is_read: false,
    created_at: new Date(Date.now() - 3600000 * 6),
  },
  {
    notification_id: 3,
    user_id: 4,
    title: 'New Assignment: SDP-03 Sprint 1',
    message: 'Dr. Md. Shamsul Haque posted a new assignment due in 5 days.',
    type: 'Assignment',
    reference_id: 1,
    is_read: false,
    created_at: new Date(Date.now() - 3600000 * 3),
  },
];

const pushTokens = {};

const nextId = (arr, key) => (arr.length ? Math.max(...arr.map((x) => x[key] || 0)) + 1 : 1);
const deptOf = (deptId) => departments.find((d) => d.department_id === Number(deptId)) || null;
const userOf = (uid) => users.find((u) => u.user_id === Number(uid)) || null;
const courseOf = (cid) => courses.find((c) => c.course_id === Number(cid)) || null;
const cleanLike = (val) => (typeof val === 'string' ? val.replace(/^%|%$/g, '').toLowerCase() : '');

const enrichUser = (u) => {
  const d = deptOf(u.department_id);
  return {
    ...u,
    department_code: d ? d.department_code : null,
    department_name: d ? d.department_name : null,
  };
};

class MockRequest {
  constructor() {
    this.inputs = {};
  }

  input(name, typeOrVal, maybeVal) {
    this.inputs[name] = maybeVal !== undefined ? maybeVal : typeOrVal;
    return this;
  }

  async query(rawSql) {
    const q = (rawSql || '').trim();
    const qu = q.toUpperCase();
    const inp = this.inputs;

    // 0. Healthcheck & autoInit
    if (qu.includes('DB_NAME()')) {
      return { recordset: [{ db: 'CampusConnectDB (In-Memory Fallback)', serverTime: new Date() }] };
    }
    if (qu.includes('INFORMATION_SCHEMA.TABLES')) {
      return { recordset: [{ cnt: 15 }] };
    }

    // 1. Admin Stats
    if (qu.includes('AS TOTAL_STUDENTS') && qu.includes('AS TOTAL_COURSES')) {
      return {
        recordset: [{
          total_users: users.length,
          total_students: users.filter((u) => u.role === 'STUDENT').length,
          total_teachers: users.filter((u) => u.role === 'TEACHER').length,
          total_staff: users.filter((u) => u.role === 'STAFF').length,
          total_courses: courses.length,
          total_notices: notices.length,
          pending_complaints: complaints.filter((c) => ['Pending', 'Under Review', 'In Progress'].includes(c.status)).length,
          upcoming_events: campusEvents.filter((e) => e.status === 'Upcoming').length,
          active_lost_found: lostAndFound.filter((l) => l.status === 'Active').length,
        }],
      };
    }

    // 2. USERS
    if (qu.includes('FROM USERS') && qu.startsWith('SELECT')) {
      // Auth middleware: WHERE u.user_id = @userId AND u.is_active = 1
      if (qu.includes('@USERID') && qu.includes('IS_ACTIVE = 1')) {
        const u = users.find((x) => x.user_id === Number(inp.userId) && x.is_active);
        return { recordset: u ? [enrichUser(u)] : [] };
      }
      // Login: WHERE (u.email = @id OR u.university_id = @id)
      if (qu.includes('U.EMAIL = @ID OR U.UNIVERSITY_ID = @ID')) {
        const idStr = String(inp.id || '').trim().toLowerCase();
        const u = users.find((x) => x.email.toLowerCase() === idStr || x.university_id.toLowerCase() === idStr);
        return { recordset: u ? [enrichUser(u)] : [] };
      }
      // Duplicate check on register / createUser
      if (qu.includes('UNIVERSITY_ID = @UID OR EMAIL = @EMAIL')) {
        const uid = String(inp.uid || '').trim().toLowerCase();
        const email = String(inp.email || '').trim().toLowerCase();
        const found = users.filter((x) => x.university_id.toLowerCase() === uid || x.email.toLowerCase() === email);
        return { recordset: found.map((x) => ({ user_id: x.user_id })) };
      }
      // Password lookup: SELECT password_hash FROM Users WHERE user_id = @uid
      if (qu.includes('SELECT PASSWORD_HASH FROM USERS')) {
        const u = userOf(inp.uid);
        return { recordset: u ? [{ password_hash: u.password_hash }] : [] };
      }
      // Admin getUsers (with optional role, deptId, search filters)
      let list = users.map((u) => {
        const eu = enrichUser(u);
        const { password_hash, ...safe } = eu;
        return safe;
      });
      if (inp.role) list = list.filter((u) => u.role === String(inp.role).toUpperCase());
      if (inp.deptId) list = list.filter((u) => u.department_id === Number(inp.deptId));
      if (inp.search) {
        const s = cleanLike(inp.search);
        list = list.filter((u) =>
          (u.full_name || '').toLowerCase().includes(s) ||
          (u.email || '').toLowerCase().includes(s) ||
          (u.university_id || '').toLowerCase().includes(s)
        );
      }
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO USERS')) {
      const newUser = {
        user_id: nextId(users, 'user_id'),
        university_id: inp.uid,
        full_name: inp.name,
        email: String(inp.email || '').toLowerCase(),
        password_hash: inp.pwd || inp.hash || PASSWORD_HASH,
        role: inp.role || 'STUDENT',
        department_id: inp.deptId ? Number(inp.deptId) : null,
        semester: inp.sem ? Number(inp.sem) : null,
        section: inp.sec || null,
        phone: inp.phone || null,
        avatar_url: null,
        is_active: true,
        created_at: new Date(),
      };
      users.push(newUser);
      return { recordset: [enrichUser(newUser)] };
    }

    if (qu.startsWith('UPDATE USERS')) {
      const uid = Number(inp.uid || inp.id);
      const u = userOf(uid);
      if (!u) return { recordset: [] };
      if (qu.includes('PASSWORD_HASH = @PWD')) {
        u.password_hash = inp.pwd;
      } else if (qu.includes('IS_ACTIVE = CASE')) {
        u.is_active = !u.is_active;
      } else {
        if (inp.name) u.full_name = inp.name;
        if (inp.phone !== undefined && inp.phone !== null) u.phone = inp.phone;
        if (inp.avatar !== undefined && inp.avatar !== null) u.avatar_url = inp.avatar;
        if (inp.sem !== undefined && inp.sem !== null) u.semester = Number(inp.sem);
        if (inp.sec !== undefined && inp.sec !== null) u.section = inp.sec;
        if (inp.role) u.role = inp.role;
        if (inp.deptId !== undefined && inp.deptId !== null) u.department_id = Number(inp.deptId);
      }
      const { password_hash, ...safe } = enrichUser(u);
      return { recordset: [safe] };
    }

    // 3. DEPARTMENTS
    if (qu.includes('FROM DEPARTMENTS') && qu.startsWith('SELECT')) {
      const list = departments.map((d) => ({
        ...d,
        user_count: users.filter((u) => u.department_id === d.department_id).length,
        course_count: courses.filter((c) => c.department_id === d.department_id).length,
      }));
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO DEPARTMENTS')) {
      const newDept = {
        department_id: nextId(departments, 'department_id'),
        department_code: String(inp.code || '').toUpperCase(),
        department_name: inp.name,
        created_at: new Date(),
      };
      departments.push(newDept);
      return { recordset: [newDept] };
    }

    // 4. NOTICES
    if (qu.includes('FROM NOTICES') && qu.startsWith('SELECT')) {
      const enrichNotice = (n) => {
        const a = userOf(n.author_id);
        const d = deptOf(n.department_id);
        return {
          ...n,
          author_name: a ? a.full_name : 'Administrator',
          author_role: a ? a.role : 'ADMIN',
          department_code: d ? d.department_code : null,
          department_name: d ? d.department_name : null,
        };
      };
      if (qu.includes('WHERE N.NOTICE_ID = @ID') || qu.includes('WHERE NOTICE_ID = @ID')) {
        const n = notices.find((x) => x.notice_id === Number(inp.id));
        return { recordset: n ? [enrichNotice(n)] : [] };
      }
      let list = notices
        .filter((n) => !n.expires_at || new Date(n.expires_at) >= new Date())
        .map(enrichNotice);
      if (inp.category) list = list.filter((n) => n.category === inp.category);
      if (inp.priority) list = list.filter((n) => n.priority === inp.priority);
      if (inp.deptId) list = list.filter((n) => n.department_id === Number(inp.deptId) || n.department_id === null);
      if (inp.search) {
        const s = cleanLike(inp.search);
        list = list.filter((n) => n.title.toLowerCase().includes(s) || n.content.toLowerCase().includes(s));
      }
      const rank = { Urgent: 1, High: 2, Normal: 3, Low: 4 };
      list.sort((a, b) => (rank[a.priority] || 5) - (rank[b.priority] || 5) || new Date(b.created_at) - new Date(a.created_at));
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO NOTICES')) {
      const newNotice = {
        notice_id: nextId(notices, 'notice_id'),
        title: inp.title,
        content: inp.content,
        category: inp.category || 'General',
        priority: inp.priority || 'Normal',
        department_id: inp.deptId ? Number(inp.deptId) : null,
        attachment_url: inp.attachment || null,
        author_id: Number(inp.authorId || 1),
        expires_at: inp.expiresAt ? new Date(inp.expiresAt) : null,
        created_at: new Date(),
      };
      notices.unshift(newNotice);
      return { recordset: [newNotice] };
    }

    if (qu.startsWith('UPDATE NOTICES')) {
      const n = notices.find((x) => x.notice_id === Number(inp.id));
      if (!n) return { recordset: [] };
      if (inp.title) n.title = inp.title;
      if (inp.content) n.content = inp.content;
      if (inp.category) n.category = inp.category;
      if (inp.priority) n.priority = inp.priority;
      if (inp.attachment !== undefined) n.attachment_url = inp.attachment;
      if (inp.expiresAt !== undefined) n.expires_at = inp.expiresAt ? new Date(inp.expiresAt) : null;
      return { recordset: [n] };
    }

    if (qu.startsWith('DELETE FROM NOTICES')) {
      const idx = notices.findIndex((x) => x.notice_id === Number(inp.id));
      if (idx !== -1) notices.splice(idx, 1);
      return { recordset: [], rowsAffected: [idx !== -1 ? 1 : 0] };
    }

    // 5. CLASS ROUTINES
    if (qu.includes('FROM CLASSROUTINES') && qu.startsWith('SELECT')) {
      let list = classRoutines.map((r) => {
        const c = courseOf(r.course_id);
        const t = userOf(r.teacher_id);
        const d = deptOf(r.department_id);
        return {
          ...r,
          course_code: c ? c.course_code : '',
          course_title: c ? c.course_title : '',
          credits: c ? c.credits : 3.0,
          teacher_name: t ? t.full_name : 'Faculty',
          department_code: d ? d.department_code : 'CSE',
        };
      });
      if (inp.day) list = list.filter((r) => r.day_of_week.toLowerCase() === String(inp.day).toLowerCase());
      if (inp.deptId) list = list.filter((r) => r.department_id === Number(inp.deptId));
      if (inp.sem) list = list.filter((r) => r.semester === Number(inp.sem));
      if (inp.sec) list = list.filter((r) => String(r.section) === String(inp.sec));
      if (inp.tid) list = list.filter((r) => r.teacher_id === Number(inp.tid));
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO CLASSROUTINES')) {
      const newRoutine = {
        routine_id: nextId(classRoutines, 'routine_id'),
        course_id: Number(inp.cid),
        teacher_id: Number(inp.tid),
        department_id: Number(inp.deptId),
        semester: Number(inp.sem),
        section: String(inp.sec || '1'),
        day_of_week: inp.day,
        start_time: inp.start,
        end_time: inp.end,
        room_number: inp.room,
      };
      classRoutines.push(newRoutine);
      return { recordset: [newRoutine] };
    }

    if (qu.startsWith('DELETE FROM CLASSROUTINES')) {
      const idx = classRoutines.findIndex((x) => x.routine_id === Number(inp.id));
      if (idx !== -1) classRoutines.splice(idx, 1);
      return { recordset: [], rowsAffected: [idx !== -1 ? 1 : 0] };
    }

    // 6. COURSES & ENROLLMENTS
    if (qu.includes('FROM COURSEENROLLMENTS') && !qu.includes('FROM COURSES') && qu.startsWith('SELECT')) {
      if (inp.cid && inp.sid) {
        const found = courseEnrollments.filter((e) => e.course_id === Number(inp.cid) && e.student_id === Number(inp.sid));
        return { recordset: found };
      }
      return { recordset: courseEnrollments };
    }

    if (qu.startsWith('INSERT INTO COURSEENROLLMENTS')) {
      const exists = courseEnrollments.some((e) => e.course_id === Number(inp.cid) && e.student_id === Number(inp.sid));
      if (!exists) {
        courseEnrollments.push({
          enrollment_id: nextId(courseEnrollments, 'enrollment_id'),
          course_id: Number(inp.cid),
          student_id: Number(inp.sid),
          enrolled_at: new Date(),
        });
      }
      return { recordset: [], rowsAffected: [1] };
    }

    if (qu.includes('FROM COURSES') && qu.startsWith('SELECT')) {
      const enrichCourse = (c) => {
        const d = deptOf(c.department_id);
        const t = userOf(c.teacher_id);
        return {
          ...c,
          department_code: d ? d.department_code : 'CSE',
          department_name: d ? d.department_name : 'Computer Science and Engineering',
          teacher_name: t ? t.full_name : 'Faculty',
          teacher_email: t ? t.email : null,
          enrolled_count: courseEnrollments.filter((e) => e.course_id === c.course_id).length,
          materials_count: learningMaterials.filter((m) => m.course_id === c.course_id).length,
          assignments_count: assignments.filter((a) => a.course_id === c.course_id).length,
        };
      };
      if (qu.includes('WHERE C.COURSE_ID = @ID') || qu.includes('WHERE COURSE_ID = @CID')) {
        const cid = Number(inp.id || inp.cid);
        const c = courseOf(cid);
        return { recordset: c ? [enrichCourse(c)] : [] };
      }
      let list = courses.map(enrichCourse);
      if (inp.deptId) list = list.filter((c) => c.department_id === Number(inp.deptId));
      if (inp.sem) list = list.filter((c) => c.semester === Number(inp.sem));
      if (inp.uid && qu.includes('COURSEENROLLMENTS')) {
        const enrolledIds = new Set(courseEnrollments.filter((e) => e.student_id === Number(inp.uid)).map((e) => e.course_id));
        list = list.filter((c) => enrolledIds.has(c.course_id));
      } else if (inp.uid && qu.includes('C.TEACHER_ID = @UID')) {
        list = list.filter((c) => c.teacher_id === Number(inp.uid));
      }
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO COURSES')) {
      const newCourse = {
        course_id: nextId(courses, 'course_id'),
        course_code: inp.code,
        course_title: inp.title,
        credits: Number(inp.credits || 3.0),
        department_id: Number(inp.deptId || 1),
        semester: Number(inp.sem || 1),
        teacher_id: inp.tid ? Number(inp.tid) : null,
        description: inp.desc || null,
        created_at: new Date(),
      };
      courses.push(newCourse);
      return { recordset: [newCourse] };
    }

    // 7. LEARNING MATERIALS
    if (qu.includes('FROM LEARNINGMATERIALS') && qu.startsWith('SELECT')) {
      if (qu.includes('WHERE MATERIAL_ID = @ID')) {
        const m = learningMaterials.find((x) => x.material_id === Number(inp.id));
        return { recordset: m ? [m] : [] };
      }
      let list = learningMaterials.map((m) => {
        const c = courseOf(m.course_id);
        const u = userOf(m.uploaded_by);
        return {
          ...m,
          course_code: c ? c.course_code : '',
          course_title: c ? c.course_title : '',
          uploader_name: u ? u.full_name : 'Faculty',
          uploader_role: u ? u.role : 'TEACHER',
        };
      });
      if (inp.cid || inp.id) {
        const cid = Number(inp.cid || inp.id);
        list = list.filter((m) => m.course_id === cid);
      }
      if (inp.topic) list = list.filter((m) => m.topic === inp.topic);
      if (inp.search) {
        const s = cleanLike(inp.search);
        list = list.filter((m) =>
          (m.title || '').toLowerCase().includes(s) ||
          (m.description || '').toLowerCase().includes(s) ||
          (m.topic || '').toLowerCase().includes(s)
        );
      }
      list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO LEARNINGMATERIALS')) {
      const newMat = {
        material_id: nextId(learningMaterials, 'material_id'),
        course_id: Number(inp.cid),
        title: inp.title,
        description: inp.desc || null,
        topic: inp.topic || null,
        file_url: inp.file,
        file_type: inp.type || 'PDF',
        uploaded_by: Number(inp.uploader),
        created_at: new Date(),
      };
      learningMaterials.unshift(newMat);
      return { recordset: [newMat] };
    }

    if (qu.startsWith('DELETE FROM LEARNINGMATERIALS')) {
      const idx = learningMaterials.findIndex((x) => x.material_id === Number(inp.id));
      if (idx !== -1) learningMaterials.splice(idx, 1);
      return { recordset: [], rowsAffected: [idx !== -1 ? 1 : 0] };
    }

    // 8. ASSIGNMENTS & SUBMISSIONS
    if (qu.includes('FROM ASSIGNMENTSUBMISSIONS') && !qu.includes('FROM ASSIGNMENTS A') && qu.startsWith('SELECT')) {
      if (qu.includes('WHERE S.SUBMISSION_ID = @SUBID')) {
        const s = assignmentSubmissions.find((x) => x.submission_id === Number(inp.subId));
        if (!s) return { recordset: [] };
        const a = assignments.find((x) => x.assignment_id === s.assignment_id);
        return { recordset: [{ ...s, teacher_id: a ? a.teacher_id : null, total_marks: a ? a.total_marks : 100 }] };
      }
      let list = assignmentSubmissions.filter((s) => s.assignment_id === Number(inp.aid));
      if (inp.sid) list = list.filter((s) => s.student_id === Number(inp.sid));
      list = list.map((s) => {
        const u = userOf(s.student_id);
        return {
          ...s,
          university_id: u ? u.university_id : '',
          student_name: u ? u.full_name : 'Student',
          student_email: u ? u.email : '',
          section: u ? u.section : '',
        };
      });
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO ASSIGNMENTSUBMISSIONS')) {
      const newSub = {
        submission_id: nextId(assignmentSubmissions, 'submission_id'),
        assignment_id: Number(inp.aid),
        student_id: Number(inp.sid),
        submission_text: inp.text || null,
        file_url: inp.file || null,
        status: inp.status || 'Submitted',
        marks_obtained: null,
        feedback: null,
        submitted_at: new Date(),
        graded_at: null,
      };
      assignmentSubmissions.push(newSub);
      return { recordset: [newSub] };
    }

    if (qu.startsWith('UPDATE ASSIGNMENTSUBMISSIONS')) {
      let s;
      if (inp.subId) {
        s = assignmentSubmissions.find((x) => x.submission_id === Number(inp.subId));
        if (!s) return { recordset: [] };
        s.marks_obtained = Number(inp.marks);
        s.feedback = inp.feedback || '';
        s.status = 'Graded';
        s.graded_at = new Date();
      } else {
        s = assignmentSubmissions.find((x) => x.assignment_id === Number(inp.aid) && x.student_id === Number(inp.sid));
        if (!s) return { recordset: [] };
        s.submission_text = inp.text || null;
        s.file_url = inp.file || null;
        s.status = inp.status || 'Submitted';
        s.submitted_at = new Date();
      }
      return { recordset: [s] };
    }

    if (qu.includes('FROM ASSIGNMENTS') && qu.startsWith('SELECT')) {
      const enrichAssign = (a) => {
        const c = courseOf(a.course_id);
        const t = userOf(a.teacher_id);
        const subCount = assignmentSubmissions.filter((s) => s.assignment_id === a.assignment_id).length;
        const base = {
          ...a,
          course_code: c ? c.course_code : '',
          course_title: c ? c.course_title : '',
          teacher_name: t ? t.full_name : 'Faculty',
          teacher_email: t ? t.email : '',
          total_submissions_count: subCount,
        };
        if (inp.studentId) {
          const mySub = assignmentSubmissions.find((s) => s.assignment_id === a.assignment_id && s.student_id === Number(inp.studentId));
          base.my_submission_id = mySub ? mySub.submission_id : null;
          base.my_submission_status = mySub ? mySub.status : null;
          base.my_marks_obtained = mySub ? mySub.marks_obtained : null;
          base.my_submitted_at = mySub ? mySub.submitted_at : null;
          base.my_feedback = mySub ? mySub.feedback : null;
        }
        return base;
      };
      if (qu.includes('WHERE A.ASSIGNMENT_ID = @ID') || qu.includes('WHERE ASSIGNMENT_ID = @AID')) {
        const aid = Number(inp.id || inp.aid);
        const a = assignments.find((x) => x.assignment_id === aid);
        return { recordset: a ? [enrichAssign(a)] : [] };
      }
      let list = assignments.map(enrichAssign);
      if (inp.studentId) {
        const enrolledIds = new Set(courseEnrollments.filter((e) => e.student_id === Number(inp.studentId)).map((e) => e.course_id));
        list = list.filter((a) => enrolledIds.has(a.course_id));
      }
      if (inp.teacherId) list = list.filter((a) => a.teacher_id === Number(inp.teacherId));
      if (inp.cid || inp.id) {
        const cid = Number(inp.cid || inp.id);
        if (qu.includes('COURSE_ID =')) list = list.filter((a) => a.course_id === cid);
      }
      if (qu.includes('A.DUE_DATE >= GETDATE()')) {
        list = list.filter((a) => new Date(a.due_date) >= new Date());
      }
      list.sort((a, b) => new Date(a.due_date) - new Date(b.due_date));
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO ASSIGNMENTS')) {
      const newAssign = {
        assignment_id: nextId(assignments, 'assignment_id'),
        course_id: Number(inp.cid),
        title: inp.title,
        description: inp.desc,
        due_date: new Date(inp.dueDate),
        total_marks: Number(inp.marks || 100),
        attachment_url: inp.attach || null,
        teacher_id: Number(inp.teacher),
        created_at: new Date(),
      };
      assignments.push(newAssign);
      return { recordset: [newAssign] };
    }

    // 9. CAMPUS EVENTS & REGISTRATIONS
    if (qu.includes('FROM EVENTREGISTRATIONS') && !qu.includes('FROM CAMPUSEVENTS') && qu.startsWith('SELECT')) {
      if (inp.eid && inp.uid) {
        return { recordset: eventRegistrations.filter((r) => r.event_id === Number(inp.eid) && r.user_id === Number(inp.uid)) };
      }
      const list = eventRegistrations
        .filter((r) => r.event_id === Number(inp.id || inp.eid))
        .map((r) => {
          const u = userOf(r.user_id);
          return {
            ...r,
            user_id: r.user_id,
            university_id: u ? u.university_id : '',
            full_name: u ? u.full_name : 'User',
            email: u ? u.email : '',
            role: u ? u.role : 'STUDENT',
          };
        });
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO EVENTREGISTRATIONS')) {
      eventRegistrations.push({
        registration_id: nextId(eventRegistrations, 'registration_id'),
        event_id: Number(inp.eid),
        user_id: Number(inp.uid),
        registered_at: new Date(),
      });
      return { recordset: [], rowsAffected: [1] };
    }

    if (qu.startsWith('DELETE FROM EVENTREGISTRATIONS')) {
      const idx = eventRegistrations.findIndex((r) => r.event_id === Number(inp.eid) && r.user_id === Number(inp.uid));
      if (idx !== -1) eventRegistrations.splice(idx, 1);
      return { recordset: [], rowsAffected: [idx !== -1 ? 1 : 0] };
    }

    if (qu.includes('FROM CAMPUSEVENTS') && qu.startsWith('SELECT')) {
      const reqUid = Number(inp.userId || inp.uid || 0);
      const enrichEvent = (e) => ({
        ...e,
        registered_count: eventRegistrations.filter((r) => r.event_id === e.event_id).length,
        is_user_registered: reqUid ? (eventRegistrations.some((r) => r.event_id === e.event_id && r.user_id === reqUid) ? 1 : 0) : 0,
      });
      if (qu.includes('WHERE E.EVENT_ID = @ID') || qu.includes('WHERE EVENT_ID = @EID')) {
        const eid = Number(inp.id || inp.eid);
        const e = campusEvents.find((x) => x.event_id === eid);
        return { recordset: e ? [enrichEvent(e)] : [] };
      }
      let list = campusEvents.map(enrichEvent);
      if (inp.status && inp.status !== 'all') list = list.filter((e) => e.status === inp.status);
      list.sort((a, b) => new Date(a.event_date) - new Date(b.event_date));
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO CAMPUSEVENTS')) {
      const newEvent = {
        event_id: nextId(campusEvents, 'event_id'),
        title: inp.title,
        description: inp.desc,
        organizer: inp.org,
        event_date: new Date(inp.date),
        venue: inp.venue,
        capacity: Number(inp.cap || 100),
        banner_url: inp.banner || null,
        status: 'Upcoming',
        created_by: Number(inp.uid || 1),
        created_at: new Date(),
      };
      campusEvents.push(newEvent);
      return { recordset: [newEvent] };
    }

    // 10. COMPLAINTS & TIMELINES
    if (qu.includes('FROM COMPLAINTTIMELINES') && qu.startsWith('SELECT')) {
      const list = complaintTimelines
        .filter((t) => t.complaint_id === Number(inp.id))
        .map((t) => {
          const u = userOf(t.updated_by);
          return { ...t, updater_name: u ? u.full_name : 'Staff', updater_role: u ? u.role : 'STAFF' };
        })
        .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO COMPLAINTTIMELINES')) {
      const newTl = {
        timeline_id: nextId(complaintTimelines, 'timeline_id'),
        complaint_id: Number(inp.cid),
        status: inp.status,
        remarks: inp.remarks || '',
        updated_by: Number(inp.uid),
        created_at: new Date(),
      };
      complaintTimelines.push(newTl);
      return { recordset: [newTl] };
    }

    if (qu.includes('FROM COMPLAINTS') && qu.startsWith('SELECT')) {
      const enrichComplaint = (c) => {
        const u = userOf(c.user_id);
        const s = userOf(c.assigned_staff_id);
        return {
          ...c,
          student_name: u ? u.full_name : 'Student',
          student_uid: u ? u.university_id : '',
          student_email: u ? u.email : '',
          student_phone: u ? u.phone : '',
          staff_name: s ? s.full_name : null,
          staff_email: s ? s.email : null,
        };
      };
      if (qu.includes('WHERE C.COMPLAINT_ID = @ID')) {
        const c = complaints.find((x) => x.complaint_id === Number(inp.id));
        return { recordset: c ? [enrichComplaint(c)] : [] };
      }
      let list = complaints.map(enrichComplaint);
      if (inp.userId && qu.includes('C.USER_ID = @USERID')) {
        list = list.filter((c) => c.user_id === Number(inp.userId));
      } else if (inp.userId && qu.includes('C.ASSIGNED_STAFF_ID = @USERID')) {
        list = list.filter((c) => c.assigned_staff_id === Number(inp.userId) || c.assigned_staff_id === null);
      }
      if (inp.status) list = list.filter((c) => c.status === inp.status);
      if (inp.category) list = list.filter((c) => c.category === inp.category);
      if (inp.priority) list = list.filter((c) => c.priority === inp.priority);
      list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO COMPLAINTS')) {
      const newC = {
        complaint_id: nextId(complaints, 'complaint_id'),
        title: inp.title,
        category: inp.cat,
        priority: inp.pri || 'Medium',
        description: inp.desc,
        location: inp.loc,
        image_url: inp.img || null,
        status: 'Pending',
        user_id: Number(inp.uid),
        assigned_staff_id: null,
        created_at: new Date(),
        updated_at: new Date(),
      };
      complaints.unshift(newC);
      return { recordset: [newC] };
    }

    if (qu.startsWith('UPDATE COMPLAINTS')) {
      const c = complaints.find((x) => x.complaint_id === Number(inp.id));
      if (!c) return { recordset: [] };
      if (inp.status) c.status = inp.status;
      if (inp.staffId !== undefined) c.assigned_staff_id = inp.staffId ? Number(inp.staffId) : null;
      c.updated_at = new Date();
      return { recordset: [c] };
    }

    // 11. LOST & FOUND
    if (qu.includes('FROM LOSTANDFOUND') && qu.startsWith('SELECT')) {
      if (qu.includes('WHERE ITEM_ID = @ID')) {
        const item = lostAndFound.find((x) => x.item_id === Number(inp.id));
        return { recordset: item ? [item] : [] };
      }
      let list = lostAndFound.map((lf) => {
        const u = userOf(lf.user_id);
        return {
          ...lf,
          poster_name: u ? u.full_name : 'User',
          poster_uid: u ? u.university_id : '',
          poster_email: u ? u.email : '',
        };
      });
      if (inp.type) list = list.filter((x) => x.type === inp.type);
      if (inp.cat) list = list.filter((x) => x.category === inp.cat);
      if (inp.status && inp.status !== 'all') list = list.filter((x) => x.status === inp.status);
      if (inp.search) {
        const s = cleanLike(inp.search);
        list = list.filter((x) =>
          (x.title || '').toLowerCase().includes(s) ||
          (x.description || '').toLowerCase().includes(s) ||
          (x.location || '').toLowerCase().includes(s)
        );
      }
      list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO LOSTANDFOUND')) {
      const newItem = {
        item_id: nextId(lostAndFound, 'item_id'),
        type: inp.type,
        title: inp.title,
        category: inp.cat,
        description: inp.desc,
        location: inp.loc,
        item_date: inp.date ? new Date(inp.date) : new Date(),
        contact_info: inp.contact,
        image_url: inp.img || null,
        status: 'Active',
        user_id: Number(inp.uid),
        created_at: new Date(),
      };
      lostAndFound.unshift(newItem);
      return { recordset: [newItem] };
    }

    if (qu.startsWith('UPDATE LOSTANDFOUND')) {
      const item = lostAndFound.find((x) => x.item_id === Number(inp.id));
      if (!item) return { recordset: [] };
      item.status = inp.status;
      return { recordset: [item] };
    }

    // 12. NOTIFICATIONS
    if (qu.includes('FROM NOTIFICATIONS') && qu.startsWith('SELECT')) {
      const list = notifications
        .filter((n) => n.user_id === Number(inp.uid))
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 50);
      return { recordset: list };
    }

    if (qu.startsWith('INSERT INTO NOTIFICATIONS')) {
      // Broadcast to enrolled students
      if (qu.includes('FROM COURSEENROLLMENTS')) {
        const enrolled = courseEnrollments.filter((e) => e.course_id === Number(inp.cid));
        for (const e of enrolled) {
          notifications.unshift({
            notification_id: nextId(notifications, 'notification_id'),
            user_id: e.student_id,
            title: inp.title,
            message: inp.msg,
            type: qu.includes("'MATERIAL'") ? 'Material' : 'Assignment',
            reference_id: Number(inp.aid || inp.cid || 0) || null,
            is_read: false,
            created_at: new Date(),
          });
        }
        return { recordset: [], rowsAffected: [enrolled.length] };
      }
      // Broadcast to active users (new notice)
      if (qu.includes('FROM USERS WHERE IS_ACTIVE = 1')) {
        let targets = users.filter((u) => u.is_active);
        if (inp.deptId) targets = targets.filter((u) => u.department_id === Number(inp.deptId));
        for (const u of targets) {
          notifications.unshift({
            notification_id: nextId(notifications, 'notification_id'),
            user_id: u.user_id,
            title: inp.title,
            message: inp.msg,
            type: 'Notice',
            reference_id: Number(inp.nid || 0) || null,
            is_read: false,
            created_at: new Date(),
          });
        }
        return { recordset: [], rowsAffected: [targets.length] };
      }
      // Single user notification
      const uid = Number(inp.uid || inp.sid);
      if (uid) {
        const n = {
          notification_id: nextId(notifications, 'notification_id'),
          user_id: uid,
          title: inp.title,
          message: inp.msg,
          type: qu.includes("'COMPLAINT'") ? 'Complaint' : qu.includes("'ASSIGNMENT'") ? 'Assignment' : 'General',
          reference_id: Number(inp.cid || inp.aid || 0) || null,
          is_read: false,
          created_at: new Date(),
        };
        notifications.unshift(n);
        return { recordset: [n], rowsAffected: [1] };
      }
      return { recordset: [], rowsAffected: [0] };
    }

    if (qu.startsWith('UPDATE NOTIFICATIONS')) {
      if (inp.id) {
        const n = notifications.find((x) => x.notification_id === Number(inp.id) && x.user_id === Number(inp.uid));
        if (n) n.is_read = true;
      } else {
        notifications.forEach((x) => {
          if (x.user_id === Number(inp.uid)) x.is_read = true;
        });
      }
      return { recordset: [], rowsAffected: [1] };
    }

    return { recordset: [], rowsAffected: [0] };
  }
}

const mockPool = {
  request: () => new MockRequest(),
  pushTokens,
};

module.exports = { mockPool };
