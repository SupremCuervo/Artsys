// =====================
// Clases orientadas a objetos para la gestión
// =====================

/**
 * Clase Producto representa un producto en el sistema.
 */
class Producto {
    #id_Producto;
    #Nombre_Producto;
    #Cantidad_Producto;
    #PrecioEntrada_Producto;
    #PrecioSalida_Producto;
    #Tipo_Cant_Producto;
    #created_at;
    #updated_at;
    #id_Bodega;
    #id_Empresa;
    #id_Usuario;

    constructor({ id_Producto, Nombre_Producto, Cantidad_Producto, PrecioEntrada_Producto, PrecioSalida_Producto, Tipo_Cant_Producto, created_at, updated_at, id_Bodega, id_Empresa, id_Usuario }) {
        this.#id_Producto = id_Producto;
        this.#Nombre_Producto = Nombre_Producto;
        this.#Cantidad_Producto = Cantidad_Producto;
        this.#PrecioEntrada_Producto = PrecioEntrada_Producto;
        this.#PrecioSalida_Producto = PrecioSalida_Producto;
        this.#Tipo_Cant_Producto = Tipo_Cant_Producto;
        this.#created_at = created_at;
        this.#updated_at = updated_at;
        this.#id_Bodega = id_Bodega;
        this.#id_Empresa = id_Empresa;
        this.#id_Usuario = id_Usuario;
    }

