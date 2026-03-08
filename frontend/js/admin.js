document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    if (!token || !user || user.role !== 'admin') {
        alert('Admin access only');
        window.location.href = 'dashboard.html';
        return;
    }

    const totalUsers = document.getElementById('totalUsers');
    const activeSubs = document.getElementById('activeSubs');
    const totalRevenue = document.getElementById('totalRevenue');
    const contentList = document.getElementById('contentList');
    const contentModal = document.getElementById('contentModal');
    const contentForm = document.getElementById('contentForm');

    // Fetch Stats
    async function fetchStats() {
        try {
            const res = await fetch(`${API_URL}/admin/stats`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            totalUsers.textContent = data.totalUsers;
            activeSubs.textContent = data.activeSubscribers;
            totalRevenue.textContent = data.revenue;
        } catch (err) { console.error(err); }
    }

    // Fetch Content (Admin version)
    async function fetchAllContent() {
        try {
            // We'll reuse the content route but for admin we might want all
            const res = await fetch(`${API_URL}/content`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const content = await res.json();
            renderAdminContent(content);
        } catch (err) { console.error(err); }
    }

    function renderAdminContent(content) {
        contentList.innerHTML = '';
        content.forEach(item => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="padding: 1rem;">${item.title}</td>
                <td style="padding: 1rem;">${item.requiredTier}</td>
                <td style="padding: 1rem;">${item.category}</td>
                <td style="padding: 1rem;">
                    <button class="btn-primary" style="padding: 0.3rem 0.6rem; font-size: 0.7rem;" onclick="editContent('${item.id}')">Edit</button>
                    <button class="btn-auth" style="padding: 0.3rem 0.6rem; font-size: 0.7rem; background: #444;" onclick="deleteContent('${item.id}')">Delete</button>
                </td>
            `;
            contentList.appendChild(tr);
        });
    }

    document.getElementById('addContentBtn').onclick = () => {
        document.getElementById('modalTitle').textContent = 'Add Content';
        contentForm.reset();
        document.getElementById('contentId').value = '';
        contentModal.style.display = 'flex';
    };

    document.getElementById('closeModal').onclick = () => { contentModal.style.display = 'none'; };

    contentForm.onsubmit = async (e) => {
        e.preventDefault();
        const id = document.getElementById('contentId').value;
        const body = {
            title: document.getElementById('addTitle').value,
            description: document.getElementById('addDesc').value,
            thumbnail: document.getElementById('addThumb').value,
            videoUrl: document.getElementById('addVideo').value,
            requiredTier: document.getElementById('addTier').value
        };

        const method = id ? 'PUT' : 'POST';
        const url = id ? `${API_URL}/admin/content/${id}` : `${API_URL}/content/add`;

        try {
            const res = await fetch(url, {
                method,
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(body)
            });
            if (res.ok) {
                alert('Success!');
                contentModal.style.display = 'none';
                fetchAllContent();
                fetchStats();
            }
        } catch (err) { console.error(err); }
    };

    window.deleteContent = async (id) => {
        if (!confirm('Are you sure?')) return;
        try {
            const res = await fetch(`${API_URL}/admin/content/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                fetchAllContent();
                fetchStats();
            }
        } catch (err) { console.error(err); }
    };

    document.getElementById('logoutBtn').onclick = () => {
        localStorage.clear();
        window.location.href = 'index.html';
    };

    fetchStats();
    fetchAllContent();
});
