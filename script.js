const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');
const loginBtn = document.getElementById('loginBtn');
const username = document.getElementById("username");
const password = document.getElementById("password");
const msg = document.getElementById("msg");

loginBtn.addEventListener('click', handleLogin);
password.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleLogin();
});

function handleLogin() {
    const user = username.value.trim();
    
    if (user === "") {
        msg.style.color = "#ef4444";
        msg.innerText = "Please enter your name";
        return;
    }

    // Accept any username and password
    msg.style.color = "#22c55e";
    msg.innerText = `Welcome ${user}! Scroll down to explore.`;
    
    // Store username for session
    localStorage.setItem('currentUser', user);
    
    setTimeout(() => {
        document.getElementById("study").scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

// Highlight active section in navbar
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Auto-fill if user already logged in
window.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        username.value = savedUser;
        msg.style.color = "#38bdf8";
        msg.innerText = `Welcome back, ${savedUser}!`;
    }
});