    get id_Producto() { return this.#id_Producto; }
    get Nombre_Producto() { return this.#Nombre_Producto; }
    get Cantidad_Producto() { return this.#Cantidad_Producto; }
    get PrecioEntrada_Producto() { return this.#PrecioEntrada_Producto; }
    get PrecioSalida_Producto() { return this.#PrecioSalida_Producto; }
    get Tipo_Cant_Producto() { return this.#Tipo_Cant_Producto; }
    get created_at() { return this.#created_at; }
    get updated_at() { return this.#updated_at; }
    get id_Bodega() { return this.#id_Bodega; }
    get id_Empresa() { return this.#id_Empresa; }
    get id_Usuario() { return this.#id_Usuario; }
}

/**
 * Clase Bodega representa una bodega que contiene productos.
 */
class Bodega {
    #id;
    #nombre;
    #productos;

    constructor({ id, nombre }) {
        this.#id = id;
        this.#nombre = nombre;
        this.#productos = [];
    }

    get id() { return this.#id; }
    get nombre() { return this.#nombre; }
    get productos() { return this.#productos; }

    agregarProducto(producto) {
        this.#productos.push(producto);
    }

    buscarProductoPorNombre(nombre) {
        return this.#productos.filter(p => p.Nombre_Producto.toLowerCase().includes(nombre.toLowerCase()));
    }
}

/**
 * Clase Carrito para gestionar productos en una salida.
 */
class Carrito {
    #items;
    constructor() {
        this.#items = [];
    }
    agregar(producto, cantidad) {
        const existente = this.#items.find(item => item.producto.id_Producto === producto.id_Producto);
        if (existente) {
            existente.cantidad += cantidad;
        } else {
            this.#items.push({ producto, cantidad });
        }
    }
    eliminar(productoId) {
        this.#items = this.#items.filter(item => item.producto.id_Producto !== productoId);
    }
    vaciar() {
        this.#items = [];
    }
    get total() {
        return this.#items.reduce((acc, item) => acc + item.producto.PrecioSalida_Producto * item.cantidad, 0);
    }
    get items() {
        return this.#items;
    }
}

/**
 * Clase Transaccion para registrar movimientos de productos.
 */
class Transaccion {
    #id_Transaccion;
    #Producto;
    #Usuario;
    #Bodega;
    #Tipo_Transaccion;
    #Cantidad_Transaccion;
    #PrecioUnitario_Transaccion;
    #PrecioTotal_Transaccion;
    #Fecha_Transaccion;
    #id_Empresa;

    constructor({ id_Transaccion, Producto, Usuario, Bodega, Tipo_Transaccion, Cantidad_Transaccion, PrecioUnitario_Transaccion, PrecioTotal_Transaccion, Fecha_Transaccion, id_Empresa }) {
        this.#id_Transaccion = id_Transaccion;
        this.#Producto = Producto;
        this.#Usuario = Usuario;
        this.#Bodega = Bodega;
        this.#Tipo_Transaccion = Tipo_Transaccion;
        this.#Cantidad_Transaccion = Cantidad_Transaccion;
        this.#PrecioUnitario_Transaccion = PrecioUnitario_Transaccion;
        this.#PrecioTotal_Transaccion = PrecioTotal_Transaccion;
        this.#Fecha_Transaccion = Fecha_Transaccion;
        this.#id_Empresa = id_Empresa;
    }

    get id_Transaccion() { return this.#id_Transaccion; }
    get Producto() { return this.#Producto; }
    get Usuario() { return this.#Usuario; }
    get Bodega() { return this.#Bodega; }
    get Tipo_Transaccion() { return this.#Tipo_Transaccion; }
    get Cantidad_Transaccion() { return this.#Cantidad_Transaccion; }
    get PrecioUnitario_Transaccion() { return this.#PrecioUnitario_Transaccion; }
    get PrecioTotal_Transaccion() { return this.#PrecioTotal_Transaccion; }
    get Fecha_Transaccion() { return this.#Fecha_Transaccion; }
    get id_Empresa() { return this.#id_Empresa; }
}

// =====================
// FUNCIÓN GLOBAL PARA MOSTRAR SECCIONES
// =====================

// Variables globales para navegación
let globalNavButtons = [];
let globalContentSections = [];

function showSection(sectionId) {
    console.log('Mostrando sección:', sectionId);
    
    globalContentSections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    } else {
        console.error('Sección no encontrada:', sectionId);
    }

    globalNavButtons.forEach(button => {
        button.classList.remove('active');
        if (button.dataset.section === sectionId) {
            button.classList.add('active');
        }
    });

    localStorage.setItem('currentSection', sectionId);
}

// =====================
// SISTEMA DE CONTROL DE ACCESO POR ROLES
// =====================

/**
 * Configuración de permisos por rol
 */
const ROLES_PERMISSIONS = {
    'Dueño': {
        name: 'Dueño',
        permissions: {
            bodegas: true,      // Crear bodegas
            entradas: true,     // Registrar entradas
            salidas: true,      // Realizar salidas
            bajas: true,        // Dar de baja productos
            finanzas: true,     // Ver finanzas
            productos: true     // Ver productos
        }
    },
    'Capturista': {
        name: 'Capturista',
        permissions: {
            bodegas: false,     // NO puede crear bodegas
            entradas: true,     // Puede registrar entradas
            salidas: true,      // Puede realizar salidas
            bajas: true,        // Puede dar de baja productos
            finanzas: false,    // NO puede ver finanzas
            productos: true     // Puede ver productos
        }
    },
    'Vendedor': {
        name: 'Vendedor',
        permissions: {
            bodegas: false,     // NO puede crear bodegas
            entradas: false,    // NO puede registrar entradas
            salidas: true,      // Puede realizar salidas
            bajas: true,       // NO puede dar de baja productos
            finanzas: false,    // NO puede ver finanzas
            productos: true     // Puede ver productos
        }
    }
};

/**
 * Obtiene el rol del usuario actual
 */
function getCurrentUserRole() {
    const role = localStorage.getItem('Rol_Usuario');
    console.log('Rol obtenido del localStorage:', role);
    console.log('Roles disponibles:', Object.keys(ROLES_PERMISSIONS));
    return role || 'Vendedor';
}

/**
 * Verifica si el usuario tiene permiso para una funcionalidad específica
 */
function hasPermission(feature) {
    const userRole = getCurrentUserRole();
    const rolePermissions = ROLES_PERMISSIONS[userRole];
    
    console.log(`Verificando permiso para: ${feature}`);
    console.log(`Rol del usuario: ${userRole}`);
    console.log(`Permisos del rol:`, rolePermissions);
    
    if (!rolePermissions) {
        console.warn(`Rol no encontrado: ${userRole}`);
        console.log('Roles disponibles:', Object.keys(ROLES_PERMISSIONS));
        return false;
    }
    
    const hasPermission = rolePermissions.permissions[feature] || false;
    console.log(`¿Tiene permiso para ${feature}? ${hasPermission}`);
    return hasPermission;
}

/**
 * Aplica el control de acceso basado en roles
 */
function applyRoleBasedAccess() {
    const userRole = getCurrentUserRole();
    const roleInfo = ROLES_PERMISSIONS[userRole];
    
    if (!roleInfo) {
        console.error(`Rol no válido: ${userRole}`);
        return;
    }
    
    // Ocultar/mostrar botones de navegación según permisos
    const navButtons = {
        'btnBodegas': 'bodegas',
        'btnEntradas': 'entradas', 
        'btnSalidas': 'salidas',
        'btnBajas': 'bajas',
        'btnFinanzas': 'finanzas',
        'btnMisProductos': 'productos'
    };
    
    Object.entries(navButtons).forEach(([buttonId, permission]) => {
        const button = document.getElementById(buttonId);
        if (button) {
            if (hasPermission(permission)) {
                button.style.display = 'flex';
            } else {
                button.style.display = 'none';
            }
        }
    });
    
    // Mostrar información del rol en la interfaz
    const userRoleElement = document.getElementById('userRole');
    if (userRoleElement) {
        userRoleElement.textContent = `Rol: ${roleInfo.name}`;
    }
    
    console.log(`Acceso configurado para rol: ${roleInfo.name}`);
}

/**
 * Verifica permisos antes de ejecutar acciones
 */
function checkPermissionBeforeAction(feature, action) {
    if (!hasPermission(feature)) {
        showMessage(`No tienes permisos para realizar esta acción.`, 'error');
        return false;
    }
    return true;
}

// =====================
// Variables globales y datos simulados
// =====================

let carrito = new Carrito();
let transacciones = [];
let currentUser = { id: 'temp-user-id', nombre: 'Usuario Demo' };

// 1. Configuración de Supabase
const SUPABASE_URL = 'https://gprqrgwbklgnslwbiyme.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdwcnFyZ3dia2xnbnNsd2JpeW1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA1NDY1MjQsImV4cCI6MjA2NjEyMjUyNH0.UZed4npnYnQhoJaDzZ6LWueSLAguhpGwNOm7O88I-bA';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 2. Obtener usuario logueado
function getCurrentUser() {
    const id = localStorage.getItem('id_Usuario');
    const empresa_id = localStorage.getItem('Empresa_id');
    const nombre = localStorage.getItem('Nombre_Usuario');
    
    // Verificar que tenemos los datos mínimos necesarios
    if (!id || !empresa_id) {
        console.warn('Datos de usuario incompletos:', { id, empresa_id, nombre });
        return null;
    }
    
    return {
        id: id,
        empresa_id: empresa_id,
        nombre: nombre
    };
}

// Función de debugging para verificar información del usuario
function debugUserInfo() {
    console.log('=== DEBUGGING USER INFO ===');
    console.log('id_Usuario:', localStorage.getItem('id_Usuario'));
    console.log('Empresa_id:', localStorage.getItem('Empresa_id'));
    console.log('Nombre_Usuario:', localStorage.getItem('Nombre_Usuario'));
    console.log('Rol_Usuario:', localStorage.getItem('Rol_Usuario'));
    console.log('artsys_logged_in:', localStorage.getItem('artsys_logged_in'));
    console.log('=== FIN DEBUGGING ===');
}

// 3. Cargar bodegas desde Supabase
async function loadWarehouses() {
    const user = getCurrentUser();
    if (!user) {
        console.warn('No se pudo obtener información del usuario para cargar bodegas');
        return;
    }
    try {
        const { data, error } = await supabaseClient
            .from('BODEGA')
            .select('*')
            .eq('id_Empresa', user.empresa_id);
        if (error) throw error;
        renderWarehouses(data || []);
    } catch (error) {
        showMessage('Error al cargar las bodegas', 'error');
    }
}

function renderWarehouses(bodegas) {
    const tbody = document.querySelector('#warehousesTable tbody');
    if (!bodegas.length) {
        tbody.innerHTML = '<tr><td colspan="2">No hay bodegas registradas aún.</td></tr>';
        return;
    }
    tbody.innerHTML = bodegas.map(b => `
        <tr>
            <td>${b.Nombre_Bodega}</td>
            <td>${new Date(b.FechaCreacion_Bodega).toLocaleDateString()}</td>
        </tr>
    `).join('');
}

// 4. Crear bodega
async function handleCreateWarehouse(e) {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) {
        showMessage('Error: No se pudo obtener información del usuario', 'error');
        return;
    }
    
    const nombre = document.getElementById('newWarehouseName').value;
    if (!nombre) return;
    try {
        const { error } = await supabaseClient.from('BODEGA').insert({
            id_Empresa: user.empresa_id,
            Nombre_Bodega: nombre,
            FechaCreacion_Bodega: new Date().toISOString()
        });
        if (error) throw error;
        showMessage('Bodega creada exitosamente', 'success');
        e.target.reset();
        await loadWarehouses();
    } catch (error) {
        showMessage('Error al crear la bodega', 'error');
    }
}

// 5. Cargar productos filtrados por usuario/empresa
async function loadProducts() {
    const user = getCurrentUser();
    const warehouseId = document.getElementById('warehouseSelect').value;
    if (!user || !warehouseId) {
        renderProducts([]);
        return;
    }
    try {
        const { data, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Empresa', user.empresa_id)
            .eq('id_Bodega', warehouseId);
        if (error) throw error;
        renderProducts(data || []);
    } catch (error) {
        showMessage('Error al cargar los productos', 'error');
    }
}

function renderProducts(productos) {
    const tbody = document.querySelector('#productsTable tbody');
    if (!productos.length) {
        tbody.innerHTML = '<tr><td colspan="4">No hay productos registrados aún.</td></tr>';
        return;
    }
    tbody.innerHTML = productos.map(p => `
        <tr data-product-id="${p.id_Producto}">
            <td>${p.Nombre_Producto}</td>
            <td>${p.Tipo_Cant_Producto}</td>
            <td>$${p.PrecioSalida_Producto}</td>
            <td>${p.Cantidad_Producto}</td>
        </tr>
    `).join('');
}

// 6. Cargar transacciones filtradas por usuario/empresa
async function loadTransactions() {
    const user = getCurrentUser();
    if (!user) {
        console.warn('No se pudo obtener información del usuario para cargar transacciones');
        return;
    }
    try {
        console.log('Cargando transacciones para empresa:', user.empresa_id);
        // Traer todas las transacciones de la empresa, con nombres relacionados
        const { data, error } = await supabaseClient
            .from('TRANSACCION')
            .select(`*, PRODUCTOS(Nombre_Producto, Tipo_Cant_Producto), USUARIOS(Nombre_Usuario), BODEGA(Nombre_Bodega)`)
            .eq('id_Empresa', user.empresa_id)
            .order('Fecha_Transaccion', { ascending: false });
        if (error) throw error;
        displayTransactions(data || []);
    } catch (error) {
        console.error('Error cargando transacciones:', error);
        showMessage('Error al cargar las transacciones', 'error');
    }
}

// Actualizar displayTransactions para mostrar los nombres relacionados
function displayTransactions(transactions) {
    const tbody = document.querySelector('#transactionsTable tbody');
    if (transactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9">No hay transacciones registradas para el período seleccionado.</td></tr>';
        return;
    }
    let totalMonto = 0;
    tbody.innerHTML = transactions.map(transaccion => {
        // Se define la variable para verificar si la transacción es una 'Baja'.
        const isBaja = transaccion.Tipo_Transaccion === 'Baja';
        // Se crea una clase condicional para aplicar el estilo a la fila completa.
        const rowClass = isBaja ? 'fila-baja' : '';

        totalMonto += Number(transaccion.PrecioTotal_Transaccion) || 0;
        return `
            <tr class="${rowClass}">
                <td>${new Date(transaccion.Fecha_Transaccion).toLocaleDateString()}</td>
                <td>${transaccion.Tipo_Transaccion}</td>
                <td>${transaccion.PRODUCTOS?.Nombre_Producto || transaccion.Nombre_Producto || 'N/A'}</td>
                <td>${transaccion.PRODUCTOS?.Tipo_Cant_Producto || transaccion.Tipo_Cant_Producto || 'N/A'}</td>
                <td>${transaccion.Cantidad_Transaccion}</td>
                <td>${isBaja ? '-$' : '$'}${Math.abs(transaccion.PrecioUnitario_Transaccion)}</td>
                <td>${isBaja ? '-$' : '$'}${Math.abs(transaccion.PrecioTotal_Transaccion)}</td>
                <td>${transaccion.USUARIOS?.Nombre_Usuario || transaccion.Nombre_Usuario || 'N/A'}</td>
                <td>${transaccion.BODEGA?.Nombre_Bodega || transaccion.Nombre_Bodega || 'N/A'}</td>
            </tr>
        `;
    }).join('');
    // Agregar fila de total
    tbody.innerHTML += `<tr style="background:#ffe4b5;font-weight:bold;"><td colspan="6" style="text-align:right;">Monto total es de:</td><td colspan="3">$${totalMonto.toFixed(2)}</td></tr>`;
}

// =====================
// Funciones de inicialización y UI
// =====================

async function mostrarInfoUsuario() {
    const nombre = localStorage.getItem('Nombre_Usuario');
    const empresa_id = localStorage.getItem('Empresa_id');
    const rol = localStorage.getItem('Rol_Usuario');
    document.getElementById('userName').textContent = nombre ? nombre : '';
    if (empresa_id) {
        const { data, error } = await supabaseClient
            .from('EMPRESA')
            .select('Nombre_Empresa')
            .eq('id_Empresa', empresa_id)
            .single();
        document.getElementById('userCompany').textContent = data ? data.Nombre_Empresa : '';
    } else {
        document.getElementById('userCompany').textContent = '';
    }
    document.getElementById('userRole').textContent = rol ? rol : '';
}

document.addEventListener('DOMContentLoaded', function() {
    mostrarInfoUsuario();
    initializeApp();
    setupEventListeners();
    loadInitialData();
    // Botón OCR en ventas
    const ocrButtonVentas = document.getElementById('ocrButtonVentas');
    if (ocrButtonVentas) {
        ocrButtonVentas.addEventListener('click', handleOCR);
    }
});

async function initializeApp() {
    // Debugging de información del usuario
    debugUserInfo();
    
    // Aplicar control de acceso basado en roles
    applyRoleBasedAccess();
    
    // Simulación de usuario y carga inicial
    currentUser = { id: 'temp-user-id', nombre: 'Usuario Demo' };
    await loadWarehouses();
    await fillWarehouseSelects();
    await loadProducts();
    await loadTransactions();
}

function setupEventListeners() {
    console.log('Configurando event listeners...');
    
    // Modal functionality
    document.querySelectorAll('.modal .close-button').forEach(button => {
        button.addEventListener('click', (e) => {
            e.target.closest('.modal').style.display = 'none';
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Navigation functionality
    globalNavButtons = document.querySelectorAll('.nav-button');
    globalContentSections = document.querySelectorAll('.content-section');

    console.log('Botones de navegación encontrados:', globalNavButtons.length);
    console.log('Secciones de contenido encontradas:', globalContentSections.length);

    globalNavButtons.forEach(button => {
        console.log('Agregando event listener a botón:', button.id, 'para sección:', button.dataset.section);
        button.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Botón clickeado:', this.id, 'sección:', this.dataset.section);
            showSection(this.dataset.section);
        });
    });

    // Load last viewed section or default to products
    const currentSection = localStorage.getItem('currentSection') || 'misProductos';
    console.log('Cargando sección:', currentSection);
    showSection(currentSection);

    // Event listeners para formularios y botones
    setupFormEventListeners();
    setupButtonEventListeners();
    
    console.log('Event listeners configurados correctamente');
}

// Configurar event listeners de formularios
function setupFormEventListeners() {
    // Formulario de crear bodega
    const createWarehouseForm = document.getElementById('createWarehouseForm');
    if (createWarehouseForm) {
        createWarehouseForm.addEventListener('submit', handleCreateWarehouse);
    }

    // Formulario de entrada
    const entryForm = document.getElementById('entryForm');
    if (entryForm) {
        entryForm.addEventListener('submit', handleEntrySubmit);
    }

    // Configurar listeners de cálculo matemático para el formulario de entrada
    setupCalculationListeners();

    // Botón de crear bodega
    const createWarehouseBtn = document.getElementById('createWarehouseBtn');
    if (createWarehouseBtn) {
        createWarehouseBtn.addEventListener('click', () => {
            document.getElementById('createWarehouseModal').style.display = 'block';
        });
    }

    // Búsqueda de productos
    const productSearch = document.getElementById('productSearch');
    if (productSearch) {
        productSearch.addEventListener('input', handleProductSearch);
    }

    // Búsqueda en salidas
    const saleProductSearch = document.getElementById('saleProductSearch');
    if (saleProductSearch) {
        saleProductSearch.addEventListener('input', handleSaleProductSearch);
    }

    // Búsqueda en bajas
    const lowProductSearch = document.getElementById('lowProductSearch');
    if (lowProductSearch) {
        lowProductSearch.addEventListener('input', handleLowProductSearch);
    }
    
    // Selector de bodega para rellenar
    const rellenarWarehouseSelect = document.getElementById('rellenarWarehouseSelect');
    if (rellenarWarehouseSelect) {
        rellenarWarehouseSelect.addEventListener('change', (e) => {
            const warehouseId = e.target.value;
            if (warehouseId) {
                loadProductsForRellenar(warehouseId);
            } else {
                document.querySelector('#rellenarProductsTable tbody').innerHTML = 
                    '<tr><td colspan="5">Selecciona una bodega para ver productos</td></tr>';
            }
        });
    }
}

// Configurar event listeners de botones
function setupButtonEventListeners() {
    // Botón de cerrar sesión
    const logoutButton = document.getElementById('logoutButton');
    if (logoutButton) {
        logoutButton.addEventListener('click', function(e) {
            e.preventDefault();
            // Mostrar modal de confirmación
            const modal = document.getElementById('logoutConfirmModal');
            if (modal) modal.style.display = 'block';
        });
    }
    // Botón de cerrar sesión móvil
    const logoutButtonMobile = document.getElementById('logoutButtonMobile');
    if (logoutButtonMobile) {
        logoutButtonMobile.addEventListener('click', function(e) {
            e.preventDefault();
            const modal = document.getElementById('logoutConfirmModal');
            if (modal) modal.style.display = 'block';
        });
    }

    // Lógica del modal de confirmación de logout
    const logoutConfirmModal = document.getElementById('logoutConfirmModal');
    const closeLogoutConfirmModal = document.getElementById('closeLogoutConfirmModal');
    const confirmLogoutBtn = document.getElementById('confirmLogoutBtn');

    if (closeLogoutConfirmModal) {
        closeLogoutConfirmModal.addEventListener('click', function() {
            if (logoutConfirmModal) logoutConfirmModal.style.display = 'none';
        });
    }
    if (logoutConfirmModal) {
        // Cerrar modal al hacer clic fuera del contenido
        window.addEventListener('click', function(e) {
            if (e.target === logoutConfirmModal) {
                logoutConfirmModal.style.display = 'none';
            }
        });
    }
    if (confirmLogoutBtn) {
        confirmLogoutBtn.addEventListener('click', function() {
            if (logoutConfirmModal) logoutConfirmModal.style.display = 'none';
            handleLogout();
        });
    }

    // Botones de carrito
    const addToCartBtn = document.getElementById('addToCartBtn');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', addToCart);
    }

    const completeSaleBtn = document.getElementById('completeSaleBtn');
    if (completeSaleBtn) {
        completeSaleBtn.addEventListener('click', completeSale);
    }

    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }

    // Botón de baja
    const completeLowBtn = document.getElementById('completeLowBtn');
    if (completeLowBtn) {
        completeLowBtn.addEventListener('click', completeLow);
    }

    // Botón de filtrar finanzas
    const filterFinancesBtn = document.getElementById('filterFinancesBtn');
    if (filterFinancesBtn) {
        filterFinancesBtn.addEventListener('click', filterFinances);
    }

    // Botones OCR
    const ocrButtons = document.querySelectorAll('.ocr-button');
    ocrButtons.forEach(button => {
        button.addEventListener('click', handleOCR);
    });
    
    // Botón de rellenar
    const rellenarButton = document.getElementById('rellenarButton');
    if (rellenarButton) {
        rellenarButton.addEventListener('click', () => {
            showSection('rellenar');
        });
    }
    
    // Botón de guardar relleno
    const guardarRellenarBtn = document.getElementById('guardarRellenarBtn');
    if (guardarRellenarBtn) {
        guardarRellenarBtn.addEventListener('click', handleRellenarSubmit);
    }
    
    // Botón de regresar a entradas
    const backToEntradasBtn = document.getElementById('backToEntradasBtn');
    if (backToEntradasBtn) {
        backToEntradasBtn.addEventListener('click', () => {
            showSection('entradas');
        });
    }
}

// Cargar datos iniciales
async function loadInitialData() {
    await loadWarehouses();
    await loadProducts();
    await loadTransactions();
}

// ===== FUNCIONES DE BODEGAS =====
// Función para llenar los selects de bodegas
async function fillWarehouseSelects() {
    try {
        console.log('Llenando selects de bodegas...');
        
        const user = getCurrentUser();
        if (!user) {
            console.warn('No se pudo obtener información del usuario para llenar selects de bodegas');
            return;
        }
        
        const { data: bodegas, error } = await supabaseClient
            .from('BODEGA')
            .select('*')
            .eq('id_Empresa', user.empresa_id);
            
        if (error) throw error;
        
        // Cargar bodegas en los selects
        const warehouseSelects = [
            'warehouseSelect',
            'entryWarehouseSelect',
            'saleWarehouseSelect',
            'lowWarehouseSelect',
            'rellenarWarehouseSelect'
        ];
        
        warehouseSelects.forEach(selectId => {
            const select = document.getElementById(selectId);
            if (select) {
                select.innerHTML = '<option value="">Seleccionar bodega</option>';
                (bodegas || []).forEach(bodega => {
                    const option = document.createElement('option');
                    option.value = bodega.id_Bodega;
                    option.textContent = bodega.Nombre_Bodega;
                    select.appendChild(option);
                });
            }
        });

        console.log('Selects de bodegas llenados:', bodegas);

    } catch (error) {
        console.error('Error llenando selects de bodegas:', error);
        showMessage('Error al cargar las bodegas', 'error');
    }
}

async function handleCreateWarehouse(e) {
    e.preventDefault();
    
    // Verificar permisos antes de crear bodega
    if (!checkPermissionBeforeAction('bodegas', 'crear bodega')) {
        return;
    }
    
    const user = getCurrentUser();
    if (!user) {
        showMessage('Error: No se pudo obtener información del usuario', 'error');
        return;
    }
    
    const warehouseName = document.getElementById('newWarehouseName').value;
    
    if (!warehouseName.trim()) {
        showMessage('Por favor ingresa un nombre para la bodega', 'error');
        return;
    }
    
    try {
        console.log('Creando bodega:', warehouseName);
        
        // Crear bodega en Supabase
        const { error } = await supabaseClient.from('BODEGA').insert({
            id_Empresa: user.empresa_id,
            Nombre_Bodega: warehouseName,
            FechaCreacion_Bodega: new Date().toISOString()
        });
        
        if (error) throw error;
        
        showMessage('Bodega creada exitosamente', 'success');
        e.target.reset();
        
        // Recargar bodegas y selects
        await loadWarehouses();
        await fillWarehouseSelects();

    } catch (error) {
        console.error('Error creando bodega:', error);
        showMessage('Error al crear la bodega', 'error');
    }
}

// ===== FUNCIONES DE PRODUCTOS =====

function displayProducts(products) {
    const tbody = document.querySelector('#productsTable tbody');
    
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4">No hay productos registrados aún.</td></tr>';
        return;
    }

    tbody.innerHTML = products.map(producto => `
        <tr data-product-id="${producto.id_Producto}">
            <td>${producto.Nombre_Producto}</td>
            <td>${producto.Cantidad_Producto}</td>
            <td>$${producto.PrecioSalida_Producto}</td>
            <td>${producto.Tipo_Cant_Producto}</td>
        </tr>
    `).join('');

    // Agregar event listeners para mostrar detalles
    tbody.querySelectorAll('tr').forEach(row => {
        row.addEventListener('click', () => showProductDetails(row.dataset.productId));
    });
}

async function showProductDetails(productId) {
    try {
        console.log('Mostrando detalles del producto:', productId);
        
        // Obtener detalles del producto desde Supabase
        const { data: producto, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Producto', productId)
            .single();
            
        if (error || !producto) {
            showMessage('Producto no encontrado', 'error');
            return;
        }

        selectedProduct = producto;
        const modal = document.getElementById('productDetailModal');
        const content = document.getElementById('productDetailsContent');

        content.innerHTML = `
            <h4>${producto.Nombre_Producto}</h4>
            <p><strong>Stock:</strong> ${producto.Cantidad_Producto}</p>
            <p><strong>Precio de entrada:</strong> $${producto.PrecioEntrada_Producto}</p>
            <p><strong>Precio de venta:</strong> $${producto.PrecioSalida_Producto}</p>
            <p><strong>Tamaño:</strong> ${producto.Tipo_Cant_Producto}</p>
            <p><strong>Fecha de creación:</strong> ${new Date(producto.created_at).toLocaleDateString()}</p>
        `;

        modal.style.display = 'block';

    } catch (error) {
        console.error('Error mostrando detalles del producto:', error);
        showMessage('Error al cargar los detalles del producto', 'error');
    }
}

function handleProductSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#productsTable tbody tr');
    
    rows.forEach(row => {
        const productName = row.cells[0].textContent.toLowerCase();
        row.style.display = productName.includes(searchTerm) ? '' : 'none';
    });
}

// ===== FUNCIONES DE ENTRADAS =====

// Funciones de cálculo matemático
function calculateUnitFromDozen(dozenValue) {
    return dozenValue * 12;
}

function calculateDozenFromUnit(unitValue) {
    return unitValue / 12;
}

function calculateUnitPriceFromTotal(totalPrice, quantity) {
    return quantity > 0 ? totalPrice / quantity : 0;
}

function calculateTotalPriceFromUnit(unitPrice, quantity) {
    return unitPrice * quantity;
}

// Event listeners para cálculos automáticos (solo cantidad)
function setupCalculationListeners() {
    // Cálculo de cantidad (unidad ↔ docena)
    const stockUnitInput = document.getElementById('entryStockUnit');
    const stockDozenInput = document.getElementById('entryStockDozen');
    
    if (stockUnitInput && stockDozenInput) {
        stockUnitInput.addEventListener('input', (e) => {
            const unitValue = parseFloat(e.target.value) || 0;
            stockDozenInput.value = calculateDozenFromUnit(unitValue).toFixed(2);
        });
        
        stockDozenInput.addEventListener('input', (e) => {
            const dozenValue = parseFloat(e.target.value) || 0;
            stockUnitInput.value = calculateUnitFromDozen(dozenValue);
        });
    }
    
    // Los campos de precio NO tienen relación matemática automática
    // Cada campo se guarda independientemente en la base de datos
    
    // Cálculo de cantidad para rellenar (unidad ↔ docena)
    const rellenarQuantityUnitInput = document.getElementById('rellenarQuantityUnit');
    const rellenarQuantityDozenInput = document.getElementById('rellenarQuantityDozen');
    
    if (rellenarQuantityUnitInput && rellenarQuantityDozenInput) {
        rellenarQuantityUnitInput.addEventListener('input', (e) => {
            const unitValue = parseFloat(e.target.value) || 0;
            rellenarQuantityDozenInput.value = calculateDozenFromUnit(unitValue).toFixed(2);
        });
        
        rellenarQuantityDozenInput.addEventListener('input', (e) => {
            const dozenValue = parseFloat(e.target.value) || 0;
            rellenarQuantityUnitInput.value = calculateUnitFromDozen(dozenValue);
        });
    }
}

async function handleEntrySubmit(e) {
    e.preventDefault();
    if (!checkPermissionBeforeAction('entradas', 'registrar entrada')) return;
    const productName = document.getElementById('entryProductName').value;
    const stockUnit = parseFloat(document.getElementById('entryStockUnit').value) || 0;
    const stockDozen = parseFloat(document.getElementById('entryStockDozen').value) || 0;
    const entryPriceUnit = parseFloat(document.getElementById('entryEntryPriceUnit').value) || 0;
    const entryPriceTotal = parseFloat(document.getElementById('entryEntryPriceTotal').value) || 0;
    const salePriceUnit = parseFloat(document.getElementById('entrySalePriceUnit').value) || 0;
    const salePriceDozen = parseFloat(document.getElementById('entrySalePriceDozen').value) || 0;
    const sizeNumber = document.getElementById('entrySizeNumber').value;
    const sizeType = document.getElementById('entrySizeType').value;
    const warehouseId = document.getElementById('entryWarehouseSelect').value;
    if (!productName.trim()) { showMessage('El nombre del producto es obligatorio', 'error'); return; }
    if (stockUnit <= 0 && stockDozen <= 0) { showMessage('Debe especificar una cantidad (por unidad o por docena)', 'error'); return; }
    if (!sizeNumber || !sizeType) { showMessage('Debe especificar el tamaño (número y tipo)', 'error'); return; }
    if (!warehouseId) { showMessage('Debe seleccionar una bodega', 'error'); return; }
    // Lógica: si hay valor en unidad, ignora docena
    let finalStock = 0;
    if (stockUnit > 0) {
        finalStock = stockUnit;
    } else if (stockDozen > 0) {
        finalStock = stockDozen * 12;
    }
    const finalSize = `${sizeNumber} ${sizeType}`;
    const user = getCurrentUser();
    if (!user) { showMessage('Error: No se pudo obtener información del usuario', 'error'); return; }
    try {
        // Buscar si ya existe el producto (mismo nombre, tamaño y bodega)
        const { data: existentes, error: errorBuscar } = await supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Bodega', warehouseId)
            .eq('Nombre_Producto', productName)
            .eq('Tipo_Cant_Producto', finalSize);
        if (errorBuscar) throw errorBuscar;
        if (existentes && existentes.length > 0) {
            // Ya existe: sumar stock y actualizar
            const productoExistente = existentes[0];
            const nuevoStock = (parseFloat(productoExistente.Cantidad_Producto) || 0) + finalStock;
            const { error: errorUpdate } = await supabaseClient
                .from('PRODUCTOS')
                .update({
                    Cantidad_Producto: nuevoStock,
                    PrecioEntrada_Producto: entryPriceUnit,
                    PrecioSalida_Producto: salePriceUnit,
                    PrecioTotal_Producto: entryPriceTotal,
                    PrecioDocena_Producto: salePriceDozen,
                    updated_at: new Date().toISOString()
                })
                .eq('id_Producto', productoExistente.id_Producto);
            if (errorUpdate) throw errorUpdate;
            showMessage(`Stock actualizado exitosamente. Nuevo stock: ${nuevoStock}`, 'success');
        } else {
            // No existe: insertar nuevo
            const { error } = await supabaseClient.from('PRODUCTOS').insert({
                id_Bodega: warehouseId,
                id_Empresa: user.empresa_id,
                Nombre_Producto: productName,
                Cantidad_Producto: finalStock,
                PrecioEntrada_Producto: entryPriceUnit,
                PrecioSalida_Producto: salePriceUnit,
                Tipo_Cant_Producto: finalSize,
                PrecioTotal_Producto: entryPriceTotal,
                PrecioDocena_Producto: salePriceDozen,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                id_Usuario: user.id
            });
            if (error) throw error;
            showMessage('Producto registrado exitosamente', 'success');
        }
        e.target.reset();
        await loadProducts();
    } catch (error) {
        console.error('Error registrando producto:', error);
        showMessage('Error al registrar el producto', 'error');
    }
}

// ===== FUNCIONES DE RELLENAR STOCK =====

// Variable global para el producto seleccionado para rellenar
let selectedProductForRellenar = null;

// Cargar todos los productos de una bodega específica
async function loadProductsForRellenar(warehouseId) {
    try {
        console.log('Cargando productos para rellenar de bodega:', warehouseId);
        
        const user = getCurrentUser();
        if (!user) {
            showMessage('Error: No se pudo obtener información del usuario', 'error');
        return;
    }
    
        // Buscar todos los productos de la bodega seleccionada
        const { data: productos, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Bodega', warehouseId)
            .eq('id_Empresa', user.empresa_id);
            
        if (error) throw error;
        
        displayProductsForRellenar(productos || []);
        
    } catch (error) {
        console.error('Error cargando productos para rellenar:', error);
        showMessage('Error al cargar productos', 'error');
    }
}

// Mostrar productos en la tabla de rellenar
function displayProductsForRellenar(products) {
    const tbody = document.querySelector('#rellenarProductsTable tbody');
    
    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #666;">No hay productos en esta bodega</td></tr>';
        return;
    }
    
    tbody.innerHTML = products.map(producto => `
        <tr data-product-id="${producto.id_Producto}">
            <td>${producto.Nombre_Producto}</td>
            <td>${producto.Cantidad_Producto}</td>
            <td>$${producto.PrecioSalida_Producto || 'N/A'}</td>
            <td>${producto.Tipo_Cant_Producto}</td>
            <td>
                <button class="rellenar-action-btn" onclick="selectProductForRellenar('${producto.id_Producto}')">
                    Seleccionar
                </button>
            </td>
        </tr>
    `).join('');
}

// Seleccionar producto para rellenar
async function selectProductForRellenar(productId) {
    try {
        console.log('Seleccionando producto para rellenar:', productId);
        
        const user = getCurrentUser();
        if (!user) {
            showMessage('Error: No se pudo obtener información del usuario', 'error');
            return;
        }
        
        // Obtener información del producto
        const { data: producto, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Producto', productId)
            .eq('id_Empresa', user.empresa_id)
            .single();
        
        if (error) throw error;
        
        selectedProductForRellenar = producto;
        
        // Mostrar información del producto seleccionado
        document.getElementById('selectedProductName').textContent = producto.Nombre_Producto;
        document.getElementById('currentStock').textContent = producto.Cantidad_Producto;
        
        // Limpiar campos de cantidad
        document.getElementById('rellenarQuantityUnit').value = '';
        document.getElementById('rellenarQuantityDozen').value = '';
        
        // Mostrar formulario de rellenar
        document.getElementById('rellenarForm').style.display = 'block';
        
        // Scroll al formulario
        document.getElementById('rellenarForm').scrollIntoView({ behavior: 'smooth' });
        
        showMessage(`Producto seleccionado: ${producto.Nombre_Producto}`, 'success');
        
    } catch (error) {
        console.error('Error seleccionando producto:', error);
        showMessage('Error al seleccionar el producto', 'error');
    }
}

// Guardar relleno de stock
async function handleRellenarSubmit() {
    if (!selectedProductForRellenar) {
        showMessage('Por favor selecciona un producto primero', 'error');
        return;
    }
    
    const quantityUnit = parseFloat(document.getElementById('rellenarQuantityUnit').value) || 0;
    const quantityDozen = parseFloat(document.getElementById('rellenarQuantityDozen').value) || 0;
    
    // Validaciones
    if (quantityUnit <= 0 && quantityDozen <= 0) {
        showMessage('Debe especificar una cantidad (por unidad o por docena)', 'error');
        return;
    }
    
    // Calcular cantidad final
    const finalQuantity = quantityUnit > 0 ? quantityUnit : calculateUnitFromDozen(quantityDozen);
    
    try {
        console.log('Actualizando stock del producto:', selectedProductForRellenar.Nombre_Producto, 'Cantidad a agregar:', finalQuantity);
        
        const user = getCurrentUser();
        if (!user) {
            showMessage('Error: No se pudo obtener información del usuario', 'error');
            return;
        }
        
        // Calcular el nuevo stock sumando al existente
        const stockActual = selectedProductForRellenar.Cantidad_Producto || 0;
        const nuevoStock = stockActual + finalQuantity;
        
        console.log(`Stock actual: ${stockActual}, Cantidad a agregar: ${finalQuantity}, Nuevo stock: ${nuevoStock}`);
        
        // Actualizar stock en Supabase sumando al valor existente
        const { error } = await supabaseClient
            .from('PRODUCTOS')
            .update({ 
                Cantidad_Producto: nuevoStock,
                updated_at: new Date().toISOString()
            })
            .eq('id_Producto', selectedProductForRellenar.id_Producto);
            
        if (error) throw error;
        
        showMessage(`Stock actualizado exitosamente. Stock anterior: ${stockActual}, Agregado: ${finalQuantity}, Nuevo stock: ${nuevoStock}`, 'success');
        
        // Limpiar formulario
        document.getElementById('rellenarForm').style.display = 'none';
        selectedProductForRellenar = null;
        
        // Recargar productos
        const warehouseId = document.getElementById('rellenarWarehouseSelect').value;
        if (warehouseId) {
            await loadProductsForRellenar(warehouseId);
        }
        
        // Recargar productos en otras secciones
        await loadProducts();

    } catch (error) {
        console.error('Error actualizando stock:', error);
        showMessage('Error al actualizar el stock', 'error');
    }
}

// ===== FUNCIONES DE SALIDAS =====
async function handleSaleProductSearch(e) {
    const searchTerm = e.target.value;
    const warehouseId = document.getElementById('saleWarehouseSelect').value;
    
    if (!warehouseId || searchTerm.length < 2) {
        document.getElementById('saleSearchResults').style.display = 'none';
        return;
    }

    try {
        console.log('Buscando productos para venta:', searchTerm);
        
        // Buscar productos en Supabase
        const { data: productos, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Bodega', warehouseId)
            .ilike('Nombre_Producto', `%${searchTerm}%`);

        if (error) throw error;
        displaySaleSearchResults(productos || []);

    } catch (error) {
        console.error('Error buscando productos:', error);
    }
}

// --- Mejorar autocompletado de productos en ventas ---
// Sobrescribe la función displaySaleSearchResults para mostrar nombre, tamaño y stock
function displaySaleSearchResults(products) {
    const resultsDiv = document.getElementById('saleSearchResults');
    if (products.length === 0) {
        resultsDiv.style.display = 'none';
        resultsDiv.classList.remove('active');
        return;
    }
    resultsDiv.innerHTML = products.map(producto => `
        <div class="search-result-item" data-product='${JSON.stringify(producto)}'>
            ${producto.Nombre_Producto} - ${producto.Tipo_Cant_Producto ? producto.Tipo_Cant_Producto : ''} <span style='color:#8B4513'>(Stock: ${producto.Cantidad_Producto})</span>
        </div>
    `).join('');
    resultsDiv.style.display = 'block';
    resultsDiv.classList.add('active');
}

// Mostrar stock debajo de cantidad al seleccionar producto
function mostrarStockSeleccionado(stock) {
    let stockInfo = document.getElementById('stockInfoVenta');
    if (!stockInfo) {
        const row = document.querySelector('.ventas-form-row');
        stockInfo = document.createElement('div');
        stockInfo.id = 'stockInfoVenta';
        stockInfo.style = 'margin: 8px 0 0 0; color: #8B4513; font-weight: 600; font-size: 1.08em;';
        row.parentNode.insertBefore(stockInfo, row.nextSibling);
    }
    stockInfo.textContent = `Stock disponible: ${stock}`;
}
function ocultarStockSeleccionado() {
    let stockInfo = document.getElementById('stockInfoVenta');
    if (stockInfo) stockInfo.textContent = '';
}

// Hook en selección de producto (autocomplete)
saleSearchResults.addEventListener('click', function(e) {
    const item = e.target.closest('.search-result-item');
    if (item) {
        const product = JSON.parse(item.dataset.product);
        saleProductSearch.value = product.Nombre_Producto;
        selectedProduct = product;
        fillSaleSizeSelect(product);
        mostrarStockSeleccionado(product.Cantidad_Producto);
        
        // Autocompletar el tamaño si solo hay uno disponible
        const sizeSelect = document.getElementById('saleSizeSelect');
        if (sizeSelect.options.length === 2) { // Solo la opción por defecto + una opción
            sizeSelect.selectedIndex = 1;
            selectedSaleSize = sizeSelect.value;
        }
        
        saleSearchResults.style.display = 'none';
        saleSearchResults.classList.remove('active');
    }
});
// Si el usuario borra el input, limpiar el select de tamaño y ocultar stock
saleProductSearch.addEventListener('input', function() {
    if (!this.value.trim()) {
        fillSaleSizeSelect(null);
        selectedProduct = null;
        ocultarStockSeleccionado();
    }
});
// Si el usuario selecciona manualmente un producto (por ejemplo, con Enter), intentar buscarlo en la lista de productos cargados y mostrar stock
saleProductSearch.addEventListener('blur', function() {
    setTimeout(() => {
        if (!selectedProduct && this.value.trim()) {
            if (window.productosCargados && Array.isArray(window.productosCargados)) {
                const prod = window.productosCargados.find(p => p.Nombre_Producto === this.value.trim());
                if (prod) {
                    selectedProduct = prod;
                    fillSaleSizeSelect(prod);
                    mostrarStockSeleccionado(prod.Cantidad_Producto);
                }
            }
        }
    }, 200);
});

// --- LÓGICA DE VENTAS AVANZADA ---
let selectedProduct = null;
let selectedSaleSize = '';
let carritoVenta = [];

// Conversión cantidad unidad <-> docena
function updateSaleQuantityFields() {
    const unitInput = document.getElementById('saleQuantityUnit');
    const dozenInput = document.getElementById('saleQuantityDozen');
    unitInput.addEventListener('input', () => {
        const val = parseInt(unitInput.value) || 0;
        dozenInput.value = val ? (val / 12).toFixed(2) : '';
    });
    dozenInput.addEventListener('input', () => {
        const val = parseFloat(dozenInput.value) || 0;
        unitInput.value = val ? Math.round(val * 12) : '';
    });
}

// Selección de tamaño (como en bajas)
document.getElementById('saleSizeSelect').addEventListener('change', e => {
    selectedSaleSize = e.target.value;
});

// Selección de producto (autocomplete)
// (ya existe la lógica de búsqueda y asignación a selectedProduct)

// --- Llenar select de tamaño al seleccionar producto en ventas ---
function fillSaleSizeSelect(producto) {
    const sizeSelect = document.getElementById('saleSizeSelect');
    sizeSelect.innerHTML = '<option value="">Seleccionar tamaño</option>';
    sizeSelect.disabled = true;
    if (!producto) return;
    // Si el producto tiene un array de tamaños, úsalo. Si solo tiene un string, ponlo como única opción.
    let tamanos = [];
    if (Array.isArray(producto.Tipo_Cant_Producto)) {
        tamanos = producto.Tipo_Cant_Producto;
    } else if (producto.Tipo_Cant_Producto) {
        tamanos = [producto.Tipo_Cant_Producto];
    }
    tamanos = tamanos.filter(t => t && t.trim() !== '');
    if (tamanos.length > 0) {
        tamanos.forEach(t => {
            const opt = document.createElement('option');
            opt.value = t;
            opt.textContent = t;
            sizeSelect.appendChild(opt);
        });
        sizeSelect.disabled = false;
    }
}

// --- Botones de precio ---
document.getElementById('addByUnitBtn').addEventListener('click', () => {
    agregarAlCarritoVenta('unidad');
});
document.getElementById('addByDozenBtn').addEventListener('click', () => {
    agregarAlCarritoVenta('docena');
});

function calcularPrecioVenta(producto, tipo, cantidadUnitaria) {
    const stock = producto.Cantidad_Producto;
    const precioCompraUnidad = producto.PrecioEntrada_Producto;
    const precioVentaDocena = producto.PrecioDocena_Producto;
    const precioVentaUnidad = producto.PrecioSalida_Producto;
    let precio = 0;
    if (stock > 100) {
        if (tipo === 'docena') {
            // ((precio de compra por unidad ×12)×2)+10
            precio = ((precioCompraUnidad * 12) * 2) + 10;
        } else {
            // (precio de venta por docena/12)+5
            precio = (precioVentaDocena / 12) + 5;
        }
    } else {
        // (precio de venta unitario*2)+ 10
        precio = (precioVentaUnidad * 2) + 10;
    }
    return precio;
}

function mostrarSaleError(msg) {
    const errorDiv = document.getElementById('saleErrorMessage');
    if (errorDiv) {
        errorDiv.textContent = msg;
        errorDiv.style.display = 'block';
        errorDiv.className = 'message error';
    }
}
function limpiarSaleError() {
    const errorDiv = document.getElementById('saleErrorMessage');
    if (errorDiv) {
        errorDiv.textContent = '';
        errorDiv.style.display = 'none';
    }
}

function agregarAlCarritoVenta(tipoPrecio) {
    limpiarSaleError();
    if (!selectedProduct) {
        mostrarSaleError('Selecciona un producto');
        return;
    }
    // Tamaño obligatorio
    const size = document.getElementById('saleSizeSelect').value;
    if (!size) {
        mostrarSaleError('Selecciona el tamaño');
        return;
    }
    // Cantidad
    const cantidadUnidad = parseFloat(document.getElementById('saleQuantityUnit').value) || 0;
    const cantidadDocena = parseFloat(document.getElementById('saleQuantityDozen').value) || 0;
    let cantidad = tipoPrecio === 'docena' ? Math.round(cantidadDocena * 12) : cantidadUnidad;
    if (!cantidad || cantidad <= 0) {
        mostrarSaleError('Ingresa una cantidad válida');
        return;
    }
    // Validar stock
    if (cantidad > selectedProduct.Cantidad_Producto) {
        mostrarSaleError(`No se puede, solo hay ${selectedProduct.Cantidad_Producto} de stock`);
        return;
    }
    let subtotal = 0;
    if (tipoPrecio === 'unidad') {
        subtotal = (selectedProduct.PrecioSalida_Producto * cantidad);
    } else if (tipoPrecio === 'docena') {
        if (cantidad < 12) {
            mostrarSaleError('No se puede, mínimo 12 para venta por docena');
            return;
        }
        const docenas = Math.floor(cantidad / 12);
        subtotal = (selectedProduct.PrecioDocena_Producto * docenas);
    }
    carritoVenta.push({
        id: selectedProduct.id_Producto,
        id_Bodega: selectedProduct.id_Bodega,
        nombre: selectedProduct.Nombre_Producto,
        precioUnidad: selectedProduct.PrecioSalida_Producto,
        precioDocena: selectedProduct.PrecioDocena_Producto,
        cantidad: cantidad,
        size: size,
        subtotal: subtotal,
        tipoPrecio: tipoPrecio // Guardar cómo se agregó
    });
    renderCarritoVenta();
    saleProductSearch.value = '';
    document.getElementById('saleQuantityUnit').value = '';
    document.getElementById('saleQuantityDozen').value = '';
    document.getElementById('saleSizeSelect').value = '';
    selectedProduct = null;
    ocultarStockSeleccionado();
    limpiarSaleError();
}

function renderCarritoVenta() {
    const table = document.getElementById('cartTable');
    const thead = table.querySelector('thead');
    const tbody = table.querySelector('tbody');
    const tfoot = table.querySelector('tfoot');
    if (carritoVenta.length === 0) {
        thead.innerHTML = '';
        tbody.innerHTML = '<tr><td style="text-align:center;color:#888">El carrito está vacío</td></tr>';
        tfoot.innerHTML = '';
        return;
    }
    // Definir los campos a mostrar como filas
    const campos = [
        { label: 'Producto', key: 'nombre' },
        { label: 'Precio Unitario', key: 'precioUnidad', format: v => v !== '' ? '$' + Number(v).toFixed(2) : '' },
        { label: 'Precio Docena', key: 'precioDocena', format: v => v !== '' ? '$' + Number(v).toFixed(2) : '' },
        { label: 'Cantidad', key: 'cantidad' },
        { label: 'Tamaño', key: 'size' },
        { label: 'Subtotal', key: 'subtotal', editable: true },
        { label: 'Acción', key: 'accion' }
    ];
    // Cabecera: una celda vacía + una por producto
    let headerRow = '<tr><th></th>';
    carritoVenta.forEach((item, idx) => {
        headerRow += `<th>Producto ${idx + 1}</th>`;
    });
    headerRow += '</tr>';
    thead.innerHTML = headerRow;
    // Cuerpo: cada fila es un campo, cada columna un producto
    let bodyRows = '';
    campos.forEach(campo => {
        bodyRows += '<tr>';
        bodyRows += `<th>${campo.label}</th>`;
        carritoVenta.forEach((item, idx) => {
            if (campo.key === 'accion') {
                bodyRows += `<td><button class="cart-delete-btn" onclick="eliminarDelCarritoVenta(${idx})">
                    <img src="Panel/Bajas.png" alt="Eliminar" class="delete-icon" style="with=:45px;">
                </button></td>`;
            } else if (campo.key === 'subtotal' && campo.editable) {
                bodyRows += `<td><input type="number" class="subtotal-input" data-idx="${idx}" value="${item.subtotal.toFixed(2)}" min="0" step="any" style="width:90px;text-align:center;"></td>`;
            } else {
                let valor = item[campo.key];
                if (campo.format) valor = campo.format(valor);
                bodyRows += `<td>${valor !== undefined ? valor : ''}</td>`;
            }
        });
        bodyRows += '</tr>';
    });
    tbody.innerHTML = bodyRows;
    // Pie: total más grande
    let total = carritoVenta.reduce((acc, item) => acc + (Number(item.subtotal) || 0), 0);
    let totalRow = `<tr><td style="font-weight:bold;text-align:right;font-size:var(--font-size-large);">Total:</td>`;
    carritoVenta.forEach((item, idx) => {
        if (idx === 0) {
            totalRow += `<td style="font-weight:bold;font-size:var(--font-size-large);color:var(--artisanal-primary);">$${total.toFixed(2)}</td>`;
        } else {
            totalRow += '<td></td>';
        }
    });
    totalRow += '</tr>';
    tfoot.innerHTML = totalRow;
    // Subtotal editable: actualizar subtotal y precio unitario/docena solo al salir del campo o presionar Enter
    document.querySelectorAll('.subtotal-input').forEach(input => {
        let valorTemporal = null;
        input.addEventListener('input', function() {
            valorTemporal = this.value;
        });
        function actualizarSubtotal() {
            const idx = input.dataset.idx;
            const nuevoSubtotal = parseFloat(input.value) || 0;
            const item = carritoVenta[idx];
            if (item) {
                if (item.tipoPrecio === 'docena') {
                    const docenas = Math.floor(item.cantidad / 12);
                    item.precioDocena = docenas > 0 ? (nuevoSubtotal / docenas) : 0;
                } else if (item.tipoPrecio === 'unidad') {
                    item.precioUnidad = item.cantidad > 0 ? (nuevoSubtotal / item.cantidad) : 0;
                }
                item.subtotal = nuevoSubtotal;
                renderCarritoVenta();
            }
        }
        input.addEventListener('blur', actualizarSubtotal);
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                input.blur();
            }
        });
    });
}

window.eliminarDelCarritoVenta = function(idx) {
    carritoVenta.splice(idx, 1);
    renderCarritoVenta();
};

// Inicializar listeners de cantidad
updateSaleQuantityFields();

function addToCart() {
    if (!selectedProduct) {
        showMessage('Por favor selecciona un producto', 'error');
        return;
    }

    const quantity = parseInt(document.getElementById('saleQuantity').value);
    
    // Verificar si la cantidad es válida
    if (quantity <= 0) {
        showMessage('La cantidad debe ser mayor a 0', 'error');
        return;
    }
    
    // Calcular stock disponible (stock original - cantidad ya en carrito)
    const cantidadEnCarrito = carrito.items.find(item => item.producto.id_Producto === selectedProduct.id_Producto)?.cantidad || 0;
    const stockDisponible = selectedProduct.Cantidad_Producto - cantidadEnCarrito;
    
    if (quantity > stockDisponible) {
        showMessage(`Stock insuficiente. Disponible: ${stockDisponible} (ya tienes ${cantidadEnCarrito} en el carrito)`, 'error');
        return;
    }

    carrito.agregar(selectedProduct, quantity);

    updateCartDisplay();
    document.getElementById('saleProductSearch').value = '';
    document.getElementById('saleQuantity').value = '1';
    
    const nombreProducto = selectedProduct.Nombre_Producto;
    selectedProduct = null;
    
    showMessage(`Producto agregado al carrito: ${nombreProducto} x${quantity}`, 'success');
}

function updateCartDisplay() {
    const tbody = document.querySelector('#cartTable tbody');
    const totalElement = document.getElementById('cartTotal');
    
    if (carrito.items.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #666;">El carrito está vacío</td></tr>';
        totalElement.textContent = '0.00';
        return;
    }
    
    tbody.innerHTML = carrito.items.map((item, index) => `
        <tr>
            <td>${item.producto.Nombre_Producto}</td>
            <td>$${item.producto.PrecioSalida_Producto}</td>
            <td>${item.cantidad} (Stock: ${item.producto.Cantidad_Producto})</td>
            <td>${item.producto.Tipo_Cant_Producto}</td>
            <td>$${(item.producto.PrecioSalida_Producto * item.cantidad).toFixed(2)}</td>
            <td>
                <button onclick="removeFromCart('${item.producto.id_Producto}')" class="action-button delete-button">
                    🗑️ Eliminar
                </button>
            </td>
        </tr>
    `).join('');

    const total = carrito.total;
    totalElement.textContent = total.toFixed(2);
}

function clearCart() {
    carritoVenta = [];
    renderCarritoVenta();
    showMessage('Carrito vaciado completamente', 'success');
}

async function completeSale() {
    if (carritoVenta.length === 0) {
        showMessage('El carrito está vacío', 'error');
        return;
    }
    const user = getCurrentUser();
    if (!user) {
        showMessage('Error: No se pudo obtener información del usuario', 'error');
        return;
    }
    try {
        for (const item of carritoVenta) {
            // Insertar transacción
            const { error: transactionError } = await supabaseClient.from('TRANSACCION').insert({
                id_Producto: item.id,
                id_Usuario: user.id,
                id_Bodega: item.id_Bodega,
                Tipo_Transaccion: 'Salida',
                Cantidad_Transaccion: item.cantidad,
                PrecioUnitario_Transaccion: item.precioUnidad || item.precioDocena,
                PrecioTotal_Transaccion: item.subtotal,
                Fecha_Transaccion: new Date().toISOString(),
                id_Empresa: user.empresa_id
            });
            if (transactionError) throw transactionError;
            // Actualizar stock del producto
            // 1. Obtener el stock actual
            const { data: producto, error: errorProducto } = await supabaseClient
                .from('PRODUCTOS')
                .select('Cantidad_Producto')
                .eq('id_Producto', item.id)
                .single();
            if (errorProducto) throw errorProducto;
            const nuevoStock = (producto?.Cantidad_Producto || 0) - item.cantidad;
            const { error: updateError } = await supabaseClient
                .from('PRODUCTOS')
                .update({ 
                    Cantidad_Producto: nuevoStock,
                    updated_at: new Date().toISOString()
                })
                .eq('id_Producto', item.id);
            if (updateError) throw updateError;
        }
        showMessage('Salida completada exitosamente', 'success');
        carritoVenta = [];
        renderCarritoVenta();
        await loadProducts();
    } catch (error) {
        console.error('Error completando salida:', error);
        showMessage('Error al completar la salida', 'error');
    }
}

// ===== FUNCIONES DE BAJAS =====
let lowProductsCache = [];
let selectedLowProduct = null;

async function handleLowProductSearch(e) {
    const searchTerm = e.target.value.trim().toLowerCase();
    const warehouseId = document.getElementById('lowWarehouseSelect').value;
    const sizeSelect = document.getElementById('lowSizeSelect');
    sizeSelect.innerHTML = '<option value="">Seleccionar tamaño</option>';
    sizeSelect.disabled = true;
    selectedLowProduct = null;
    if (!warehouseId || searchTerm.length < 2) {
        document.getElementById('lowSearchResults').style.display = 'none';
        return;
    }
    try {
        const { data: productos, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Bodega', warehouseId)
            .ilike('Nombre_Producto', `%${searchTerm}%`);
        if (error) throw error;
        lowProductsCache = productos || [];
        // Mostrar solo nombres únicos
        const nombresUnicos = [...new Set(lowProductsCache.map(p => p.Nombre_Producto))];
        const resultsDiv = document.getElementById('lowSearchResults');
        resultsDiv.innerHTML = nombresUnicos.map(nombre => `<div class="search-result-item" data-nombre="${nombre}">${nombre}</div>`).join('');
        resultsDiv.style.display = nombresUnicos.length ? 'block' : 'none';
        // Al seleccionar un nombre, mostrar tamaños
        resultsDiv.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const nombre = item.dataset.nombre;
                document.getElementById('lowProductSearch').value = nombre;
                // Filtrar productos por nombre
                const productosPorNombre = lowProductsCache.filter(p => p.Nombre_Producto === nombre);
                // Mostrar tamaños únicos
                const tamanosUnicos = [...new Set(productosPorNombre.map(p => p.Tipo_Cant_Producto))];
                sizeSelect.innerHTML = '<option value="">Seleccionar tamaño</option>' + tamanosUnicos.map(t => `<option value="${t}">${t}</option>`).join('');
                sizeSelect.disabled = false;
                selectedLowProduct = null;
                resultsDiv.style.display = 'none';
            });
        });
    } catch (error) {
        console.error('Error buscando productos:', error);
    }
}

document.getElementById('lowSizeSelect').addEventListener('change', function() {
    const nombre = document.getElementById('lowProductSearch').value;
    const tamano = this.value;
    // Buscar el producto exacto
    selectedLowProduct = lowProductsCache.find(p => p.Nombre_Producto === nombre && p.Tipo_Cant_Producto === tamano);
});

async function completeLow() {
    // Verificar permisos antes de dar de baja
    if (!checkPermissionBeforeAction('bajas', 'dar de baja producto')) {
        return;
    }
    if (!selectedLowProduct) {
        showMessage('Por favor selecciona un producto y tamaño', 'error');
        return;
    }
    const quantity = parseInt(document.getElementById('lowQuantity').value);
    if (quantity > selectedLowProduct.Cantidad_Producto) {
        showMessage('La cantidad excede el stock disponible', 'error');
        return;
    }
    const user = getCurrentUser();
    if (!user) {
        showMessage('Error: No se pudo obtener información del usuario', 'error');
        return;
    }
    try {
        // Calcular precio unitario de compra
        const precioUnitarioCompra = selectedLowProduct.PrecioEntrada_Producto || 0;
        const precioTotalBaja = precioUnitarioCompra * quantity;
        
        const { error: transactionError } = await supabaseClient.from('TRANSACCION').insert({
            id_Producto: selectedLowProduct.id_Producto,
            id_Usuario: user.id,
            id_Bodega: selectedLowProduct.id_Bodega,
            Tipo_Transaccion: 'Baja',
            Cantidad_Transaccion: quantity,
            PrecioUnitario_Transaccion: precioUnitarioCompra, // Usar precio de compra
            PrecioTotal_Transaccion: precioTotalBaja, // Usar precio de compra
            Fecha_Transaccion: new Date().toISOString(),
            id_Empresa: user.empresa_id
        });
        if (transactionError) throw transactionError;
        // Actualizar stock del producto
        const newStock = selectedLowProduct.Cantidad_Producto - quantity;
        const { error: updateError } = await supabaseClient
            .from('PRODUCTOS')
            .update({ 
                Cantidad_Producto: newStock,
                updated_at: new Date().toISOString()
            })
            .eq('id_Producto', selectedLowProduct.id_Producto);
        if (updateError) throw updateError;
        showMessage('Baja registrada exitosamente', 'success');
        document.getElementById('lowProductSearch').value = '';
        document.getElementById('lowSizeSelect').innerHTML = '<option value="">Seleccionar tamaño</option>';
        document.getElementById('lowSizeSelect').disabled = true;
        document.getElementById('lowQuantity').value = '1';
        selectedLowProduct = null;
        await loadProducts();
    } catch (error) {
        console.error('Error registrando baja:', error);
        showMessage('Error al registrar la baja', 'error');
    }
}

// ===== FUNCIONES DE FINANZAS =====

function displayTransactions(transactions) {
    const tbody = document.querySelector('#transactionsTable tbody');
    if (transactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9">No hay transacciones registradas para el período seleccionado.</td></tr>';
        return;
    }
    let ingresosTotal = 0;
    let ventasTotal = 0;
    let bajasTotal = 0;
    
    tbody.innerHTML = transactions.map(transaccion => {
        const monto = Number(transaccion.PrecioTotal_Transaccion) || 0;
        const isBaja = transaccion.Tipo_Transaccion === 'Baja';
        const isIngreso = transaccion.Tipo_Transaccion === 'Entrada';
        const isVenta = transaccion.Tipo_Transaccion === 'Salida';
        
        // Acumular totales según tipo
        if (isBaja) {
            bajasTotal += monto;
        } else if (isIngreso) {
            ingresosTotal += monto;
        } else if (isVenta) {
            ventasTotal += monto;
        }
        
        // Determinar si es una fila de baja para aplicar estilos
        const rowClass = isBaja ? 'fila-baja' : '';
        
        return `
            <tr class="${rowClass}">
                <td>${new Date(transaccion.Fecha_Transaccion).toLocaleDateString()}</td>
                <td>${transaccion.Tipo_Transaccion}</td>
                <td>${transaccion.PRODUCTOS?.Nombre_Producto || transaccion.Nombre_Producto || 'N/A'}</td>
                <td>${transaccion.PRODUCTOS?.Tipo_Cant_Producto || transaccion.Tipo_Cant_Producto || 'N/A'}</td>
                <td>${transaccion.Cantidad_Transaccion}</td>
                <td>${isBaja ? '-$' : '$'}${Math.abs(transaccion.PrecioUnitario_Transaccion)}</td>
                <td>${isBaja ? '-$' : '$'}${Math.abs(transaccion.PrecioTotal_Transaccion)}</td>
                <td>${transaccion.USUARIOS?.Nombre_Usuario || transaccion.Nombre_Usuario || 'N/A'}</td>
                <td>${transaccion.BODEGA?.Nombre_Bodega || transaccion.Nombre_Bodega || 'N/A'}</td>
            </tr>
        `;
    }).join('');
    
    // Calcular total real: ingresos + ventas - bajas
    const totalReal = ingresosTotal + ventasTotal - bajasTotal;
    
    // Agregar fila de total con ingresos totales
    tbody.innerHTML += `<tr style="background:#ffe4b5;font-weight:bold;font-size:var(--font-size-large);">
        <td colspan="6" style="text-align:right;">Ingresos totales del mes:</td>
        <td colspan="3" style="color:var(--artisanal-primary);">$${totalReal.toFixed(2)}</td>
    </tr>`;
}

async function filterFinances() {
    // Verificar permisos antes de acceder a finanzas
    if (!checkPermissionBeforeAction('finanzas', 'ver finanzas')) {
        return;
    }
    const monthSelect = document.getElementById('financeMonthSelect').value;
    try {
        console.log('Filtrando finanzas:', { monthSelect });
        // Cargar todas las transacciones
        const user = getCurrentUser();
        if (!user) return;
        const { data, error } = await supabaseClient
            .from('TRANSACCION')
            .select(`*, PRODUCTOS(Nombre_Producto, Tipo_Cant_Producto), USUARIOS(Nombre_Usuario), BODEGA(Nombre_Bodega)`)
            .eq('id_Empresa', user.empresa_id)
            .order('Fecha_Transaccion', { ascending: false });
        if (error) throw error;
        // Filtrar por mes seleccionado
        let filtered = data;
        if (monthSelect) {
            const [year, month] = monthSelect.split('-');
            filtered = data.filter(t => {
                const fecha = new Date(t.Fecha_Transaccion);
                return fecha.getFullYear() == year && (fecha.getMonth() + 1) == parseInt(month);
            });
        }
        displayTransactions(filtered || []);
    } catch (error) {
        console.error('Error filtrando transacciones:', error);
        showMessage('Error al filtrar las transacciones', 'error');
    }
}

// ===== FUNCIONES AUXILIARES =====
function showMessage(message, type = 'success') {
    let container = document.getElementById('globalMessages');
    if (!container) {
        container = document.createElement('div');
        container.id = 'globalMessages';
        document.body.prepend(container);
    }
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;
    messageElement.textContent = message;
    messageElement.style.pointerEvents = 'auto';
    messageElement.style.margin = '8px 0';
    messageElement.style.maxWidth = '420px';
    messageElement.style.width = '90%';
    messageElement.style.textAlign = 'center';
    container.appendChild(messageElement);
    setTimeout(() => {
        messageElement.remove();
    }, 3000);
}

async function handleLogout() {
    try {
        console.log('Cerrando sesión...');
        
        // Simular cierre de sesión
        showMessage('Sesión cerrada exitosamente', 'success');
        
        // Redirigir a la página principal
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
        
    } catch (error) {
        console.error('Error cerrando sesión:', error);
        showMessage('Error al cerrar sesión', 'error');
    }
}

function handleOCR(e) {
  if (e && e.target) {
    if (e.target.closest && e.target.closest('#ocrButtonEntradas')) ocrOrigin = 'entradas';
    else if (e.target.closest && e.target.closest('#ocrButtonVentas')) ocrOrigin = 'salidas';
    else if (e.target.closest && e.target.closest('#ocrButtonBajas')) ocrOrigin = 'bajas';
    else ocrOrigin = null;
  }
  showOcrModalInstructions();
}

// Event listeners adicionales
document.addEventListener('change', function(e) {
    if (e.target.id === 'warehouseSelect') {
        loadProducts();
    }
}); 

async function fillWarehouseSelect() {
    const user = getCurrentUser();
    if (!user) {
        console.warn('No se pudo obtener información del usuario para llenar select de bodega');
        return;
    }
    try {
        const { data, error } = await supabaseClient
            .from('BODEGA')
            .select('*')
            .eq('id_Empresa', user.empresa_id);
        if (error) throw error;
        const select = document.getElementById('warehouseSelect');
        select.innerHTML = '<option value="">Selecciona una bodega</option>';
        (data || []).forEach(b => {
            const option = document.createElement('option');
            option.value = b.id_Bodega;
            option.textContent = b.Nombre_Bodega;
            select.appendChild(option);
        });
    } catch (error) {
        showMessage('Error al cargar las bodegas', 'error');
    }
} 

// === MODAL DETALLES COMPLETOS DE PRODUCTO ===

// Variables globales para el modal
let currentProduct = null;

// Función para obtener el rol actual
function getCurrentUserRoleForModal() {
    return localStorage.getItem('Rol_Usuario') || '';
}

// Función para mostrar el producto en modo vista
function showProductView(producto) {
    const fullProductDetailsContent = document.getElementById('fullProductDetailsContent');
    if (!fullProductDetailsContent) return;
    
    fullProductDetailsContent.innerHTML = `
        <table style="width:100%;border-collapse:collapse;">
            <tbody>
                <tr><th style='text-align:left'>Nombre del Producto</th><td>${producto.Nombre_Producto}</td></tr>
                <tr><th style='text-align:left'>Cantidad de Producto</th><td>${producto.Cantidad_Producto}</td></tr>
                <tr><th style='text-align:left'>Precio de Salida</th><td>$${producto.PrecioSalida_Producto || 'N/A'}</td></tr>
                <tr><th style='text-align:left'>Tipo de Cantidad</th><td>${producto.Tipo_Cant_Producto}</td></tr>
                <tr><th style='text-align:left'>Precio Total</th><td>$${producto.PrecioTotal_Producto || 'N/A'}</td></tr>
                <tr><th style='text-align:left'>Precio por Docena</th><td>$${producto.PrecioDocena_Producto || 'N/A'}</td></tr>
                <tr><th style='text-align:left'>Precio de Entrada</th><td>$${producto.PrecioEntrada_Producto || 'N/A'}</td></tr>
                <tr><th style='text-align:left'>Fecha de Entrada</th><td>${producto.created_at ? new Date(producto.created_at).toLocaleString('es-ES') : 'N/A'}</td></tr>
                <tr><th style='text-align:left'>Fecha de Modificación</th><td>${producto.updated_at ? new Date(producto.updated_at).toLocaleString('es-ES') : 'N/A'}</td></tr>
            </tbody>
        </table>
    `;
}









// Función para cerrar el modal
function closeModal() {
    const fullProductModal = document.getElementById('fullProductDetailModal');
    if (fullProductModal) {
        fullProductModal.style.display = 'none';
        currentProduct = null;
    }
}





// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Manejar errores de audio/video que puedan interferir
    window.addEventListener('error', (e) => {
        if (e.message && e.message.includes('play()')) {
            console.warn('Error de audio detectado, ignorando...');
            e.preventDefault();
            return false;
        }
    });

    const productsTable = document.getElementById('productsTable');
    const fullProductModal = document.getElementById('fullProductDetailModal');
    const fullProductDetailsContent = document.getElementById('fullProductDetailsContent');
    const closeFullProductModal = document.getElementById('closeFullProductModal');


    // Si no existe el modal, no continuar
    if (!fullProductModal || !fullProductDetailsContent) {
        console.warn('Modal de productos no encontrado');
        return;
    }



    // Mostrar modal solo si el rol es Dueño o Capturista
    if (productsTable) {
        productsTable.addEventListener('click', async (e) => {
            let tr = e.target.closest('tr[data-product-id]');
            if (!tr) return;
            const role = getCurrentUserRoleForModal();
            if (role !== 'Dueño' && role !== 'Capturista') return;
            const productId = tr.getAttribute('data-product-id');
            if (!productId) return;
            
            // Obtener datos completos del producto desde Supabase
            try {
                const user = getCurrentUser && getCurrentUser();
                const { data: producto, error } = await supabaseClient
                    .from('PRODUCTOS')
                    .select('*')
                    .eq('id_Producto', productId)
                    .eq('id_Empresa', user ? user.empresa_id : null)
                    .single();
                    
                if (error || !producto) {
                    fullProductDetailsContent.innerHTML = '<p style="color:red">No se pudo cargar la información del producto.</p>';
                } else {
                    currentProduct = producto;
                    showProductView(producto);
                }
                fullProductModal.style.display = 'block';
            } catch (err) {
                console.error('Error cargando producto:', err);
                fullProductDetailsContent.innerHTML = '<p style="color:red">Error al cargar el producto.</p>';
                fullProductModal.style.display = 'block';
            }
        });
    }



    // Cerrar modal
    if (closeFullProductModal) {
        closeFullProductModal.addEventListener('click', closeModal);
    }
    
    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', (e) => {
        if (e.target === fullProductModal) {
            closeModal();
        }
    });
});

// --- AUTOCOMPLETADO ENTRADAS ---
let entrySelectedProduct = null;
const entryProductName = document.getElementById('entryProductName');
const entrySearchResults = document.getElementById('entrySearchResults');
const entryWarehouseSelect = document.getElementById('entryWarehouseSelect');
const entryStockInfo = document.getElementById('entryStockInfo');
const entryFinalStockInfo = document.getElementById('entryFinalStockInfo');

entryProductName.addEventListener('input', async function() {
    const searchTerm = this.value.trim();
    const warehouseId = entryWarehouseSelect.value;
    if (!warehouseId || searchTerm.length < 2) {
        entrySearchResults.style.display = 'none';
        entrySearchResults.classList.remove('active');
        entrySelectedProduct = null;
        entryStockInfo.textContent = '';
        entryFinalStockInfo.textContent = '';
        return;
    }
    // Buscar productos existentes en la bodega
    try {
        const { data: productos, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Bodega', warehouseId)
            .ilike('Nombre_Producto', `%${searchTerm}%`);
        if (error) throw error;
        if (!productos || productos.length === 0) {
            entrySearchResults.style.display = 'none';
            entrySearchResults.classList.remove('active');
            entrySelectedProduct = null;
            entryStockInfo.textContent = '';
            entryFinalStockInfo.textContent = '';
            return;
        }
        entrySearchResults.innerHTML = productos.map(producto => `
            <div class="search-result-item" data-product='${JSON.stringify(producto)}'>
                ${producto.Nombre_Producto} - ${producto.Tipo_Cant_Producto ? producto.Tipo_Cant_Producto : ''}
            </div>
        `).join('');
        entrySearchResults.style.display = 'block';
        entrySearchResults.classList.add('active');
    } catch (err) {
        entrySearchResults.style.display = 'none';
        entrySearchResults.classList.remove('active');
        entrySelectedProduct = null;
        entryStockInfo.textContent = '';
        entryFinalStockInfo.textContent = '';
    }
});

entrySearchResults.addEventListener('click', function(e) {
    const item = e.target.closest('.search-result-item');
    if (item) {
        const producto = JSON.parse(item.dataset.product);
        entrySelectedProduct = producto;
        entryProductName.value = producto.Nombre_Producto;
        // Llenar campos automáticamente
        document.getElementById('entrySizeNumber').value = parseFloat(producto.Tipo_Cant_Producto) || '';
        // Detectar tipo de tamaño (litros, kilos, etc)
        const tipo = (producto.Tipo_Cant_Producto || '').toLowerCase().includes('l') ? 'litros' :
                     (producto.Tipo_Cant_Producto || '').toLowerCase().includes('k') ? 'kilos' :
                     (producto.Tipo_Cant_Producto || '').toLowerCase().includes('ml') ? 'mililitros' : '';
        document.getElementById('entrySizeType').value = tipo;
        document.getElementById('entryEntryPriceUnit').value = producto.PrecioEntrada_Producto || '';
        document.getElementById('entryEntryPriceTotal').value = producto.PrecioTotal_Producto || '';
        document.getElementById('entrySalePriceUnit').value = producto.PrecioSalida_Producto || '';
        document.getElementById('entrySalePriceDozen').value = producto.PrecioDocena_Producto || '';
        document.getElementById('entryStockUnit').value = '';
        document.getElementById('entryStockDozen').value = '';
        // Mostrar stock actual
        entryStockInfo.textContent = `Stock actual: ${producto.Cantidad_Producto}`;
        entryFinalStockInfo.textContent = '';
        entrySearchResults.style.display = 'none';
        entrySearchResults.classList.remove('active');
    }
});
// Si el usuario borra el input, limpiar el menú y los campos de stock
entryProductName.addEventListener('blur', function() {
    setTimeout(() => {
        entrySearchResults.style.display = 'none';
        entrySearchResults.classList.remove('active');
    }, 200);
});
entryProductName.addEventListener('input', function() {
    if (!this.value.trim()) {
        entrySelectedProduct = null;
        entryStockInfo.textContent = '';
        entryFinalStockInfo.textContent = '';
    }
});
// Al escribir cantidad, mostrar stock final
function updateEntryFinalStock() {
    if (!entrySelectedProduct) {
        entryFinalStockInfo.textContent = '';
        return;
    }
    const cantidadUnidad = parseInt(document.getElementById('entryStockUnit').value) || 0;
    const cantidadDocena = parseInt(document.getElementById('entryStockDozen').value) || 0;
    const cantidadTotal = cantidadUnidad + (cantidadDocena * 12);
    if (cantidadTotal > 0) {
        const stockFinal = (parseInt(entrySelectedProduct.Cantidad_Producto) || 0) + cantidadTotal;
        entryFinalStockInfo.textContent = `Stock final: ${stockFinal}`;
    } else {
        entryFinalStockInfo.textContent = '';
    }
}
document.getElementById('entryStockUnit').addEventListener('input', updateEntryFinalStock);
document.getElementById('entryStockDozen').addEventListener('input', updateEntryFinalStock);

// Mostrar stock actual en bajas al seleccionar producto y tamaño
const lowProductSearch = document.getElementById('lowProductSearch');
const lowSizeSelect = document.getElementById('lowSizeSelect');
const lowStockInfo = document.getElementById('lowStockInfo');
// let selectedLowProduct = null; // Eliminar esta línea duplicada

function updateLowStockInfo() {
    if (selectedLowProduct && selectedLowProduct.Cantidad_Producto !== undefined) {
        lowStockInfo.textContent = `Stock actual: ${selectedLowProduct.Cantidad_Producto}`;
    } else {
        lowStockInfo.textContent = '';
    }
}

lowProductSearch.addEventListener('input', function() {
    lowStockInfo.textContent = '';
});
lowSizeSelect.addEventListener('change', function() {
    const nombre = lowProductSearch.value;
    const tamano = this.value;
    // Buscar el producto exacto
    if (window.lowProductsCache) {
        selectedLowProduct = window.lowProductsCache.find(p => p.Nombre_Producto === nombre && p.Tipo_Cant_Producto === tamano);
        updateLowStockInfo();
    }
});
// Si el usuario selecciona producto desde el autocompletado
const lowSearchResults = document.getElementById('lowSearchResults');
if (lowSearchResults) {
    lowSearchResults.addEventListener('click', function(e) {
        setTimeout(updateLowStockInfo, 200);
    });
} 

// Ajuste de lógica de cantidad en Entradas
const entryStockUnitInput = document.getElementById('entryStockUnit');
const entryStockDozenInput = document.getElementById('entryStockDozen');
if (entryStockUnitInput && entryStockDozenInput) {
    entryStockUnitInput.addEventListener('input', () => {
        // No actualizar docena
    });
    entryStockDozenInput.addEventListener('input', (e) => {
        const dozenValue = parseInt(e.target.value) || 0;
        entryStockUnitInput.value = dozenValue > 0 ? dozenValue * 12 : '';
    });
} 

// ...
// 1. Al cargar la página, deshabilitar el campo de búsqueda de producto y los campos de cantidad/tamaño/botones
window.addEventListener('DOMContentLoaded', function() {
    const saleWarehouseSelect = document.getElementById('saleWarehouseSelect');
    const saleProductSearch = document.getElementById('saleProductSearch');
    const saleQuantityUnit = document.getElementById('saleQuantityUnit');
    const saleQuantityDozen = document.getElementById('saleQuantityDozen');
    const saleSizeSelect = document.getElementById('saleSizeSelect');
    const addByUnitBtn = document.getElementById('addByUnitBtn');
    const addByDozenBtn = document.getElementById('addByDozenBtn');

    function setVentaFieldsEnabled(enabled) {
        saleProductSearch.disabled = !enabled;
        saleProductSearch.placeholder = enabled ? 'Buscar producto...' : 'Selecciona una bodega primero';
        saleQuantityUnit.disabled = true;
        saleQuantityDozen.disabled = true;
        saleSizeSelect.disabled = true;
        addByUnitBtn.disabled = true;
        addByDozenBtn.disabled = true;
    }

    // Inicialmente deshabilitado
    setVentaFieldsEnabled(false);

    // Al cambiar la bodega
    saleWarehouseSelect.addEventListener('change', function() {
        const bodegaSeleccionada = !!this.value;
        setVentaFieldsEnabled(bodegaSeleccionada);
        // Limpiar campos
        saleProductSearch.value = '';
        saleQuantityUnit.value = '';
        saleQuantityDozen.value = '';
        saleSizeSelect.innerHTML = '<option value="">Seleccionar tamaño</option>';
        saleSizeSelect.disabled = true;
        selectedProduct = null;
        ocultarStockSeleccionado();
    });

    // Al seleccionar producto, habilitar cantidad, tamaño y botones
    saleProductSearch.addEventListener('input', function() {
        if (!saleWarehouseSelect.value) {
            saleProductSearch.value = '';
            showMessage('Selecciona una bodega primero', 'error');
            setVentaFieldsEnabled(false);
            return;
        }
    });

    // Hook en selección de producto (autocomplete)
    saleSearchResults.addEventListener('click', function(e) {
        const item = e.target.closest('.search-result-item');
        if (item) {
            // ... lógica existente ...
            saleQuantityUnit.disabled = false;
            saleQuantityDozen.disabled = false;
            saleSizeSelect.disabled = false;
            addByUnitBtn.disabled = false;
            addByDozenBtn.disabled = false;
        }
    });

    // Si se borra el producto, deshabilitar campos
    saleProductSearch.addEventListener('input', function() {
        if (!this.value.trim()) {
            saleQuantityUnit.disabled = true;
            saleQuantityDozen.disabled = true;
            saleSizeSelect.disabled = true;
            addByUnitBtn.disabled = true;
            addByDozenBtn.disabled = true;
        }
    });
});
// ...

// Lógica automática para la sección de entradas
function setupEntradasAutoCalculo() {
    const cantidadUnidad = document.getElementById('entryStockUnit');
    const precioUnitario = document.getElementById('entryEntryPriceUnit');
    const precioTotal = document.getElementById('entryEntryPriceTotal');
    const precioVentaUnidad = document.getElementById('entrySalePriceUnit');
    const precioVentaDocena = document.getElementById('entrySalePriceDozen');

    function getCantidad() {
        return parseInt(cantidadUnidad.value) || 0;
    }
    function getPrecioUnitario() {
        return parseFloat(precioUnitario.value) || 0;
    }
    function getPrecioTotal() {
        return parseFloat(precioTotal.value) || 0;
    }

    // 1. Si hay cantidad y precio unitario, calcular precio total
    function calcularPrecioTotal() {
        const cantidad = getCantidad();
        const unitario = getPrecioUnitario();
        if (cantidad > 0 && unitario > 0) {
            precioTotal.value = (cantidad * unitario).toFixed(2);
        }
    }
    // 2. Si hay cantidad y precio total, calcular precio unitario
    function calcularPrecioUnitario() {
        const cantidad = getCantidad();
        const total = getPrecioTotal();
        if (cantidad > 0 && total > 0) {
            precioUnitario.value = (total / cantidad).toFixed(2);
        }
    }
    // 3. Calcular precios de venta
    function calcularPreciosVenta() {
        const cantidad = getCantidad();
        const unitario = getPrecioUnitario();
        if (cantidad > 0 && unitario > 0) {
            if (cantidad < 100) {
                precioVentaUnidad.value = ((unitario * 2) + 10).toFixed(2);
                const precioCompraDocena = unitario * 12;
                precioVentaDocena.value = ((precioCompraDocena * 2) + 10).toFixed(2);
            } else {
                const ventaDocena = ((unitario * 12) * 2) + 10;
                precioVentaDocena.value = ventaDocena.toFixed(2);
                precioVentaUnidad.value = ((ventaDocena / 12) + 5).toFixed(2);
            }
        }
    }
    // Listeners
    cantidadUnidad.addEventListener('input', function() {
        calcularPrecioTotal();
        calcularPreciosVenta();
    });
    precioUnitario.addEventListener('input', function() {
        calcularPrecioTotal();
        calcularPreciosVenta();
    });
    precioTotal.addEventListener('input', function() {
        calcularPrecioUnitario();
        calcularPreciosVenta();
    });
}
// Llamar a la función al cargar la página
window.addEventListener('DOMContentLoaded', function() {
    setupEntradasAutoCalculo();
});

// === OCR/IA INTEGRACIÓN ===
// Palabras clave para normalización y corrección
const OCR_KEYWORDS = [
  // Nombres de productos básicos
  'Cazuela','Olla','Jarro','Plato','Taza','Vasija','Jarra','Comal','Tazón','Tapadera','Florero','Candelabro','Tetera','Salsero','Peltre','Ensaladera','Platón',
  'Molcajete','Tejolote','Metate','Piedra','Mortero','Plancha','Aplanador','Tortillera','Piedra para carne','Piedra redonda','Base','Disco',
  'Cantarito','Cantaritos','Cazuelas','Ollas','Jarros','Platos','Tazas','Vasijas','Jarras','Comales','Tazones','Tapaderas','Floreros','Candelabros','Teteras','Salseros','Peltres','Ensaladeras','Platones',
  'Molcajetes','Tejolotes','Metates','Piedras','Morteros','Planchas','Aplanadores','Tortilleras','Bases','Discos',
  
  // Combinaciones de productos (nuevas)
  'Cazuela con tapa','Cazuela sin tapa','Olla con tapa','Olla sin tapa','Jarro con tapa','Jarro sin tapa',
  'Cazuelas con tapa','Cazuelas sin tapa','Ollas con tapa','Ollas sin tapa','Jarros con tapa','Jarros sin tapa',
  'Cazuela chica','Cazuela mediana','Cazuela grande','Cazuela jumbo',
  'Olla chica','Olla mediana','Olla grande','Olla jumbo',
  'Jarro chico','Jarro mediano','Jarro grande',
  
  // Tipos de tamaño permitidos
  'Litros','Kilos','Pulgadas','Mililitros','ml','L','Kg','cm','m','Unidad','Piezas','Pzas',
  
  // Características adicionales
  'Tapa','Con tapa','Sin tapa','Chica','Mediana','Grande','Jumbo','Color','Liso','Rayado','Esmaltado','Natural','Decorado','Barro rojo','Barro negro','Barro bruñido','Cerámica alta','Piedra gris','Piedra negra','Vidriado','Rústico','Artesanal','Hecho a mano'
];

// Tipos de tamaño válidos para normalización
const VALID_SIZE_TYPES = ['litros', 'mililitros', 'kilos', 'pulgadas'];

let ocrOrigin = null; // 'entradas', 'salidas', 'bajas'

function showOcrModalInstructions() {
  const modal = document.getElementById('ocrModal');
  const content = document.getElementById('ocrModalContent');
  content.innerHTML = `
    <button class="ocr-modal-close" onclick="closeOcrModal()">&times;</button>
    <h2 style="color:#8B4513;text-align:center;">Captura de Lista por Foto (OCR)</h2>
    <div class="ocr-modal-instructions">
      <ul style="margin-bottom:0;">
        <li>Asegúrese de que la lista esté bien iluminada y legible.</li>
        <li>Evite sombras, reflejos o dobleces en la hoja.</li>
        <li>Coloque la lista sobre una superficie plana y tome la foto desde arriba.</li>
        <li>Capture una lista de productos a la vez, cada producto en una línea horizontal.</li>
        <li>Evite escribir sobre líneas o cuadros que puedan confundir el OCR, preferiblemente en hoja blanca.</li>
        <li>Para mejores resultados manuscritos, use letra clara y separada.</li>
        <li>La lista tiene que tener la siguiente estructura:</li>
        <li style="list-style: none;">(cantidad en unidades) (nombre del producto) (tamaño ej. 1 Litro) (precio total de compra)</li>
        <li>No ocupes fracciones ocupa solo números decimales.</li>
        <li>No ocupes abreviaciones, ocupa nombres completos.</li>   
    </ul>
    </div>
    <div class="ocr-modal-btns">
      <button  style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="closeOcrModal()" >
        Regresar
        <img src="Panel/Cerrar.png" alt="X" style="width:40px;height:45px;margin-left:8px;">
      </button>
      <button class="ocr-modal-btn"style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="showOcrModalCapture()">
        Iniciar Captura
        <img src="Panel/Ocr.png" alt="OCR" style="width:40px;height:45px;margin-left:8px;">
      </button>
    </div>
  `;
  modal.classList.add('active');
  modal.style.display = 'flex';
}
window.closeOcrModal = function() {
  const modal = document.getElementById('ocrModal');
  modal.classList.remove('active');
  modal.style.display = 'none';
  ocrOrigin = null;
};

function showOcrModalCapture() {
  const content = document.getElementById('ocrModalContent');
  content.innerHTML = `
    <button class="ocr-modal-close" onclick="closeOcrModal()">&times;</button>
    <h2 style="color:#8B4513;text-align:center;">Sube o toma una foto de la lista</h2>
    <div class="ocr-modal-btns" style="margin-bottom:18px;">
      <button class="ocr-modal-btn"style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="showOcrModalInstructions()">
        Regresar
        <img src="Panel/Cerrar.png" alt="X" style="width:40px;height:40px;margin-left:8px;">
      </button>
      <button class="ocr-modal-btn" style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="document.getElementById('ocrInputFile').click()">
        Añadir Archivos
        <img src="Panel/Entradas.png" alt="Archivo" style="width:40px;height:40px;margin-left:8px;">
      </button>
      <button class="ocr-modal-btn" style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="startOcrCameraCapture()">
        Tomar Foto
        <img src="Panel/Ocr.png" alt="OCR" style="width:40px;height:40px;margin-left:8px;">
      </button>
    </div>
    <input type="file" id="ocrInputFile" accept="image/*" style="display:none;">
    <div id="ocrCameraContainer" style="display:none;"></div>
    <div id="ocrImagePreview" class="ocr-modal-preview"></div>
  `;
  document.getElementById('ocrInputFile').onchange = function(e) {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = function(ev) {
        showOcrModalPreprocess(ev.target.result);
      };
      reader.readAsDataURL(file);
    }
  };
}
window.startOcrCameraCapture = function() {
  const container = document.getElementById('ocrCameraContainer');
  container.style.display = 'block';
  container.innerHTML = ` 
    <video id="ocrVideo" autoplay playsinline style="width:100%; max-width:400px; border-radius:10px; display:block; margin:0 auto; border: 4px solid #0a0202ff;"></video>
    <div class="ocr-modal-btns" style="margin-top:10px;">
      <button class="ocr-modal-btn" style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="captureOcrPhoto()">
        Capturar Foto
        <img src="Panel/Ocr.png" alt="OCR" style="width:40px;height:40px;margin-left:8px;">
      </button>
      <button class="ocr-modal-btn"  style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="stopOcrCamera()">
        Cancelar
        <img src="Panel/Cerrar.png" alt="X" style="width:40px;height:40px;margin-left:8px;">
      </button>
    </div>
    <canvas id="ocrVideoCanvas" style="display:none;"></canvas>
  `;
  navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
    const video = document.getElementById('ocrVideo');
    video.srcObject = stream;
    video.play();
  });
};
window.captureOcrPhoto = function() {
  const video = document.getElementById('ocrVideo');
  const canvas = document.getElementById('ocrVideoCanvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);
  const dataUrl = canvas.toDataURL('image/png');
  stopOcrCamera();
  showOcrModalPreprocess(dataUrl);
};
window.stopOcrCamera = function() {
  const video = document.getElementById('ocrVideo');
  if (video && video.srcObject) {
    video.srcObject.getTracks().forEach(track => track.stop());
  }
  document.getElementById('ocrCameraContainer').style.display = 'none';
  document.getElementById('ocrCameraContainer').innerHTML = '';
};

function showOcrModalPreprocess(imgDataUrl) {
  const content = document.getElementById('ocrModalContent');
  content.innerHTML = `
    <button class="ocr-modal-close" onclick="closeOcrModal()">&times;</button>
    <h2 style="color:#8B4513;text-align:center;">Previsualización y Mejora de Imagen</h2>
    <div class="ocr-modal-preview" style="text-align:center;"><canvas id="ocrPreCanvas"></canvas></div>
    <div id="ocrQualityWarning"></div>
    <div class="ocr-modal-btns">
      <button class="ocr-modal-btn" style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="showOcrModalCapture()">
        No, tomar otra
        <img src="Panel/Ocr.png" alt="OCR" style="width:40px;height:40px;margin-left:8px;">
      </button>
      <button class="ocr-modal-btn" style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;"  id="ocrPreprocessConfirmBtn">
        Sí, usar esta foto
        <img src="Panel/Entradas.png" alt="Ver" style="width:40px;height:40px;margin-left:8px;">
      </button>
    </div>
  `;
  const img = new window.Image();
  img.onload = function() {
    const canvas = document.getElementById('ocrPreCanvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    if (typeof cv === 'undefined' || !cv.imread) {
      setTimeout(() => showOcrModalPreprocess(imgDataUrl), 300);
      return;
    }
    let src = cv.imread(canvas);
    let dst = new cv.Mat();
    cv.cvtColor(src, src, cv.COLOR_RGBA2GRAY, 0);
    cv.adaptiveThreshold(src, dst, 255, cv.ADAPTIVE_THRESH_GAUSSIAN_C, cv.THRESH_BINARY, 25, 15);
    cv.equalizeHist(dst, dst);
    cv.imshow(canvas, dst);
    const quality = analyzeOcrImageQuality(dst);
    const warningDiv = document.getElementById('ocrQualityWarning');
    if (quality.blur || quality.lowContrast) {
      warningDiv.innerHTML = `<div class='ocr-modal-warning'>La calidad de la imagen es baja (${quality.blur ? 'borrosa' : ''}${quality.blur && quality.lowContrast ? ' y ' : ''}${quality.lowContrast ? 'poco contraste' : ''}). Esto podría afectar la precisión del OCR. Considere tomar otra foto con mejor iluminación/enfoque.</div>`;
    } else {
      warningDiv.innerHTML = '';
    }
    src.delete(); dst.delete();
    document.getElementById('ocrPreprocessConfirmBtn').onclick = function() {
      showOcrModalProcessing(canvas.toDataURL('image/png'));
    };
  };
  img.src = imgDataUrl;
}
function analyzeOcrImageQuality(mat) {
  let lap = new cv.Mat();
  cv.Laplacian(mat, lap, cv.CV_64F);
  let mean = new cv.Mat();
  let stddev = new cv.Mat();
  cv.meanStdDev(lap, mean, stddev);
  const variance = stddev.doubleAt(0,0) ** 2;
  lap.delete(); mean.delete(); stddev.delete();
  let minMax = cv.minMaxLoc(mat);
  const contrast = minMax.maxVal - minMax.minVal;
  return {
    blur: variance < 100,
    lowContrast: contrast < 60
  };
}
function showOcrModalProcessing(imgDataUrl) {
  const content = document.getElementById('ocrModalContent');
  content.innerHTML = `
    <button class="ocr-modal-close" onclick="closeOcrModal()">&times;</button>
    <h2 style="color:#8B4513;text-align:center;">Reconociendo texto...</h2>
    <div class="ocr-modal-processing">Procesando imagen, por favor espere...</div>
  `;
  Tesseract.recognize(imgDataUrl, 'spa', {
    logger: m => {
      if (m.status === 'recognizing text') {
        content.querySelector('.ocr-modal-processing').textContent = `Reconociendo texto: ${Math.round(m.progress*100)}%`;
      }
    },
    tessedit_pageseg_mode: 6,
    tessedit_ocr_engine_mode: 1,
    tessedit_char_whitelist: '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZáéíóúÁÉÍÓÚñÑ$.,/ ½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅐⅛⅜⅝⅞',
    tessedit_do_invert: 0,
    tessedit_image_border: 10,
    textord_heavy_nr: 1,
    textord_min_linesize: 2.0
  }).then(({ data }) => {
    showOcrModalResults(data.text);
  }).catch(err => {
    showMessage('Error en el OCR: ' + err, 'error');
    closeOcrModal();
  });
}
function showOcrModalResults(ocrText) {
  console.log('Texto OCR original:', ocrText);
  const productos = parseOcrText(ocrText);
  console.log('Productos procesados:', productos);
  renderOcrResultsTable(productos);
}
function renderOcrResultsTable(productos) {
  const content = document.getElementById('ocrModalContent');
  let bodegasOptions = '';
  const selectId = 'ocrBodegaSelect';
  const bodegas = Array.from(document.querySelectorAll('#entryWarehouseSelect option')).map(opt => ({ value: opt.value, text: opt.textContent })).filter(b => b.value);
  bodegasOptions = bodegas.map(b => `<option value="${b.value}">${b.text}</option>`).join('');
  
  // Mostrar pantalla de verificación según el tipo de acción
  if (ocrOrigin === 'entradas') {
    showOcrVerificationIngresos(productos, bodegasOptions, selectId);
  } else if (ocrOrigin === 'salidas') {
    showOcrVerificationVentas(productos, bodegasOptions, selectId);
  } else if (ocrOrigin === 'bajas') {
    showOcrVerificationPerdidas(productos, bodegasOptions, selectId);
  }
  
  // NOTA: Los precios se actualizarán automáticamente cuando el usuario seleccione productos del menú de autocompletado
}

// Pantalla de verificación para INGRESOS
function showOcrVerificationIngresos(productos, bodegasOptions, selectId) {
  const content = document.getElementById('ocrModalContent');
  const tableRows = productos.map((p, i) => {
    const cantidadDocenas = (p.cantidad / 12).toFixed(2);
    const precioCompraUnidad = p.precioTotal && p.cantidad ? (p.precioTotal / p.cantidad).toFixed(2) : '0.00';
    
    return `<tr data-index="${i}">
      <td>${p.nombre}</td>
      <td>${p.cantidad}</td>
      <td>${cantidadDocenas}</td>
      <td>${p.capacidadNum} ${p.capacidadTipo}</td>
      <td>${precioCompraUnidad}</td>
      <td>${p.precioTotal}</td>
      <td>0.00</td>
      <td>0.00</td>
      <td>
        <button onclick="eliminarFilaIngresos(${i})" style="background: #ff4444; color: white; border: none; padding: 4px 8px; border-radius: 4px; cursor: pointer;">
          Eliminar
        </button>
      </td>
    </tr>`;
  }).join('');

  content.innerHTML = `
    <button class="ocr-modal-close" onclick="closeOcrModal()">&times;</button>
    <h2 style="color:#8B4513;text-align:center;">Verificación de Ingresos - OCR</h2>
    <div class="ocr-modal-select-bodega">
      <label for="${selectId}">Bodega:</label>
      <select id="${selectId}">${bodegasOptions}</select>
    </div>
    <div style="overflow-x:auto;">
      <table class="ocr-modal-table">
        <thead>
          <tr>
            <th>Nombre del producto</th>
            <th>Cantidad (unidades)</th>
            <th>Cantidad (docenas)</th>
            <th>Tamaño</th>
            <th>Precio compra (unidad)</th>
            <th>Precio compra (total)</th>
            <th>Precio venta (unidad)</th>
            <th>Precio venta (docena)</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>${tableRows}</tbody>
        <tfoot>
          <tr>
            <th colspan="5" style="text-align: right; font-weight: bold; font-size: 1.1em; z-index: 1000;">Total Compra:</th>
            <th id="totalIngresos" colspan="4" style="font-weight: bold; font-size: 1.1em;">$0.00</th>
          </tr>
        </tfoot>
      </table>
    </div>
    <div style="margin: 10px 0;">
      <button id="agregarFilaIngresos" style="background: #4CAF50; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
        + Agregar Fila
      </button>
    </div>
    <div class="ocr-modal-btns">
      <button class="ocr-modal-btn" style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="closeOcrModal()">
        Cancelar
        <img src="Panel/Cerrar.png" alt="X" style="width:40px;height:40px;margin-left:8px;">
      </button>
      <button class="ocr-modal-btn"style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" id="ocrProcessIngresosBtn">
        <img src="Panel/Entradas.png" alt="Registrar" style="width:40px;height:40px;margin-right:8px;">
        Registrar Ingreso
      </button>
    </div>
  `;

  // Agregar event listener para el botón de agregar fila
  document.getElementById('agregarFilaIngresos').addEventListener('click', agregarFilaIngresos);

  // Hacer campos editables después de un pequeño delay
  setTimeout(hacerCamposEditablesIngresos, 100);
  
  // Configurar búsqueda automática
  setTimeout(configurarBusquedaAutomaticaOCR, 200);
  
  // Ejecutar cálculos iniciales
  setTimeout(() => {
    const rows = content.querySelectorAll('tbody tr');
    rows.forEach(row => {
      actualizarCalculosIngresos(row);
    });
  }, 300);
  
  // Ejecutar cálculos iniciales para todas las filas
  setTimeout(() => {
    const rows = content.querySelectorAll('tbody tr');
    rows.forEach(row => {
      actualizarCalculosIngresos(row);
    });
  }, 100);
  
  document.getElementById('ocrProcessIngresosBtn').onclick = function() {
    const bodegaId = document.getElementById(selectId).value;
    if (!bodegaId) { 
      showMessage('Selecciona una bodega', 'error'); 
      return; 
    }
    
    const rows = Array.from(content.querySelectorAll('tbody tr'));
    const datos = rows.map(row => {
      const nombreInput = row.querySelector('input[data-field="nombre"]');
      const cantidadUnidadesInput = row.querySelector('input[data-field="cantidadUnidades"]');
      const cantidadDocenasInput = row.querySelector('input[data-field="cantidadDocenas"]');
      const tamañoInput = row.querySelector('input[data-field="tamaño"]');
      const precioCompraUnidadInput = row.querySelector('input[data-field="precioCompraUnidad"]');
      const precioCompraTotalInput = row.querySelector('input[data-field="precioCompraTotal"]');
      const precioVentaUnidadInput = row.querySelector('input[data-field="precioVentaUnidad"]');
      const precioVentaDocenaInput = row.querySelector('input[data-field="precioVentaDocena"]');
      
      return {
        nombre: nombreInput ? nombreInput.value : '',
        cantidad: parseFloat(cantidadUnidadesInput ? cantidadUnidadesInput.value : 0),
        cantidadDocenas: parseFloat(cantidadDocenasInput ? cantidadDocenasInput.value : 0),
        tamaño: tamañoInput ? tamañoInput.value : '',
        precioCompraUnidad: parseFloat(precioCompraUnidadInput ? precioCompraUnidadInput.value : 0),
        precioCompraTotal: parseFloat(precioCompraTotalInput ? precioCompraTotalInput.value : 0),
        precioVentaUnidad: parseFloat(precioVentaUnidadInput ? precioVentaUnidadInput.value : 0),
        precioVentaDocena: parseFloat(precioVentaDocenaInput ? precioVentaDocenaInput.value : 0)
      };
    });
    
    procesarIngresosOCR(datos, bodegaId);
  };
}

// Pantalla de verificación para VENTAS
function showOcrVerificationVentas(productos, bodegasOptions, selectId) {
  const content = document.getElementById('ocrModalContent');
  const tableRows = productos.map((p, i) => {
    const cantidadDocenas = (p.cantidad / 12).toFixed(2);
    return `<tr data-index="${i}">
      <td>${p.nombre}</td>
      <td>${p.capacidadNum} ${p.capacidadTipo}</td>
      <td>${p.cantidad}</td>
      <td>${cantidadDocenas}</td>
      <td>
        <input type="radio" name="tipoPrecio${i}" value="unidad" checked> Unidad
        <input type="radio" name="tipoPrecio${i}" value="docena"> Docena
      </td>
      <td>0.00</td>
      <td>0.00</td>
      <td>${p.precioTotal}</td>
      <td>
        <button type="button" class="eliminar-fila-btn" onclick="eliminarFilaVentas(${i})" style="background:#ff4444;color:white;border:none;padding:4px 8px;border-radius:4px;cursor:pointer;">
          Eliminar
        </button>
      </td>
    </tr>`;
  }).join('');

  content.innerHTML = `
    <button class="ocr-modal-close" onclick="closeOcrModal()">&times;</button>
    <h2 style="color:#8B4513;text-align:center;">Verificación de Ventas - OCR</h2>
    <div class="ocr-modal-select-bodega">
      <label for="${selectId}">Bodega:</label>
      <select id="${selectId}">${bodegasOptions}</select>
    </div>
    <div style="overflow-x:auto;">
      <table class="ocr-modal-table">
        <thead>
          <tr>
            <th>Nombre del producto</th>
            <th>Tamaño</th>
            <th>Cantidad (unidades)</th>
            <th>Cantidad (docenas)</th>
            <th>Seleccionar precio</th>
            <th>Precio (unidad)</th>
            <th>Precio (docena)</th>
            <th>Precio total</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>${tableRows}</tbody>
        <tfoot>
          <tr>
            <th colspan="7" style="text-align: right; z-index: 1000;">Total:</th>
            <th id="totalVentas">$0.00</th>
            <th></th>
          </tr>
        </tfoot>
      </table>
    </div>
    <div style="margin: 10px 0;">
      <button id="agregarFilaVentas" style="background: #4CAF50; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
        + Agregar Fila
      </button>
    </div>
    <div class="ocr-modal-btns">
      <button class="ocr-modal-btn" style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="closeOcrModal()">
        Cancelar
        <img src="Panel/Cerrar.png" alt="X" style="width:45px;height:45px;margin-left:8px;">
      </button>
      <button class="ocr-modal-btn" style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" id="ocrProcessVentasBtn">
        Registrar Venta
        <img src="Panel/Registrar.png" alt="Registrar" style="width:45px;height:45px;margin-left:8px;">
      </button>
    </div>
  `;

  // Agregar event listener para el botón de agregar fila
  document.getElementById('agregarFilaVentas').addEventListener('click', agregarFilaVentas);

  // Hacer campos editables después de un pequeño delay
  setTimeout(hacerCamposEditablesVentas, 100);
  
  // Configurar búsqueda automática
  //setTimeout(configurarBusquedaAutomaticaOCR, 200);
  
  // Ejecutar cálculos iniciales para todas las filas
  setTimeout(() => {
    const rows = content.querySelectorAll('tbody tr');
    rows.forEach(row => {
      actualizarCalculosVentas(row);
    });
  }, 300);
  
  // Ejecutar cálculos iniciales para todas las filas
  setTimeout(() => {
    const rows = content.querySelectorAll('tbody tr');
    rows.forEach(row => {
      actualizarCalculosVentas(row);
    });
  }, 100);
  
  // Cargar precios iniciales para productos existentes
  setTimeout(async () => {
    const tbody = content.querySelector('tbody');
    if (tbody) {
      await populateInitialOCRPrices(tbody, 'venta');
    }
  }, 200);
  
  // NOTA: Los precios se actualizarán automáticamente cuando el usuario seleccione productos del menú de autocompletado

  document.getElementById('ocrProcessVentasBtn').onclick = function() {
    const bodegaId = document.getElementById(selectId).value;
    if (!bodegaId) { 
      showMessage('Selecciona una bodega', 'error'); 
      return; 
    }
    
    const rows = Array.from(content.querySelectorAll('tbody tr'));
    const datos = rows.map(row => {
      const nombreInput = row.querySelector('input[data-field="nombre"]');
      const tamañoInput = row.querySelector('input[data-field="tamaño"]');
      const cantidadInput = row.querySelector('input[data-field="cantidad"]');
      const cantidadDocenasInput = row.querySelector('input[data-field="cantidadDocenas"]');
      const precioUnidadInput = row.querySelector('input[data-field="precioUnidad"]');
      const precioDocenaInput = row.querySelector('input[data-field="precioDocena"]');
      const montoTotalInput = row.querySelector('input[data-field="montoTotal"]');
      const radioButtons = row.querySelectorAll('input[type="radio"]');
      const tipoPrecioSeleccionado = Array.from(radioButtons).find(rb => rb.checked);
      
      return {
        nombre: nombreInput ? nombreInput.value : '',
        tamaño: tamañoInput ? tamañoInput.value : '',
        cantidad: parseFloat(cantidadInput ? cantidadInput.value : 0),
        cantidadDocenas: parseFloat(cantidadDocenasInput ? cantidadDocenasInput.value : 0),
        precioUnidad: parseFloat(precioUnidadInput ? precioUnidadInput.value : 0),
        precioDocena: parseFloat(precioDocenaInput ? precioDocenaInput.value : 0),
        precioTotal: parseFloat(montoTotalInput ? montoTotalInput.value : 0),
        tipoPrecio: tipoPrecioSeleccionado ? tipoPrecioSeleccionado.value : 'unidad'
      };
    });
    
    procesarVentasOCR(datos, bodegaId);
  };
}

// Pantalla de verificación para PÉRDIDAS
function showOcrVerificationPerdidas(productos, bodegasOptions, selectId) {
  const content = document.getElementById('ocrModalContent');
  const tableRows = productos.map((p, i) => {
    return `<tr data-index="${i}">
      <td>${p.nombre}</td>
      <td>${p.capacidadNum} ${p.capacidadTipo}</td>
      <td>${p.cantidad}</td>
      <td>0.00</td>
      <td>0.00</td>
      <td>
        <button type="button" class="eliminar-fila-btn" onclick="eliminarFilaPerdidas(${i})" style="background:#ff4444;color:white;border:none;padding:4px 8px;border-radius:4px;cursor:pointer;">
          Eliminar
        </button>
      </td>
    </tr>`;
  }).join('');

  content.innerHTML = `
    <button class="ocr-modal-close" onclick="closeOcrModal()">&times;</button>
    <h2 style="color:#8B4513;text-align:center;">Verificación de Pérdidas - OCR</h2>
    <div class="ocr-modal-select-bodega">
      <label for="${selectId}">Bodega:</label>
      <select id="${selectId}">${bodegasOptions}</select>
    </div>
    <div style="overflow-x:auto;">
      <table class="ocr-modal-table">
        <thead>
          <tr>
            <th>Nombre del producto</th>
            <th>Tamaño</th>
            <th>Cantidad (unidades)</th>
            <th>Precio</th>
            <th>Precio total</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>${tableRows}</tbody>
        <tfoot>
          <tr>
            <th colspan="4" style="text-align: right; z-index: 1000;">Total:</th>
            <th id="totalPerdidas">$0.00</th>
            <th></th>
          </tr>
        </tfoot>
      </table>
    </div>
    <div style="margin: 10px 0;">
      <button id="agregarFilaPerdidas" style="background: #4CAF50; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
        + Agregar Fila
      </button>
    </div>
    <div class="ocr-modal-btns">
      <button class="ocr-modal-btn" style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" onclick="closeOcrModal()">
        Cancelar
        <img src="Panel/Cerrar.png" alt="X" style="width:40px;height:40px;margin-left:8px;">
      </button>
      <button class="ocr-modal-btn" style="background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 14px 32px;
  font-size: 1.1em;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(139,69,19,0.08);
  transition: background 0.2s, transform 0.2s;" id="ocrProcessPerdidasBtn">
        Registrar Baja
        <img src="Panel/Bajas.png" alt="Registrar" style="width:40px;height:40px;margin-left:8px;">
      </button>
    </div>
  `;

  // Agregar event listener para el botón de agregar fila
  document.getElementById('agregarFilaPerdidas').addEventListener('click', agregarFilaPerdidas);

  // Hacer campos editables después de un pequeño delay
  setTimeout(hacerCamposEditablesPerdidas, 100);
  
  // Configurar búsqueda automática
  //setTimeout(configurarBusquedaAutomaticaOCR, 200);
  
  // Ejecutar cálculos iniciales para todas las filas
  setTimeout(() => {
    const rows = content.querySelectorAll('tbody tr');
    rows.forEach(row => {
      actualizarCalculosPerdidas(row);
    });
  }, 300);
  
  // Ejecutar cálculos iniciales para todas las filas
  setTimeout(() => {
    const rows = content.querySelectorAll('tbody tr');
    rows.forEach(row => {
      actualizarCalculosPerdidas(row);
    });
  }, 100);
  
  // Cargar precios iniciales para productos existentes
  setTimeout(async () => {
    const tbody = content.querySelector('tbody');
    if (tbody) {
      await populateInitialOCRPrices(tbody, 'baja');
    }
  }, 200);
  
  // NOTA: Los precios se actualizarán automáticamente cuando el usuario seleccione productos del menú de autocompletado

  document.getElementById('ocrProcessPerdidasBtn').onclick = function() {
    const bodegaId = document.getElementById(selectId).value;
    if (!bodegaId) { 
      showMessage('Selecciona una bodega', 'error'); 
      return; 
    }
    
    const rows = Array.from(content.querySelectorAll('tbody tr'));
    const datos = rows.map(row => {
      const nombreInput = row.querySelector('input[data-field="nombre"]');
      const tamañoInput = row.querySelector('input[data-field="tamaño"]');
      const cantidadInput = row.querySelector('input[data-field="cantidad"]');
      const precioInput = row.querySelector('input[data-field="precio"]');
      const precioTotalInput = row.querySelector('input[data-field="precioTotal"]');
      
      return {
        nombre: nombreInput ? nombreInput.value : '',
        tamaño: tamañoInput ? tamañoInput.value : '',
        cantidad: parseFloat(cantidadInput ? cantidadInput.value : 0),
        precio: parseFloat(precioInput ? precioInput.value : 0),
        precioTotal: parseFloat(precioTotalInput ? precioTotalInput.value : 0)
      };
    });
    
    procesarPerdidasOCR(datos, bodegaId);
  };
}

// Función para hacer campos editables en tabla OCR de PÉRDIDAS con cálculos dinámicos
function hacerCamposEditablesPerdidas() {
    const content = document.getElementById('ocrModalContent');
    const table = content.querySelector('.ocr-modal-table');
    if (!table) return;
    
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    
    const rows = tbody.querySelectorAll('tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        cells.forEach((cell, index) => {
            const text = cell.textContent.trim();
            
            // Determinar el tipo de input basado en la posición de la columna
            let inputType = 'text';
            let inputValue = text;
            let dataField = '';
            let isReadOnly = false;
            
            // Columna 0: Nombre del producto (editable)
            if (index === 0) {
                inputType = 'text';
                dataField = 'nombre';
            }
            // Columna 1: Tamaño (editable)
            else if (index === 1) {
                inputType = 'text';
                dataField = 'tamaño';
            }
            // Columna 2: Cantidad (unidades) (editable)
            else if (index === 2) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'cantidad';
            }
            // Columna 3: Precio (editable)
            else if (index === 3) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'precio';
            }
            // Columna 4: Precio total (editable)
            else if (index === 4) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'precioTotal';
            }
            // Columna 5: Acciones (no crear input)
            else if (index === 5) {
                return; // Saltar esta celda
            }
            
            // Crear input
            const input = document.createElement('input');
            input.type = inputType;
            input.value = inputValue;
            input.className = 'ocr-table-input';
            input.setAttribute('data-field', dataField);
            input.style.width = '100%';
            input.style.padding = '0.5rem';
            input.style.border = '1px solid #ccc';
            input.style.borderRadius = '4px';
            input.style.fontSize = 'var(--font-size-base)';
            input.style.boxSizing = 'border-box';
            
            if (isReadOnly) {
                input.readOnly = true;
                input.style.backgroundColor = '#f5f5f5';
                input.style.color = '#666';
            }
            
            // Limpiar celda y agregar input
            cell.textContent = '';
            cell.appendChild(input);
            
            // Agregar listeners para cálculos dinámicos usando la nueva lógica del carrito
            if (dataField === 'nombre' || dataField === 'tamaño' || dataField === 'cantidad' ||
                dataField === 'precio' || dataField === 'precioTotal') {
                input.addEventListener('input', () => {
                    actualizarCalculosPerdidas(row);
                });
            }
            
            // Agregar listeners para actualizar precios automáticamente
            if (dataField === 'nombre' || dataField === 'tamaño') {
                input.addEventListener('input', async () => {
                    await fetchAndApplyOCRPrices(row, 'baja');
                });
            }
            
            // Autocompletado eliminado para la tabla de ventas
        });
        
        // Agregar cálculos en tiempo real
        addRealtimeCalculationsToOCRRow(row);
    });
    
    // Configurar búsqueda automática
    configurarBusquedaAutomaticaOCR();
}

// Función para actualizar cálculos dinámicos en PÉRDIDAS
async function actualizarCalculosPerdidas(row) {
    const cantidadInput = row.querySelector('input[data-field="cantidad"]');
    const precioInput = row.querySelector('input[data-field="precio"]');
    const precioTotalInput = row.querySelector('input[data-field="precioTotal"]');
    const nombreInput = row.querySelector('input[data-field="nombre"]');
    const tamañoInput = row.querySelector('input[data-field="tamaño"]');
    
    if (!cantidadInput || !precioInput || !precioTotalInput || !nombreInput || !tamañoInput) {
        return;
    }
    
    const cantidad = parseFloat(cantidadInput.value) || 0;
    const precio = parseFloat(precioInput.value) || 0;
    
    // Calcular precio total = cantidad * precio
    const precioTotal = cantidad * precio;
    precioTotalInput.value = precioTotal.toFixed(2);
    
    // Si se modifica cantidad o precio, recalcular total
    if (cantidadInput === document.activeElement || precioInput === document.activeElement) {
        precioTotalInput.value = precioTotal.toFixed(2);
    }
    
    // Si se autocompleta el producto, obtener precio de compra desde BD
    if (nombreInput === document.activeElement || tamañoInput === document.activeElement) {
        const nombre = nombreInput.value.trim();
        const tamaño = tamañoInput.value.trim();
        
        if (nombre && tamaño) {
            try {
                const bodegaSelect = document.querySelector('#ocrModalContent select[id*="bodega"]');
                if (bodegaSelect) {
                    const bodegaId = bodegaSelect.value;
                    if (bodegaId) {
                        const { data: productos, error } = await supabaseClient
                            .from('PRODUCTOS')
                            .select('*')
                            .eq('id_Bodega', bodegaId)
                            .ilike('Nombre_Producto', `%${nombre}%`)
                            .ilike('Tipo_Cant_Producto', `%${tamaño}%`)
                            .single();
                            
                        if (!error && productos) {
                            // Mostrar precio de compra
                            const precioCompra = productos.PrecioEntrada_Producto || 0;
                            precioInput.value = precioCompra.toFixed(2);
                            
                            // Calcular precio total
                            const nuevoPrecioTotal = cantidad * precioCompra;
                            precioTotalInput.value = nuevoPrecioTotal.toFixed(2);
                        } else {
                            // Si no encuentra el producto, limpiar precio
                            precioInput.value = '0.00';
                            precioTotalInput.value = '0.00';
                        }
                    }
                }
            } catch (error) {
                console.error('Error al obtener precio de compra:', error);
            }
        }
    }
    
    // Actualizar total
    actualizarTotalPerdidas();
}

// Función para actualizar el total de pérdidas
function actualizarTotalPerdidas() {
    const content = document.getElementById('ocrModalContent');
    const rows = content.querySelectorAll('tbody tr');
    let total = 0;
    
    rows.forEach(row => {
        const precioTotalInput = row.querySelector('input[data-field="precioTotal"]');
        if (precioTotalInput) {
            total += parseFloat(precioTotalInput.value) || 0;
        }
    });
    
    const totalElement = document.getElementById('totalPerdidas');
    if (totalElement) {
        totalElement.textContent = `$${total.toFixed(2)}`;
    }
}

// Funciones para agregar y eliminar filas en INGRESOS
window.agregarFilaIngresos = function() {
    const tbody = document.querySelector('.ocr-modal-table tbody');
    const newIndex = tbody.children.length;
    
    const newRow = document.createElement('tr');
    newRow.setAttribute('data-index', newIndex);
    newRow.innerHTML = `
        <td><input type="text" data-field="nombre" value="" oninput="actualizarCalculosIngresos(this.parentElement.parentElement)"></td>
        <td><input type="number" data-field="cantidadUnidades" value="0" oninput="actualizarCalculosIngresos(this.parentElement.parentElement)"></td>
        <td><input type="number" data-field="cantidadDocenas" value="0.00" oninput="actualizarCalculosIngresos(this.parentElement.parentElement)"></td>
        <td><input type="text" data-field="tamaño" value="" oninput="actualizarCalculosIngresos(this.parentElement.parentElement)"></td>
        <td><input type="number" data-field="precioCompraUnidad" value="0.00" oninput="actualizarCalculosIngresos(this.parentElement.parentElement)"></td>
        <td><input type="number" data-field="precioCompraTotal" value="0.00" oninput="actualizarCalculosIngresos(this.parentElement.parentElement)"></td>
        <td><input type="number" data-field="precioVentaUnidad" value="0.00" oninput="actualizarCalculosIngresos(this.parentElement.parentElement)"></td>
        <td><input type="number" data-field="precioVentaDocena" value="0.00" oninput="actualizarCalculosIngresos(this.parentElement.parentElement)"></td>
        <td>
            <button type="button" class="eliminar-fila-btn" onclick="eliminarFilaIngresos(${newIndex})" style="background:#ff4444;color:white;border:none;padding:4px 8px;border-radius:4px;cursor:pointer;">
                Eliminar
            </button>
        </td>
    `;
    
    // Agregar la nueva fila al final sin afectar las existentes
    tbody.appendChild(newRow);
    
    // Configurar búsqueda automática en la nueva fila
    const newRowElement = tbody.lastElementChild;
    configurarBusquedaEnNuevaFila(newRowElement);
    
    // Ejecutar cálculos iniciales para la nueva fila
    setTimeout(() => {
        actualizarCalculosIngresos(newRowElement);
    }, 100);
};

window.eliminarFilaIngresos = function(index) {
    const tbody = document.querySelector('.ocr-modal-table tbody');
    const row = tbody.querySelector(`tr[data-index="${index}"]`);
    if (row) {
        row.remove();
        actualizarTotalIngresos();
    }
};

// Funciones para agregar y eliminar filas en VENTAS
window.agregarFilaVentas = function() {
    const tbody = document.querySelector('#ocrModalContent .ocr-modal-table tbody');
    if (!tbody) return;
    
    const newIndex = tbody.rows.length; // Usar tbody.rows.length para más seguridad
    
    const newRow = tbody.insertRow(); // Usar insertRow() para añadir una nueva fila
    newRow.setAttribute('data-index', newIndex);
    
    // Definir la estructura de las celdas
    newRow.innerHTML = `
        <td><input type="text" data-field="nombre" placeholder="Nombre..."></td>
        <td><input type="text" data-field="tamaño" placeholder="Tamaño..."></td>
        <td><input type="number" data-field="cantidad" value="0"></td>
        <td><input type="number" data-field="cantidadDocenas" value="0.00" readonly></td>
        <td>
            <input type="radio" name="tipoPrecio${newIndex}" value="unidad" checked> Unidad
            <input type="radio" name="tipoPrecio${newIndex}" value="docena"> Docena
        </td>
        <td><input type="number" data-field="precioUnidad" value="0.00" readonly></td>
        <td><input type="number" data-field="precioDocena" value="0.00" readonly></td>
        <td><input type="number" data-field="montoTotal" value="0.00"></td>
        <td>
            <button type="button" class="eliminar-fila-btn" onclick="eliminarFilaVentas(${newIndex})" style="background:#ff4444;color:white;border:none;padding:4px 8px;border-radius:4px;cursor:pointer;">
            Eliminar
            </button>
        </td>
    `;
    
    // Añadir listeners de cálculo a la nueva fila
    actualizarCalculosVentas(newRow);
};

window.eliminarFilaVentas = function(index) {
    const tbody = document.querySelector('.ocr-modal-table tbody');
    const row = tbody.querySelector(`tr[data-index="${index}"]`);
    if (row) {
        row.remove();
        actualizarTotalVentas();
    }
};

// Funciones para agregar y eliminar filas en PÉRDIDAS
window.agregarFilaPerdidas = function() {
    const tbody = document.querySelector('.ocr-modal-table tbody');
    const newIndex = tbody.children.length;
    
    const newRow = document.createElement('tr');
    newRow.setAttribute('data-index', newIndex);
    newRow.innerHTML = `
        <td><input type="text" data-field="nombre" value="" oninput="actualizarCalculosPerdidas(this.parentElement.parentElement)"></td>
        <td><input type="text" data-field="tamaño" value="" oninput="actualizarCalculosPerdidas(this.parentElement.parentElement)"></td>
        <td><input type="number" data-field="cantidad" value="0" oninput="actualizarCalculosPerdidas(this.parentElement.parentElement)"></td>
        <td><input type="number" data-field="precio" value="0.00" readonly></td>
        <td><input type="number" data-field="precioTotal" value="0.00" readonly></td>
        <td>
            <button type="button" class="eliminar-fila-btn" onclick="eliminarFilaPerdidas(${newIndex})" style="background:#ff4444;color:white;border:none;padding:4px 8px;border-radius:4px;cursor:pointer;">
                Eliminar
            </button>
        </td>
    `;
    
    // Agregar la nueva fila al final sin afectar las existentes
    tbody.appendChild(newRow);
    
    // Configurar búsqueda automática en la nueva fila
    const newRowElement = tbody.lastElementChild;
    configurarBusquedaEnNuevaFila(newRowElement);
    
    // Ejecutar cálculos iniciales para la nueva fila
    setTimeout(() => {
        actualizarCalculosPerdidas(newRowElement);
    }, 100);
};

window.eliminarFilaPerdidas = function(index) {
    const tbody = document.querySelector('.ocr-modal-table tbody');
    const row = tbody.querySelector(`tr[data-index="${index}"]`);
    if (row) {
        row.remove();
        actualizarTotalPerdidas();
    }
};

// Funciones para procesar los datos según el tipo
async function procesarIngresosOCR(datos, bodegaId) {
  try {
    const user = getCurrentUser();
    if (!user) {
      showMessage('Error: No se pudo obtener información del usuario', 'error');
      return;
    }
    
    // Procesar todas las filas en un bucle
    for (const d of datos) {
      try {
        // Limpiar espacios en blanco de los datos
        d.nombre = d.nombre.trim();
        d.tamaño = d.tamaño.trim();
        
        let productoId;
        const finalSize = d.tamaño;
        
        // PASO 1: Buscar si el producto ya existe para obtener su ID
        const { data: existente, error: findError } = await supabaseClient
          .from('PRODUCTOS')
          .select('id_Producto, Cantidad_Producto')
          .eq('id_Bodega', bodegaId)
          .eq('Nombre_Producto', d.nombre)
          .eq('Tipo_Cant_Producto', finalSize)
          .single(); // Usar .single() para obtener un objeto o null
        
        if (findError && findError.code !== 'PGRST116') { // Ignorar error "No rows found"
          throw findError;
        }
        
        if (existente) {
          // PASO 2A: Si existe, actualizar su stock y usar su ID
          productoId = existente.id_Producto;
          const nuevoStock = (parseFloat(existente.Cantidad_Producto) || 0) + d.cantidad;
          const { error: updateError } = await supabaseClient
            .from('PRODUCTOS')
            .update({ Cantidad_Producto: nuevoStock, updated_at: new Date().toISOString() })
            .eq('id_Producto', productoId);
          if (updateError) throw updateError;
          console.log(`Producto existente actualizado: ${d.nombre} - ID: ${productoId}`);
          
        } else {
          // PASO 2B: Si no existe, crearlo y OBTENER el ID del nuevo registro
          const { data: nuevoProducto, error: insertError } = await supabaseClient
            .from('PRODUCTOS')
            .insert({
              Nombre_Producto: d.nombre,
              Cantidad_Producto: d.cantidad,
              PrecioEntrada_Producto: d.precioCompraTotal,
              PrecioSalida_Producto: d.precioVentaUnidad,
              Tipo_Cant_Producto: finalSize,
              id_Bodega: bodegaId,
              id_Empresa: user.empresa_id,
              id_Usuario: user.id
            })
            .select('id_Producto') // ¡ESTA LÍNEA ES CRÍTICA!
            .single();
          
          if (insertError) throw insertError;
          productoId = nuevoProducto.id_Producto;
          console.log(`Nuevo producto creado: ${d.nombre} - ID: ${productoId}`);
        }
        
        // NOTA: Los ingresos no generan transacciones, solo actualizan productos
        
      } catch (error) {
        // Si ocurre un error en cualquier punto para un producto, notifícalo y detén el proceso.
        showMessage(`Error al procesar el producto "${d.nombre}": ${error.message}`, 'error');
        return; // Salir de la función para evitar más errores.
      }
    }
    
    // Si el bucle se completa sin errores
    showMessage('Todos los productos fueron registrados exitosamente por OCR.', 'success');
    closeOcrModal();
    loadProducts(); // Actualizar la lista de productos principal
    
  } catch (error) {
    showMessage('Error al procesar ingresos OCR: ' + error.message, 'error');
  }
}

async function procesarVentasOCR(datos, bodegaId) {
  try {
    const user = getCurrentUser();
    if (!user) {
      showMessage('Error: No se pudo obtener información del usuario', 'error');
      return;
    }
    
    // Procesar todas las filas en un bucle
    for (const d of datos) {
      try {
        // Limpiar espacios en blanco de los datos
        d.nombre = d.nombre.trim();
        d.tamaño = d.tamaño.trim();
        
        // Buscar el producto en la base de datos
        const { data: productos, error: errorBuscar } = await supabaseClient
          .from('PRODUCTOS')
          .select('*')
          .eq('id_Bodega', bodegaId)
          .eq('Nombre_Producto', d.nombre)
          .eq('Tipo_Cant_Producto', d.tamaño)
          .single(); // Usar .single() para obtener un objeto o null
          
        if (errorBuscar && errorBuscar.code !== 'PGRST116') { // Ignorar error "No rows found"
          throw errorBuscar;
        }
        
        if (!productos) {
          showMessage(`Producto no encontrado: ${d.nombre} - ${d.tamaño}`, 'error');
          return;
        }
        
        const producto = productos;
        
        // Validar stock disponible
        if (d.cantidad > producto.Cantidad_Producto) {
          showMessage(`Stock insuficiente para ${d.nombre}. Disponible: ${producto.Cantidad_Producto}`, 'error');
          return;
        }
        
        // Actualizar stock del producto
        const nuevoStock = producto.Cantidad_Producto - d.cantidad;
        const { error: errorUpdate } = await supabaseClient
          .from('PRODUCTOS')
          .update({
            Cantidad_Producto: nuevoStock,
            updated_at: new Date().toISOString()
          })
          .eq('id_Producto', producto.id_Producto);
          
        if (errorUpdate) throw errorUpdate;
        
        // Registrar transacción USANDO EL ID DEL PRODUCTO
        const { error: errorTransaccion } = await supabaseClient
          .from('TRANSACCION')
          .insert({
            id_Producto: producto.id_Producto, // ¡USAR EL ID, NO EL NOMBRE!
            id_Usuario: user.id,
            id_Bodega: bodegaId,
            Tipo_Transaccion: 'Venta',
            Cantidad_Transaccion: d.cantidad,
            PrecioUnitario_Transaccion: d.precioUnidad, // LEER EL VALOR CORRECTO DEL INPUT DE PRECIO UNITARIO
            PrecioTotal_Transaccion: d.precioTotal,
            Fecha_Transaccion: new Date().toISOString(),
            id_Empresa: user.empresa_id
          });
          
        if (errorTransaccion) throw errorTransaccion;
        
        console.log(`Venta registrada: ${d.nombre} - Cantidad: ${d.cantidad} - Stock restante: ${nuevoStock}`);
      } catch (error) {
        showMessage(`Error al procesar la venta "${d.nombre}": ${error.message}`, 'error');
        return;
      }
    }
    
    showMessage('Ventas registradas por OCR', 'success');
    closeOcrModal();
    loadProducts();
  } catch (error) {
    showMessage('Error al procesar ventas OCR: ' + error.message, 'error');
  }
}

async function procesarPerdidasOCR(datos, bodegaId) {
  try {
    const user = getCurrentUser();
    if (!user) {
      showMessage('Error: No se pudo obtener información del usuario', 'error');
      return;
    }
    
    for (const d of datos) {
      try {
        // Limpiar espacios en blanco de los datos
        d.nombre = d.nombre.trim();
        d.tamaño = d.tamaño.trim();
        
        // Buscar el producto en la base de datos
        const { data: productos, error: errorBuscar } = await supabaseClient
          .from('PRODUCTOS')
          .select('*')
          .eq('id_Bodega', bodegaId)
          .eq('Nombre_Producto', d.nombre)
          .eq('Tipo_Cant_Producto', d.tamaño)
          .single(); // Usar .single() para obtener un objeto o null
          
        if (errorBuscar && errorBuscar.code !== 'PGRST116') { // Ignorar error "No rows found"
          throw errorBuscar;
        }
        
        if (!productos) {
          showMessage(`Producto no encontrado: ${d.nombre} - ${d.tamaño}`, 'error');
          return;
        }
        
        const producto = productos;
        
        // Validar stock disponible
        if (d.cantidad > producto.Cantidad_Producto) {
          showMessage(`Stock insuficiente para ${d.nombre}. Disponible: ${producto.Cantidad_Producto}`, 'error');
          return;
        }
        
        // Usar precio de compra directamente
        const precioUnitarioCompra = producto.PrecioEntrada_Producto || 0;
        const precioTotalBaja = precioUnitarioCompra * d.cantidad;
        
        // Registrar transacción de baja
        const { error: transactionError } = await supabaseClient.from('TRANSACCION').insert({
          id_Producto: producto.id_Producto,
          id_Usuario: user.id,
          id_Bodega: bodegaId,
          Tipo_Transaccion: 'Baja',
          Cantidad_Transaccion: d.cantidad,
          PrecioUnitario_Transaccion: precioUnitarioCompra,
          PrecioTotal_Transaccion: precioTotalBaja,
          Fecha_Transaccion: new Date().toISOString(),
          id_Empresa: user.empresa_id
        });
        
        if (transactionError) throw transactionError;
        
        // Actualizar stock del producto
        const nuevoStock = producto.Cantidad_Producto - d.cantidad;
        const { error: updateError } = await supabaseClient
          .from('PRODUCTOS')
          .update({
            Cantidad_Producto: nuevoStock,
            updated_at: new Date().toISOString()
          })
          .eq('id_Producto', producto.id_Producto);
          
        if (updateError) throw updateError;
        
        console.log(`Baja registrada: ${d.nombre} - Cantidad: ${d.cantidad} - Stock restante: ${nuevoStock}`);
      } catch (error) {
        showMessage(`Error al procesar la baja "${d.nombre}": ${error.message}`, 'error');
        return;
      }
    }
    
    showMessage('Bajas registradas por OCR', 'success');
    closeOcrModal();
    loadProducts();
  } catch (error) {
    showMessage('Error al procesar pérdidas OCR: ' + error.message, 'error');
  }
}

// Función para hacer campos editables en tabla OCR de VENTAS con cálculos dinámicos
function hacerCamposEditablesVentas() {
    const content = document.getElementById('ocrModalContent');
    const table = content.querySelector('.ocr-modal-table');
    if (!table) return;
    
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    
    const rows = tbody.querySelectorAll('tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        cells.forEach((cell, index) => {
            const text = cell.textContent.trim();
            
            // Determinar el tipo de input basado en la posición de la columna
            let inputType = 'text';
            let inputValue = text;
            let dataField = '';
            let isReadOnly = false;
            
            // Columna 0: Nombre del producto (editable)
            if (index === 0) {
                inputType = 'text';
                dataField = 'nombre';
            }
            // Columna 1: Tamaño (editable)
            else if (index === 1) {
                inputType = 'text';
                dataField = 'tamaño';
            }
            // Columna 2: Cantidad (unidades) (editable)
            else if (index === 2) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'cantidad';
            }
            // Columna 3: Cantidad (docenas) (editable)
            else if (index === 3) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'cantidadDocenas';
            }
            // Columna 4: Seleccionar precio (radio buttons ya están en el HTML)
            else if (index === 4) {
                // No crear input, los radio buttons ya están
                return; // Salir de la función para esta celda
            }
            // Columna 5: Precio (unidad) (editable)
            else if (index === 5) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'precioUnitario';
            }
            // Columna 6: Precio (docena) (editable)
            else if (index === 6) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'precioDocena';
            }
            // Columna 7: Precio total (editable)
            else if (index === 7) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'montoTotal';
            }
            // Columna 8: Acciones (no crear input)
            else if (index === 8) {
                return; // Saltar esta celda
            }
            
            // Crear input
            const input = document.createElement('input');
            input.type = inputType;
            input.value = inputValue;
            input.className = 'ocr-table-input';
            input.setAttribute('data-field', dataField);
            input.style.width = '100%';
            input.style.padding = '0.5rem';
            input.style.border = '1px solid #ccc';
            input.style.borderRadius = '4px';
            input.style.fontSize = 'var(--font-size-base)';
            input.style.boxSizing = 'border-box';
            
            if (isReadOnly) {
                input.readOnly = true;
                input.style.backgroundColor = '#f5f5f5';
                input.style.color = '#666';
            }
            
            // Limpiar celda y agregar input
            cell.textContent = '';
            cell.appendChild(input);
            
            // Agregar listeners para cálculos dinámicos usando la nueva lógica del carrito
            if (dataField === 'cantidad' || dataField === 'cantidadDocenas' || 
                dataField === 'precioUnitario' || dataField === 'precioDocena' || 
                dataField === 'montoTotal') {
                input.addEventListener('input', () => {
                    recalculateOCRRow(row, 'venta');
                });
            }
            
            // Agregar listeners para actualizar precios automáticamente
            if (dataField === 'nombre' || dataField === 'tamaño') {
                input.addEventListener('input', async () => {
                    await fetchAndApplyOCRPrices(row, 'venta');
                });
            }
            
            // Autocompletado eliminado para la tabla de pérdidas
        });
        
        // Agregar listeners para radio buttons
        const radioButtons = row.querySelectorAll('input[type="radio"]');
        radioButtons.forEach(radio => {
            radio.addEventListener('change', () => {
                actualizarCalculosVentas(row);
            });
        });
        
        // Agregar cálculos en tiempo real
        addRealtimeCalculationsToOCRRow(row);
    });
    
    // Configurar búsqueda automática
    configurarBusquedaAutomaticaOCR();
}

