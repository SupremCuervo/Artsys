# Plan de Pruebas – ArtSys

Documento que define los puntos que se deben llevar a cabo en el plan de pruebas, alineado con requerimientos del cliente, estabilidad de módulos, caja blanca, rendimiento y pruebas con IA.

---

## 1. Análisis de requerimientos y trazabilidad

**Objetivo:** Asegurar que lo que el cliente pidió se implementa y se verifica.

| Punto | Descripción | Entregable |
|-------|-------------|------------|
| 1.1 | Trazabilidad requerimiento ↔ caso de prueba | Matriz de trazabilidad (ID req. ↔ ID caso de prueba) |
| 1.2 | Casos de prueba derivados de cada requerimiento funcional | Casos de prueba con criterios de aceptación |
| 1.3 | Criterios de aceptación definidos por el cliente | Lista de criterios por requerimiento |
| 1.4 | Validación de cobertura: todo requerimiento tiene al menos un caso de prueba | Reporte de cobertura de requerimientos |
| 1.5 | Revisión de aceptación con el cliente (UAT) según criterios acordados | Evidencia de UAT (checklist/firma) |

---

## 2. Pruebas funcionales y de módulos (que no fallen los módulos)

**Objetivo:** Verificar que cada módulo y la integración entre ellos funcionen según lo esperado.

| Punto | Descripción | Técnica |
|-------|-------------|--------|
| 2.1 | Pruebas por módulo (Producto, Bodega, Carrito, Usuario, etc.) | Pruebas unitarias por clase/módulo |
| 2.2 | Pruebas de integración entre módulos (flujos completos) | Pruebas de integración E2E |
| 2.3 | Pruebas de regresión al cambiar un módulo | Suite de regresión automatizada |
| 2.4 | Pruebas de interfaz (formularios, navegación, permisos) | Pruebas funcionales UI |
| 2.5 | Definición de criterios de “no falla”: umbral de fallos aceptable y severidad | Criterios de salida (exit criteria) por ciclo |

---

## 3. Pruebas de caja blanca y de código

**Objetivo:** Validar la lógica interna, calidad y seguridad del código.

| Punto | Descripción | Herramientas / Actividades |
|-------|-------------|----------------------------|
| 3.1 | Cobertura de código (líneas, ramas, funciones) | Jest, Istanbul, c8, o similar; meta mínima de cobertura (ej. 70–80 %) |
| 3.2 | Pruebas basadas en flujos y condiciones (if/else, bucles) | Casos que ejerciten todas las ramas críticas |
| 3.3 | Revisión de rutas críticas (cálculos, precios, cantidades) | Casos de prueba específicos por ruta |
| 3.4 | Análisis estático de código (lint, complejidad, buenas prácticas) | ESLint, SonarQube, o equivalente |
| 3.5 | Revisión de manejo de errores y validaciones (entrada/salida) | Casos de borde y datos inválidos |
| 3.6 | Pruebas de seguridad básicas (inyección, validación de entrada) | Checklist OWASP + pruebas específicas |

---

## 4. Pruebas de estrés y rendimiento (técnica automatizada)

**Objetivo:** Garantizar que el sistema soporte carga y uso real sin degradación inaceptable.

| Punto | Descripción | Herramientas / Métricas |
|-------|-------------|--------------------------|
| 4.1 | Definición de escenarios de carga (usuarios concurrentes, operaciones por segundo) | k6, Artillery, JMeter, o similar |
| 4.2 | Pruebas de carga: comportamiento bajo carga esperada | Tiempo de respuesta, throughput, tasa de error |
| 4.3 | Pruebas de estrés: por encima de la carga normal hasta fallo o límite | Punto de quiebre, recuperación |
| 4.4 | Pruebas de resistencia (soak): carga sostenida en el tiempo | Memoria, fugas, degradación en horas |
| 4.5 | Métricas objetivo (tiempos máximos aceptables, % errores) | SLA definidos (ej. p95 &lt; X ms, 0 % errores en carga normal) |
| 4.6 | Automatización en pipeline (CI) o ejecución programada | Integración con GitHub Actions, Jenkins, etc. |
| 4.7 | Monitoreo de recursos (CPU, memoria, red) durante las pruebas | Gráficas y reportes de rendimiento |

---

## 5. Pruebas con inteligencia artificial

**Objetivo:** Usar IA para mejorar diseño de casos, detección de riesgos y análisis.

| Punto | Descripción | Enfoque |
|-------|-------------|--------|
| 5.1 | Generación de casos de prueba a partir de requerimientos o código | Herramientas IA (ej. modelos de lenguaje) para sugerir casos |
| 5.2 | Análisis de código/requerimientos para identificar casos de borde no obvios | Revisión asistida por IA |
| 5.3 | Pruebas basadas en modelos (MBT): generación de casos desde modelos de comportamiento | Modelos de flujo/estado + generación automática |
| 5.4 | Detección de anomalías en resultados o logs (comportamiento inesperado) | IA para análisis de logs y métricas |
| 5.5 | Priorización de casos de prueba según riesgo o cambios recientes | IA para priorización y regresión inteligente |
| 5.6 | Uso de IA en UAT (asistencia en escenarios, datos de prueba, redacción de criterios) | Asistente para testers y cliente |

---

## 6. Resumen de puntos a llevar a cabo en el plan

1. **Requerimientos:** Trazabilidad, casos de prueba por requerimiento, criterios de aceptación, cobertura de requerimientos, UAT.
2. **Módulos:** Pruebas por módulo, integración, regresión, UI y criterios de “no falla”.
3. **Caja blanca/código:** Cobertura, ramas, análisis estático, manejo de errores, seguridad básica.
4. **Rendimiento:** Escenarios de carga, estrés y resistencia, métricas, automatización y monitoreo.
5. **IA:** Generación de casos, análisis de bordes, MBT (opcional), anomalías, priorización y apoyo a UAT.

---

## 7. Orden sugerido de ejecución

1. Análisis de requerimientos y trazabilidad (antes de ejecutar pruebas).
2. Pruebas de caja blanca/unitarias (por módulo).
3. Pruebas de integración y funcionales (módulos y flujos).
4. Pruebas de rendimiento y estrés (cuando los flujos críticos estén estables).
5. Pruebas con IA (en paralelo o como apoyo a diseño y análisis).
6. UAT y cierre con el cliente.

---

*Documento creado como referencia para el plan de pruebas del proyecto ArtSys. Ajustar fechas, responsables y herramientas según el proyecto.*
