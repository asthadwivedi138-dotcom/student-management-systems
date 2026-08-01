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

    apiKey: "AIzaSyDkygfbhCpImAXGfhbL3BFS-Sfq5LGAVs",

    authDomain: "student-management-syste-4da9d.firebaseapp.com",

    projectId: "student-management-syste-4da9d",

    storageBucket: "student-management-syste-4da9d.firebasestorage.app",

    messagingSenderId: "599271954772",

    appId: "1:599271954772:web:2df549500497f8b5ae90c1",

    measurementId: "G-HX3GMPCV49"
};


const app = initializeApp(firebaseConfig);

const db = getFirestore(app);



const feesForm = document.getElementById("feesForm");


feesForm.addEventListener(
"submit",
async (e)=>{

e.preventDefault();


await addDoc(
collection(db,"fees"),
{

studentName:
document.getElementById("studentName").value,

roll:
document.getElementById("rollNumber").value,

course:
document.getElementById("course").value,

totalFees:
document.getElementById("totalFees").value,

paidFees:
document.getElementById("paidFees").value,

status:
document.getElementById("status").value

}

);


alert("Fees Added Successfully");


feesForm.reset();


loadFees();

});





async function loadFees(){

const table =
document.getElementById("feesTable");


table.innerHTML="";


const snapshot =
await getDocs(
collection(db,"fees")
);


let count = 1;


snapshot.forEach((data)=>{


let fee =
data.data();


table.innerHTML += `

<tr>

<td>${count}</td>

<td>${fee.studentName}</td>

<td>${fee.roll}</td>

<td>${fee.course}</td>

<td>₹${fee.totalFees}</td>

<td>₹${fee.paidFees}</td>

<td>${fee.status}</td>


<td>

<button 
class="delete-btn"
onclick="deleteFee('${data.id}')">

Delete

</button>

</td>


</tr>

`;


count++;


});


}




window.deleteFee = async function(id){

await deleteDoc(
doc(db,"fees",id)
);


alert("Fees Deleted");


loadFees();

}



loadFees();