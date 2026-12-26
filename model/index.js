const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Faculty = require("./Faculty");
const Department = require("./department.model");
const Building = require("./building.model");
const Semester = require("./semester.model");
const Scholarship = require("./scholarship.model");
const Parent = require("./parent.model");
const LibraryBook = require("./library_book.model");
const Teacher = require("./teacher.model");
const Program = require("./program.model");
const Room = require("./room.model");
const Course = require("./course.model");
const Group = require("./group.model");
const Student = require("./student.model");
const StudentProfile = require("./student_profile.model");
const StudentParent = require("./student_parent.model");
const CoursePrerequisite = require("./course_prerequisite.model");
const CourseOffering = require("./course_offering.model");
const Schedule = require("./schedule.model");
const Lesson = require("./lesson.model");
const Assignment = require("./assignment.model");
const Exam = require("./exam.model");
const Enrollment = require("./enrollment.model");
const Attendance = require("./attendance.model");
const Submission = require("./submission.model");
const ExamResult = require("./exam_result.model");
const StudentScholarship = require("./student_scholarship.model");
const TuitionPayment = require("./tuition_payment.model");
const BookLoan = require("./book_loan.model");

const models = {
    Faculty: Faculty(sequelize, DataTypes),
    Department: Department(sequelize, DataTypes),
    Building: Building(sequelize, DataTypes),
    Semester: Semester(sequelize, DataTypes),
    Scholarship: Scholarship(sequelize, DataTypes),
    Parent: Parent(sequelize, DataTypes),
    LibraryBook: LibraryBook(sequelize, DataTypes),
    Teacher: Teacher(sequelize, DataTypes),
    Program: Program(sequelize, DataTypes),
    Room: Room(sequelize, DataTypes),
    Course: Course(sequelize, DataTypes),
    Group: Group(sequelize, DataTypes),
    Student: Student(sequelize, DataTypes),
    StudentProfile: StudentProfile(sequelize, DataTypes),
    StudentParent: StudentParent(sequelize, DataTypes),
    CoursePrerequisite: CoursePrerequisite(sequelize, DataTypes),
    CourseOffering: CourseOffering(sequelize, DataTypes),
    Schedule: Schedule(sequelize, DataTypes),
    Lesson: Lesson(sequelize, DataTypes),
    Assignment: Assignment(sequelize, DataTypes),
    Exam: Exam(sequelize, DataTypes),
    Enrollment: Enrollment(sequelize, DataTypes),
    Attendance: Attendance(sequelize, DataTypes),
    Submission: Submission(sequelize, DataTypes),
    ExamResult: ExamResult(sequelize, DataTypes),
    StudentScholarship: StudentScholarship(sequelize, DataTypes),
    TuitionPayment: TuitionPayment(sequelize, DataTypes),
    BookLoan: BookLoan(sequelize, DataTypes)
};

models.Faculty.hasMany(models.Department, {
    foreignKey: "faculty_id",
    as: "departments"
});

models.Building.hasMany(models.Room, {
    foreignKey: "building_id",
    as: "rooms"
});

models.Student.hasOne(models.StudentProfile, {
    foreignKey: "student_id",
    as: "profile"
});

models.Department.associate({ Faculty: models.Faculty });
models.Teacher.associate({ Department: models.Department });
models.Program.associate({ Department: models.Department });
models.Room.associate({ Building: models.Building });
models.Course.associate({ Department: models.Department });
models.Group.associate({ Program: models.Program });
models.Student.associate({ Group: models.Group });
models.StudentProfile.associate({ Student: models.Student });
models.StudentParent.associate({
    Student: models.Student,
    Parent: models.Parent
});
models.CoursePrerequisite.associate({ Course: models.Course });
models.CourseOffering.associate({
    Course: models.Course,
    Semester: models.Semester,
    Teacher: models.Teacher
});
models.Schedule.associate({
    CourseOffering: models.CourseOffering,
    Room: models.Room
});
models.Lesson.associate({
    CourseOffering: models.CourseOffering,
    Room: models.Room
});
models.Assignment.associate({
    CourseOffering: models.CourseOffering
});
models.Exam.associate({
    CourseOffering: models.CourseOffering,
    Room: models.Room
});
models.Enrollment.associate({
    Student: models.Student,
    CourseOffering: models.CourseOffering
});
models.Attendance.associate({
    Lesson: models.Lesson,
    Student: models.Student
});
models.Submission.associate({
    Assignment: models.Assignment,
    Student: models.Student
});
models.ExamResult.associate({
    Exam: models.Exam,
    Student: models.Student
});
models.StudentScholarship.associate({
    Student: models.Student,
    Scholarship: models.Scholarship,
    Semester: models.Semester
});
models.TuitionPayment.associate({
    Student: models.Student,
    Semester: models.Semester
});
models.BookLoan.associate({
    LibraryBook: models.LibraryBook,
    Student: models.Student
});

module.exports = {
    ...models,
    sequelize
};