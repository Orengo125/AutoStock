
const API_URL = "/api/Autos";

const listaAutos = document.getElementById("listaAutos");
const cargando = document.getElementById("cargando");
let autosInventario = [];

const buscarAuto = document.getElementById("buscarAuto");
const filtroEstado = document.getElementById("filtroEstado");

function normalizarEstado(auto) {
    return String(auto.estado || "")
        .trim()
        .toLowerCase();
}
// Consultar los autos desde la API
async function cargarAutos() {
    cargando.textContent = "Cargando inventario...";
    listaAutos.replaceChildren();
    mensaje.textContent = "";

    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("No se pudo consultar el inventario.");
        }

        autosInventario = await respuesta.json();

        cargando.textContent = "";

        actualizarEstadisticas();
        mostrarAutos();

        mensaje.textContent = "Inventario cargado correctamente.";

    } catch (error) {
        cargando.textContent = "";
        mensaje.textContent = error.message;
        mensaje.style.color = "red";
    }
}

// Actualizar las estadísticas del dashboard
function actualizarEstadisticas() {
    const total = autosInventario.length;

    const disponibles = autosInventario.filter(
        auto => normalizarEstado(auto) === "disponible"
    ).length;

    const reservados = autosInventario.filter(
        auto => normalizarEstado(auto) === "reservado"
    ).length;

    const vendidos = autosInventario.filter(
        auto => normalizarEstado(auto) === "vendido"
    ).length;

    document.getElementById("totalAutos").textContent = total;
    document.getElementById("autosDisponibles").textContent = disponibles;
    document.getElementById("autosReservados").textContent = reservados;
    document.getElementById("autosVendidos").textContent = vendidos;
}
// Mostrar vehículos según búsqueda y filtro
function mostrarAutos() {
    if (!listaAutos) return;

    listaAutos.replaceChildren();

    const busqueda = buscarAuto?.value.trim().toLowerCase() || "";
    const estadoSeleccionado = filtroEstado?.value || "todos";

    const autosFiltrados = autosInventario.filter(auto => {
        const coincideBusqueda =
            String(auto.modelo || "").toLowerCase().includes(busqueda) ||
            String(auto.año || "").includes(busqueda) ||
            String(auto.idMarca || "").includes(busqueda);

        const coincideEstado =
            estadoSeleccionado === "todos" ||
            normalizarEstado(auto) === estadoSeleccionado;

        return coincideBusqueda && coincideEstado;
    });

    if (autosFiltrados.length === 0) {
        const aviso = document.createElement("p");
        aviso.textContent = "No se encontraron vehículos.";
        listaAutos.appendChild(aviso);
        return;
    }

    autosFiltrados.forEach(auto => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta";

        // Fotografía
        const imagen = document.createElement("img");
        imagen.className = "imagen-auto";
        imagen.alt = `Fotografía del ${auto.modelo}`;

        imagen.src = auto.imagenUrl || "images/auto-sin-imagen.png";

        imagen.onerror = function () {
            this.onerror = null;
            this.src = "images/auto-sin-imagen.png";
        };

        tarjeta.appendChild(imagen);

        // Información del vehículo
        const titulo = document.createElement("h3");
        titulo.className = "titulo-auto";
        titulo.textContent = `${auto.modelo} - ${auto.año}`;

        const marca = document.createElement("p");
        marca.className = "marca-auto";
        marca.textContent =
            auto.idMarcaNavigation?.nombre || `Marca ID: ${auto.idMarca}`;

        const precio = document.createElement("h2");
        precio.className = "precio-auto";
        precio.textContent =
            `$${Number(auto.precio).toLocaleString("en-US")}`;

        const millaje = document.createElement("p");
        millaje.className = "dato-auto";
        millaje.textContent =
            `🛣️ ${Number(auto.millaje).toLocaleString("en-US")} km`;

        const color = document.createElement("p");
        color.className = "dato-auto";
        color.textContent = `🎨 ${auto.color}`;

        // Estado del vehículo
        const estado = document.createElement("span");
        estado.className = "estado estado-" +
            String(auto.estado || "").trim().toLowerCase();
        estado.textContent = auto.estado;

        // Botones
        const acciones = document.createElement("div");
        acciones.className = "acciones";

        const detalle = document.createElement("a");
        detalle.className = "boton-detalle";
        detalle.textContent = "Ver detalles";
        detalle.href =
            `detalle.html?id=${encodeURIComponent(auto.idAuto)}`;

        const editar = document.createElement("a");
        editar.className = "boton-editar";
        editar.textContent = "Editar";
        editar.href =
            `formulario.html?id=${encodeURIComponent(auto.idAuto)}`;

        acciones.append(detalle, editar);

        tarjeta.append(
            titulo,
            marca,
            precio,
            millaje,
            color,
            estado,
            acciones
        );

        listaAutos.appendChild(tarjeta);

    });
}

