// Function to switch between sections with a smooth fade
function showSection(id) {
    const sections = document.querySelectorAll('section');
    
    // Fade out current section
    sections.forEach(s => {
        if (!s.classList.contains('hidden')) {
            s.style.opacity = '0';
            setTimeout(() => {
                s.classList.add('hidden');
                
                // Show and fade in next section
                const next = document.getElementById(id);
                next.classList.remove('hidden');
                next.style.opacity = '0';
                
                // Allow a tiny delay for the display change to register
                setTimeout(() => {
                    next.style.opacity = '1';
                    // If moving to dashboard, change body background
                    document.body.style.background = (id === 'dashboard-section') ? '#f8fafc' : '';
                }, 50);
            }, 300);
        }
    });
}

// 1. Handle Registration
document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.innerText = "Creating Account...";
    
    const user = {
        name: document.getElementById('reg-name').value,
        email: document.getElementById('reg-email').value,
        pass: document.getElementById('reg-pass').value
    };
    
    // Simulate server delay
    setTimeout(() => {
        localStorage.setItem('db_user', JSON.stringify(user));
        showSection('login-section');
        btn.innerText = "Sign Up";
    }, 1000);
});

// 2. Handle Login
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;
    
    const storedUser = JSON.parse(localStorage.getItem('db_user'));

    if (storedUser && email === storedUser.email && pass === storedUser.pass) {
        document.getElementById('welcome-msg').innerText = `Good Morning, ${storedUser.name}`;
        showSection('dashboard-section');
    } else {
        alert("Incorrect credentials.");
    }
});

// 3. Handle Logout
function logout() {
    showSection('login-section');
}

function togglePass(inputId) {
    const input = document.getElementById(inputId);
    const icon = event.target;
    
    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}