// Función para actualizar cálculos dinámicos en VENTAS
function actualizarCalculosVentas(row) {
    const cantidadUnidadesInput = row.querySelector('input[data-field="cantidad"]');
    const cantidadDocenasInput = row.querySelector('input[data-field="cantidadDocenas"]');
    const precioUnidadInput = row.querySelector('input[data-field="precioUnidad"]');
    const precioDocenaInput = row.querySelector('input[data-field="precioDocena"]');
    const precioTotalInput = row.querySelector('input[data-field="montoTotal"]');
    const radioButtons = row.querySelectorAll('input[type="radio"]');
    
    if (!cantidadUnidadesInput || !cantidadDocenasInput || !precioUnidadInput || 
        !precioDocenaInput || !precioTotalInput) {
        return;
    }
    
    const cantidadUnidades = parseFloat(cantidadUnidadesInput.value) || 0;
    const cantidadDocenas = parseFloat(cantidadDocenasInput.value) || 0;
    const precioTotal = parseFloat(precioTotalInput.value) || 0;
    
    // --- LÓGICA BIDIRECCIONAL ENTRE CANTIDADES ---
    function vincularCantidades() {
        const activeInput = document.activeElement;
        
        if (activeInput === cantidadUnidadesInput) {
            const unidades = parseFloat(cantidadUnidadesInput.value) || 0;
            cantidadDocenasInput.value = (unidades / 12).toFixed(2);
        } else if (activeInput === cantidadDocenasInput) {
            const docenas = parseFloat(cantidadDocenasInput.value) || 0;
            cantidadUnidadesInput.value = Math.round(docenas * 12);
        }
    }
    
    // Agregar event listeners para la vinculación bidireccional
    cantidadUnidadesInput.addEventListener('input', vincularCantidades);
    cantidadDocenasInput.addEventListener('input', vincularCantidades);
    // --- FIN LÓGICA BIDIRECCIONAL ---
    
    // Regla 1: Si se modifica cantidad (docenas), actualizar cantidad (unidades)
    if (cantidadDocenasInput === document.activeElement) {
        const nuevasUnidades = cantidadDocenas * 12;
        cantidadUnidadesInput.value = nuevasUnidades.toFixed(2);
    }
    
    // Regla 2: Si se modifica cantidad (unidades), actualizar cantidad (docenas)
    if (cantidadUnidadesInput === document.activeElement) {
        const nuevasDocenas = cantidadUnidades / 12;
        cantidadDocenasInput.value = nuevasDocenas.toFixed(2);
    }
    
    // Regla 3: Si se modifica precio total, recalcular precios según selección
    if (precioTotalInput === document.activeElement) {
        const tipoPrecioSeleccionado = Array.from(radioButtons).find(rb => rb.checked);
        if (tipoPrecioSeleccionado) {
            if (tipoPrecioSeleccionado.value === 'unidad') {
                if (cantidadUnidades > 0) {
                    precioUnidadInput.value = (precioTotal / cantidadUnidades).toFixed(2);
                }
                precioDocenaInput.value = (parseFloat(precioUnidadInput.value) * 12).toFixed(2);
            } else if (tipoPrecioSeleccionado.value === 'docena') {
                const docenas = Math.floor(cantidadUnidades / 12);
                if (docenas > 0) {
                    precioDocenaInput.value = (precioTotal / docenas).toFixed(2);
                }
                precioUnidadInput.value = (parseFloat(precioDocenaInput.value) / 12).toFixed(2);
            }
        }
    }
    
    // Regla 4: Si se cambia el tipo de precio, NO recalcular precio total - solo cambiar el estado
    // Los precios no deben cambiar al cambiar el tipo de precio
    const selectedRadio = Array.from(radioButtons).find(rb => rb.checked);
    if (selectedRadio) {
        // Solo actualizar el estado, no recalcular precios
        // Los precios se mantienen como están
    }
    
    // Actualizar total
    actualizarTotalVentas();
}

