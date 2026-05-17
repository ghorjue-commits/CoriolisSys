const datosPorModulo = {
    inicio: {
        titulo: "Panel de Control",
        subtitulo: "Monitoreo y analítica del sistema en tiempo real.",
        tablaEncabezado: "Últimos Eventos Registrados",
        filas: [
            { id: "#1024", desc: "Sincronización de base de datos SQL exitosa", tiempo: "Hoy, 14:32", estado: "success", textoEstado: "Completado" },
            { id: "#1023", desc: "Lectura de variables del controlador principal", tiempo: "Hoy, 12:15", estado: "success", textoEstado: "Completado" },
            { id: "#1022", desc: "Actualización de parámetros de red masiva", tiempo: "Ayer, 18:45", estado: "warning", textoEstado: "Pendiente" },
            { id: "#1021", desc: "Fallo temporal de comunicación en nodo secundario", tiempo: "Ayer, 09:10", estado: "danger", textoEstado: "Error" }
        ]
    },
    inventario: {
        titulo: "Gestión de Inventario",
        subtitulo: "Control de existencias, stock y materias primas.",
        tablaEncabezado: "Últimos Eventos Registrados: Inventario",
        filas: [
            { id: "#INV-05", desc: "Ingreso de empaques y aditivos al almacén central", tiempo: "Hoy, 10:11", estado: "success", textoEstado: "Completado" },
            { id: "#INV-04", desc: "Alerta de stock mínimo: Reactivos de laboratorio", tiempo: "Ayer, 16:20", estado: "warning", textoEstado: "Pendiente" }
        ]
    },
    recepciones: {
        titulo: "Recepción de Materia Prima",
        subtitulo: "Monitoreo de descarga, volumen y pesaje en básculas.",
        tablaEncabezado: "Últimos Eventos Registrados: Recepciones",
        filas: [
            { id: "#REC-88", desc: "Descarga completada - Silo de almacenamiento 2", tiempo: "Hoy, 11:15", estado: "success", textoEstado: "Completado" },
            { id: "#REC-87", desc: "Aviso de caudal fuera de rango en línea de entrada", tiempo: "Ayer, 22:40", estado: "warning", textoEstado: "Pendiente" }
        ]
    },
    usuarios: {
        titulo: "Control de Usuarios",
        subtitulo: "Administración de credenciales, roles y auditoría de accesos.",
        tablaEncabezado: "Últimos Eventos Registrados: Usuarios",
        filas: [
            { id: "#USR-02", desc: "Inicio de sesión detectado desde terminal de operaciones", tiempo: "Hoy, 07:30", estado: "success", textoEstado: "Completado" },
            { id: "#USR-01", desc: "Modificación de permisos de usuario denegada", tiempo: "Enero 15, 14:05", estado: "danger", textoEstado: "Error" }
        ]
    }
};

function navegarA(modulo) {
    const datos = datosPorModulo[modulo];
    if (!datos) return;

    // Actualizar menú activo
    document.querySelectorAll('.sidebar-menu a').forEach(enlace => enlace.classList.remove('active'));
    const botonActivo = document.getElementById(`menu-${modulo}`);
    if (botonActivo) botonActivo.classList.add('active');

    // Construir vista
    let contenidoHTML = `
        <div class="main-title">
            <h1>${datos.titulo}</h1>
            <p>${datos.subtitulo}</p>
        </div>
    `;

    // Solo mostrar tarjetas si estamos en inicio
    if (modulo === 'inicio') {
        contenidoHTML += `
            <section class="cards-grid" aria-label="Métricas clave">
                <div class="card"><div class="card-inner"><h3>OPERACIONES</h3><span class="card-value">1,248</span></div><i class="fa-solid fa-calculator card-icon icon-blue"></i></div>
                <div class="card"><div class="card-inner"><h3>EFICIENCIA</h3><span class="card-value">94.2%</span></div><i class="fa-solid fa-gauge-high card-icon icon-green"></i></div>
                <div class="card"><div class="card-inner"><h3>ALERTAS</h3><span class="card-value">2</span></div><i class="fa-solid fa-triangle-exclamation card-icon icon-orange"></i></div>
                <div class="card"><div class="card-inner"><h3>ESTADO</h3><span class="card-value text-success">Activo</span></div><i class="fa-solid fa-circle-check card-icon icon-teal"></i></div>
            </section>
        `;
    }

    // Tabla dinámica con el encabezado correspondiente
    contenidoHTML += `
        <section class="data-section">
            <div class="table-container">
                <div class="table-header">
                    <h2>${datos.tablaEncabezado}</h2>
                    <button class="btn-primary">Ver todo</button>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Descripción del Evento</th>
                            <th>Fecha/Hora</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
    `;

    datos.filas.forEach(fila => {
        contenidoHTML += `
            <tr>
                <td>${fila.id}</td>
                <td>${fila.desc}</td>
                <td>${fila.tiempo}</td>
                <td><span class="status-badge ${fila.estado}">${fila.textoEstado}</span></td>
            </tr>
        `;
    });

    contenidoHTML += `
                    </tbody>
                </table>
            </div>
        </section>
    `;

    document.getElementById('contenedor-principal').innerHTML = contenidoHTML;
}