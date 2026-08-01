import {
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.17.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc
} from
"https://www.gstatic.com/firebasejs/12.17.0/firebase-firestore.js";

import {
  getAuth,
  onAuthStateChanged,
  signOut
} from
"https://www.gstatic.com/firebasejs/12.17.0/firebase-auth.js";


// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDkygfbhCpImAXGfhbL3BFS-Sfq5LGAVs4",
  authDomain: "student-management-syste-4da9d.firebaseapp.com",
  projectId: "student-management-syste-4da9d",
  storageBucket: "student-management-syste-4da9d.firebasestorage.app",
  messagingSenderId: "599271954772",
  appId: "1:599271954772:web:2df549500497f8b5ae90c1"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);


// HTML elements
const studentForm =
document.getElementById("studentForm");

const studentTable =
document.getElementById("studentTable");

const searchInput =
document.getElementById("searchInput");

const totalStudents =
document.getElementById("totalStudents");

const logoutBtn =
document.getElementById("logoutBtn");


// Variables
let students = [];

let editId = null;


// Login protection
onAuthStateChanged(
  auth,
  function(user) {

    if (!user) {

      window.location.href =
      "login.html";

    } else {

      loadStudents();

    }

  }
);


// Logout
if (logoutBtn) {

  logoutBtn.addEventListener(
    "click",
    async function() {

      try {

        await signOut(auth);

        alert(
        "Logged out successfully!"
        );

        window.location.href =
        "login.html";

      } catch(error) {

        console.error(error);

        alert(
        "Logout failed."
        );

      }

    }
  );

}


// Load students
async function loadStudents() {

  try {

    const snapshot =
    await getDocs(
      collection(
        db,
        "students"
      )
    );


    students = [];


    snapshot.forEach(
      function(item) {

        students.push({

          id: item.id,

          ...item.data()

        });

      }
    );


    displayStudents(
      students
    );

  } catch(error) {

    console.error(error);

    alert(
    "Firebase se data load nahi hua."
    );

  }

}


// Add or Update Student
if (studentForm) {

studentForm.addEventListener(
  "submit",
  async function(event) {

    event.preventDefault();


    const student = {

      name:
      document
      .getElementById("name")
      .value
      .trim(),


      roll:
      document
      .getElementById("roll")
      .value
      .trim(),


      course:
      document
      .getElementById("course")
      .value,


      semester:
      document
      .getElementById("semester")
      .value,


      email:
      document
      .getElementById("email")
      .value
      .trim(),


      phone:
      document
      .getElementById("phone")
      .value
      .trim()

    };


    try {

      if (
      editId === null
      ) {

        await addDoc(

          collection(
            db,
            "students"
          ),

          student

        );


        alert(
        "Student added successfully! 🎉"
        );


      } else {

        await updateDoc(

          doc(
            db,
            "students",
            editId
          ),

          student

        );


        alert(
        "Student updated successfully!"
        );


        editId = null;


        const submitButton =
        document.querySelector(
        ".submit-btn"
        );


        if (
        submitButton
        ) {

          submitButton.textContent =
          "Add Student";

        }

      }


      studentForm.reset();


      await loadStudents();


    } catch(error) {

      console.error(error);


      alert(
      "Student save nahi hua."
      );

    }

  }
);

}


// Display students
function displayStudents(
studentList
) {

  if (
  !studentTable
  ) return;


  studentTable.innerHTML =
  "";


  if (
  studentList.length === 0
  ) {

    studentTable.innerHTML = `

    <tr>

    <td
    colspan="8"
    style="
    text-align:center;
    ">

    No student records found.

    </td>

    </tr>

    `;


    if (
    totalStudents
    ) {

      totalStudents.textContent =
      "0";

    }


    return;

  }


  studentList.forEach(

  function(
  student,
  index
  ) {


  studentTable.innerHTML += `

  <tr>

  <td>
  ${index + 1}
  </td>


  <td>
  ${student.name}
  </td>


  <td>
  ${student.roll}
  </td>


  <td>
  ${student.course}
  </td>


  <td>
  ${student.semester}
  </td>


  <td>
  ${student.email}
  </td>


  <td>
  ${student.phone}
  </td>


  <td>

  <button
  class="edit-btn"
  onclick="
  editStudent(
  '${student.id}'
  )">

  Edit

  </button>


  <button
  class="delete-btn"
  onclick="
  deleteStudent(
  '${student.id}'
  )">

  Delete

  </button>

  </td>

  </tr>

  `;

  }
  );


  if (
  totalStudents
  ) {

    totalStudents.textContent =
    students.length;

  }

}


// Search student
if (
searchInput
) {

searchInput.addEventListener(

"input",

function() {


const value =

searchInput
.value
.toLowerCase()
.trim();


const filteredStudents =

students.filter(

function(student) {


return (

student.name
.toLowerCase()
.includes(value)

||

student.roll
.toLowerCase()
.includes(value)

);


}

);


displayStudents(

filteredStudents

);


}

);

}


// Edit student
window.editStudent =

function(id) {


const student =

students.find(

function(item) {

return item.id === id;

}

);


if (
!student
) return;


document
.getElementById("name")
.value =

student.name;


document
.getElementById("roll")
.value =

student.roll;


document
.getElementById("course")
.value =

student.course;


document
.getElementById("semester")
.value =

student.semester;


document
.getElementById("email")
.value =

student.email;


document
.getElementById("phone")
.value =

student.phone;


editId = id;


const submitButton =

document.querySelector(

".submit-btn"

);


if (
submitButton
) {

submitButton.textContent =

"Update Student";

}


window.scrollTo({

top: 0,

behavior: "smooth"

});


};


// Delete student
window.deleteStudent =

async function(id) {


const answer =

confirm(

"Delete this student?"

);


if (
!answer
) return;


try {


await deleteDoc(

doc(

db,

"students",

id

)

);


alert(

"Student deleted!"

);


await loadStudents();


} catch(error) {


console.error(error);


alert(

"Student delete nahi hua."

);


}


};
document
.getElementById("searchStudent")
.addEventListener("input", function(){

let search =
this.value.toLowerCase();


let rows =
document.querySelectorAll("#studentTable tr");


rows.forEach(row => {

let data =
row.innerText.toLowerCase();


row.style.display =
data.includes(search) ? "" : "none";

});

});
window.editStudent = async function(id){

let name = prompt("Enter new name");

let roll = prompt("Enter new roll");

let course = prompt("Enter new course");


await updateDoc(
doc(db,"students",id),
{
name:name,
roll:roll,
course:course
}
);

alert("Updated");

loadStudents();

}