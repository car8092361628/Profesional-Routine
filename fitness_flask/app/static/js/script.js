// script.js - Funcionalidad JavaScript para la app de fitness

document.addEventListener('DOMContentLoaded', function() {
    // Verificar estado de login
    checkLoginStatus();

    // Login simulado con redes sociales
    document.querySelectorAll('#login-google, #login-facebook, #login-twitter, #login-github').forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.id.split('-')[1];
            simulateLogin(provider);
        });
    });

    // Logout
    document.getElementById('logout-btn')?.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('fitness_user');
        checkLoginStatus();
        window.location.href = '/';
    });

    // Cargar progreso desde JSON del servidor
    loadProgresoFromServer();

    // Marcar ejercicio como completado
    document.querySelectorAll('.marcar-completado').forEach(btn => {
        btn.addEventListener('click', function() {
            const ejercicio = this.getAttribute('data-ejercicio');
            progreso[ejercicio] = true;
            saveProgresoToServer();
            this.disabled = true;
            this.textContent = 'Completado';
            this.classList.remove('btn-success');
            this.classList.add('btn-secondary');
            
            // Actualizar barra de progreso
            const progressBar = this.nextElementSibling.querySelector('.progress-bar');
            progressBar.style.width = '100%';
        });
    });

let progreso = {}; // Ahora global, cargado desde servidor

function loadProgresoFromServer() {
    fetch('/api/obtener_progreso')
        .then(response => response.json())
        .then(data => {
            progreso = data.progreso || {};
        })
        .catch(error => console.error('Error cargando progreso:', error));
}

function saveProgresoToServer() {
    fetch('/api/guardar_progreso', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ progreso: progreso }),
    })
    .then(response => response.json())
    .then(data => {
        if (!data.success) {
            console.error('Error guardando progreso');
        }
    })
    .catch(error => console.error('Error guardando progreso:', error));
}

    document.getElementById('iniciar-rutina')?.addEventListener('click', function() {
        // Calcular tiempo total de la rutina (suma de tiempos o estimado)
        const ejercicios = document.querySelectorAll('#ejercicios .list-group-item');
        tiempoRestante = ejercicios.length * 60; // 1 min por ejercicio, ajustable
        temporizadorDiv.style.display = 'block';
        iniciarTemporizador();
    });

    function iniciarTemporizador() {
        temporizadorInterval = setInterval(() => {
            tiempoSpan.textContent = tiempoRestante;
            tiempoRestante--;
            if (tiempoRestante < 0) {
                clearInterval(temporizadorInterval);
                alert('¡Rutina completada!');
            }
        }, 1000);
    }

    pausarBtn?.addEventListener('click', function() {
        clearInterval(temporizadorInterval);
        this.textContent = this.textContent === 'Pausar' ? 'Reanudar' : 'Pausar';
        if (this.textContent === 'Pausar') {
            iniciarTemporizador();
        }
    });

    reiniciarBtn?.addEventListener('click', function() {
        clearInterval(temporizadorInterval);
        tiempoRestante = document.querySelectorAll('#ejercicios .list-group-item').length * 60;
        tiempoSpan.textContent = tiempoRestante;
        pausarBtn.textContent = 'Pausar';
    });
});

function simulateLogin(provider) {
    // Simular login exitoso
    const user = {
        provider: provider,
        name: `Usuario ${provider.charAt(0).toUpperCase() + provider.slice(1)}`,
        email: `user@${provider}.com`,
        loggedIn: true
    };
    localStorage.setItem('fitness_user', JSON.stringify(user));
    alert(`Login exitoso con ${provider.charAt(0).toUpperCase() + provider.slice(1)}!`);
    window.location.href = '/';
}

function checkLoginStatus() {
    const user = JSON.parse(localStorage.getItem('fitness_user') || 'null');
    const loginNav = document.getElementById('login-nav');
    const logoutNav = document.getElementById('logout-nav');
    
    if (user && user.loggedIn) {
        loginNav.classList.add('d-none');
        logoutNav.classList.remove('d-none');
    } else {
        loginNav.classList.remove('d-none');
        logoutNav.classList.add('d-none');
    }
}