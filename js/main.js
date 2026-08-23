// ===== MAIN APPLICATION =====

document.addEventListener('DOMContentLoaded', function() {
    // Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Active Link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
    
    // Update User
    updateNavbar();
    
    // Logout Button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    // City Autocomplete - Enhanced
    document.querySelectorAll('input[type="text"]').forEach(input => {
        // Check if it's a city input (has placeholder with city keywords)
        const placeholder = (input.placeholder || '').toLowerCase();
        if (placeholder.includes('city') || placeholder.includes('station') || 
            placeholder.includes('from') || placeholder.includes('to')) {
            
            input.setAttribute('list', input.id + '-list');
            const datalist = document.createElement('datalist');
            datalist.id = input.id + '-list';
            input.parentNode.appendChild(datalist);
            
            input.addEventListener('input', function() {
                const value = this.value.trim();
                const suggestions = getCitySuggestions(value);
                const list = document.getElementById(this.id + '-list');
                list.innerHTML = '';
                suggestions.forEach(city => {
                    const option = document.createElement('option');
                    option.value = city;
                    list.appendChild(option);
                });
            });
        }
    });
    
    console.log('✅ Main loaded');
});

// Keyboard shortcut - 'H' for home
document.addEventListener('keydown', function(e) {
    if (e.key === 'h' && !e.ctrlKey && !e.altKey && !e.metaKey) {
        const input = document.activeElement;
        if (!input || (input.tagName !== 'INPUT' && input.tagName !== 'TEXTAREA')) {
            window.location.href = 'index.html';
        }
    }
});