// Función para actualizar el total de ventas
function actualizarTotalVentas() {
    const content = document.getElementById('ocrModalContent');
    const rows = content.querySelectorAll('tbody tr');
    let total = 0;
    
    rows.forEach(row => {
        const precioTotalInput = row.querySelector('input[data-field="montoTotal"]');
        if (precioTotalInput) {
            total += parseFloat(precioTotalInput.value) || 0;
        }
    });
    
    const totalElement = document.getElementById('totalVentas');
    if (totalElement) {
        totalElement.textContent = `$${total.toFixed(2)}`;
    }
}

// Función para seleccionar tipo de precio en ventas
window.seleccionarPrecio = function(index, tipo) {
  const row = document.querySelector(`tr[data-index="${index}"]`);
  if (row) {
    row.querySelectorAll('.precio-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
  }
};

function parseOcrText(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
  const productos = [];
  
  for (let line of lines) {
    const originalLine = line;
    
    // Pre-procesamiento: normalizar espacios y caracteres
    line = line
      .replace(/\s+/g, ' ')
      .replace(/\b([A-Z])\b/g, (match, letter) => {
        const numberMap = {'I': '1', 'O': '0', 'S': '5', 'G': '6', 'B': '8', 'Z': '2'};
        return numberMap[letter] || match;
      })
      .replace(/(\d+)[A-Z](\d+)/g, '$1.$2') // Convertir 1A5 a 1.5
      .replace(/(\d+)[,.](\d+)/g, '$1.$2'); // Normalizar decimales
    
    // Extraer cantidad
    const cantidadMatch = line.match(/^(\d+)/);
    const cantidad = cantidadMatch ? parseInt(cantidadMatch[1]) : 0;
    
    // Extraer precio
    const precioMatch = line.match(/\$?([\d.,]+)$/);
    const precioTotal = precioMatch ? parseFloat(precioMatch[1].replace(',', '.')) : 0;
    
    // MEJORADA: Buscar tamaño con patrones más flexibles
    const sizePatterns = [
      /(\d+(?:[\.,]\d+)?|\d+\/\d+|[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅐⅛⅜⅝⅞]|\d+\s*[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅐⅛⅜⅝⅞])\s*(litros?|mililitros?|ml|kilos?|kg|pulgadas?|pulg|cm|centimetros?)/i,
      /(\d+(?:[\.,]\d+)?)\s*(litros?|mililitros?|ml|kilos?|kg|pulgadas?|pulg|cm|centimetros?)/i,
      /(\d+(?:[\.,]\d+)?)\s+(litros?|mililitros?|ml|kilos?|kg|pulgadas?|pulg|cm|centimetros?)/i,
      /(\d+(?:[\.,]\d+)?)(litros?|mililitros?|ml|kilos?|kg|pulgadas?|pulg|cm|centimetros?)/i,
      // Nuevos patrones para capturar mejor los tamaños
      /(\d+(?:[\.,]\d+)?)\s*(l|ml|kg|kilos?|pulg|pulgadas?|cm|centimetros?)/i,
      /(\d+(?:[\.,]\d+)?)\s+(l|ml|kg|kilos?|pulg|pulgadas?|cm|centimetros?)/i
    ];
    
    let capacidadNum = '';
    let capacidadTipo = '';
    let nombre = '';
    let sizeFound = false;
    
    for (const pattern of sizePatterns) {
      const sizeMatch = line.match(pattern);
      if (sizeMatch) {
        // MEJORADA: Procesamiento de números más robusto
        let numValue = sizeMatch[1];
        
        // Manejar fracciones Unicode
        const fractionMap = {
          '½': 0.5, '⅓': 1/3, '⅔': 2/3, '¼': 0.25, '¾': 0.75,
          '⅕': 0.2, '⅖': 0.4, '⅗': 0.6, '⅘': 0.8,
          '⅙': 1/6, '⅚': 5/6, '⅐': 1/7, '⅛': 0.125,
          '⅜': 0.375, '⅝': 0.625, '⅞': 0.875
        };
        
        for (const [fraction, value] of Object.entries(fractionMap)) {
          numValue = numValue.replace(fraction, value.toString());
        }
        
        // Manejar fracciones con /
        if (numValue.includes('/')) {
          const [num, den] = numValue.split('/').map(Number);
          capacidadNum = den ? (num/den) : parseFloat(numValue);
        } else {
          capacidadNum = parseFloat(numValue);
        }
        
        capacidadTipo = sizeMatch[2].toLowerCase();
        const sizeIndex = line.indexOf(sizeMatch[0]);
        nombre = line.substring(0, sizeIndex).trim();
        sizeFound = true;
        break;
      }
    }
    
    // MEJORADA: Procesamiento de texto restante si no se encontró tamaño
    if (!sizeFound) {
      let remainingText = line
        .replace(/^(\d+)\s*/, '')
        .replace(/\$?([\d.,]+)$/, '')
        .trim();
      
      // Patrones más flexibles para extraer nombres de productos
      const productPatterns = [
        /^([a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+?)(?=\d|$)/,
        /^([a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+)/,
        /^([a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+?)(?=\s*\d)/,
        /^([a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+?)(?=\s*[0-9½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅐⅛⅜⅝⅞])/
      ];
      
      for (const pattern of productPatterns) {
        const match = remainingText.match(pattern);
        if (match && match[1].trim().length > 2) {
          nombre = match[1].trim();
          break;
        }
      }
      
      if (!nombre || nombre.length < 2) {
        nombre = remainingText;
      }
    }
    
    // MEJORADA: Detección de productos compuestos más robusta
    if (nombre && nombre.length > 3) {
      const combinedProducts = [
        'cazuela con tapa', 'cazuela sin tapa', 'olla con tapa', 'olla sin tapa',
        'jarro con tapa', 'jarro sin tapa', 'cazuelas con tapa', 'cazuelas sin tapa',
        'ollas con tapa', 'ollas sin tapa', 'jarros con tapa', 'jarros sin tapa'
      ];
      
      const nombreLower = nombre.toLowerCase();
      const originalText = originalLine.toLowerCase();
      
      // MEJORADA: Detección más flexible de "con tapa" y "sin tapa"
      const hasConTapa = originalText.includes('con tapa') || originalText.includes('contapa');
      const hasSinTapa = originalText.includes('sin tapa') || originalText.includes('sintapa');
      
      if (hasConTapa || hasSinTapa) {
        for (const combined of combinedProducts) {
          const isConTapa = combined.includes('con tapa');
          const isSinTapa = combined.includes('sin tapa');
          
          // Solo aplicar si coincide el tipo (con tapa o sin tapa)
          if ((hasConTapa && isConTapa) || (hasSinTapa && isSinTapa)) {
            // MEJORADA: Criterios más flexibles para coincidencia
            if (nombreLower === combined || 
                nombreLower.includes(combined) || 
                combined.includes(nombreLower) ||
                stringSimilarity(nombreLower, combined) > 0.7) {
              nombre = combined;
              break;
            }
          }
        }
      }
    }
    
    // Limpiar nombre
    nombre = nombre.replace(/\d+/g, '').trim();
    nombre = nombre.replace(/[^\w\sáéíóúñÁÉÍÓÚÑ\-]/g, ' ').trim();
    nombre = nombre.replace(/\s+/g, ' ').trim();
    
    // Normalizar nombre
    nombre = normalizeOcrWord(nombre);
    
    if (!nombre || nombre.trim() === '') {
      nombre = 'Producto sin nombre';
    }
    
    // Validar que el producto tenga sentido
    if (nombre.length < 2 || nombre === 'Producto sin nombre') {
      continue;
    }
    
    // Validar que el precio sea razonable
    if (precioTotal > 10000) {
      continue;
    }
    
    productos.push({ cantidad, nombre, capacidadNum, capacidadTipo, precioTotal });
  }
  
  return productos;
}
function parseOcrNumber(str) {
  if (!str) return 0;
  
  // Limpiar y normalizar el string
  str = str.toString().trim()
    .replace(',', '.')
    .replace(/[^\d.\/]/g, '') // Solo mantener números, puntos y fracciones
    .replace(/\.+/g, '.') // Normalizar múltiples puntos
    .replace(/^\./, '') // Remover punto al inicio
    .replace(/\.$/, ''); // Remover punto al final
  
  // Manejar fracciones Unicode
  const fractionMap = {
    '½': 0.5, '⅓': 1/3, '⅔': 2/3, '¼': 0.25, '¾': 0.75,
    '⅕': 0.2, '⅖': 0.4, '⅗': 0.6, '⅘': 0.8,
    '⅙': 1/6, '⅚': 5/6, '⅐': 1/7, '⅛': 0.125,
    '⅜': 0.375, '⅝': 0.625, '⅞': 0.875
  };
  
  // Reemplazar fracciones Unicode
  for (const [fraction, value] of Object.entries(fractionMap)) {
    str = str.replace(fraction, value.toString());
  }
  
  // Manejar fracciones con /
  if (str.includes('/')) {
    const [num, den] = str.split('/').map(Number);
    return den ? (num/den) : 0;
  }
  
  // Manejar números con errores comunes de OCR
  str = str
    .replace(/[Oo]/g, '0') // O/o confundido con 0
    .replace(/[Ii]/g, '1') // I/i confundido con 1
    .replace(/[Ss]/g, '5') // S/s confundido con 5
    .replace(/[Gg]/g, '6') // G/g confundido con 6
    .replace(/[Bb]/g, '8') // B/b confundido con 8
    .replace(/[Zz]/g, '2'); // Z/z confundido con 2
  
  const result = parseFloat(str);
  return isNaN(result) ? 0 : result;
}

function cleanProductName(nombre) {
  if (!nombre) return '';
  
  // Remover números del nombre del producto
  nombre = nombre.replace(/\d+/g, '').trim();
  
  // Remover caracteres especiales innecesarios
  nombre = nombre.replace(/[^\w\sáéíóúñÁÉÍÓÚÑ\-]/g, ' ').trim();
  
  // Remover espacios múltiples
  nombre = nombre.replace(/\s+/g, ' ').trim();
  
  // Correcciones específicas para errores comunes de OCR
  const ocrCorrections = {
    'cazuria': 'cazuela',
    'cazuedas': 'cazuelas',
    'cazueda': 'cazuela',
    'cazueas': 'cazuelas',
    'cazuea': 'cazuela',
    'cantarito': 'cantarito',
    'cantaritos': 'cantaritos',
    'oas': 'ollas',
    'o11as': 'ollas',
    'jarro': 'jarro',
    'jarros': 'jarros',
    'p1ato': 'plato',
    'p1atos': 'platos',
    'taza': 'taza',
    'tazas': 'tazas',
    'vasija': 'vasija',
    'vasijas': 'vasijas',
    'comal': 'comal',
    'comales': 'comales',
    'tazón': 'tazón',
    'tazones': 'tazones',
    'florero': 'florero',
    'floreros': 'floreros',
    'candelabro': 'candelabro',
    'candelabros': 'candelabros',
    'tetera': 'tetera',
    'teteras': 'teteras',
    'salsero': 'salsero',
    'salseros': 'salseros',
    'peltre': 'peltre',
    'ensaladera': 'ensaladera',
    'ensaladeras': 'ensaladeras',
    'platón': 'platón',
    'platones': 'platones',
    'tapadera': 'tapadera',
    'tapaderas': 'tapaderas',
    // Nuevas correcciones para combinaciones
    'cazuela con tapa': 'cazuela con tapa',
    'cazuela sin tapa': 'cazuela sin tapa',
    'olla con tapa': 'olla con tapa',
    'olla sin tapa': 'olla sin tapa',
    'jarro con tapa': 'jarro con tapa',
    'jarro sin tapa': 'jarro sin tapa',
    'cazuelas con tapa': 'cazuelas con tapa',
    'cazuelas sin tapa': 'cazuelas sin tapa',
    'ollas con tapa': 'ollas con tapa',
    'ollas sin tapa': 'ollas sin tapa',
    'jarros con tapa': 'jarros con tapa',
    'jarros sin tapa': 'jarros sin tapa'
  };
  
  // Aplicar correcciones
  const nombreLower = nombre.toLowerCase();
  for (const [error, correction] of Object.entries(ocrCorrections)) {
    if (nombreLower.includes(error)) {
      nombre = nombre.replace(new RegExp(error, 'gi'), correction);
    }
  }
  
  return nombre;
}

function normalizeSizeType(tipo) {
  if (!tipo) return '';
  const tipoLower = tipo.toLowerCase().trim();
  
  // Mapeo de abreviaciones y variaciones a tipos válidos
  const sizeTypeMap = {
    'l': 'litros', 'litro': 'litros', 'lit': 'litros', 'litros': 'litros',
    'ml': 'mililitros', 'mililitro': 'mililitros', 'mililitros': 'mililitros',
    'k': 'kilos', 'kg': 'kilos', 'kilo': 'kilos', 'kilos': 'kilos',
    'pulg': 'pulgadas', 'pulgada': 'pulgadas', 'pulgadas': 'pulgadas',
    'cm': 'pulgadas', // Asumiendo que cm se convierte a pulgadas
    'centimetro': 'pulgadas', 'centimetros': 'pulgadas'
  };
  
  // Buscar coincidencia exacta primero
  if (sizeTypeMap[tipoLower]) {
    return sizeTypeMap[tipoLower];
  }
  
  // Buscar coincidencia parcial
  for (const [key, value] of Object.entries(sizeTypeMap)) {
    if (tipoLower.includes(key) || key.includes(tipoLower)) {
      return value;
    }
  }
  
  // Si no hay coincidencia, usar normalización por similitud
  return normalizeOcrWord(tipo);
}
function normalizeOcrWord(word) {
  if (!word) return '';
  
  // Si es un tipo de tamaño, usar la función específica
  if (VALID_SIZE_TYPES.includes(word.toLowerCase())) {
    return word.toLowerCase();
  }
  
  let best = word;
  let bestScore = 0;
  
  // MEJORADA: Normalización más robusta para diferentes tipos de fotos
  const wordLower = word.toLowerCase().trim();
  
  // Limpiar caracteres extraños que pueden aparecer en OCR
  const cleanWord = wordLower
    .replace(/[^\w\sáéíóúñÁÉÍÓÚÑ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  
  // SEGUNDO: Buscar coincidencias exactas para productos simples
  const exactMatch = OCR_KEYWORDS.find(kw => 
    kw.toLowerCase() === word.toLowerCase() ||
    word.toLowerCase().includes(kw.toLowerCase()) ||
    kw.toLowerCase().includes(word.toLowerCase())
  );
  
  if (exactMatch) {
    return exactMatch;
  }
  
  // TERCERO: Si no hay coincidencia exacta, usar similitud de strings
  for (let kw of OCR_KEYWORDS) {
    const score = stringSimilarity(word.toLowerCase(), kw.toLowerCase());
    if (score > bestScore && score > 0.5) { // Reducido el umbral para mejor matching
      best = kw;
      bestScore = score;
    }
  }
  
  // Si no se encontró una coincidencia buena, devolver la palabra original
  if (bestScore < 0.5) {
    return word;
  }
  
  return best;
}
function stringSimilarity(a, b) {
  if (a === b) return 1;
  if (a.length === 0) return b.length === 0 ? 1 : 0;
  if (b.length === 0) return 0;
  
  // Calcular distancia de Levenshtein
  const matrix = [];
  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  
  const maxLength = Math.max(a.length, b.length);
  return maxLength === 0 ? 1 : (maxLength - matrix[b.length][a.length]) / maxLength;
}
// === FIN OCR/IA ===// Última actualización: lun 28 jul 2025 19:33:57 CST
// Cache buster: 1753753031

// Verificación de versión - Última actualización: 2025-01-28 19:20:00
console.log('🚀 OCR System v2.0 - Mejoras implementadas:', {
    version: '2.0',
    fecha: '2025-01-28',
    mejoras: [
        'Detección correcta de "cazuela con tapa"',
        'Mejor detección de números',
        'Normalización mejorada',
        'Configuración optimizada de Tesseract'
    ]
});

// Timestamp único para forzar actualización del cache
console.log('🔄 Cache buster timestamp:', Date.now());
console.log('📅 Última actualización:', new Date().toLocaleString());

async function registrarProductoOCR(d, bodegaId) {
  const user = getCurrentUser();
  if (!user) { 
    showMessage('Error: No se pudo obtener información del usuario', 'error'); 
    return; 
  }
  
  const finalSize = d.capacidadNum + ' ' + d.capacidadTipo;
  
  try {
    // Buscar productos existentes con coincidencia exacta (ignorando mayúsculas/minúsculas)
    const { data: existentes, error: errorBuscar } = await supabaseClient
      .from('PRODUCTOS')
      .select('*')
      .eq('id_Bodega', bodegaId)
      .ilike('Nombre_Producto', d.nombre)
      .ilike('Tipo_Cant_Producto', finalSize);
      
    if (errorBuscar) throw errorBuscar;
    
    if (existentes && existentes.length > 0) {
      // Producto existe - actualizar stock y precios
      const productoExistente = existentes[0];
      const nuevoStock = (parseFloat(productoExistente.Cantidad_Producto) || 0) + d.cantidad;
      const nuevoPrecioEntrada = d.precioTotal;
      const nuevoPrecioVenta = d.precioVentaUnidad || d.precioVentaDocena;
      
      const { error: errorUpdate } = await supabaseClient
        .from('PRODUCTOS')
        .update({
          Cantidad_Producto: nuevoStock,
          PrecioEntrada_Producto: nuevoPrecioEntrada,
          PrecioSalida_Producto: nuevoPrecioVenta,
          updated_at: new Date().toISOString()
        })
        .eq('id_Producto', productoExistente.id_Producto);
        
      if (errorUpdate) throw errorUpdate;
      
      console.log(`Producto existente actualizado: ${d.nombre} - Stock: ${nuevoStock}`);
      
    } else {
      // Producto nuevo - crear registro
      const { error: errorInsert } = await supabaseClient
        .from('PRODUCTOS')
        .insert({
          Nombre_Producto: d.nombre,
          Cantidad_Producto: d.cantidad,
          PrecioEntrada_Producto: d.precioTotal,
          PrecioSalida_Producto: d.precioVentaUnidad || d.precioVentaDocena,
          Tipo_Cant_Producto: finalSize,
          id_Bodega: bodegaId,
          id_Empresa: user.empresa_id,
          id_Usuario: user.id
        });
        
      if (errorInsert) throw errorInsert;
      
      console.log(`Nuevo producto registrado: ${d.nombre}`);
    }
    
    // Registrar transacción
    const { error: errorTransaccion } = await supabaseClient
      .from('TRANSACCION')
      .insert({
        Producto: d.nombre,
        Usuario: user.Nombre_Usuario || user.nombre,
        Bodega: bodegaId,
        Tipo_Transaccion: 'entrada',
        Cantidad_Transaccion: d.cantidad,
        PrecioUnitario_Transaccion: d.precioTotal / d.cantidad,
        PrecioTotal_Transaccion: d.precioTotal,
        Fecha_Transaccion: new Date().toISOString(),
        id_Empresa: user.empresa_id
      });
      
    if (errorTransaccion) throw errorTransaccion;
    
  } catch (error) {
    console.error('Error registrando producto OCR:', error);
    throw error;
  }
}

// Función para reordenar columnas cuando se cambian los nombres
function reordenarColumnasOCR() {
  const content = document.getElementById('ocrModalContent');
  const table = content.querySelector('.ocr-modal-table');
  if (!table) return;
  
  const thead = table.querySelector('thead');
  const tbody = table.querySelector('tbody');
  if (!thead || !tbody) return;
  
  const headerRow = thead.querySelector('tr');
  const bodyRows = tbody.querySelectorAll('tr');
  
  if (!headerRow || bodyRows.length === 0) return;
  
  const headers = Array.from(headerRow.children);
  const originalHeaders = headers.map(th => th.textContent.trim());
  
  // Verificar si los nombres de las columnas han cambiado
  const hasChanged = originalHeaders.some((header, index) => {
    const currentHeader = headers[index].textContent.trim();
    return currentHeader !== header;
  });
  
  if (hasChanged) {
    // Aplicar reordenamiento: última columna se convierte en segunda
    const lastIndex = headers.length - 1;
    const secondIndex = 1;
    const thirdIndex = 2;
    
    // Mover última columna a segunda posición
    const lastHeader = headers[lastIndex];
    const secondHeader = headers[secondIndex];
    
    // Reordenar headers
    headerRow.insertBefore(lastHeader, secondHeader);
    
    // Reordenar celdas en todas las filas del cuerpo
    bodyRows.forEach(row => {
      const cells = Array.from(row.children);
      const lastCell = cells[lastIndex];
      const secondCell = cells[secondIndex];
      
      // Mover última celda a segunda posición
      row.insertBefore(lastCell, secondCell);
    });
    
    console.log('Columnas reordenadas automáticamente');
  }
}

// Función para hacer editables todos los campos de la tabla OCR
function hacerCamposEditables() {
  const content = document.getElementById('ocrModalContent');
  const table = content.querySelector('.ocr-modal-table');
  if (!table) return;
  
  const tbody = table.querySelector('tbody');
  if (!tbody) return;
  
  const rows = tbody.querySelectorAll('tr');
  
  rows.forEach(row => {
    const cells = row.querySelectorAll('td');
    cells.forEach((cell, index) => {
      const text = cell.textContent.trim();
      
      // Determinar el tipo de input basado en el contenido
      let inputType = 'text';
      let inputValue = text;
      
      // Si contiene números y símbolos de moneda, es precio
      if (text.includes('$') || text.includes('-')) {
        inputType = 'number';
        inputValue = text.replace(/[^\d.-]/g, '');
      }
      // Si es solo número, es cantidad
      else if (/^\d+(\.\d+)?$/.test(text)) {
        inputType = 'number';
        inputValue = text;
      }
      
      // Crear input
      const input = document.createElement('input');
      input.type = inputType;
      input.value = inputValue;
      input.className = 'ocr-table-input';
      input.style.width = '100%';
      input.style.padding = '0.5rem';
      input.style.border = '1px solid #ccc';
      input.style.borderRadius = '4px';
      input.style.fontSize = 'var(--font-size-base)';
      input.style.boxSizing = 'border-box';
      
      // Limpiar celda y agregar input
      cell.textContent = '';
      cell.appendChild(input);
      
      // Agregar listener para detectar cambios en headers
      input.addEventListener('input', () => {
        setTimeout(reordenarColumnasOCR, 100);
      });
    });
  });
}

// Función duplicada eliminada - mantener solo la versión correcta en la línea 2683

async function registrarBajaOCR(d, bodegaId) {
  const user = getCurrentUser();
  if (!user) { 
    showMessage('Error: No se pudo obtener información del usuario', 'error'); 
    return; 
  }
  
  try {
    // Buscar el producto en la base de datos para obtener el precio de compra
    const { data: productos, error: errorBuscar } = await supabaseClient
      .from('PRODUCTOS')
      .select('*')
      .eq('id_Bodega', bodegaId)
      .ilike('Nombre_Producto', d.nombre)
      .ilike('Tipo_Cant_Producto', d.tamaño);
      
    if (errorBuscar) throw errorBuscar;
    
    if (!productos || productos.length === 0) {
      showMessage(`Producto no encontrado: ${d.nombre}`, 'error');
      return;
    }
    
    const producto = productos[0];
    const precioUnitario = producto.PrecioEntrada_Producto || 0;
    const precioTotalBaja = precioUnitario * d.cantidad;
    
    // Verificar stock disponible
    if (d.cantidad > producto.Cantidad_Producto) {
      showMessage(`Stock insuficiente. Disponible: ${producto.Cantidad_Producto}`, 'error');
      return;
    }
    
    // Actualizar stock del producto
    const nuevoStock = producto.Cantidad_Producto - d.cantidad;
    const { error: errorUpdate } = await supabaseClient
      .from('PRODUCTOS')
      .update({
        Cantidad_Producto: nuevoStock,
        updated_at: new Date().toISOString()
      })
      .eq('id_Producto', producto.id_Producto);
      
    if (errorUpdate) throw errorUpdate;
    
    // Registrar transacción de baja (guardar como positivo pero mostrar como negativo)
    const { error: errorTransaccion } = await supabaseClient
      .from('TRANSACCION')
      .insert({
        Producto: d.nombre,
        Usuario: user.Nombre_Usuario || user.nombre,
        Bodega: bodegaId,
        Tipo_Transaccion: 'baja',
        Cantidad_Transaccion: d.cantidad,
        PrecioUnitario_Transaccion: precioUnitario, // Guardar como positivo
        PrecioTotal_Transaccion: precioTotalBaja, // Guardar como positivo
        Fecha_Transaccion: new Date().toISOString(),
        id_Empresa: user.empresa_id
      });
      
    if (errorTransaccion) throw errorTransaccion;
    
    console.log(`Baja registrada: ${d.nombre} - Cantidad: ${d.cantidad} - Stock restante: ${nuevoStock}`);
    
  } catch (error) {
    console.error('Error registrando baja OCR:', error);
    throw error;
  }
}

// Función para actualizar monto total dinámicamente
// Función para actualizar cálculos dinámicos en INGRESOS
function actualizarCalculosIngresos(row) {
    const cantidadUnidadesInput = row.querySelector('input[data-field="cantidadUnidades"]');
    const cantidadDocenasInput = row.querySelector('input[data-field="cantidadDocenas"]');
    const precioCompraUnidadInput = row.querySelector('input[data-field="precioCompraUnidad"]');
    const precioCompraTotalInput = row.querySelector('input[data-field="precioCompraTotal"]');
    const precioVentaUnidadInput = row.querySelector('input[data-field="precioVentaUnidad"]');
    const precioVentaDocenaInput = row.querySelector('input[data-field="precioVentaDocena"]');
    
    if (!cantidadUnidadesInput || !cantidadDocenasInput || !precioCompraUnidadInput || 
        !precioCompraTotalInput || !precioVentaUnidadInput || !precioVentaDocenaInput) {
        return;
    }
    
    const cantidadUnidades = parseFloat(cantidadUnidadesInput.value) || 0;
    const cantidadDocenas = parseFloat(cantidadDocenasInput.value) || 0;
    const precioCompraUnidad = parseFloat(precioCompraUnidadInput.value) || 0;
    const precioCompraTotal = parseFloat(precioCompraTotalInput.value) || 0;
    
    // Regla 1: Si se modifica cantidad (docenas), actualizar cantidad (unidades)
    if (cantidadDocenasInput === document.activeElement) {
        const nuevasUnidades = cantidadDocenas * 12;
        cantidadUnidadesInput.value = nuevasUnidades.toFixed(2);
    }
    
    // Regla 2: Si se modifica cantidad (unidades), actualizar cantidad (docenas)
    if (cantidadUnidadesInput === document.activeElement) {
        const nuevasDocenas = cantidadUnidades / 12;
        cantidadDocenasInput.value = nuevasDocenas.toFixed(2);
    }
    
    // Regla 3: Si se modifica precio compra (total), recalcular precio compra (unidad)
    if (precioCompraTotalInput === document.activeElement && cantidadUnidades > 0) {
        const nuevoPrecioUnidad = precioCompraTotal / cantidadUnidades;
        precioCompraUnidadInput.value = nuevoPrecioUnidad.toFixed(2);
    }
    
    // Regla 4: Si se modifica precio compra (unidad), recalcular precio compra (total)
    if (precioCompraUnidadInput === document.activeElement) {
        const nuevoPrecioTotal = precioCompraUnidad * cantidadUnidades;
        precioCompraTotalInput.value = nuevoPrecioTotal.toFixed(2);
    }
    
    // Regla 5: Calcular precio venta (unidad) automáticamente
    const cantidadActual = parseFloat(cantidadUnidadesInput.value) || 0;
    const precioCompraUnidadActual = parseFloat(precioCompraUnidadInput.value) || 0;
    
    let precioVentaUnidad;
    if (cantidadActual < 100) {
        precioVentaUnidad = (precioCompraUnidadActual * 2) + 10;
    } else {
        precioVentaUnidad = ((precioCompraUnidadActual * 12 * 2) + 10) / 12;
    }
    precioVentaUnidadInput.value = precioVentaUnidad.toFixed(2);
    
    // Regla 6: Calcular precio venta (docena) automáticamente
    let precioVentaDocena;
    if (cantidadActual < 100) {
        precioVentaDocena = precioVentaUnidad * 12;
    } else {
        precioVentaDocena = ((precioCompraUnidadActual * 12) * 2) + 10;
    }
    precioVentaDocenaInput.value = precioVentaDocena.toFixed(2);
    
    // Actualizar total
    actualizarTotalIngresos();
}

// Función para actualizar el total de ingresos
function actualizarTotalIngresos() {
    const content = document.getElementById('ocrModalContent');
    const rows = content.querySelectorAll('tbody tr');
    let total = 0;
    
    rows.forEach(row => {
        const precioCompraTotalInput = row.querySelector('input[data-field="precioCompraTotal"]');
        if (precioCompraTotalInput) {
            total += parseFloat(precioCompraTotalInput.value) || 0;
        }
    });
    
    const totalElement = document.getElementById('totalIngresos');
    if (totalElement) {
        totalElement.textContent = `$${total.toFixed(2)}`;
    }
}

function actualizarMontoTotalOCR(row) {
    const cantidadInput = row.querySelector('input[data-field="cantidad"]');
    const precioInput = row.querySelector('input[data-field="precio"]');
    const montoInput = row.querySelector('input[data-field="monto"]');
    
    if (cantidadInput && precioInput && montoInput) {
        const cantidad = parseFloat(cantidadInput.value) || 0;
        const precio = parseFloat(precioInput.value) || 0;
        const monto = cantidad * precio;
        montoInput.value = monto.toFixed(2);
    }
}

// Función para hacer campos editables en tabla OCR de INGRESOS con cálculos dinámicos
function hacerCamposEditablesIngresos() {
    const content = document.getElementById('ocrModalContent');
    const table = content.querySelector('.ocr-modal-table');
    if (!table) return;
    
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    
    const rows = tbody.querySelectorAll('tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        cells.forEach((cell, index) => {
            const text = cell.textContent.trim();
            
            // Determinar el tipo de input basado en la posición de la columna
            let inputType = 'text';
            let inputValue = text;
            let dataField = '';
            let isReadOnly = false;
            
            // Columna 0: Nombre del producto (editable)
            if (index === 0) {
                inputType = 'text';
                dataField = 'nombre';
            }
            // Columna 1: Cantidad (unidades) (editable)
            else if (index === 1) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'cantidadUnidades';
            }
            // Columna 2: Cantidad (docenas) (editable)
            else if (index === 2) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'cantidadDocenas';
            }
            // Columna 3: Tamaño (editable)
            else if (index === 3) {
                inputType = 'text';
                dataField = 'tamaño';
            }
            // Columna 4: Precio compra (unidad) (editable)
            else if (index === 4) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'precioCompraUnidad';
            }
            // Columna 5: Precio compra (total) (editable)
            else if (index === 5) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'precioCompraTotal';
            }
            // Columna 6: Precio venta (unidad) (editable)
            else if (index === 6) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'precioVentaUnidad';
            }
            // Columna 7: Precio venta (docena) (editable)
            else if (index === 7) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'precioVentaDocena';
            }
            // Columna 8: Acciones (no crear input)
            else if (index === 8) {
                return; // Saltar esta celda
            }
            
            // Crear input
            const input = document.createElement('input');
            input.type = inputType;
            input.value = inputValue;
            input.className = 'ocr-table-input';
            input.setAttribute('data-field', dataField);
            input.style.width = '100%';
            input.style.padding = '0.5rem';
            input.style.border = '1px solid #ccc';
            input.style.borderRadius = '4px';
            input.style.fontSize = 'var(--font-size-base)';
            input.style.boxSizing = 'border-box';
            
            if (isReadOnly) {
                input.readOnly = true;
                input.style.backgroundColor = '#f5f5f5';
                input.style.color = '#666';
            }
            
            // Limpiar celda y agregar input
            cell.textContent = '';
            cell.appendChild(input);
            
            // Agregar listeners para cálculos dinámicos
            if (dataField === 'cantidadUnidades' || dataField === 'cantidadDocenas' || 
                dataField === 'precioCompraUnidad' || dataField === 'precioCompraTotal') {
                input.addEventListener('input', () => {
                    actualizarCalculosIngresos(row);
                });
            }
            
            // Agregar autocompletado para el campo de nombre del producto
            if (dataField === 'nombre') {
                // Crear contenedor para resultados de búsqueda
                const searchResultsContainer = document.createElement('div');
                searchResultsContainer.className = 'ocr-search-results';
                searchResultsContainer.style.display = 'none';
                cell.appendChild(searchResultsContainer);
                
                // Agregar event listener para búsqueda
                input.addEventListener('keyup', async (e) => {
                    const searchTerm = e.target.value.trim();
                    const warehouseSelect = content.querySelector('select');
                    const warehouseId = warehouseSelect ? warehouseSelect.value : null;
                    
                    if (!warehouseId || searchTerm.length < 2) {
                        searchResultsContainer.style.display = 'none';
                        return;
                    }
                    
                    try {
                        // Buscar productos en Supabase
                        const { data: productos, error } = await supabaseClient
                            .from('PRODUCTOS')
                            .select('*')
                            .eq('id_Bodega', warehouseId)
                            .ilike('Nombre_Producto', `%${searchTerm}%`);
                            
                        if (error) throw error;
                        
                        if (productos && productos.length > 0) {
                            searchResultsContainer.innerHTML = productos.map(producto => `
                                <div class="search-result-item" data-product='${JSON.stringify(producto)}'>
                                    ${producto.Nombre_Producto} - ${producto.Tipo_Cant_Producto || ''}
                                </div>
                            `).join('');
                            searchResultsContainer.style.display = 'block';
                            
                            // Agregar event listeners a los resultados
                            searchResultsContainer.querySelectorAll('.search-result-item').forEach(item => {
                                item.addEventListener('click', () => {
                                    const producto = JSON.parse(item.dataset.product);
                                    input.value = producto.Nombre_Producto;
                                    
                                    // Autocompletar el campo de tamaño
                                    const tamañoInput = row.querySelector('input[data-field="tamaño"]');
                                    if (tamañoInput) {
                                        tamañoInput.value = producto.Tipo_Cant_Producto || '';
                                    }
                                    
                                    searchResultsContainer.style.display = 'none';
                                });
                            });
                        } else {
                            searchResultsContainer.style.display = 'none';
                        }
                    } catch (error) {
                        console.error('Error buscando productos:', error);
                        searchResultsContainer.style.display = 'none';
                    }
                });
                
                // Ocultar resultados al hacer clic fuera
                input.addEventListener('blur', () => {
                    setTimeout(() => {
                        searchResultsContainer.style.display = 'none';
                    }, 200);
                });
            }
        });
    });
    
    // Configurar búsqueda automática
    configurarBusquedaAutomaticaOCR();
}

