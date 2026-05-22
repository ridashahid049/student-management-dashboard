const students = [];

// Constructor Function
function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;

    // Object Method
    this.introduce = function () {
        alert(`Hi, my name is ${this.name} and I am ${this.age} years old.`);
    };

    // Object Method
    this.showCourse = function () {
        alert(`${this.name} is enrolled in ${this.course}`);
    };
}

// Add Student Function
function addStudent() {
    const name = document.getElementById("studentName").value;
    const age = document.getElementById("studentAge").value;
    const course = document.getElementById("studentCourse").value;

    if (name === "" || age === "" || course === "") {
        alert("Please fill all fields");
        return;
    }

    // Create object using constructor
    const newStudent = new Student(name, age, course);

    students.push(newStudent);

    renderStudents();

    // Clear inputs
    document.getElementById("studentName").value = "";
    document.getElementById("studentAge").value = "";
    document.getElementById("studentCourse").value = "";
}

// Display Students Dynamically
function renderStudents() {
    const studentList = document.getElementById("studentList");

    studentList.innerHTML = "";

    students.forEach((student) => {
        studentList.innerHTML += `
            <div class="student-card">
                <h3>${student.name}</h3>
                <p><strong>Age:</strong> ${student.age}</p>
                <p><strong>Course:</strong> ${student.course}</p>

                <button onclick="showIntro('${student.name}')">
                    Introduce
                </button>

                <button onclick="showStudentCourse('${student.name}')">
                    Show Course
                </button>
            </div>
        `;
    });

    // Total Students Count
    document.getElementById("studentCount").innerText =
        students.length;

    // Total Courses Count
    const uniqueCourses = [
        ...new Set(students.map((student) => student.course))
    ];

    document.getElementById("courseCount").innerText =
        uniqueCourses.length;
}

// Introduce Method
function showIntro(name) {
    const student = students.find(
        (student) => student.name === name
    );

    student.introduce();
}

// Show Course Method
function showStudentCourse(name) {
    const student = students.find(
        (student) => student.name === name
    );

    student.showCourse();
}

// Digital Clock using setInterval()
function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString();

    document.getElementById("clock").innerText = time;
}

setInterval(updateClock, 1000);

updateClock();