// Ejecutar cuando se abra la página
if (listaAutos) {
    cargarAutos();

    buscarAuto?.addEventListener("input", mostrarAutos);
    filtroEstado?.addEventListener("change", mostrarAutos);
}

async function cargarDetalle() {
    const detalle = document.getElementById("detalleAuto");

    if (!detalle) return;

    const cargando = document.getElementById("cargando");
    const mensaje = document.getElementById("mensaje");

    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get("id");

    if (!id || !/^\d+$/.test(id) || Number(id) <= 0) {
        cargando.textContent = "";
        mensaje.textContent = "ID de vehículo no válido.";
        return;
    }

    try {
        const respuesta = await fetch(`${API_URL}/${encodeURIComponent(id)}`);

        if (!respuesta.ok) {
            throw new Error(
                respuesta.status === 404
                    ? "No se encontró el vehículo."
                    : "No se pudo consultar el vehículo."
            );
        }

        const auto = await respuesta.json();

        cargando.textContent = "";
        detalle.replaceChildren();

        // Fotografía grande del vehículo
        const imagen = document.createElement("img");

        imagen.className = "imagen-detalle";
        imagen.alt = `Fotografía del ${auto.modelo}`;

        if (auto.imagenUrl) {
            imagen.src = auto.imagenUrl;
        } else {
            imagen.src = "images/auto-sin-imagen.png";
            imagen.alt = "Vehículo sin fotografía disponible";
        }

        imagen.onerror = function () {
            imagen.src = "images/auto-sin-imagen.png";
        };

        detalle.appendChild(imagen);
        const titulo = document.createElement("h2");
        titulo.textContent = `${auto.modelo} - ${auto.año}`;

        const campos = [
            `ID: ${auto.idAuto}`,
            `Marca: ${auto.idMarcaNavigation?.nombre || auto.idMarca}`,
            `Año: ${auto.año}`,
            `Precio: $${Number(auto.precio).toLocaleString("en-US")}`,
            `Millaje: ${auto.millaje} km`,
            `Color: ${auto.color}`,
            `Estado: ${auto.estado}`
        ];

        detalle.appendChild(titulo);

        campos.forEach(texto => {
            const parrafo = document.createElement("p");
            parrafo.textContent = texto;
            detalle.appendChild(parrafo);
        });

        const editar = document.createElement("a");
        editar.href = `formulario.html?id=${encodeURIComponent(id)}`;
        editar.className = "boton";
        editar.textContent = "Editar vehículo";

        detalle.appendChild(editar);

    } catch (error) {
        cargando.textContent = "";
        mensaje.textContent = error.message;
        mensaje.style.color = "red";
    }
}

if (document.getElementById("detalleAuto")) {
    cargarDetalle();
}

