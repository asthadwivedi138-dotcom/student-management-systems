import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getFirestore,
collection,
addDoc,
getDocs,
deleteDoc,
doc
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {

apiKey:
"AIzaSyDkygfbhCpImAXGfhbL3BFS-Sfq5LGAVs4",

authDomain:
"student-management-syste-4da9d.firebaseapp.com",

projectId:
"student-management-syste-4da9d",

storageBucket:
"student-management-syste-4da9d.firebasestorage.app",

messagingSenderId:
"599271954772",

appId:
"1:599271954772:web:2df549500497f8b5ae90c1",

measurementId:
"G-HX3GMPCV49"

};

/* Firebase Start */

const app =
initializeApp(firebaseConfig);

const db =
getFirestore(app);

/* Add Course */

const courseForm =
document.getElementById("courseForm");

courseForm.addEventListener(
"submit",

async function(event) {

event.preventDefault();

const courseName =
document.getElementById(
"courseName"
).value;

const courseCode =
document.getElementById(
"courseCode"
).value;

const courseDescription =
document.getElementById(
"courseDescription"
).value;

/* Save in Firebase */

await addDoc(

collection(
db,
"courses"
),

{

name:
courseName,

code:
courseCode,

description:
courseDescription

}

);

alert(
"Course added successfully!"
);

courseForm.reset();

loadCourses();

}

);

/* Show Courses */

async function loadCourses() {

const courseTable =
document.getElementById(
"courseTable"
);

courseTable.innerHTML =
"";

const snapshot =
await getDocs(

collection(
db,
"courses"
)

);

let number = 1;

snapshot.forEach(

function(courseDoc) {

const course =
courseDoc.data();

courseTable.innerHTML += `

<tr><td>
${number}
</td><td>
${course.name}
</td><td>
${course.code}
</td><td>
${course.description}
</td><td><button

class="delete-btn"

onclick="
deleteCourse(
'${courseDoc.id}'
)
">

Delete

</button></td></tr>`;

number++;

}

);

}

/* Delete Course */

window.deleteCourse =
async function(id) {

const confirmDelete =
confirm(

"Do you want to delete this course?"

);

if (
confirmDelete
) {

await deleteDoc(

doc(
db,
"courses",
id
)

);

alert(
"Course deleted!"
);

loadCourses();

}

};

/* Load when page opens */

loadCourses();