// Función para hacer campos editables en tabla OCR
function hacerCamposEditablesOCR() {
    const content = document.getElementById('ocrModalContent');
    const table = content.querySelector('.ocr-modal-table');
    if (!table) return;
    
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    
    const rows = tbody.querySelectorAll('tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        cells.forEach((cell, index) => {
            const text = cell.textContent.trim();
            
            // Determinar el tipo de input basado en el contenido y posición
            let inputType = 'text';
            let inputValue = text;
            let dataField = '';
            
            // Primera columna: Nombre del producto
            if (index === 0) {
                inputType = 'text';
                dataField = 'nombre';
            }
            // Segunda columna: Cantidad
            else if (index === 1) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'cantidad';
            }
            // Tercera columna: Tamaño
            else if (index === 2) {
                inputType = 'text';
                dataField = 'tamaño';
            }
            // Cuarta columna: Precio Unitario
            else if (index === 3) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'precio';
            }
            // Quinta columna: Monto Total
            else if (index === 4) {
                inputType = 'number';
                inputValue = text.replace(/[^\d.-]/g, '');
                dataField = 'precioTotal';
                // Asegurar que no tenga restricciones max y permita cualquier número
                input.step = 'any';
                input.min = '0';
            }
            
            // Crear input
            const input = document.createElement('input');
            input.type = inputType;
            input.value = inputValue;
            input.className = 'ocr-table-input';
            input.setAttribute('data-field', dataField);
            input.style.width = '100%';
            input.style.padding = '0.5rem';
            input.style.border = '1px solid #ccc';
            input.style.borderRadius = '4px';
            input.style.fontSize = 'var(--font-size-base)';
            input.style.boxSizing = 'border-box';
            
            // Limpiar celda y agregar input
            cell.textContent = '';
            cell.appendChild(input);
            
            // Agregar listeners para cálculos dinámicos
            if (dataField === 'cantidad' || dataField === 'precio') {
                input.addEventListener('input', () => {
                    actualizarMontoTotalOCR(row);
                });
            }
            
            // Agregar listener para detectar cambios en headers
            input.addEventListener('input', () => {
                setTimeout(reordenarColumnasOCR, 100);
            });
        });
    });
}

