const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { sequelize } = require("./model");

const facultyRoutes = require("./routes/facultyRoute");
const departmentRoutes = require("./routes/departmentRoute");
const buildingRoutes = require("./routes/buildingRoute");
const semesterRoutes = require("./routes/semesterRoute");
const scholarshipRoutes = require("./routes/scholarshipRoute");
const parentRoutes = require("./routes/parentRoute");
const libraryBookRoutes = require("./routes/libraryBookRoute");
const teacherRoutes = require("./routes/teacherRoute");
const programRoutes = require("./routes/programRoute");
const roomRoutes = require("./routes/roomRoute");
const courseRoutes = require("./routes/courseRoute");
const groupRoutes = require("./routes/groupRoute");
const studentRoutes = require("./routes/studentRoute");
const studentProfileRoutes = require("./routes/studentProfileRoute");
const studentParentRoutes = require("./routes/studentParentRoute");
const coursePrerequisiteRoutes = require("./routes/coursePrerequisiteRoute");
const courseOfferingRoutes = require("./routes/courseOfferingRoute");
const scheduleRoutes = require("./routes/scheduleRoute");
const lessonRoutes = require("./routes/lessonRoute");
const assignmentRoutes = require("./routes/assignmentRoute");
const examRoutes = require("./routes/examRoute");
const enrollmentRoutes = require("./routes/enrollmentRoute");
const attendanceRoutes = require("./routes/attendanceRoute");
const submissionRoutes = require("./routes/submissionRoute");
const examResultRoutes = require("./routes/examResultRoute");
const studentScholarshipRoutes = require("./routes/studentScholarshipRoute");
const tuitionPaymentRoutes = require("./routes/tuitionPaymentRoute");
const bookLoanRoutes = require("./routes/bookLoanRoute");

const setupSwagger = require("./swagger/swagger");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

setupSwagger(app);

app.use("/api", facultyRoutes);
app.use("/api", departmentRoutes);
app.use("/api", buildingRoutes);
app.use("/api", semesterRoutes);
app.use("/api", scholarshipRoutes);
app.use("/api", parentRoutes);
app.use("/api", libraryBookRoutes);
app.use("/api", teacherRoutes);
app.use("/api", programRoutes);
app.use("/api", roomRoutes);
app.use("/api", courseRoutes);
app.use("/api", groupRoutes);
app.use("/api", studentRoutes);
app.use("/api", studentProfileRoutes);
app.use("/api", studentParentRoutes);
app.use("/api", coursePrerequisiteRoutes);
app.use("/api", courseOfferingRoutes);
app.use("/api", scheduleRoutes);
app.use("/api", lessonRoutes);
app.use("/api", assignmentRoutes);
app.use("/api", examRoutes);
app.use("/api", enrollmentRoutes);
app.use("/api", attendanceRoutes);
app.use("/api", submissionRoutes);
app.use("/api", examResultRoutes);
app.use("/api", studentScholarshipRoutes);
app.use("/api", tuitionPaymentRoutes);
app.use("/api", bookLoanRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true })
    .then(() => {
        console.log("Database connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Database connection error:", error.message);
    });