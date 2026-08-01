import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.17.0/firebase-app.js";

import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  query,
  orderBy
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
const attendanceForm =
document.getElementById("attendanceForm");

const attendanceDate =
document.getElementById("attendanceDate");

const studentSelect =
document.getElementById("studentSelect");

const attendanceTable =
document.getElementById("attendanceTable");

const attendanceSearch =
document.getElementById("attendanceSearch");

const logoutBtn =
document.getElementById("logoutBtn");


// Data arrays
let students = [];

let attendanceRecords = [];


// Set today's date
const today =
new Date()
.toISOString()
.split("T")[0];

attendanceDate.value = today;


// Login protection
onAuthStateChanged(
auth,
function(user) {

  if (!user) {

    window.location.href =
    "login.html";

  } else {

    loadStudents();

    loadAttendance();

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

    window.location.href =
    "login.html";

  } catch (error) {

    console.error(error);

    alert("Logout failed.");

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


studentSelect.innerHTML =

`<option value="">
Select a student
</option>`;


snapshot.forEach(
function(item) {

const student = {

id: item.id,

...item.data()

};


students.push(
student
);


studentSelect.innerHTML +=

`

<option value="${student.id}">

${student.name}
- ${student.roll}

</option>

`;

}
);


} catch (error) {

console.error(error);

alert(
"Students load nahi hue."
);

}

}


// Load attendance
async function loadAttendance() {

try {

const attendanceQuery =

query(

collection(
db,
"attendance"
),

orderBy(
"createdAt",
"desc"
)

);


const snapshot =

await getDocs(
attendanceQuery
);


attendanceRecords = [];


snapshot.forEach(
function(item) {

attendanceRecords.push({

id: item.id,

...item.data()

});

}
);


displayAttendance(
attendanceRecords
);


} catch (error) {

console.error(error);


// If index/query error occurs,
// load without ordering

try {

const snapshot =

await getDocs(

collection(
db,
"attendance"
)

);


attendanceRecords = [];


snapshot.forEach(
function(item) {

attendanceRecords.push({

id: item.id,

...item.data()

});

}
);


displayAttendance(
attendanceRecords
);


} catch (secondError) {

console.error(
secondError
);

alert(
"Attendance data load nahi hua."
);

}

}

}


// Save attendance
attendanceForm.addEventListener(
"submit",
async function(event) {

event.preventDefault();


const studentId =

studentSelect.value;


const selectedStudent =

students.find(

function(student) {

return (
student.id ===
studentId
);

}

);


const selectedStatus =

document.querySelector(

'input[name="status"]:checked'

).value;


if (
!selectedStudent
) {

alert(
"Please select a student."
);

return;

}


const attendanceData = {

studentId:
selectedStudent.id,

name:
selectedStudent.name,

roll:
selectedStudent.roll,

date:
attendanceDate.value,

status:
selectedStatus,

createdAt:
Date.now()

};


try {

await addDoc(

collection(
db,
"attendance"
),

attendanceData

);


alert(
"Attendance saved successfully! 🎉"
);


attendanceForm.reset();


attendanceDate.value =
today;


await loadAttendance();


} catch (error) {

console.error(error);

alert(
"Attendance save nahi hua."
);

}

}
);


// Display attendance
function displayAttendance(
records
) {

attendanceTable.innerHTML =
"";


if (
records.length === 0
) {

attendanceTable.innerHTML =

`

<tr>

<td
colspan="6"
style="
text-align:center;
">

No attendance records found.

</td>

</tr>

`;

return;

}


records.forEach(

function(
record,
index
) {


const statusClass =

record.status ===
"Present"

?

"present-text"

:

"absent-text";


attendanceTable.innerHTML +=

`

<tr>

<td>
${index + 1}
</td>


<td>
${record.name}
</td>


<td>
${record.roll}
</td>


<td>
${record.date}
</td>


<td
class="${statusClass}">

${record.status}

</td>


<td>

<button
class="delete-btn"
onclick="
deleteAttendance(
'${record.id}'
)">

Delete

</button>

</td>

</tr>

`;

}
);

}


// Search attendance
attendanceSearch.addEventListener(
"input",
function() {

const value =

attendanceSearch
.value
.toLowerCase()
.trim();


const filteredRecords =

attendanceRecords.filter(

function(record) {

return (

record.name
.toLowerCase()
.includes(value)

||

record.roll
.toLowerCase()
.includes(value)

);

}

);


displayAttendance(
filteredRecords
);

}
);


// Delete attendance
window.deleteAttendance =

async function(id) {

const answer =

confirm(

"Delete this attendance record?"

);


if (
!answer
) return;


try {

await deleteDoc(

doc(
db,
"attendance",
id
)

);


alert(
"Attendance deleted!"
);


await loadAttendance();


} catch (error) {

console.error(error);

alert(
"Attendance delete nahi hua."
);

}

};