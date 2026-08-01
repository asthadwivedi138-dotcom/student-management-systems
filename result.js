import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getFirestore,
collection,
getDocs,
addDoc
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase Configuration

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

// Initialize Firebase

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

// HTML Elements

const resultForm =
document.getElementById("resultForm");

const resultStudent =
document.getElementById("resultStudent");

const resultTable =
document.getElementById("resultTable");

// Load Students

async function loadStudents() {

try {

    const snapshot =
    await getDocs(
        collection(db, "students")
    );


    resultStudent.innerHTML = `

    <option value="">
    Select a student
    </option>

    `;


    snapshot.forEach(
    (studentDoc) => {

        const data =
        studentDoc.data();


        resultStudent.innerHTML += `

        <option value="${studentDoc.id}">

        ${data.name}

        </option>

        `;

    });

}

catch (error) {

    console.error(error);

    alert(
    "Students load nahi hue"
    );

}

}

// Save Result

resultForm.addEventListener(
"submit",
async (event) => {

event.preventDefault();


try {

    const maximumMarks =
    Number(
    document
    .getElementById(
    "maximumMarks"
    ).value
    );


    const obtainedMarks =
    Number(
    document
    .getElementById(
    "obtainedMarks"
    ).value
    );


    if (
    obtainedMarks >
    maximumMarks
    ) {

        alert(
        "Obtained marks maximum marks se zyada nahi ho sakte"
        );

        return;

    }


    const percentage =
    (
    obtainedMarks /
    maximumMarks
    ) * 100;


    let grade;


    if (
    percentage >= 90
    ) {

        grade = "A+";

    }

    else if (
    percentage >= 75
    ) {

        grade = "A";

    }

    else if (
    percentage >= 60
    ) {

        grade = "B";

    }

    else if (
    percentage >= 40
    ) {

        grade = "C";

    }

    else {

        grade = "F";

    }


    const status =
    percentage >= 40
    ? "Pass"
    : "Fail";


    await addDoc(
    collection(
    db,
    "results"
    ),
    {

        student:
        resultStudent
        .options[
        resultStudent
        .selectedIndex
        ].text,


        studentId:
        resultStudent.value,


        subject:
        document
        .getElementById(
        "subject"
        ).value,


        maximumMarks:
        maximumMarks,


        obtainedMarks:
        obtainedMarks,


        percentage:
        percentage.toFixed(2),


        grade:
        grade,


        status:
        status

    }
    );


    alert(
    "Result Saved Successfully"
    );


    resultForm.reset();


    loadResults();

}

catch (error) {

    console.error(error);

    alert(
    "Result save nahi hua"
    );

}

}
);

// Show Results

async function loadResults() {

try {

    const snapshot =
    await getDocs(
        collection(
        db,
        "results"
        )
    );


    resultTable.innerHTML = "";


    let count = 1;


    snapshot.forEach(
    (resultDoc) => {


        const data =
        resultDoc.data();


        resultTable.innerHTML += `

        <tr>

            <td>
            ${count++}
            </td>

            <td>
            ${data.student}
            </td>

            <td>
            ${data.subject}
            </td>

            <td>
            ${data.obtainedMarks}/${data.maximumMarks}
            </td>

            <td>
            ${data.percentage}%
            </td>

            <td>
            ${data.grade}
            </td>

            <td>
            ${data.status}
            </td>

        </tr>

        `;

    });


    if (
    snapshot.size === 0
    ) {

        resultTable.innerHTML = `

        <tr>

            <td colspan="7">

            No result records found.

            </td>

        </tr>

        `;

    }

}

catch (error) {

    console.error(error);

}

}

// Start

loadStudents();

loadResults();