// Función para reordenar columnas cuando se editan nombres
function reordenarColumnasOCR() {
    const content = document.getElementById('ocrModalContent');
    const table = content.querySelector('.ocr-modal-table');
    if (!table) return;
    
    const thead = table.querySelector('thead');
    const tbody = table.querySelector('tbody');
    if (!thead || !tbody) return;
    
    const headerRow = thead.querySelector('tr');
    const bodyRows = tbody.querySelectorAll('tr');
    
    if (!headerRow || bodyRows.length === 0) return;
    
    const headers = Array.from(headerRow.children);
    const originalHeaders = headers.map(th => th.textContent.trim());
    
    // Verificar si los nombres de las columnas han cambiado
    const hasChanged = originalHeaders.some((header, index) => {
        const currentHeader = headers[index].textContent.trim();
        return currentHeader !== header;
    });
    
    if (hasChanged) {
        // Aplicar reordenamiento: última columna se convierte en segunda
        const lastIndex = headers.length - 1;
        const secondIndex = 1;
        
        // Mover última columna a segunda posición
        const lastHeader = headers[lastIndex];
        const secondHeader = headers[secondIndex];
        
        // Reordenar headers
        headerRow.insertBefore(lastHeader, secondHeader);
        
        // Reordenar celdas en todas las filas del cuerpo
        bodyRows.forEach(row => {
            const cells = Array.from(row.children);
            const lastCell = cells[lastIndex];
            const secondCell = cells[secondIndex];
            
            // Mover última celda a segunda posición
            row.insertBefore(lastCell, secondCell);
        });
        
        console.log('Columnas reordenadas automáticamente');
    }
}

