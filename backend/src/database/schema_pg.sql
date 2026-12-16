-- ==========================================================
-- CampusConnect Database Schema for Supabase PostgreSQL
-- Project: SDP-03 CampusConnect Platform (BUBT)
-- ==========================================================

CREATE TABLE IF NOT EXISTS Departments (
    department_id SERIAL PRIMARY KEY,
    department_code VARCHAR(20) NOT NULL UNIQUE,
    department_name VARCHAR(150) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS Users (
    user_id SERIAL PRIMARY KEY,
    university_id VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('STUDENT', 'TEACHER', 'STAFF', 'ADMIN')),
    department_id INT NULL REFERENCES Departments(department_id),
    semester INT NULL,
    section VARCHAR(10) NULL,
    phone VARCHAR(30) NULL,
    avatar_url VARCHAR(500) NULL,
    is_active INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS Courses (
    course_id SERIAL PRIMARY KEY,
    course_code VARCHAR(30) NOT NULL UNIQUE,
    course_title VARCHAR(200) NOT NULL,
    credits NUMERIC(3,1) DEFAULT 3.0,
    department_id INT NOT NULL REFERENCES Departments(department_id),
    semester INT NOT NULL,
    teacher_id INT NULL REFERENCES Users(user_id),
    description TEXT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS CourseEnrollments (
    enrollment_id SERIAL PRIMARY KEY,
    course_id INT NOT NULL REFERENCES Courses(course_id) ON DELETE CASCADE,
    student_id INT NOT NULL REFERENCES Users(user_id) ON DELETE CASCADE,
    enrolled_at TIMESTAMP DEFAULT NOW(),
    CONSTRAINT UQ_Enrollment UNIQUE (course_id, student_id)
);

CREATE TABLE IF NOT EXISTS Notices (
    notice_id SERIAL PRIMARY KEY,
    title VARCHAR(250) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(50) DEFAULT 'General',
    priority VARCHAR(20) DEFAULT 'Normal' CHECK (priority IN ('Low', 'Normal', 'High', 'Urgent')),
    department_id INT NULL REFERENCES Departments(department_id),
    author_id INT NOT NULL REFERENCES Users(user_id),
    attachment_url VARCHAR(500) NULL,
    expires_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ClassRoutines (
    routine_id SERIAL PRIMARY KEY,
    course_id INT NOT NULL REFERENCES Courses(course_id) ON DELETE CASCADE,
    teacher_id INT NULL REFERENCES Users(user_id),
    department_id INT NOT NULL REFERENCES Departments(department_id),
    semester INT NOT NULL,
    section VARCHAR(10) NOT NULL,
    day_of_week VARCHAR(20) NOT NULL,
    start_time VARCHAR(20) NOT NULL,
    end_time VARCHAR(20) NOT NULL,
    room_number VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS LearningMaterials (
    material_id SERIAL PRIMARY KEY,
    course_id INT NOT NULL REFERENCES Courses(course_id) ON DELETE CASCADE,
    title VARCHAR(250) NOT NULL,
    description TEXT NULL,
    topic VARCHAR(150) NULL,
    file_url VARCHAR(500) NOT NULL,
    file_type VARCHAR(50) NULL,
    uploaded_by INT NOT NULL REFERENCES Users(user_id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS Assignments (
    assignment_id SERIAL PRIMARY KEY,
    course_id INT NOT NULL REFERENCES Courses(course_id) ON DELETE CASCADE,
    title VARCHAR(250) NOT NULL,
    description TEXT NOT NULL,
    due_date TIMESTAMP NOT NULL,
    total_marks INT DEFAULT 100,
    attachment_url VARCHAR(500) NULL,
    teacher_id INT NOT NULL REFERENCES Users(user_id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS AssignmentSubmissions (
    submission_id SERIAL PRIMARY KEY,
    assignment_id INT NOT NULL REFERENCES Assignments(assignment_id) ON DELETE CASCADE,
    student_id INT NOT NULL REFERENCES Users(user_id) ON DELETE CASCADE,
    submission_text TEXT NULL,
    file_url VARCHAR(500) NULL,
    submitted_at TIMESTAMP DEFAULT NOW(),
    status VARCHAR(30) DEFAULT 'Submitted' CHECK (status IN ('Submitted', 'Graded', 'Late')),
    marks_obtained NUMERIC(5,2) NULL,
    feedback TEXT NULL,
    graded_at TIMESTAMP NULL,
    CONSTRAINT UQ_AssignmentSubmission UNIQUE (assignment_id, student_id)
);

CREATE TABLE IF NOT EXISTS CampusEvents (
    event_id SERIAL PRIMARY KEY,
    title VARCHAR(250) NOT NULL,
    description TEXT NOT NULL,
    organizer VARCHAR(150) NOT NULL,
    event_date TIMESTAMP NOT NULL,
    venue VARCHAR(200) NOT NULL,
    capacity INT DEFAULT 100,
    banner_url VARCHAR(500) NULL,
    status VARCHAR(20) DEFAULT 'Upcoming' CHECK (status IN ('Upcoming', 'Ongoing', 'Completed', 'Cancelled')),
    created_by INT NOT NULL REFERENCES Users(user_id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS EventRegistrations (
    registration_id SERIAL PRIMARY KEY,
    event_id INT NOT NULL REFERENCES CampusEvents(event_id) ON DELETE CASCADE,
    user_id INT NOT NULL REFERENCES Users(user_id) ON DELETE CASCADE,
    registered_at TIMESTAMP DEFAULT NOW(),
    CONSTRAINT UQ_EventRegistration UNIQUE (event_id, user_id)
);

CREATE TABLE IF NOT EXISTS Complaints (
    complaint_id SERIAL PRIMARY KEY,
    title VARCHAR(250) NOT NULL,
    category VARCHAR(50) NOT NULL,
    priority VARCHAR(20) DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High', 'Urgent')),
    description TEXT NOT NULL,
    location VARCHAR(200) NOT NULL,
    image_url VARCHAR(500) NULL,
    status VARCHAR(30) DEFAULT 'Pending' CHECK (status IN ('Pending', 'Under Review', 'In Progress', 'Resolved', 'Rejected')),
    user_id INT NOT NULL REFERENCES Users(user_id),
    assigned_staff_id INT NULL REFERENCES Users(user_id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ComplaintTimelines (
    timeline_id SERIAL PRIMARY KEY,
    complaint_id INT NOT NULL REFERENCES Complaints(complaint_id) ON DELETE CASCADE,
    status VARCHAR(30) NOT NULL,
    remarks TEXT NOT NULL,
    updated_by INT NOT NULL REFERENCES Users(user_id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS LostAndFound (
    item_id SERIAL PRIMARY KEY,
    type VARCHAR(10) NOT NULL CHECK (type IN ('Lost', 'Found')),
    title VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(200) NOT NULL,
    item_date TIMESTAMP NOT NULL,
    contact_info VARCHAR(200) NOT NULL,
    image_url VARCHAR(500) NULL,
    status VARCHAR(20) DEFAULT 'Active' CHECK (status IN ('Active', 'Claimed', 'Returned')),
    user_id INT NOT NULL REFERENCES Users(user_id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS Notifications (
    notification_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES Users(user_id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'General',
    reference_id INT NULL,
    is_read INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Performance Indexes for Foreign Keys & Common Filter/Sort Queries
CREATE INDEX IF NOT EXISTS idx_users_department ON Users(department_id);
CREATE INDEX IF NOT EXISTS idx_users_role_active ON Users(role, is_active);
CREATE INDEX IF NOT EXISTS idx_courses_dept_sem ON Courses(department_id, semester);
CREATE INDEX IF NOT EXISTS idx_courses_teacher ON Courses(teacher_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_student ON CourseEnrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_notices_expires_dept ON Notices(expires_at, department_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_routines_schedule ON ClassRoutines(day_of_week, department_id, semester, section);
CREATE INDEX IF NOT EXISTS idx_routines_teacher ON ClassRoutines(teacher_id);
CREATE INDEX IF NOT EXISTS idx_materials_course_created ON LearningMaterials(course_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_assignments_course_due ON Assignments(course_id, due_date);
CREATE INDEX IF NOT EXISTS idx_assignments_teacher ON Assignments(teacher_id);
CREATE INDEX IF NOT EXISTS idx_submissions_student ON AssignmentSubmissions(student_id);
CREATE INDEX IF NOT EXISTS idx_event_reg_user ON EventRegistrations(user_id);
CREATE INDEX IF NOT EXISTS idx_complaints_user_created ON Complaints(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_complaints_staff_status ON Complaints(assigned_staff_id, status);
CREATE INDEX IF NOT EXISTS idx_timelines_complaint ON ComplaintTimelines(complaint_id, created_at);
CREATE INDEX IF NOT EXISTS idx_lostfound_status_type ON LostAndFound(status, type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_user_created ON Notifications(user_id, created_at DESC);
