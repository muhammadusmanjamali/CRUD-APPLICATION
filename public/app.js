const form = document.getElementById("studentForm");
const studentId = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const refreshBtn = document.getElementById("refreshBtn");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

async function getStudents() {
  const response = await fetch("/api/students");
  const students = await response.json();
  showStudents(students);
}

function showStudents(students) {
  studentList.innerHTML = "";

  if (students.length === 0) {
    studentList.innerHTML = "<p>No students found.</p>";
    return;
  }

  students.forEach((student) => {
    const card = document.createElement("div");
    card.className = "studentCard";

    const title = document.createElement("h3");
    title.textContent = student.name;

    const email = document.createElement("p");
    email.textContent = `Email: ${student.email}`;

    const course = document.createElement("p");
    course.textContent = `Course: ${student.course}`;

    const cardActions = document.createElement("div");
    cardActions.className = "cardActions";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => editStudent(student));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "danger";
    deleteButton.addEventListener("click", () => deleteStudent(student._id));

    cardActions.append(editButton, deleteButton);
    card.append(title, email, course, cardActions);

    studentList.appendChild(card);
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const student = {
    name: nameInput.value,
    email: emailInput.value,
    course: courseInput.value
  };

  const id = studentId.value;
  const url = id ? `/api/students/${id}` : "/api/students";
  const method = id ? "PUT" : "POST";

  const response = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });

  if (response.ok) {
    showMessage(id ? "Student updated successfully" : "Student added successfully");
    resetForm();
    getStudents();
  } else {
    showMessage("Something went wrong");
  }
});

function editStudent(student) {
  studentId.value = student._id;
  nameInput.value = student.name;
  emailInput.value = student.email;
  courseInput.value = student.course;
  formTitle.textContent = "Edit Student";
  submitBtn.textContent = "Update Student";
}

async function deleteStudent(id) {
  const confirmDelete = confirm("Are you sure you want to delete this student?");

  if (!confirmDelete) {
    return;
  }

  const response = await fetch(`/api/students/${id}`, {
    method: "DELETE"
  });

  if (response.ok) {
    showMessage("Student deleted successfully");
    getStudents();
  } else {
    showMessage("Could not delete student");
  }
}

function resetForm() {
  studentId.value = "";
  form.reset();
  formTitle.textContent = "Add Student";
  submitBtn.textContent = "Add Student";
}

function showMessage(text) {
  message.textContent = text;

  setTimeout(() => {
    message.textContent = "";
  }, 2500);
}

cancelBtn.addEventListener("click", resetForm);
refreshBtn.addEventListener("click", getStudents);

getStudents();