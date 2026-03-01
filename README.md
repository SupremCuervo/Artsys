# ArtSys – Sistema de Gestión de Artesanías

**ArtSys** es una aplicación web para la gestión de inventario, ventas, entradas, bajas y finanzas de productos artesanales. Está orientada a pequeños negocios o empresas que necesitan controlar bodegas, productos (con precios por unidad y por docena), ventas y reportes financieros mensuales, con control de acceso por roles y captura opcional mediante fotos (OCR).

---

## Índice

1. [Descripción general](#descripción-general)
2. [Funcionalidades principales](#funcionalidades-principales)
3. [Arquitectura y tecnologías](#arquitectura-y-tecnologías)
4. [Estructura del proyecto](#estructura-del-proyecto)
5. [Modelo de datos y entidades](#modelo-de-datos-y-entidades)
6. [Control de acceso (roles)](#control-de-acceso-roles)
7. [Flujos de uso](#flujos-de-uso)
8. [Requisitos y ejecución](#requisitos-y-ejecución)
9. [Configuración](#configuración)
10. [Creadores](#creadores)

---

## Descripción general

El sistema permite:

- **Iniciar sesión** con usuario y contraseña (validación contra base de datos).
- **Gestionar bodegas** por empresa.
- **Gestionar productos** por bodega: nombre, tamaño (litros, kilos, etc.), cantidades (unidad/docena), precios de entrada y venta (unidad/docena).
- **Registrar entradas** de productos (ingresos al inventario), con captura manual o mediante foto (OCR).
- **Realizar ventas** usando un carrito por bodega, con precios por unidad o por docena.
- **Registrar bajas** (pérdidas) de productos, manual o por foto.
- **Consultar finanzas** mensuales: transacciones (entradas, salidas, bajas) filtradas por mes.
- **Control por roles**: Dueño, Capturista y Vendedor con permisos distintos.

La interfaz está organizada en un panel con barra lateral (Mis Productos, Bodegas, Ingresos, Ventas, Pérdidas, Finanzas) y cada sección corresponde a una entidad o proceso del dominio.

---

## Funcionalidades principales

| Módulo | Descripción |
|--------|-------------|
| **Login** | Autenticación contra tabla `USUARIOS` en Supabase. Guarda en `localStorage`: usuario, id, empresa, rol. Redirige a `principal.html`. |
| **Bodegas** | Crear bodegas asociadas a la empresa del usuario. Listar bodegas. Tabla: `BODEGA`. |
| **Mis Productos** | Listar productos por bodega, buscar por nombre. Ver detalles completos (Dueño/Capturista). Editar y eliminar producto. |
| **Ingresos (Entradas)** | Formulario: bodega, nombre (autocompletado), tamaño, cantidad (unidad/docena), precio compra, precio venta. Si el producto ya existe (mismo nombre/tamaño/bodega), se actualiza stock y precios; si no, se inserta. Opción OCR para capturar desde foto. |
| **Ventas (Salidas)** | Seleccionar bodega, buscar producto, elegir tamaño y cantidad (unidad/docena). Agregar al carrito por “precio por unidad” o “precio por docena”. Tabla transpuesta del carrito. Concretar venta: se registra transacción y se descuenta stock. OCR opcional. |
| **Pérdidas (Bajas)** | Seleccionar bodega, producto, tamaño y cantidad a dar de baja. Se registra transacción tipo baja y se descuenta stock. OCR opcional. |
| **Finanzas** | Filtro por mes (input `month`). Tabla de transacciones: fecha, tipo, nombre producto, tamaño, cantidad, precios, usuario, bodega. |

---

## Arquitectura y tecnologías

- **Frontend:** HTML5, CSS3, JavaScript (ES6+).
- **Estilo:** Hojas propias (`login.css`, `principal.css`).
- **Backend / persistencia:** [Supabase](https://supabase.com) (PostgreSQL + API REST). Se usa el cliente JavaScript de Supabase (`@supabase/supabase-js@2`).
- **Lógica de dominio:** Clases en `principal.js`: `Producto`, `Bodega`, `Carrito`, `Transaccion` (modelo orientado a objetos en el cliente).
- **OCR:** [Tesseract.js](https://tesseract.projectnaptha.com/) para reconocimiento de texto en imágenes; OpenCV.js referenciado para posibles mejoras de imagen. La captura por foto se usa en Entradas, Ventas y Bajas.
- **Despliegue:** Aplicación estática (HTML/CSS/JS); no hay servidor propio, solo hospedaje de archivos y llamadas a Supabase desde el navegador.

---

## Estructura del proyecto

```
ArtSys/
├── index.html          # Página de login
├── principal.html      # Panel de control (bodegas, productos, entradas, ventas, bajas, finanzas)
├── app.js              # Lógica de login y configuración de Supabase
├── principal.js        # Lógica del panel: clases, Supabase, eventos, OCR, UI
├── login.css           # Estilos del login
├── principal.css       # Estilos del panel
├── Login/              # Recursos de login (ej. logo.png)
├── Panel/              # Iconos y recursos del panel (Misproductos.png, Ocr.png, etc.)
├── docs/               # Documentación (ej. PLAN_DE_PRUEBAS.md)
└── README.md           # Este archivo
```

---

## Modelo de datos y entidades

Las tablas principales en Supabase son:

| Tabla | Uso |
|-------|-----|
| **USUARIOS** | `id_Usuario`, `Nombre_Usuario`, `Contrasena_Usuario`, `Empresa_id`, `Rol_Usuario`. Login y permisos. |
| **EMPRESA** | Datos de la empresa (nombre, etc.) para mostrar en cabecera y filtrar bodegas/productos. |
| **BODEGA** | `id_Bodega`, `Nombre_Bodega`, `id_Empresa`, fechas. Una empresa tiene varias bodegas. |
| **PRODUCTOS** | `id_Producto`, `Nombre_Producto`, `Cantidad_Producto`, `PrecioEntrada_Producto`, `PrecioSalida_Producto`, `Tipo_Cant_Producto`, tamaños, precios por docena, `id_Bodega`, `id_Empresa`, `id_Usuario`, `created_at`, `updated_at`. |
| **TRANSACCION** | Registro de cada movimiento: entrada, salida o baja. Incluye producto, usuario, bodega, tipo, cantidad, precios, fecha, empresa. |

Las clases en `principal.js` reflejan estas entidades:

- **Producto:** atributos privados y getters para un ítem de inventario.
- **Bodega:** id, nombre, lista de productos (para uso en memoria).
- **Carrito:** ítems `{ producto, cantidad }`, métodos `agregar`, `eliminar`, `vaciar`, propiedad `total`.
- **Transaccion:** datos de una fila de transacción (solo lectura desde BD).

---

## Control de acceso (roles)

Se definen tres roles en `ROLES_PERMISSIONS`:

| Rol | Bodegas | Ingresos | Ventas | Bajas | Finanzas | Productos |
|-----|---------|----------|--------|-------|----------|-----------|
| **Dueño** | Sí | Sí | Sí | Sí | Sí | Ver/Editar/Eliminar |
| **Capturista** | No | Sí | Sí | Sí | No | Ver/Editar/Eliminar |
| **Vendedor** | No | No | Sí | Sí | No | Solo ver |

- Los botones del menú lateral se muestran u ocultan según permisos.
- Acciones como crear bodega, registrar entrada o ver finanzas comprueban el rol antes de ejecutarse.
- El modal de detalles completos del producto (editar/eliminar) solo se habilita para Dueño y Capturista.

---

## Flujos de uso

1. **Login:** Usuario escribe usuario y contraseña → consulta a `USUARIOS` → si coincide, guarda datos en `localStorage` y redirige a `principal.html`.
2. **Panel:** Al cargar se obtiene el usuario actual, se cargan bodegas y se rellenan los `<select>` de bodega en cada sección. Se aplica `applyRoleBasedAccess()`.
3. **Entrada:** El usuario elige bodega, nombre (autocompletado desde productos de la empresa), tamaño, cantidad y precios. Al enviar se busca producto existente (nombre + tamaño + bodega); si existe se actualiza cantidad/precios, si no se inserta. Opcionalmente se registra transacción de entrada.
4. **Venta:** El usuario elige bodega, busca producto, elige tamaño y cantidad y agrega al carrito (por unidad o docena). “Concretar venta” inserta una transacción de tipo salida y descuenta `Cantidad_Producto` en `PRODUCTOS`.
5. **Baja:** El usuario elige bodega, producto, tamaño y cantidad. “Dar de baja” inserta transacción de baja y descuenta stock.
6. **Finanzas:** El usuario elige mes y se consultan transacciones de ese período para mostrarlas en la tabla.

---

## Requisitos y ejecución

- Navegador moderno (Chrome, Firefox, Edge, Safari) con JavaScript activado.
- Conexión a internet (para Supabase y CDN de Tesseract/OpenCV).
- No es necesario Node.js ni servidor local para uso básico: se puede abrir `index.html` desde el sistema de archivos o servir la carpeta con cualquier servidor estático.

**Ejecución local (ejemplo con Python):**

```bash
# Python 3
python -m http.server 8080
```

Luego abrir `http://localhost:8080` y acceder a `index.html`.

**Nota:** Si el navegador bloquea peticiones a Supabase por CORS al abrir el archivo directamente (`file://`), es necesario servir la aplicación por HTTP (por ejemplo con el comando anterior).

---

## Configuración

- **Supabase:** La URL y la clave anónima (`SUPABASE_URL`, `SUPABASE_ANON_KEY`) están definidas en `app.js` y en `principal.js`. Para entornos reales se recomienda usar variables de entorno y no versionar claves en el código (por ejemplo, construir la app inyectando estas variables o cargarlas desde un archivo `.env` que esté en `.gitignore`).
- **Políticas RLS:** En Supabase deben configurarse políticas de fila (RLS) para que cada empresa solo acceda a sus bodegas, productos y transacciones según `id_Empresa` (y, si aplica, `id_Usuario`).

---

## OCR (captura por foto)

- Disponible en **Ingresos**, **Ventas** y **Pérdidas**.
- Flujo: botón “Captura mediante fotos” → instrucciones (lista legible, estructura esperada) → tomar foto o subir imagen → se procesa con Tesseract.js y el texto se interpreta para rellenar o sugerir datos (según el flujo: entradas, ventas o bajas).
- Palabras clave y normalización definidas en `OCR_KEYWORDS` y lógica asociada en `principal.js` para mejorar el reconocimiento de nombres de productos artesanales.

---

## Creadores

Creadores: **Manuel de Jesús**, **Rodrigo Pacheco**, **Diego Jared**.

---

*Para el plan de pruebas (análisis de requerimientos, pruebas funcionales, caja blanca, rendimiento y pruebas con IA), ver `docs/PLAN_DE_PRUEBAS.md`.*