// Función duplicada eliminada - mantener solo la versión correcta en la línea 4124

// Función para obtener precios automáticamente desde BD para ventas
async function obtenerPreciosVenta(nombre, tamaño) {
    try {
        const { data: { supabase } } = await import('./app.js');
        const { data: productos } = await supabase
            .from('Productos')
            .select('PrecioSalida_Producto, PrecioDocena_Producto')
            .ilike('Nombre_Producto', nombre)
            .ilike('Tipo_Cant_Producto', tamaño);
        
        if (productos && productos.length > 0) {
            return {
                precioUnidad: productos[0].PrecioSalida_Producto,
                precioDocena: productos[0].PrecioDocena_Producto
            };
        }
        return { precioUnidad: 0, precioDocena: 0 };
    } catch (error) {
        console.error('Error al obtener precios de BD:', error);
        return { precioUnidad: 0, precioDocena: 0 };
    }
}

// Función para actualizar cálculos dinámicos en VENTAS
async function actualizarPreciosVentas(row) {
    const nombreInput = row.querySelector('input[data-field="nombre"]');
    const tamañoInput = row.querySelector('input[data-field="tamaño"]');
    const precioUnidadInput = row.querySelector('input[data-field="precioUnidad"]');
    const precioDocenaInput = row.querySelector('input[data-field="precioDocena"]');
    
    if (!nombreInput || !tamañoInput || !precioUnidadInput || !precioDocenaInput) {
        return;
    }
    
    const nombre = nombreInput.value.trim();
    const tamaño = tamañoInput.value.trim();
    
    if (nombre && tamaño) {
        try {
            const precios = await obtenerPreciosVenta(nombre, tamaño);
            precioUnidadInput.value = precios.precioUnidad.toFixed(2);
            precioDocenaInput.value = precios.precioDocena.toFixed(2);
        } catch (error) {
            console.error('Error al actualizar precios:', error);
            precioUnidadInput.value = '0.00';
            precioDocenaInput.value = '0.00';
        }
    }
}

// Función para actualizar el total de ventas

// Funciones duplicadas eliminadas - usar las funciones window.* en su lugar

// Función para buscar productos automáticamente en las tablas OCR
async function buscarProductoOCR(nombre, bodegaId, tamaño = '') {
    try {
        let query = supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Bodega', bodegaId);
            
        if (nombre && nombre.trim()) {
            query = query.ilike('Nombre_Producto', `%${nombre}%`);
        }
        
        if (tamaño && tamaño.trim()) {
            query = query.ilike('Tipo_Cant_Producto', `%${tamaño}%`);
        }
        
        const { data: productos, error } = await query;

        if (error) throw error;
        return productos || [];
    } catch (error) {
        console.error('Error buscando productos:', error);
        return [];
    }
}

// Función para autocompletar producto en tabla OCR
async function autocompletarProductoOCR(row, nombre, bodegaId) {
    const productos = await buscarProductoOCR(nombre, bodegaId);
    
    if (productos.length > 0) {
        const producto = productos[0]; // Tomar el primer resultado
        const nombreInput = row.querySelector('input[data-field="nombre"]');
        const tamañoInput = row.querySelector('input[data-field="tamaño"]');
        
        if (nombreInput && tamañoInput) {
            nombreInput.value = producto.Nombre_Producto;
            tamañoInput.value = producto.Tipo_Cant_Producto || '';
            
            // Actualizar cálculos según la sección usando la nueva lógica del carrito
            const table = row.closest('.ocr-modal-table');
            if (table) {
                // Buscar la función de cálculo correspondiente
                const tbody = table.querySelector('tbody');
                if (tbody) {
                    const firstRow = tbody.querySelector('tr');
                    if (firstRow) {
                        const nombreInput = firstRow.querySelector('input[data-field="nombre"]');
                        if (nombreInput) {
                            const oninputValue = nombreInput.getAttribute('oninput');
                            if (oninputValue && oninputValue.includes('actualizarCalculosIngresos')) {
                                actualizarCalculosIngresos(row);
                            } else if (oninputValue && oninputValue.includes('actualizarCalculosVentas')) {
                                // Para ventas, usar la nueva lógica del carrito
                                await fetchAndApplyOCRPrices(row, 'venta');
                                addOCRCalculationListeners(row, 'venta');
                            } else if (oninputValue && oninputValue.includes('actualizarCalculosPerdidas')) {
                                // Para pérdidas, usar la nueva lógica del carrito
                                await fetchAndApplyOCRPrices(row, 'baja');
                                addOCRCalculationListeners(row, 'baja');
                            }
                        }
                    }
                }
            }
        }
    }
}

// Función para configurar búsqueda automática en inputs de nombre
function configurarBusquedaAutomaticaOCR() {
    const content = document.getElementById('ocrModalContent');
    if (!content) return;
    
    const nombreInputs = content.querySelectorAll('input[data-field="nombre"]');
    const tamañoInputs = content.querySelectorAll('input[data-field="tamaño"]');
    const bodegaSelect = content.querySelector('select[id*="bodega"]');
    
    // Configurar búsqueda para inputs de nombre
    nombreInputs.forEach(input => {
        let timeoutId;
        
        input.addEventListener('input', function() {
            clearTimeout(timeoutId);
            const nombre = this.value.trim();
            
            if (nombre.length >= 2 && bodegaSelect) {
                timeoutId = setTimeout(async () => {
                    const bodegaId = bodegaSelect.value;
                    if (bodegaId) {
                        const productos = await buscarProductoOCR(nombre, bodegaId);
                        mostrarMenuBusquedaOCR(this, productos);
                    }
                }, 300); // Esperar 300ms después de que el usuario deje de escribir
            } else {
                const menuContainer = document.getElementById('ocrSearchMenu');
                if (menuContainer) {
                    menuContainer.style.display = 'none';
                }
            }
        });
        
        // Mostrar menú al hacer focus (obligatorio)
        input.addEventListener('focus', function() {
            const nombre = this.value.trim();
            if (nombre.length >= 2 && bodegaSelect) {
                const bodegaId = bodegaSelect.value;
                if (bodegaId) {
                    buscarProductoOCR(nombre, bodegaId).then(productos => {
                        mostrarMenuBusquedaOCR(this, productos);
                    });
                }
            } else if (nombre.length === 0 && bodegaSelect) {
                // Si el campo está vacío, mostrar todos los productos de la bodega
                const bodegaId = bodegaSelect.value;
                if (bodegaId) {
                    buscarProductoOCR('', bodegaId).then(productos => {
                        mostrarMenuBusquedaOCR(this, productos);
                    });
                }
            }
        });
        
        // Agregar listener adicional para activar búsqueda inmediatamente al hacer focus
        input.addEventListener('focus', function() {
            const nombre = this.value.trim();
            if (bodegaSelect) {
                const bodegaId = bodegaSelect.value;
                if (bodegaId) {
                    // Ejecutar búsqueda inmediatamente al hacer focus
                    buscarProductoOCR(nombre, bodegaId).then(productos => {
                        mostrarMenuBusquedaOCR(this, productos);
                    });
                }
            }
        });
        
        // Limpiar menú al hacer clic fuera
        input.addEventListener('blur', function() {
            setTimeout(() => {
                const menuContainer = document.getElementById('ocrSearchMenu');
                if (menuContainer) {
                    menuContainer.style.display = 'none';
                }
            }, 200);
        });
    });
    
    // Configurar búsqueda para inputs de tamaño también
    tamañoInputs.forEach(input => {
        let timeoutId;
        
        input.addEventListener('input', function() {
            clearTimeout(timeoutId);
            const tamaño = this.value.trim();
            
            if (tamaño.length >= 2 && bodegaSelect) {
                timeoutId = setTimeout(async () => {
                    const bodegaId = bodegaSelect.value;
                    if (bodegaId) {
                        const productos = await buscarProductoOCR('', bodegaId, tamaño);
                        mostrarMenuBusquedaOCR(this, productos);
                    }
                }, 300);
            } else {
                const menuContainer = document.getElementById('ocrSearchMenu');
                if (menuContainer) {
                    menuContainer.style.display = 'none';
                }
            }
        });
        
        // Mostrar menú al hacer focus (obligatorio)
        input.addEventListener('focus', function() {
            const tamaño = this.value.trim();
            if (tamaño.length >= 2 && bodegaSelect) {
                const bodegaId = bodegaSelect.value;
                if (bodegaId) {
                    buscarProductoOCR('', bodegaId, tamaño).then(productos => {
                        mostrarMenuBusquedaOCR(this, productos);
                    });
                }
            } else if (tamaño.length === 0 && bodegaSelect) {
                // Si el campo está vacío, mostrar todos los productos de la bodega
                const bodegaId = bodegaSelect.value;
                if (bodegaId) {
                    buscarProductoOCR('', bodegaId).then(productos => {
                        mostrarMenuBusquedaOCR(this, productos);
                    });
                }
            }
        });
        
        // Limpiar menú al hacer clic fuera
        input.addEventListener('blur', function() {
            setTimeout(() => {
                const menuContainer = document.getElementById('ocrSearchMenu');
                if (menuContainer) {
                    menuContainer.style.display = 'none';
                }
            }, 200);
        });
    });
}

// Función para configurar búsqueda automática en nuevas filas agregadas
function configurarBusquedaEnNuevaFila(row) {
    const nombreInput = row.querySelector('input[data-field="nombre"]');
    const tamañoInput = row.querySelector('input[data-field="tamaño"]');
    const bodegaSelect = document.querySelector('#ocrModalContent select[id*="bodega"]');
    
    if (nombreInput && bodegaSelect) {
        let timeoutId;
        
        nombreInput.addEventListener('input', function() {
            clearTimeout(timeoutId);
            const nombre = this.value.trim();
            
            if (nombre.length >= 2) {
                timeoutId = setTimeout(async () => {
                    const bodegaId = bodegaSelect.value;
                    if (bodegaId) {
                        const productos = await buscarProductoOCR(nombre, bodegaId);
                        mostrarMenuBusquedaOCR(this, productos);
                    }
                }, 300);
            } else {
                const menuContainer = document.getElementById('ocrSearchMenu');
                if (menuContainer) {
                    menuContainer.style.display = 'none';
                }
            }
        });
        
        // Limpiar menú al hacer clic fuera
        nombreInput.addEventListener('blur', function() {
            setTimeout(() => {
                const menuContainer = document.getElementById('ocrSearchMenu');
                if (menuContainer) {
                    menuContainer.style.display = 'none';
                }
            }, 200);
        });
    }
    
    if (tamañoInput && bodegaSelect) {
        let timeoutId;
        
        tamañoInput.addEventListener('input', function() {
            clearTimeout(timeoutId);
            const tamaño = this.value.trim();
            
            if (tamaño.length >= 2) {
                timeoutId = setTimeout(async () => {
                    const bodegaId = bodegaSelect.value;
                    if (bodegaId) {
                        const productos = await buscarProductoOCR('', bodegaId, tamaño);
                        mostrarMenuBusquedaOCR(this, productos);
                    }
                }, 300);
            } else {
                const menuContainer = document.getElementById('ocrSearchMenu');
                if (menuContainer) {
                    menuContainer.style.display = 'none';
                }
            }
        });
        
        // Limpiar menú al hacer clic fuera
        tamañoInput.addEventListener('blur', function() {
            setTimeout(() => {
                const menuContainer = document.getElementById('ocrSearchMenu');
                if (menuContainer) {
                    menuContainer.style.display = 'none';
                }
            }, 200);
        });
    }
}

