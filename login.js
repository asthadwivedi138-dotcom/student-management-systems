import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.17.0/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    onAuthStateChanged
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
const auth = getAuth(app);


// HTML elements
const loginForm =
    document.getElementById("loginForm");

const loginEmail =
    document.getElementById("loginEmail");

const loginPassword =
    document.getElementById("loginPassword");

const loginMessage =
    document.getElementById("loginMessage");

const showPassword =
    document.getElementById("showPassword");


// Show / Hide Password
showPassword.addEventListener(
    "click",
    function () {

        if (
            loginPassword.type ===
            "password"
        ) {

            loginPassword.type =
                "text";

            showPassword.textContent =
                "🙈";

        } else {

            loginPassword.type =
                "password";

            showPassword.textContent =
                "👁️";

        }

    }
);


// Login
loginForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        const email =
            loginEmail.value.trim();

        const password =
            loginPassword.value;


        loginMessage.textContent =
            "Logging in...";


        try {

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );


            loginMessage.textContent =
                "Login successful! 🎉";


            setTimeout(
                function () {

                    window.location.href =
                        "index.html";

                },
                800
            );


        } catch (error) {

            console.error(error);


            if (
                error.code ===
                "auth/invalid-credential"
            ) {

                loginMessage.textContent =
                    "Incorrect email or password.";

            } else {

                loginMessage.textContent =
                    "Login failed. Please try again.";

            }

        }

    }
);


// If already logged in
onAuthStateChanged(
    auth,
    function (user) {

        if (user) {

            console.log(
                "User is logged in:",
                user.email
            );

        }

    }
);