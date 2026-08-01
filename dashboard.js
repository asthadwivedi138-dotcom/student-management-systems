
import { 
    getAuth,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


const auth = getAuth();


onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "login.html";

    }

});import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getFirestore,
collection,
getDocs
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase Configuration

const firebaseConfig = {

apiKey: "AIzaSyDkygfbhCpImAXGfhbL3BFS-Sfq5LGAVs4",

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

// Initialize Firebase

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

// Load Dashboard

async function loadDashboard() {

try {

    // Students

    const studentsSnapshot =
    await getDocs(
        collection(db, "students")
    );

    document
    .getElementById("totalStudents")
    .innerText =
    studentsSnapshot.size;



    // Attendance

    const attendanceSnapshot =
    await getDocs(
        collection(db, "attendance")
    );

    document
    .getElementById("totalAttendance")
    .innerText =
    attendanceSnapshot.size;



    // Results

    const resultsSnapshot =
    await getDocs(
        collection(db, "results")
    );

    document
    .getElementById("totalResults")
    .innerText =
    resultsSnapshot.size;

async function loadCourseCount(){

    const courseSnapshot = await getDocs(
        collection(db, "courses")
    );

    document.getElementById("totalCourses").innerText =
    courseSnapshot.size;

}

loadCourseCount();

    // Fees

    const feesSnapshot =
    await getDocs(
        collection(db, "fees")
    );

    document
    .getElementById("totalFees")
    .innerText =
    feesSnapshot.size;



    // Recent Students

    const recentStudents =
    document.getElementById(
        "recentStudents"
    );


    recentStudents.innerHTML = "";


    let count = 1;


    studentsSnapshot.forEach(
    (studentDoc) => {


        const data =
        studentDoc.data();


        recentStudents.innerHTML += `

        <tr>

            <td>${count++}</td>

            <td>
            ${data.name || "-"}
            </td>

            <td>
            ${data.roll || "-"}
            </td>

            <td>
            ${data.email || "-"}
            </td>

            <td>
            ${data.course || "-"}
            </td>

        </tr>

        `;

    });


    if (
    studentsSnapshot.size === 0
    ) {

        recentStudents.innerHTML = `

        <tr>

            <td colspan="5">

            No students found.

            </td>

        </tr>

        `;

    }


} catch (error) {

    console.error(error);

}

}

loadDashboard();