// 1. Configuración del cliente de Supabase
const SUPABASE_URL = 'https://gprqrgwbklgnslwbiyme.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdwcnFyZ3dia2xnbnNsd2JpeW1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA1NDY1MjQsImV4cCI6MjA2NjEyMjUyNH0.UZed4npnYnQhoJaDzZ6LWueSLAguhpGwNOm7O88I-bA';

// ARREGLO: Cambiamos el nombre de la constante a "supabaseClient" para evitar conflictos.
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 2. Referencias a elementos del DOM
const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('error-message');

if (loginForm) {
    // 3. Lógica del Login
    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault(); 

        const username = loginForm.username.value;
        const password = loginForm.password.value;
        errorMessage.textContent = ''; 

        // ARREGLO: Usamos "supabaseClient" para hacer la consulta.
        const { data, error } = await supabaseClient
            .from('USUARIOS')
            .select('id_Usuario, Nombre_Usuario, Contrasena_Usuario, Empresa_id, Rol_Usuario')
            .eq('Nombre_Usuario', username)
            .single();

        console.log(data); // <-- Agrega esto

        if (error && error.code !== 'PGRST116') {
            console.error('Error en la consulta:', error);
            errorMessage.textContent = 'Error de conexión. Inténtalo de nuevo.';
            return;
        }

        // 4. Verificación de credenciales
        if (data && data.Contrasena_Usuario === password) {
            localStorage.setItem('Nombre_Usuario', data.Nombre_Usuario);
            localStorage.setItem('id_Usuario', data.id_Usuario);
            localStorage.setItem('Empresa_id', data.Empresa_id);
            localStorage.setItem('Rol_Usuario', data.Rol_Usuario);
            // Si quieres guardar el rol o el id:
            // localStorage.setItem('Rol_Usuario', data.Rol_Usuario);
            // localStorage.setItem('id_Usuario', data.id_Usuario);

            if (window.artsysAuth) {
                window.artsysAuth.login();
            } else {
                localStorage.setItem('artsys_logged_in', 'true');
            }
            window.location.href = 'principal.html';
        } else {
            errorMessage.textContent = 'Usuario o contraseña incorrectos.';
        }
    });
}