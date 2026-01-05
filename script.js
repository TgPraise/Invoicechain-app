function connectWallet() {
    const btn = document.getElementById('connectBtn');
    const status = document.getElementById('walletStatus');
    const walletId = document.getElementById('walletId');

    btn.textContent = 'Connecting...';
    btn.disabled = true;

    // Simulate wallet connection
    setTimeout(() => {
        // Generate mock Algorand address
        const mockAddress = generateAlgorandAddress();

        // Store wallet info
        localStorage.setItem('walletConnected', 'true');
        localStorage.setItem('walletAddress', mockAddress);
        localStorage.setItem('userId', 'USER-' + Date.now());

        walletId.textContent = mockAddress;
        status.classList.add('active');
        btn.style.display = 'none';
    }, 1500);
}

function generateAlgorandAddress() {
    // Generate a mock Algorand address (58 characters)
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    let address = '';
    for (let i = 0; i < 58; i++) {
        address += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return address;
}

function goToDashboard() {
    window.location.href = 'dashboard.html';
}

// Check if already connected
window.onload = function () {
    if (localStorage.getItem('walletConnected') === 'true') {
        const status = document.getElementById('walletStatus');
        const walletId = document.getElementById('walletId');
        const btn = document.getElementById('connectBtn');

        walletId.textContent = localStorage.getItem('walletAddress');
        status.classList.add('active');
        btn.style.display = 'none';
    }
};