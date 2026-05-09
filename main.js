const navItems = document.querySelectorAll('.sidebar-item');
const body = document.body;

navItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        body.classList.add('bg-black-active');
    });

    item.addEventListener('mouseleave', () => {
        body.classList.remove('bg-black-active');
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const authArea = document.getElementById('user-auth-area');
    const savedEmail = localStorage.getItem("userEmail");

    if (savedEmail && authArea) {
        // Lấy tên người dùng từ email (ví dụ: abc@gmail.com -> abc)
        const username = savedEmail.split('@')[0];

        // Ghi đè toàn bộ nội dung của authArea
        authArea.innerHTML = `
            <div class="user-profile-wrapper">
                <img src="pic/images.png" alt="Avatar" class="nav-avatar" id="avatarBtn">
                
                <div class="user-dropdown" id="userMenu">
                    <div class="dropdown-header">
                        <span>User ID: <strong>${username}</strong></span>
                    </div>
                    <hr>
                    <a href="#"><i class="fa fa-user"></i> Profile</a>
                    <a href="#"><i class="fa fa-gear"></i> Settings</a>
                    <button onclick="logout()" class="btn-logout">
                        <i class="fa fa-sign-out"></i> Log Out
                    </button>
                </div>
            </div>
        `;
    }
});

function logout() {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userPass");
    window.location.reload();
}