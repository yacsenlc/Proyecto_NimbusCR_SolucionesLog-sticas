
// ====================================
// MENÚ RESPONSIVO
// ====================================

const botonMenu = document.querySelector(".menu-btn");
const navegacion = document.querySelector("nav");

if (botonMenu && navegacion) {

    botonMenu.addEventListener("click", function() {

        const abierto = navegacion.classList.toggle("mostrar");

        botonMenu.setAttribute("aria-expanded", abierto);

        botonMenu.textContent = abierto ? "✕" : "☰";

    });

}


// ====================================
// SISTEMA SIMULADO DE RASTREO
// ====================================

const formularioRastreo = document.getElementById("formRastreo");

if (formularioRastreo) {

    formularioRastreo.addEventListener("submit", function(evento) {

        evento.preventDefault();

        const numeroGuia = document
            .getElementById("guia")
            .value.trim()
            .toUpperCase();

        const resultado = document.getElementById("resultadoRastreo");

        const envios = {

            "NCR001": {
                estado: "En tránsito",
                destino: "San José",
                origen: "Limón",
                fecha: "04/12/2026",
                descripcion: "Tu mercancía se encuentra en camino."
            },

            "NCR002": {
                estado: "En preparación",
                destino: "Heredia",
                origen: "Cartago",
                fecha: "05/12/2026",
                descripcion: "Tu pedido está siendo preparado."
            },

            "NCR003": {
                estado: "Entregado",
                destino: "Alajuela",
                origen: "San José",
                fecha: "03/12/2026",
                descripcion: "Tu mercancía fue entregada exitosamente."
            },

            "NCR004": {
                estado: "En proceso de distribución",
                destino: "Puntarenas",
                origen: "San José",
                fecha: "06/12/2026",
                descripcion: "Tu envío está en proceso de distribución."
            }

        };

        resultado.classList.remove("oculto");

        if (envios[numeroGuia]) {

            const envio = envios[numeroGuia];

            resultado.innerHTML = `
                <h3>Información del envío</h3>

                <p><strong>Guía:</strong> ${numeroGuia}</p>

                <p><strong>Estado:</strong> ${envio.estado}</p>

                <p><strong>Origen:</strong> ${envio.origen}</p>

                <p><strong>Destino:</strong> ${envio.destino}</p>

                <p><strong>Fecha:</strong> ${envio.fecha}</p>

                <p>${envio.descripcion}</p>
            `;

        } else {

            resultado.innerHTML = `
                <h3>Envío no encontrado</h3>

                <p>
                    El número de guía ingresado no existe.
                    Verifica el número e inténtalo nuevamente.
                </p>
            `;

        }

    });

}


// ====================================
// FORMULARIO DE CONTACTO
// ====================================

const formularioContacto = document.getElementById("formContacto");

if (formularioContacto) {

    formularioContacto.addEventListener("submit", function(evento) {

        evento.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();

        const correo = document.getElementById("correo").value.trim();

        const telefono = document.getElementById("telefono").value.trim();

        const servicio = document.getElementById("servicio").value;

        const mensaje = document.getElementById("mensaje").value.trim();

        const resultado = document.getElementById("resultadoContacto");

        resultado.classList.remove("oculto");

        resultado.innerHTML = `
            <h3>¡Solicitud preparada correctamente!</h3>

            <p>Gracias por contactarnos, ${nombre}.</p>

            <p><strong>Correo:</strong> ${correo}</p>

            <p><strong>Teléfono:</strong> ${telefono}</p>

            <p><strong>Servicio:</strong> ${servicio}</p>

            <p><strong>Mensaje:</strong> ${mensaje}</p>

            <p>
                Esta es una demostración del formulario.
                La solicitud todavía no se ha enviado ni almacenado.
            </p>
        `;

        formularioContacto.reset();

    });

}
