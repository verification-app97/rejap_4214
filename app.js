// ELEMENTOS DE LA PAGINA
const input = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");

const modal = document.getElementById("modalOverlay");
const closeModal = document.getElementById("closeModal");

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

// ELEMENTOS DE LA MODAL (se llenan desde el objeto)
const ui = {
  logo: document.getElementById("modalLogo"),
  advertencia: document.getElementById("advertencia"),
  consulta: document.getElementById("consultaNumero"),
  codigo: document.getElementById("certCode"),
  emision: document.getElementById("fechaEmision"),
  validez: document.getElementById("fechaValidez"),
  imagen: document.getElementById("documentoImg"),
  boton: document.getElementById("botonExtra"),
  estado: document.getElementById("estadoTexto"),
  estadoBtn: document.getElementById("estadoBtn"),
};

// CODIGO POR DEFECTO (si la URL no trae ?codigo=...)
const CODIGO_POR_DEFECTO = "4c5fe3f2-f25e-4629-84f3-555da05dd5a5";

// BASE DE DATOS
let certificados = [];

// MOSTRAR UN OBJETO EN LA MODAL
function renderCertificado(cert) {
  ui.logo.src = cert.logo;
  ui.advertencia.textContent = cert.advertencia;
  ui.consulta.textContent = "N° Consulta: " + cert.consulta;
  ui.codigo.textContent = cert.codigo;
  ui.emision.textContent = cert.emision;
  ui.validez.textContent = cert.validez;
  ui.imagen.src = cert.imagen;
  ui.boton.textContent = cert.boton;
  ui.estado.textContent = cert.estado;

  // clase segun estado (vigente, vencido, anulado)
  ui.estadoBtn.dataset.estado = cert.estado.toLowerCase();

  input.value = cert.codigo;
  modal.classList.add("active");
}

// BUSCAR CERTIFICADO
function buscarCertificado(codigo, { silencioso = false } = {}) {
  const value = (codigo || "").trim();

  if (!value) {
    if (!silencioso) alert("Ingrese un código");
    return;
  }

  const cert = certificados.find(c => c.codigo === value);

  if (cert) {
    renderCertificado(cert);
  } else if (!silencioso) {
    alert("No se encontró el certificado");
  }
}

// CARGAR JSON Y BUSCAR AUTOMATICAMENTE
async function init() {
  try {
    const response = await fetch("data.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    certificados = await response.json();

    const params = new URLSearchParams(window.location.search);
    const codigoInicial = params.get("codigo") || CODIGO_POR_DEFECTO;

    buscarCertificado(codigoInicial, { silencioso: true });
  } catch (error) {
    console.error("Error cargando data.json:", error);
    alert("No se pudo cargar la base de datos. Abre la página desde un servidor local.");
  }
}

init();

// MENU MOBILE
menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("active"));

// LIMPIAR INPUT
clearBtn.addEventListener("click", () => {
  input.value = "";
  input.focus();
});

// BOTON BUSCAR
searchBtn.addEventListener("click", () => buscarCertificado(input.value));

// BUSCAR CON ENTER
input.addEventListener("keydown", e => {
  if (e.key === "Enter") buscarCertificado(input.value);
});

// CERRAR MODAL (BOTON)
closeModal.addEventListener("click", () => modal.classList.remove("active"));

// CERRAR MODAL (CLICK AFUERA)
modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.remove("active");
});