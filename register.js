document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll('a');
    links.forEach(link => {
        if (link.href.includes('login.html')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.href;
                document.body.style.transition = '0.3s';
                document.body.style.opacity = '0';
                document.body.style.transform = 'scale(0.98)';

                setTimeout(() => {
                    window.location.href = target;
                }, 300);
            });
        }
    });
    if (document.querySelector('.register-box')) {
        setupDateOfBirth();
    }

    function setupDateOfBirth() {
        const monthSelect = document.getElementById('birth-month');
        const daySelect = document.getElementById('birth-day');
        const yearSelect = document.getElementById('birth-year');

        const months = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];

        months.forEach((month, index) => {
            let opt = document.createElement('option');
            opt.value = index + 1;
            opt.innerHTML = month;
            monthSelect.appendChild(opt);
        });

        const currentYear = new Date().getFullYear();
        for (let i = currentYear; i >= currentYear - 100; i--) {
            let opt = document.createElement('option');
            opt.value = i;
            opt.innerHTML = i;
            yearSelect.appendChild(opt);
        }

        function populateDays() {
            daySelect.innerHTML = '<option value="">Day</option>';

            const month = parseInt(monthSelect.value);
            const year = parseInt(yearSelect.value);

            if (!month) return;

            const daysInMonth = new Date(year || 2026, month, 0).getDate();

            for (let i = 1; i <= daysInMonth; i++) {
                let opt = document.createElement('option');
                opt.value = i;
                opt.innerHTML = i;
                daySelect.appendChild(opt);
            }
        }
        monthSelect.addEventListener('change', populateDays);
        yearSelect.addEventListener('change', populateDays);

    }


    const form = document.getElementById("registerForm");

    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();

            const email = document.getElementById("regEmail").value;
            const displayName = document.getElementById("DisplayName").value;
            const username = document.getElementById("Username").value;
            const pass = document.getElementById("regPass").value;
            const year = document.getElementById("birth-year").value;
            const month = document.getElementById("birth-month").value;
            const day = document.getElementById("birth-day").value;

            console.log({ email, displayName, username, pass, day, month, year });

            if (!email || !displayName || !username || !pass || !month || !day || !year) {
                alert("Please fill in all the information!");
                return;
            }

            localStorage.setItem("userEmail", email);
            localStorage.setItem("userPass", pass);

            alert("Register combplete, welcome to silverFilm!.");
            window.location.href = "index.html";
        });
    }
});