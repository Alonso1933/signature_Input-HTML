function inicializarFirma() {
    var svg = document.getElementById("canvasSvg");

    var dibujar = false;
    var pathActual = null;
    var puntos = [];

    function crearPath() {
        var path = document.createElementNS("http://www.w3.org/2000/svg", "path");

        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "black");
        path.setAttribute("stroke-width", "2.2");
        path.setAttribute("stroke-linecap", "round");
        path.setAttribute("stroke-linejoin", "round");

        svg.appendChild(path);

        return path;
    }

    svg.addEventListener("pointerdown", function (evt) {
        dibujar = true;
        puntos = [];

        pathActual = crearPath();

        var p = getPos(evt);
        puntos.push(p);

        pathActual.setAttribute("d", `M ${p.x} ${p.y}`);
    });

    svg.addEventListener("pointermove", function (evt) {
        if (!dibujar) return;

        var p = getPos(evt);
        puntos.push(p);

        suavizarPath();
    });

    svg.addEventListener("pointerup", function () {
        dibujar = false;
    });

    svg.addEventListener("pointerleave", function () {
        dibujar = false;
    });

    function getPos(evt) {
        var rect = svg.getBoundingClientRect();
        return {
            x: evt.clientX - rect.left,
            y: evt.clientY - rect.top
        };
    }

    /* ========= SUAVIZADO SUAVE (no deforma letras) =========
        Usa curvas cuadráticas entre puntos medios.
        NO reduce puntos, solo interpola.  */

    function suavizarPath() {

        if (puntos.length < 2) return;

        let d = `M ${puntos[0].x} ${puntos[0].y}`;

        for (let i = 1; i < puntos.length - 1; i++) {

            let midX = (puntos[i].x + puntos[i + 1].x) / 2;
            let midY = (puntos[i].y + puntos[i + 1].y) / 2;

            d += ` Q ${puntos[i].x} ${puntos[i].y} ${midX} ${midY}`;
        }

        pathActual.setAttribute("d", d);
    }
}

/* ========================= */
/*        FUNCIONES          */
/* ========================= */

function limpiarFirma() {
    /* var svg = document.getElementById("canvasSvg")
    svg.innerHTML = ""; */

    var firmaBase64 = document.getElementById("firmaBase64");
    firmaBase64.value = "";


    var image = document.getElementById("firmaImg");
    image.src = "";
    image.setAttribute("hidden", "");
}

function guardarFirma() {

    var svg = document.getElementById("canvasSvg");
    if (!svg) return;

    var serializer = new XMLSerializer();
    var svgString = serializer.serializeToString(svg);

    var base64 = "data:image/svg+xml;base64," + btoa(svgString);

    var textarea = document.getElementById("firmaBase64");
    textarea.value = base64;

    var image = document.getElementById("firmaImg");
    image.src = base64;
    image.removeAttribute("hidden");
}

function abrirSweet() {
    Swal.fire({
        confirmButtonText: 'Save sign',
        allowOutsideClick: false,
        width: 700,
        heightAuto: false,
        preConfirm: () => {
            guardarFirma();
        },
        didOpen: () => {
            inicializarFirma();
        },
        html: `
            <svg id="canvasSvg" class= "svgFirma" width="600" height="200" ></svg>
        `
    });
}