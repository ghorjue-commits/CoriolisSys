# CoriolisSys - Dashboard de Gestión Administrativa e Industrial

## 📝 Descripción del Proyecto
**CoriolisSys** es una interfaz web de monitoreo (Dashboard) orientada al entorno operativo y de gestión de procesos industriales. El sistema está diseñado bajo el enfoque de **SPA (Single Page Application)**, centralizando el control en una única pantalla dinámica que permite navegar de forma interactiva entre módulos críticos de operación: **Inicio (Panel de Control)**, **Inventario**, **Recepción de Materia Prima** y **Control de Usuarios**.

El objetivo principal es ofrecer un entorno visual limpio, intuitivo y responsivo, simulando sistemas de supervisión en tiempo real (tipo MES/SCADA), optimizado para la visualización de indicadores clave (KPIs) e historiales de eventos directamente vinculados a procesos de planta.

---

## 🛠️ Tecnologías Usadas
Para el desarrollo de la interfaz de usuario se implementó un ecosistema de tecnologías nativas web ("Vanilla Web Stack"), priorizando el rendimiento, la accesibilidad y la ausencia de dependencias externas:

* **HTML5 (Estructura Semántica):** Uso estricto de etiquetas semánticas (`<main>`, `<aside>`, `<header>`, `<section>`, `<table>`) para garantizar la correcta jerarquización de la información y la compatibilidad con lectores de pantalla.
* **CSS3 (Estilos y Diseño Responsivo):** * Diseño modular basado en **CSS Grid** para la arquitectura general de la página y **Flexbox** para componentes internos y tarjetas de métricas.
    * Uso de variables globales (`:root`) para la gestión unificada de la paleta de colores y transiciones fluidas.
    * Implementación de **Media Queries** para asegurar la adaptabilidad completa del diseño en diferentes resoluciones.
* **JavaScript (Lógica de Interacción - SPA):** Manipulación dinámica del DOM (Document Object Model) mediante eventos distribuidos para renderizar contenido específico por módulo en tiempo real sin recargar la página.
* **FontAwesome v6.x:** Librería utilizada para la iconografía industrial de la interfaz mediante enlaces CDN externos.

---

## 📱 Capturas de Pantalla (Diseño Responsivo)
El sistema cuenta con un diseño adaptativo enfocado en la flexibilidad del supervisor, permitiendo la consulta desde terminales de planta hasta dispositivos móviles corporativos.

*(Nota: Para la entrega formal, reemplace las rutas de abajo con sus capturas de pantalla guardadas dentro de la carpeta del proyecto)*

### 🖥️ Vista de Escritorio (Desktop)
Diseño de pantalla completa que distribuye la barra lateral de navegación fija a la izquierda y el espacio de trabajo con métricas distribuidas en rejilla en el área central.
![Vista de Escritorio](evidencias/desktop-dashboard.png)

### 📋 Vista de Tablet
Adaptación intermedia que compacta la barra lateral para maximizar el espacio de lectura en las tablas de datos operacionales.
![Vista de Tablet](evidencias/tablet-dashboard.png)

### 📱 Vista Móvil (Smartphone)
Reorganización fluida por debajo de los 768px. La barra de navegación se desplaza a una estructura vertical apilada y las tarjetas de métricas se reorganizan en una sola columna para una legibilidad óptima.
![Vista Móvil](evidencias/mobile-dashboard.png)

---

## 📐 Decisiones de Diseño y Accesibilidad

### Gestión del Color e Identidad Visual
* **Paleta de Colores Profesional:** Se optó por una paleta de colores limpia y corporativa utilizando un fondo principal de alto contraste (`#f8f9fa`) y una barra de navegación lateral clara para mejorar la ergonomía visual durante jornadas largas de supervisión.
* **Semántica del Color para Estados (Badges):** Los estados de los eventos utilizan un patrón de diseño universal: verde (`#10b981`) para éxitos/completados, amarillo (`#f59e0b`) para estados pendientes o advertencias, y rojo (`#ef4444`) para errores críticos de comunicación.

### Accesibilidad (A11y) y Estándares
* **Atributos ARIA:** Se incorporaron roles explícitos (`role="main"`, `role="navigation"`, `role="button"`) y etiquetas descriptivas (`aria-label`) para asegurar que la interfaz sea comprensible y navegable por tecnologías asistivas.
* **Navegación por Teclado:** Los elementos interactivos simulados (como las tarjetas clickeables) incluyen el atributo `tabindex="0"`, permitiendo que un operario navegue entre las métricas utilizando la tecla *Tab* y ejecute acciones mediante el teclado.
* **Contraste de Texto:** Se recalibraron los tonos de fuente (`#1e293b` y `#475569`) sobre el fondo claro del menú lateral para superar los estándares mínimos de relación de contraste exigidos por las pautas WCAG, garantizando que el texto sea perfectamente legible bajo cualquier condición de iluminación en planta.