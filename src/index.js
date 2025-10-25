// Import the functions you need from the SDKs you need
// Import Firebase SDKs (modules)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCaPDEv4YQwM6GHYBUQkTbOctyRl5bnLNY",
  authDomain: "admission-form-dff7a.firebaseapp.com",
  projectId: "admission-form-dff7a",
  databaseURL: "https://admission-form-dff7a-default-rtdb.firebaseio.com",
  storageBucket: "admission-form-dff7a.appspot.com",
  messagingSenderId: "148096388518",
  appId: "1:148096388518:web:f707cfc8e012b326fa9367",
  measurementId: "G-HMW8S7DXCE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// ====== Form Handling ======
const form = document.getElementById("admissionform");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Collect all form values
  const name = document.getElementById("name").value.trim();
  const fathername = document.getElementById("fathername").value.trim();
  const cnic = document.getElementById("cnic").value.trim();
  const phone = document.getElementById("phonenumber").value.trim();
  const address = document.getElementById("address").value.trim();
  const email = document.getElementById("email").value.trim();
  const birthdate = document.getElementById("birthdate").value;
  const course = document.getElementById("courses").value;

  // Get gender
  let gender = "";
  const radios = document.querySelectorAll(".radiogroup input[type='radio']");
  radios.forEach((r) => {
    if (r.checked) gender = r.value;
  });

  if (!name || !cnic || !email) {
    alert("Please fill all required fields!");
    return;
  }

  // Save data in Firebase
  set(ref(db, "admissions/" + cnic), {
    name,
    fathername,
    cnic,
    gender,
    phone,
    address,
    email,
    birthdate,
    course
  })
    .then(() => {
      alert("🎉 Admission Submitted Successfully!");
      form.reset();
    })
    .catch((error) => {
      console.error("Error:", error);
      alert("❌ Failed to submit: " + error.message);
    });
});