async function prepararFormulario() {
    const formulario = document.getElementById("formAuto");
    const imagenInput = document.getElementById("imagen");
    const vistaPrevia = document.getElementById("vistaPrevia");

    let imagenSeleccionada = null;

    if (imagenInput && vistaPrevia) {
        imagenInput.addEventListener("change", function () {
            const archivo = imagenInput.files[0];

            if (!archivo) {
                imagenSeleccionada = null;
                vistaPrevia.hidden = true;
                vistaPrevia.removeAttribute("src");
                return;
            }

            const tiposPermitidos = [
                "image/jpeg",
                "image/png",
                "image/webp"
            ];

            if (!tiposPermitidos.includes(archivo.type)) {
                mensaje.textContent = "Selecciona una imagen JPG, PNG o WEBP.";
                imagenInput.value = "";
                vistaPrevia.hidden = true;
                imagenSeleccionada = null;
                return;
            }

            if (archivo.size > 5 * 1024 * 1024) {
                mensaje.textContent = "La imagen no puede superar 5 MB.";
                imagenInput.value = "";
                vistaPrevia.hidden = true;
                imagenSeleccionada = null;
                return;
            }

            mensaje.textContent = "";
            imagenSeleccionada = archivo;

            vistaPrevia.src = URL.createObjectURL(archivo);
            vistaPrevia.hidden = false;
        });
    }
    if (!formulario) return;

    const mensaje = document.getElementById("mensaje");
    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get("id");

    const campos = {
        idMarca: document.getElementById("idMarca"),
        modelo: document.getElementById("modelo"),
        año: document.getElementById("año"),
        precio: document.getElementById("precio"),
        millaje: document.getElementById("millaje"),
        color: document.getElementById("color"),
        estado: document.getElementById("estado")
    };

    // Si existe un ID, cargar los datos para editar.
    if (id) {
        if (!/^\d+$/.test(id) || Number(id) <= 0) {
            mensaje.textContent = "ID de auto no válido.";
            return;
        }

        document.getElementById("tituloFormulario").textContent =
            "Editar auto";

        document.getElementById("btnGuardar").textContent =
            "Actualizar Auto";

        try {
            const respuesta = await fetch(
                `${API_URL}/${encodeURIComponent(id)}`
            );

            if (!respuesta.ok) {
                throw new Error("No se pudo cargar el auto.");
            }

            const auto = await respuesta.json();

            campos.idMarca.value = auto.idMarca;
            campos.modelo.value = auto.modelo;
            campos.año.value = auto.año;
            campos.precio.value = auto.precio;
            campos.millaje.value = auto.millaje;
            campos.color.value = auto.color;
            campos.estado.value = auto.estado;

        } catch (error) {
            mensaje.textContent = error.message;
        }
    }

    // Registrar o actualizar.
    formulario.addEventListener("submit", async function (event) {
        event.preventDefault();

        if (!formulario.reportValidity()) return;

        const datos = {
            idMarca: Number(campos.idMarca.value),
            modelo: campos.modelo.value.trim(),
            año: Number(campos.año.value),
            precio: Number(campos.precio.value),
            millaje: Number(campos.millaje.value),
            color: campos.color.value.trim(),
            estado: campos.estado.value
        };

        if (
            datos.idMarca <= 0 ||
            !datos.modelo ||
            datos.año < 1886 ||
            datos.año > new Date().getFullYear() + 1 ||
            datos.precio < 0 ||
            datos.millaje < 0 ||
            !datos.color
        ) {
            mensaje.textContent = "Verifica los campos del formulario.";
            mensaje.style.color = "red";
            return;
        }

        const boton = document.getElementById("btnGuardar");
        boton.disabled = true;
        boton.textContent = "Guardando...";
        mensaje.textContent = "";

        try {
            const respuesta = await fetch(
                id ? `${API_URL}/${encodeURIComponent(id)}` : API_URL,
                {
                    method: id ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(datos)
                }
            );



            if (!respuesta.ok) {
                const error = await respuesta.json();

                throw new Error(
                    error.mensaje || "No se pudo guardar el vehículo."
                );
            }

            // Obtener el vehículo guardado.
            const autoGuardado = await respuesta.json();

            // Subir la fotografía si seleccionaste una.
            if (imagenSeleccionada) {
                const formularioImagen = new FormData();

                formularioImagen.append("imagen", imagenSeleccionada);

                const respuestaImagen = await fetch(
                    `${API_URL}/${autoGuardado.idAuto}/imagen`,
                    {
                        method: "POST",
                        body: formularioImagen
                    }
                );

                if (!respuestaImagen.ok) {
                    const errorImagen = await respuestaImagen.json();

                    throw new Error(
                        errorImagen.mensaje ||
                        "El auto se guardó, pero no se pudo subir la fotografía."
                    );
                }
            }


            const operacion = {
                tipo: id ? "Auto actualizado" : "Auto registrado",
                modelo: datos.modelo,
                fecha: new Date().toLocaleString("es-PR")
            };

            const historial = JSON.parse(
                localStorage.getItem("historialAutos") || "[]"
            );

            historial.unshift(operacion);

            localStorage.setItem(
                "historialAutos",
                JSON.stringify(historial)
            );

            window.location.href = "confirmacion.html";

        } catch (error) {
            mensaje.textContent = error.message;
            mensaje.style.color = "red";
        } finally {
            boton.disabled = false;
            boton.textContent = id ? "Actualizar Auto" : "Guardar Auto";
        }
    });

}

