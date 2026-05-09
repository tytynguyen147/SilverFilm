document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('birth-month')) {
        setupDateOfBirth();
    }


    window.toggleForm = function() {
        const loginBox = document.querySelector('.login-box');
        const registerBox = document.querySelector('.register-box');


        loginBox.classList.toggle('hidden');
        registerBox.classList.toggle('hidden');
    };

    function toggleForm() {

        const lBox = document.getElementById("loginBox");
        const rBox = document.getElementById("registerBox");


        lBox.classList.toggle("hidden");
        rBox.classList.toggle("hidden");
    }


    document.getElementById("registerForm").addEventListener("submit", function(e) {
        e.preventDefault();
        alert("Sign in success, welcome to SilverFilm!");
        toggleForm();
    });

    const regForm = document.getElementById("registerForm");
    if (regForm) {
        regForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const email = document.getElementById("regEmail").value;
            const displayName = document.getElementById("DisplayName").value;
            const userName = document.getElementById("UserName").value;
            const pass = document.getElementById("regPass").value;

            const month = document.getElementById("birth-month").value;
            const day = document.getElementById("birth-day").value;
            const year = document.getElementById("birth-year").value;


            if (!month || !day || !year) {
                return;
            }


            localStorage.setItem("userEmail", email);
            localStorage.setItem("userPass", pass);
        });
    }

    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();

            const loginUser = document.getElementById("loginUser").value;
            const loginPass = document.getElementById("loginPass").value;

            const savedEmail = localStorage.getItem("userEmail");
            const savedPass = localStorage.getItem("userPass");

            if (loginUser === savedEmail && loginPass === savedPass) {

                window.location.href = "index.html";
            } else {
                alert("Email or Password is invalid");
            }
        });
    }
});

function setupDateOfBirth() {
    const monthSelect = document.getElementById('birth-month');
    const daySelect = document.getElementById('birth-day');
    const yearSelect = document.getElementById('birth-year');

    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    months.forEach((m, i) => { monthSelect.add(new Option(m, i + 1)); });
    for (let i = 2026; i >= 1920; i--) { yearSelect.add(new Option(i, i)); }

    monthSelect.addEventListener('change', () => {
        const m = parseInt(monthSelect.value);
        const y = parseInt(yearSelect.value) || 2026;
        daySelect.innerHTML = '<option value="" disabled selected>Day</option>';
        const days = new Date(y, m, 0).getDate();
        for (let i = 1; i <= days; i++) { daySelect.add(new Option(i, i)); }
    });
}