// Función para mostrar menú de búsqueda de productos en OCR
function mostrarMenuBusquedaOCR(input, productos) {
    console.log('🎯 MOSTRAR MENÚ BUSQUEDA OCR LLAMADO');
    console.log('📦 PRODUCTOS RECIBIDOS:', productos.length);
    console.log('🔍 INPUT:', input);
    
    // Crear contenedor del menú si no existe
    let menuContainer = document.getElementById('ocrSearchMenu');
    if (!menuContainer) {
        console.log('🏗️ CREANDO NUEVO CONTENEDOR DE MENÚ');
        menuContainer = document.createElement('div');
        menuContainer.id = 'ocrSearchMenu';
        menuContainer.style.cssText = `
            position: absolute;
            background: white;
            border: 1px solid #ccc;
            border-radius: 4px;
            max-height: 200px;
            overflow-y: auto;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            width: 300px;
        `;
        document.body.appendChild(menuContainer);
    }
    
    if (productos.length === 0) {
        console.log('❌ NO HAY PRODUCTOS, OCULTANDO MENÚ');
        menuContainer.style.display = 'none';
        return;
    }
    
    // Posicionar el menú
    const rect = input.getBoundingClientRect();
    menuContainer.style.left = rect.left + 'px';
    menuContainer.style.top = (rect.bottom + 5) + 'px';
    menuContainer.style.width = rect.width + 'px';
    
    console.log('📍 POSICIONAMIENTO DEL MENÚ:', {
        left: rect.left,
        top: rect.bottom + 5,
        width: rect.width
    });
    
    // Crear elementos del menú
    menuContainer.innerHTML = productos.map(producto => `
        <div class="search-result-item" data-product='${JSON.stringify(producto)}' style="
            padding: 8px 12px;
            cursor: pointer;
            border-bottom: 1px solid #eee;
            font-size: 14px;
        " onmouseover="this.style.backgroundColor='#f5f5f5'" onmouseout="this.style.backgroundColor='white'">
            ${producto.Nombre_Producto} - ${producto.Tipo_Cant_Producto || ''} 
            <span style="color:#8B4513">(Stock: ${producto.Cantidad_Producto})</span>
        </div>
    `).join('');
    
    menuContainer.style.display = 'block';
    console.log('✅ MENÚ MOSTRADO CON', productos.length, 'PRODUCTOS');
    
    // Event listeners para selección
    menuContainer.querySelectorAll('.search-result-item').forEach(item => {
        console.log('🔧 REGISTRANDO EVENT LISTENER PARA:', item.textContent.trim());
        item.addEventListener('click', async function() {
            console.log('🖱️ CLICK EN ELEMENTO DEL MENÚ DETECTADO');
            const producto = JSON.parse(this.dataset.product);
            console.log('📦 PRODUCTO SELECCIONADO:', producto);
            
            const row = input.closest('tr');
            const nombreInput = row.querySelector('input[data-field="nombre"]');
            const tamañoInput = row.querySelector('input[data-field="tamaño"]');
            
            console.log('🔍 ELEMENTOS ENCONTRADOS:', {
                row: !!row,
                nombreInput: !!nombreInput,
                tamañoInput: !!tamañoInput
            });
            
            if (nombreInput && tamañoInput) {
                // Determinar la acción actual ANTES de actualizar los valores
                let currentOCRAction = 'venta'; // Por defecto
                const table = row.closest('.ocr-modal-table');
                if (table) {
                    const tbody = table.querySelector('tbody');
                    if (tbody) {
                        const firstRow = tbody.querySelector('tr');
                        if (firstRow) {
                            const nombreInput = firstRow.querySelector('input[data-field="nombre"]');
                            if (nombreInput) {
                                const oninputValue = nombreInput.getAttribute('oninput');
                                if (oninputValue && oninputValue.includes('actualizarCalculosIngresos')) {
                                    currentOCRAction = 'ingreso';
                                } else if (oninputValue && oninputValue.includes('actualizarCalculosVentas')) {
                                    currentOCRAction = 'venta';
                                } else if (oninputValue && oninputValue.includes('actualizarCalculosPerdidas')) {
                                    currentOCRAction = 'baja';
                                }
                            }
                        }
                    }
                }
                
                console.log('🎯 ACCIÓN DETERMINADA:', currentOCRAction);
                
                // Reemplazar los datos del OCR con los datos de la BD
                nombreInput.value = producto.Nombre_Producto;
                tamañoInput.value = producto.Tipo_Cant_Producto || '';
                
                console.log('🔄 VALORES ACTUALIZADOS:', {
                    nombre: nombreInput.value,
                    tamaño: tamañoInput.value,
                    acción: currentOCRAction
                });
                
                // Disparar eventos para simular que el usuario cambió los valores
                nombreInput.dispatchEvent(new Event('input', { bubbles: true }));
                tamañoInput.dispatchEvent(new Event('input', { bubbles: true }));
                
                // EJECUTAR LA BÚSQUEDA DE PRECIOS DESDE LA BASE DE DATOS
                // Esto es el flujo correcto: actualizar nombre/tamaño -> buscar precios en BD
                console.log('🚀 EJECUTANDO BÚSQUEDA DE PRECIOS DESDE MENÚ...');
                console.log('📍 PARÁMETROS:', { row: !!row, action: currentOCRAction });
                
                try {
                    await fetchAndApplyOCRPrices(row, currentOCRAction);
                    console.log('✅ BÚSQUEDA DE PRECIOS COMPLETADA DESDE MENÚ');
                } catch (error) {
                    console.error('❌ ERROR EN BÚSQUEDA DE PRECIOS DESDE MENÚ:', error);
                }
                
                // Ejecutar cálculos adicionales si es necesario
                if (currentOCRAction === 'ingreso') {
                    actualizarCalculosIngresos(row);
                } else if (currentOCRAction === 'venta') {
                    actualizarCalculosVentas(row);
                } else if (currentOCRAction === 'baja') {
                    actualizarCalculosPerdidas(row);
                }
            }
            
            menuContainer.style.display = 'none';
        });
    });
    
    // Ocultar menú al hacer clic fuera
    document.addEventListener('click', function hideMenu(e) {
        if (!menuContainer.contains(e.target) && e.target !== input) {
            menuContainer.style.display = 'none';
            document.removeEventListener('click', hideMenu);
        }
    });
}

// =====================
// NUEVAS FUNCIONES PARA LÓGICA DE PRECIOS OCR
// =====================

/**
 * Función para poblar precios iniciales en tablas OCR de Ventas y Pérdidas
 * @param {HTMLElement} ocrTableBody - El tbody de la tabla OCR
 * @param {string} action - 'venta' o 'baja'
 */
async function populateInitialOCRPrices(ocrTableBody, action) {
    if (!ocrTableBody || !action) {
        console.warn('Parámetros inválidos para populateInitialOCRPrices');
        return;
    }

    try {
        console.log(`Poblando precios iniciales para acción: ${action}`);
        
        const rows = ocrTableBody.querySelectorAll('tr');
        if (rows.length === 0) {
            console.log('No hay filas en la tabla OCR');
            return;
        }

        // Obtener el ID de la bodega seleccionada
        let warehouseId = null;
        if (action === 'venta' || action === 'baja') {
            const ocrBodegaSelect = document.querySelector('#ocrModalContent #ocrBodegaSelect');
            warehouseId = ocrBodegaSelect ? ocrBodegaSelect.value : null;
        }

        if (!warehouseId) {
            console.warn('No se pudo obtener el ID de la bodega');
            return;
        }

        // Procesar cada fila usando la nueva función que replica la lógica del carrito
        for (const row of rows) {
            await fetchAndApplyOCRPrices(row, action);
        }

        console.log('Precios iniciales poblados exitosamente');

    } catch (error) {
        console.error('Error poblando precios iniciales OCR:', error);
    }
}

/**
 * Función para poblar precios de una fila específica
 * @param {HTMLElement} row - La fila de la tabla
 * @param {string} action - 'venta' o 'baja'
 * @param {string} warehouseId - ID de la bodega
 */
async function populateRowPrices(row, action, warehouseId) {
    try {
        // Obtener valores de la fila
        const nombreInput = row.querySelector('input[data-field="nombre"]');
        const tamañoInput = row.querySelector('input[data-field="tamaño"]');
        const precioUnitarioInput = row.querySelector('input[data-field="precioUnitario"]');
        const precioDocenaInput = row.querySelector('input[data-field="precioDocena"]');

        if (!nombreInput || !tamañoInput || !precioUnitarioInput || !precioDocenaInput) {
            console.log('Campos de precio no encontrados en la fila');
            return;
        }

        const nombre = nombreInput.value.trim();
        const tamaño = tamañoInput.value.trim();

        if (!nombre || !tamaño) {
            console.log('Nombre o tamaño vacíos en la fila');
            return;
        }

        // Buscar producto en Supabase
        const { data: productos, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Bodega', warehouseId)
            .eq('Nombre_Producto', nombre)
            .eq('Tipo_Cant_Producto', tamaño);

        if (error) {
            console.error('Error buscando producto:', error);
            return;
        }

        if (productos && productos.length > 0) {
            const producto = productos[0];
            let precioUnitario = 0;
            let precioDocena = 0;

            // Lógica de precios según la acción
            if (action === 'venta') {
                precioUnitario = producto.PrecioSalida_Producto || 0;
                precioDocena = precioUnitario * 12;
            } else if (action === 'baja') {
                precioUnitario = producto.PrecioEntrada_Producto || 0;
                precioDocena = precioUnitario * 12;
            }

            // Actualizar los campos de precio
            precioUnitarioInput.value = precioUnitario.toFixed(2);
            precioDocenaInput.value = precioDocena.toFixed(2);

            console.log(`Precios actualizados para ${nombre}: Unidad=${precioUnitario}, Docena=${precioDocena}`);
        } else {
            console.log(`Producto no encontrado: ${nombre} - ${tamaño}`);
        }

    } catch (error) {
        console.error('Error poblando precios de fila:', error);
    }
}

/**
 * Función para agregar cálculos en tiempo real a una fila OCR
 * @param {HTMLElement} row - La fila de la tabla
 */
function addRealtimeCalculationsToOCRRow(row) {
    try {
        const montoTotalInput = row.querySelector('input[data-field="montoTotal"]');
        const precioUnitarioInput = row.querySelector('input[data-field="precioUnitario"]');
        const precioDocenaInput = row.querySelector('input[data-field="precioDocena"]');
        const cantidadInput = row.querySelector('input[data-field="cantidad"]');

        if (!montoTotalInput || !precioUnitarioInput || !precioDocenaInput || !cantidadInput) {
            console.log('Campos necesarios no encontrados para cálculos en tiempo real');
            return;
        }

        // Event listener para el campo de monto total
        montoTotalInput.addEventListener('keyup', function() {
            const montoTotal = parseFloat(this.value) || 0;
            const cantidad = parseFloat(cantidadInput.value) || 0;

            // Evitar división por cero
            if (cantidad <= 0) {
                return;
            }

            // Calcular nuevos precios
            const nuevoPrecioUnitario = montoTotal / cantidad;
            const nuevoPrecioDocena = nuevoPrecioUnitario * 12;

            // Actualizar campos de precio
            precioUnitarioInput.value = nuevoPrecioUnitario.toFixed(2);
            precioDocenaInput.value = nuevoPrecioDocena.toFixed(2);

            console.log(`Cálculos actualizados: Monto=${montoTotal}, Cantidad=${cantidad}, PrecioUnidad=${nuevoPrecioUnitario.toFixed(2)}, PrecioDocena=${nuevoPrecioDocena.toFixed(2)}`);
        });

        console.log('Cálculos en tiempo real agregados a la fila');

    } catch (error) {
        console.error('Error agregando cálculos en tiempo real:', error);
    }
}

/**
 * Función reutilizable para actualizar precios de una fila OCR desde la base de datos
 * @param {HTMLElement} row - La fila del DOM
 * @param {string} action - 'venta' o 'baja'
 */
async function actualizarPreciosParaFilaOCR(row, action) {
    try {
        // Obtener el ID de la bodega según la acción
        let warehouseId;
        if (action === 'venta') {
            const saleWarehouseSelect = document.querySelector('#saleWarehouseSelect');
            warehouseId = saleWarehouseSelect ? saleWarehouseSelect.value : null;
        } else if (action === 'baja') {
            const lowWarehouseSelect = document.querySelector('#lowWarehouseSelect');
            warehouseId = lowWarehouseSelect ? lowWarehouseSelect.value : null;
        }

        if (!warehouseId) {
            console.log('No se pudo obtener el ID de la bodega');
            return;
        }

        // Leer nombre y tamaño del producto desde los inputs de la fila
        const nombreInput = row.querySelector('input[data-field="nombre"]');
        const tamañoInput = row.querySelector('input[data-field="tamaño"]');
        const precioUnitarioInput = row.querySelector('input[data-field="precioUnitario"]');
        const precioDocenaInput = row.querySelector('input[data-field="precioDocena"]');

        if (!nombreInput || !tamañoInput) {
            console.log('Campos de nombre o tamaño no encontrados en la fila');
            return;
        }

        const nombre = nombreInput.value.trim();
        const tamaño = tamañoInput.value.trim();

        if (!nombre || !tamaño) {
            console.log('Nombre o tamaño vacíos en la fila');
            return;
        }

        // Realizar consulta a Supabase
        const { data: productos, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('*')
            .eq('id_Bodega', warehouseId)
            .eq('Nombre_Producto', nombre)
            .eq('Tipo_Cant_Producto', tamaño);

        if (error) {
            console.error('Error buscando producto:', error);
            return;
        }

        if (productos && productos.length > 0) {
            const producto = productos[0];
            let precioUnitario = 0;
            let precioDocena = 0;

            // Lógica de precios según la acción
            if (action === 'venta') {
                precioUnitario = producto.PrecioSalida_Producto || 0;
                precioDocena = precioUnitario * 12;
            } else if (action === 'baja') {
                precioUnitario = producto.PrecioEntrada_Producto || 0;
                precioDocena = precioUnitario * 12;
            }

            // Actualizar los campos de precio si existen
            if (precioUnitarioInput) {
                precioUnitarioInput.value = precioUnitario.toFixed(2);
            }
            if (precioDocenaInput) {
                precioDocenaInput.value = precioDocena.toFixed(2);
            }

            console.log(`Precios actualizados para ${nombre}: Unidad=${precioUnitario}, Docena=${precioDocena}`);
        } else {
            console.log(`Producto no encontrado: ${nombre} - ${tamaño}`);
            // Limpiar campos de precio si no se encuentra el producto
            if (precioUnitarioInput) {
                precioUnitarioInput.value = '0.00';
            }
            if (precioDocenaInput) {
                precioDocenaInput.value = '0.00';
            }
        }

    } catch (error) {
        console.error('Error actualizando precios para fila OCR:', error);
    }
}

/**
 * Función central para obtener y aplicar precios del OCR basada en la lógica del carrito
 * @param {HTMLElement} row - La fila del DOM
 * @param {string} action - 'venta' o 'baja'
 */
async function fetchAndApplyOCRPrices(row, action, nombreDirecto = null, tamañoDirecto = null) {
    try {
        console.log('--- INICIANDO BÚSQUEDA DE PRECIO (fetchAndApplyOCRPrices) ---');
        
        // Determina el nombre y tamaño a usar. Si se pasan como parámetros, tienen prioridad.
        // Si no, se leen de la fila como se hacía antes.
        const nombreParaQuery = nombreDirecto !== null ? nombreDirecto : row.querySelector('[data-field="nombre"]').value;
        const tamañoParaQuery = tamañoDirecto !== null ? tamañoDirecto : row.querySelector('[data-field="tamaño"]').value;
        
        // Obtener datos de la fila
        const nombreInput = row.querySelector('input[data-field="nombre"]');
        const tamañoInput = row.querySelector('input[data-field="tamaño"]');
        
        if (!nombreInput || !tamañoInput) {
            console.log('Campos necesarios no encontrados en la fila OCR');
            return;
        }
        
        // Determinar qué campos de precio buscar según la acción
        let precioUnitarioInput, precioDocenaInput, montoTotalInput;
        
        if (action === 'venta') {
            precioUnitarioInput = row.querySelector('input[data-field="precioUnitario"]');
            precioDocenaInput = row.querySelector('input[data-field="precioDocena"]');
            montoTotalInput = row.querySelector('input[data-field="montoTotal"]');
        } else if (action === 'baja') {
            precioUnitarioInput = row.querySelector('input[data-field="precio"]');
            montoTotalInput = row.querySelector('input[data-field="precioTotal"]');
        }
        
        if (!precioUnitarioInput || !montoTotalInput) {
            console.log('Campos de precio necesarios no encontrados en la fila OCR');
            return;
        }
        
        const nombre = nombreParaQuery.trim();
        const tamaño = tamañoParaQuery.trim();
        
        if (!nombre || !tamaño) {
            console.log('Nombre o tamaño vacíos en la fila OCR');
            return;
        }
        
        // Obtener bodega según la acción
        let bodegaId;
        if (action === 'venta') {
            const bodegaSelect = document.querySelector('#ocrModalContent #ocrBodegaSelect');
            bodegaId = bodegaSelect ? bodegaSelect.value : null;
        } else if (action === 'baja') {
            const bodegaSelect = document.querySelector('#ocrModalContent #ocrBodegaSelect');
            bodegaId = bodegaSelect ? bodegaSelect.value : null;
        }
        
        if (!bodegaId) {
            console.log('No se pudo obtener el ID de la bodega');
            return;
        }
        
        console.log(`1. DATOS PARA LA CONSULTA: Nombre='${nombre}', Tamaño='${tamaño}', Bodega='${bodegaId}'`);
        
        // Buscar producto en Supabase usando .eq() para coincidencia exacta tras limpiar
        const { data: productos, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('PrecioSalida_Producto, PrecioEntrada_Producto, PrecioDocena_Producto')
            .eq('Nombre_Producto', nombre)
            .eq('Tipo_Cant_Producto', tamaño)
            .eq('id_Bodega', bodegaId)
            .limit(1);
        
        console.log('2. RESPUESTA DE SUPABASE:', { data: productos, error });
        
        if (productos && productos.length > 0) {
            const producto = productos[0];
            let precioUnitario = 0;
            let precioDocena = 0;
            
            // Aplicar lógica exacta del carrito según la acción
            if (action === 'venta') {
                precioUnitario = producto.PrecioSalida_Producto || 0;
                precioDocena = producto.PrecioDocena_Producto || (precioUnitario * 12);
            } else if (action === 'baja') {
                precioUnitario = producto.PrecioEntrada_Producto || 0;
                precioDocena = precioUnitario * 12;
            }
            
            console.log(`3. ÉXITO: Producto encontrado. Precio a aplicar: ${precioUnitario}`);
            
            // Llenar los campos de precio según la acción
            if (action === 'venta') {
                precioUnitarioInput.value = precioUnitario.toFixed(2);
                precioDocenaInput.value = precioDocena.toFixed(2);
            } else if (action === 'baja') {
                precioUnitarioInput.value = precioUnitario.toFixed(2);
            }
            
            // Disparar evento para actualizar cálculos
            precioUnitarioInput.dispatchEvent(new Event('input', { bubbles: true }));
            
            // Llamar a la función de cálculo de totales para actualizar el monto total
            recalculateOCRRow(row, action);
            
            console.log(`Precios aplicados para ${action}: Unitario=${precioUnitario.toFixed(2)}, Docena=${precioDocena.toFixed(2)}`);
        } else {
            console.log('>>> 4. FALLO: Producto NO encontrado en la Base de Datos.');
        }
        
    } catch (error) {
        console.error('Error en fetchAndApplyOCRPrices:', error);
    }
}

/**
 * Función para recalcular totales de una fila OCR basada en la lógica del carrito
 * @param {HTMLElement} row - La fila del DOM
 * @param {string} action - 'venta' o 'baja'
 */
function recalculateOCRRow(row, action) {
    try {
        const cantidadInput = row.querySelector('input[data-field="cantidad"]');
        const precioUnitarioInput = row.querySelector('input[data-field="precioUnitario"]');
        const precioDocenaInput = row.querySelector('input[data-field="precioDocena"]');
        const montoTotalInput = row.querySelector('input[data-field="montoTotal"]');
        
        if (!cantidadInput || !precioUnitarioInput || !precioDocenaInput || !montoTotalInput) {
            console.log('Campos necesarios no encontrados para recálculo OCR');
            return;
        }
        
        const cantidad = parseFloat(cantidadInput.value) || 0;
        const precioUnitario = parseFloat(precioUnitarioInput.value) || 0;
        const precioDocena = parseFloat(precioDocenaInput.value) || 0;
        const montoTotal = parseFloat(montoTotalInput.value) || 0;
        
        // Lógica bidireccional exacta como en el carrito
        const activeElement = document.activeElement;
        
        // Si cambia Cantidad o Precio Unitario, actualizar Monto Total
        if (activeElement === cantidadInput || activeElement === precioUnitarioInput) {
            let nuevoMontoTotal = 0;
            
            // Calcular monto total basado en precio unitario y cantidad (como en el carrito)
            nuevoMontoTotal = precioUnitario * cantidad;
            
            montoTotalInput.value = nuevoMontoTotal.toFixed(2);
            
        }
        // Si cambia Precio Docena, recalcular Precio Unitario y Monto Total
        else if (activeElement === precioDocenaInput) {
            if (precioDocena > 0) {
                const nuevoPrecioUnitario = precioDocena / 12;
                const nuevoMontoTotal = nuevoPrecioUnitario * cantidad;
                
                precioUnitarioInput.value = nuevoPrecioUnitario.toFixed(2);
                montoTotalInput.value = nuevoMontoTotal.toFixed(2);
            }
        }
        // Si cambia Monto Total, recalcular Precio Unitario y Precio Docena
        else if (activeElement === montoTotalInput) {
            if (cantidad > 0) {
                const nuevoPrecioUnitario = montoTotal / cantidad;
                const nuevoPrecioDocena = nuevoPrecioUnitario * 12;
                
                precioUnitarioInput.value = nuevoPrecioUnitario.toFixed(2);
                precioDocenaInput.value = nuevoPrecioDocena.toFixed(2);
            }
        }
        
        // Actualizar totales según la acción
        if (action === 'venta') {
            actualizarTotalVentas();
        } else if (action === 'baja') {
            actualizarTotalPerdidas();
        }
        
        console.log(`Recálculo OCR completado para ${action}`);
        
    } catch (error) {
        console.error('Error en recalculateOCRRow:', error);
    }
}

/**
 * Función para agregar listeners de cálculo en tiempo real a una fila OCR
 * @param {HTMLElement} row - La fila del DOM
 * @param {string} action - 'venta' o 'baja'
 */
function addOCRCalculationListeners(row, action) {
    try {
        const cantidadInput = row.querySelector('input[data-field="cantidad"]');
        const precioUnitarioInput = row.querySelector('input[data-field="precioUnitario"]');
        const precioDocenaInput = row.querySelector('input[data-field="precioDocena"]');
        const montoTotalInput = row.querySelector('input[data-field="montoTotal"]');
        
        if (!cantidadInput || !precioUnitarioInput || !precioDocenaInput || !montoTotalInput) {
            console.log('Campos necesarios no encontrados para listeners OCR');
            return;
        }
        
        // Remover listeners existentes para evitar duplicados
        cantidadInput.removeEventListener('input', cantidadInput.ocrCalculationHandler);
        precioUnitarioInput.removeEventListener('input', precioUnitarioInput.ocrCalculationHandler);
        precioDocenaInput.removeEventListener('input', precioDocenaInput.ocrCalculationHandler);
        montoTotalInput.removeEventListener('input', montoTotalInput.ocrCalculationHandler);
        
        // Crear handlers únicos para cada input (como en el carrito)
        cantidadInput.ocrCalculationHandler = () => recalculateOCRRow(row, action);
        precioUnitarioInput.ocrCalculationHandler = () => recalculateOCRRow(row, action);
        precioDocenaInput.ocrCalculationHandler = () => recalculateOCRRow(row, action);
        montoTotalInput.ocrCalculationHandler = () => recalculateOCRRow(row, action);
        
        // Agregar listeners con eventos específicos como en el carrito
        cantidadInput.addEventListener('input', cantidadInput.ocrCalculationHandler);
        cantidadInput.addEventListener('change', cantidadInput.ocrCalculationHandler);
        precioUnitarioInput.addEventListener('input', precioUnitarioInput.ocrCalculationHandler);
        precioUnitarioInput.addEventListener('change', precioUnitarioInput.ocrCalculationHandler);
        precioDocenaInput.addEventListener('input', precioDocenaInput.ocrCalculationHandler);
        precioDocenaInput.addEventListener('change', precioDocenaInput.ocrCalculationHandler);
        montoTotalInput.addEventListener('input', montoTotalInput.ocrCalculationHandler);
        montoTotalInput.addEventListener('change', montoTotalInput.ocrCalculationHandler);
        
        // Agregar listener de Enter como en el carrito
        montoTotalInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                montoTotalInput.blur();
            }
        });
        
        console.log(`Listeners de cálculo agregados a fila OCR para ${action}`);
        
    } catch (error) {
        console.error('Error agregando listeners de cálculo OCR:', error);
    }
}

/**
 * Función para buscar un producto y actualizar los precios en una fila OCR
 * @param {HTMLElement} row - La fila del DOM
 * @param {string} action - 'venta' o 'baja'
 */
async function fetchAndUpdatePricesForRow(row, action) {
    try {
        console.log('--- INICIANDO BÚSQUEDA DE PRECIO ---');
        
        // Obtener el nombre y tamaño del producto desde los inputs de la fila
        const nombreInput = row.querySelector('input[data-field="nombre"]');
        const tamañoInput = row.querySelector('input[data-field="tamaño"]');
        
        if (!nombreInput || !tamañoInput) {
            console.log('Campos nombre o tamaño no encontrados en la fila OCR');
            return;
        }
        
        const nombre = nombreInput.value.trim();
        const tamaño = tamañoInput.value.trim();
        
        // Si alguno está vacío, la función debe detenerse
        if (!nombre || !tamaño) {
            console.log('Nombre o tamaño vacíos en la fila OCR');
            return;
        }
        
        // Obtener el id de la bodega correspondiente a la action
        let bodegaId;
        if (action === 'venta' || action === 'baja') {
            const bodegaSelect = document.querySelector('#ocrModalContent #ocrBodegaSelect');
            bodegaId = bodegaSelect ? bodegaSelect.value : null;
        }
        
        if (!bodegaId) {
            console.log('No se pudo obtener el ID de la bodega');
            return;
        }
        
        console.log(`1. DATOS PARA LA CONSULTA: Nombre='${nombre}', Tamaño='${tamaño}', Bodega='${bodegaId}'`);
        
        // Realizar consulta a Supabase en PRODUCTOS para encontrar el producto
        // USANDO .ilike() PARA BÚSQUEDAS MÁS FLEXIBLES
        console.log('1.1. CONSULTA A EJECUTAR:', {
            tabla: 'PRODUCTOS',
            campos: ['PrecioSalida_Producto', 'PrecioEntrada_Producto'],
            filtros: {
                nombre: nombre,
                tamaño: tamaño,
                bodega: bodegaId
            }
        });
        
        // PRIMERO: Hacer una consulta de prueba para ver qué productos existen en esa bodega
        const { data: productosTest, error: errorTest } = await supabaseClient
            .from('PRODUCTOS')
            .select('Nombre_Producto, Tipo_Cant_Producto')
            .eq('id_Bodega', bodegaId);
        
        console.log('1.2. PRODUCTOS EN BODEGA:', productosTest);
        
        const { data: productos, error } = await supabaseClient
            .from('PRODUCTOS')
            .select('PrecioSalida_Producto, PrecioEntrada_Producto')
            .ilike('Nombre_Producto', nombre)
            .eq('Tipo_Cant_Producto', tamaño)
            .eq('id_Bodega', bodegaId)
            .limit(1);
        
        console.log('2. RESPUESTA DE SUPABASE:', { data: productos, error });
        console.log('2.0. PRODUCTOS CRUDOS:', productos);
        if (productos && productos.length > 0) {
            console.log('2.1. PRODUCTOS ENCONTRADOS EN BD:', productos.map(p => ({
                nombre: p.Nombre_Producto,
                tamaño: p.Tipo_Cant_Producto,
                precioVenta: p.PrecioSalida_Producto,
                precioEntrada: p.PrecioEntrada_Producto
            })));
        }
        
        // Si el producto se encuentra
        if (productos && productos.length > 0) {
            const producto = productos[0];
            
            // Determinar el precio correcto a usar según la action
            let precioCorrecto = 0;
            if (action === 'venta') {
                precioCorrecto = producto.PrecioSalida_Producto || 0;
            } else if (action === 'baja') {
                precioCorrecto = producto.PrecioEntrada_Producto || 0;
            }
            
            console.log(`3. ÉXITO: Producto encontrado. Precio a aplicar: ${precioCorrecto}`);
            
            // Seleccionar el input de precio unitario de la fila
            const precioUnitarioInput = row.querySelector('input[data-field="precioUnitario"]');
            
            if (precioUnitarioInput) {
                // Actualizar el valor de ese input con el precio obtenido de la base de datos
                precioUnitarioInput.value = precioCorrecto.toFixed(2);
                
                // ¡ESTE ES EL PASO MÁS IMPORTANTE! Disparar manualmente un evento keyup
                precioUnitarioInput.dispatchEvent(new Event('keyup'));
            }
            
            console.log(`Precio actualizado para ${action}: ${precioCorrecto.toFixed(2)}`);
        } else {
            console.log('>>> 4. FALLO: Producto NO encontrado en la Base de Datos.');
            // Si el producto NO se encuentra, los campos de precio deben permanecer como están
        }
        
    } catch (error) {
        console.error('Error en fetchAndUpdatePricesForRow:', error);
    }
}