if (document.getElementById("formAuto")) {
    prepararFormulario();
}

function cargarConfirmacion() {
    const resultado = document.getElementById("resultado");

    if (!resultado) return;

    const historial = document.getElementById("historial");

    const ultimaOperacion = localStorage.getItem("ultimaOperacion");

    if (ultimaOperacion) {
        const operacion = JSON.parse(ultimaOperacion);

        const titulo = document.createElement("h3");
        titulo.textContent = "¡Operación completada!";

        const tipo = document.createElement("p");
        tipo.textContent = `Operación: ${operacion.tipo}`;

        const modelo = document.createElement("p");
        modelo.textContent = `Vehículo: ${operacion.modelo}`;

        const fecha = document.createElement("p");
        fecha.textContent = `Fecha: ${operacion.fecha}`;

        resultado.replaceChildren(titulo, tipo, modelo, fecha);
    } else {
        resultado.textContent = "Todavía no hay operaciones registradas.";
    }

    if (ultimaOperacion) {
        const operacion = JSON.parse(ultimaOperacion);

        const elemento = document.createElement("p");
        elemento.textContent =
            `${operacion.fecha} - ${operacion.tipo}: ${operacion.modelo}`;

        historial.replaceChildren(elemento);
    } else {
        historial.textContent = "No hay registros en el historial.";
    }
}

if (document.getElementById("resultado")) {
    cargarConfirmacion();
}

function cargarHistorial() {
    const contenedor = document.getElementById("historial");

    if (!contenedor) return;

    const resultado = document.getElementById("resultado");
    const sinHistorial = document.getElementById("sinHistorial");

    const historial = JSON.parse(
        localStorage.getItem("historialAutos") || "[]"
    );

    const ultima = historial[0];

    if (ultima) {
        resultado.textContent =
            `${ultima.tipo}: ${ultima.modelo}. Fecha: ${ultima.fecha}`;
    }

    contenedor.replaceChildren();

    if (historial.length === 0) {
        sinHistorial.textContent = "Todavía no hay operaciones registradas.";
        return;
    }

    sinHistorial.textContent = "";

    historial.forEach(operacion => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta";

        const titulo = document.createElement("h3");
        titulo.textContent = operacion.tipo;

        const modelo = document.createElement("p");
        modelo.textContent = `Vehículo: ${operacion.modelo}`;

        const fecha = document.createElement("p");
        fecha.textContent = `Fecha: ${operacion.fecha}`;

        tarjeta.append(titulo, modelo, fecha);
        contenedor.appendChild(tarjeta);
    });
}

if (document.getElementById("historial")) {
    cargarHistorial();
}
