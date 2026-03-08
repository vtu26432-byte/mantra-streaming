document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    if (!token || !user) {
        window.location.href = 'auth.html';
        return;
    }

    // UI Elements
    const welcomeMsg = document.getElementById('welcome-msg');
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const currentPlan = document.getElementById('currentPlan');
    const expiryInfo = document.getElementById('expiryInfo');
    const logoutBtn = document.getElementById('logoutBtn');
    const moviesGrid = document.getElementById('moviesGrid');
    const subPicker = document.getElementById('subscription-picker');
    const videoModal = document.getElementById('videoModal');
    const player = document.getElementById('player');
    const paymentModal = document.getElementById('paymentModal');

    // Populate user info
    welcomeMsg.textContent = `Welcome, ${user.name}`;
    userName.textContent = user.name;
    userEmail.textContent = user.email;
    currentPlan.textContent = user.subscription.plan;

    // Show Admin Portal link if admin
    if (user.role === 'admin') {
        const adminLink = document.createElement('a');
        adminLink.href = 'admin.html';
        adminLink.textContent = 'Admin Portal';
        adminLink.style.color = 'var(--secondary-blue)';
        document.querySelector('.dashboard-nav').prepend(adminLink);
    }

    if (user.subscription.plan !== 'None') {
        expiryInfo.style.display = 'block';
        document.getElementById('expiryDate').textContent = new Date(user.subscription.expiryDate).toLocaleDateString();
        document.getElementById('cancelSubBtn').style.display = 'block';
    } else {
        subPicker.style.display = 'block';
    }

    // Helper: Global subscribe function for button clicks
    window.subscribe = (plan, price) => {
        document.getElementById('selectedPlan').textContent = plan;
        document.getElementById('selectedPrice').textContent = `₹${price}`;
        paymentModal.style.display = 'flex';
        
        document.getElementById('confirmPayment').onclick = async () => {
            try {
                const res = await fetch(`${API_URL}/subscriptions/activate`, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ planType: plan, price, durationMonths: 1 })
                });
                if (res.ok) {
                    const data = await res.json();
                    alert('Subscription activated!');
                    // Update local storage and refresh
                    user.subscription = data.subscription;
                    localStorage.setItem('user', JSON.stringify(user));
                    location.reload();
                }
            } catch (err) {
                console.error(err);
                alert('Payment failed');
            }
        };
    };

    document.getElementById('cancelPayment').onclick = () => { paymentModal.style.display = 'none'; };

    // Fetch Content
    async function fetchContent() {
        try {
            const res = await fetch(`${API_URL}/content`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const content = await res.json();
                renderContent(content);
            } else {
                moviesGrid.innerHTML = `<p style="color: #666; grid-column: 1/-1;">Please subscribe to view content.</p>`;
            }
        } catch (err) {
            console.error(err);
        }
    }

    function renderContent(content) {
        moviesGrid.innerHTML = '';
        if (content.length === 0) {
            moviesGrid.innerHTML = '<p>No content available for your tier.</p>';
            return;
        }

        content.forEach(item => {
            const card = document.createElement('div');
            card.className = 'movie-card';
            card.innerHTML = `
                <span class="tier-badge">${item.requiredTier}</span>
                <img src="${item.thumbnail}" alt="${item.title}">
                <div class="movie-info">
                    <h4>${item.title}</h4>
                    <p style="font-size: 0.8rem; color: #888;">${item.category}</p>
                </div>
            `;
            card.onclick = () => playVideo(item);
            moviesGrid.appendChild(card);
        });
    }

    function playVideo(item) {
        console.log('Playing video:', item.title, 'URL:', item.videoUrl);
        document.getElementById('videoTitle').textContent = item.title;
        document.getElementById('videoDesc').textContent = item.description;
        
        const videoContainer = document.querySelector('#videoModal .video-wrapper') || document.getElementById('player').parentElement;
        
        // Clear previous player
        videoContainer.innerHTML = '';
        
        if (item.videoUrl.includes('youtube.com') || item.videoUrl.includes('youtu.be')) {
            // YouTube Embed
            let videoId = '';
            if (item.videoUrl.includes('v=')) {
                videoId = item.videoUrl.split('v=')[1].split('&')[0];
            } else {
                videoId = item.videoUrl.split('/').pop();
            }
            videoContainer.innerHTML = `<iframe width="100%" height="500" src="https://www.youtube.com/embed/${videoId}?autoplay=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius: 8px;"></iframe>`;
        } else {
            // Direct File (MP4)
            const videoElement = document.createElement('video');
            videoElement.id = 'player';
            videoElement.controls = true;
            videoElement.style.width = '100%';
            videoElement.style.borderRadius = '8px';
            videoElement.innerHTML = `<source src="${item.videoUrl}" type="video/mp4">Your browser does not support the video tag.`;
            videoContainer.appendChild(videoElement);
            videoElement.load();
            videoElement.play().catch(err => {
                console.error('Error playing video:', err);
                videoElement.muted = true;
                videoElement.play();
            });
        }

        videoModal.style.display = 'flex';
    }

    document.getElementById('closeVideo').onclick = () => {
        videoModal.style.display = 'none';
        const videoContainer = document.querySelector('#videoModal .video-wrapper') || document.getElementById('player').parentElement;
        videoContainer.innerHTML = ''; // Stop playback
    };

    logoutBtn.onclick = () => {
        localStorage.clear();
        window.location.href = 'index.html';
    };

    fetchContent();
});
