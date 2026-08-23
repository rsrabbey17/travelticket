// ===== UTILITY FUNCTIONS =====

function formatCurrency(amount) {
    return '৳' + Number(amount).toLocaleString('en-US');
}

function generateBookingId(prefix = 'TKT') {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
    const clean = phone.replace(/[\s\-]/g, '');
    return /^01[3-9]\d{8}$/.test(clean);
}

function validateName(name) {
    return name && name.trim().length >= 2 && /^[a-zA-Z\s.]+$/.test(name.trim());
}

function validatePassword(password) {
    return password && password.length >= 8;
}

// Local Storage - Bookings
function saveBooking(booking) {
    let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const newBooking = {
        ...booking,
        bookingId: booking.bookingId || generateBookingId(),
        bookingDate: new Date().toISOString()
    };
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    return bookings;
}

function getBookings() {
    return JSON.parse(localStorage.getItem('bookings') || '[]');
}

function getBookingById(bookingId) {
    const bookings = getBookings();
    return bookings.find(b => b.bookingId === bookingId) || null;
}

function deleteBooking(bookingId) {
    let bookings = getBookings();
    bookings = bookings.filter(b => b.bookingId !== bookingId);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    return bookings;
}

function clearBookings() {
    localStorage.removeItem('bookings');
}

// User Management
function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

function getUserByIdentifier(identifier) {
    const users = getUsers();
    return users.find(u => u.email === identifier || u.phone === identifier) || null;
}

function createUser(userData) {
    const users = getUsers();
    const newUser = {
        id: generateBookingId('USR'),
        ...userData,
        createdAt: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
}

function userExists(email, phone) {
    const users = getUsers();
    return users.some(u => u.email === email || u.phone === phone);
}

// Session
function setSession(user, remember = false) {
    const session = {
        userId: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        loginTime: new Date().toISOString()
    };
    if (remember) {
        localStorage.setItem('session', JSON.stringify(session));
    } else {
        sessionStorage.setItem('session', JSON.stringify(session));
    }
}

function getSession() {
    const session = localStorage.getItem('session') || sessionStorage.getItem('session');
    return session ? JSON.parse(session) : null;
}

function clearSession() {
    localStorage.removeItem('session');
    sessionStorage.removeItem('session');
}

function getCurrentUser() {
    const session = getSession();
    if (!session) return null;
    const users = getUsers();
    return users.find(u => u.id === session.userId) || null;
}

function getBookingStats() {
    const bookings = getBookings();
    return {
        total: bookings.length,
        air: bookings.filter(b => b.type === 'air').length,
        bus: bookings.filter(b => b.type === 'bus').length,
        train: bookings.filter(b => b.type === 'train').length,
        totalSpent: bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0)
    };
}

// Alert
function showAlert(message, type = 'info', duration = 5000) {
    const existing = document.querySelectorAll('.custom-alert');
    existing.forEach(el => el.remove());
    
    const colors = {
        success: '#10b981', error: '#ef4444', info: '#3b82f6', warning: '#f59e0b'
    };
    const icons = {
        success: 'fa-check-circle', error: 'fa-exclamation-circle', 
        info: 'fa-info-circle', warning: 'fa-exclamation-triangle'
    };
    
    const alertDiv = document.createElement('div');
    alertDiv.className = 'custom-alert';
    alertDiv.style.cssText = `
        position: fixed; top: 20px; right: 20px; padding: 1rem 1.5rem;
        background: white; border-left: 4px solid ${colors[type]};
        border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
        display: flex; align-items: center; gap: 0.8rem; z-index: 9999;
        max-width: 450px; font-family: 'Inter', sans-serif; font-size: 14px;
        animation: slideInRight 0.3s ease;
    `;
    
    alertDiv.innerHTML = `
        <i class="fas ${icons[type]}" style="color: ${colors[type]}; font-size: 1.2rem;"></i>
        <span style="flex: 1; color: #1f2937;">${message}</span>
        <button onclick="this.parentElement.remove()" style="background:none;border:none;cursor:pointer;color:#9ca3af;font-size:1.2rem;">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(alertDiv);
    
    if (duration > 0) {
        setTimeout(() => {
            if (alertDiv.parentElement) {
                alertDiv.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => alertDiv.remove(), 300);
            }
        }, duration);
    }
}

// Bangladesh Cities
const BANGLADESH_CITIES = [
    'Dhaka', 'Chittagong', 'Rajshahi', 'Khulna', 'Sylhet', 'Barishal', 'Rangpur', 'Mymensingh',
    'Comilla', 'Narayanganj', 'Gazipur', 'Narsingdi', 'Tangail', 'Kishoreganj', 'Manikganj',
    'Munshiganj', 'Faridpur', 'Madaripur', 'Shariatpur', 'Gopalganj', 'Jamalpur', 'Netrokona',
    'Sherpur', 'Bogra', 'Pabna', 'Sirajganj', 'Natore', 'Chapainawabganj', 'Kushtia', 'Jessore',
    'Jhenaidah', 'Magura', 'Narail', 'Bagerhat', 'Satkhira', 'Patuakhali', 'Barguna', 'Pirojpur',
    'Jhalokati', 'Bhola', 'Noakhali', 'Feni', 'Lakshmipur', 'Chandpur', 'Brahmanbaria',
    'Habiganj', 'Moulvibazar', 'Sunamganj', 'Thakurgaon', 'Panchagarh', 'Dinajpur',
    'Nilphamari', 'Lalmonirhat', 'Kurigram', 'Gaibandha', 'Joypurhat', 'Naogaon'
];

function getCitySuggestions(input) {
    if (!input || input.length < 1) return [];
    const term = input.toLowerCase().trim();
    return BANGLADESH_CITIES.filter(city => 
        city.toLowerCase().startsWith(term)
    ).slice(0, 10);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Export to global
window.formatCurrency = formatCurrency;
window.generateBookingId = generateBookingId;
window.validateEmail = validateEmail;
window.validatePhone = validatePhone;
window.validateName = validateName;
window.validatePassword = validatePassword;
window.saveBooking = saveBooking;
window.getBookings = getBookings;
window.getBookingById = getBookingById;
window.deleteBooking = deleteBooking;
window.clearBookings = clearBookings;
window.getUsers = getUsers;
window.getUserByIdentifier = getUserByIdentifier;
window.createUser = createUser;
window.userExists = userExists;
window.setSession = setSession;
window.getSession = getSession;
window.clearSession = clearSession;
window.getCurrentUser = getCurrentUser;
window.getBookingStats = getBookingStats;
window.showAlert = showAlert;
window.BANGLADESH_CITIES = BANGLADESH_CITIES;
window.getCitySuggestions = getCitySuggestions;

console.log('✅ Utils loaded');