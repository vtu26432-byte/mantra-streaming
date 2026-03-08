document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    const nav = document.querySelector('nav');

    if (token && user && nav) {
        // Clear auth links and show Dashboard/Admin
        nav.innerHTML = '<a href="index.html">Home</a>';
        
        const dashLink = document.createElement('a');
        dashLink.href = 'dashboard.html';
        dashLink.textContent = 'Dashboard';
        nav.appendChild(dashLink);

        if (user.role === 'admin') {
            const adminLink = document.createElement('a');
            adminLink.href = 'admin.html';
            adminLink.textContent = 'Admin Portal';
            adminLink.style.color = 'var(--secondary-blue)';
            nav.appendChild(adminLink);
        }

        const logoutLink = document.createElement('a');
        logoutLink.href = '#';
        logoutLink.textContent = 'Logout';
        logoutLink.onclick = (e) => {
            e.preventDefault();
            localStorage.clear();
            window.location.reload();
        };
        nav.appendChild(logoutLink);
    }
});
