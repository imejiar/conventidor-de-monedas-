/* app.js
   Conversor de Divisas
   Autor: Iván Gabriel Mejía Ramírez
   Fecha: Octubre 2025
*/

/*
  Tasas relativas a USD (por ejemplo USD:1).
  Estas tasas son inventadas/ejemplo; para producción se recomienda usar API de cambios (ej. exchangerate.host, fixer.io, etc.).
*/
const rates = {
  USD: 1,
  EUR: 0.95,
  GBP: 0.82,
  JPY: 149.3,
  CNY: 7.15,
  CAD: 1.34,
  AUD: 1.51,
  CHF: 0.90,
  MXN: 17.2,
  BRL: 5.26,
  KRW: 1370.5,
  INR: 83.1,
  RUB: 96.8,
  ARS: 350.6,
  CLP: 820.7,
  COP: 4120,
  SEK: 10.3,
  NOK: 10.1,
  ZAR: 19.7,
  TRY: 36.5
};

// Lista con metadatos de moneda para mostrar bandera/etiqueta
const currencies = {
  USD: { name: "Dólar estadounidense", flag: "🇺🇸" },
  EUR: { name: "Euro", flag: "🇪🇺" },
  GBP: { name: "Libra esterlina", flag: "🇬🇧" },
  JPY: { name: "Yen japonés", flag: "🇯🇵" },
  CNY: { name: "Yuan chino", flag: "🇨🇳" },
  CAD: { name: "Dólar canadiense", flag: "🇨🇦" },
  AUD: { name: "Dólar australiano", flag: "🇦🇺" },
  CHF: { name: "Franco suizo", flag: "🇨🇭" },
  MXN: { name: "Peso mexicano", flag: "🇲🇽" },
  BRL: { name: "Real brasileño", flag: "🇧🇷" },
  KRW: { name: "Won surcoreano", flag: "🇰🇷" },
  INR: { name: "Rupia india", flag: "🇮🇳" },
  RUB: { name: "Rublo ruso", flag: "🇷🇺" },
  ARS: { name: "Peso argentino", flag: "🇦🇷" },
  CLP: { name: "Peso chileno", flag: "🇨🇱" },
  COP: { name: "Peso colombiano", flag: "🇨🇴" },
  SEK: { name: "Corona sueca", flag: "🇸🇪" },
  NOK: { name: "Corona noruega", flag: "🇳🇴" },
  ZAR: { name: "Rand sudafricano", flag: "🇿🇦" },
  TRY: { name: "Lira turca", flag: "🇹🇷" }
};

// Elementos del DOM
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const amountInput = document.getElementById("amount");
const form = document.getElementById("convertForm");
const resultText = document.getElementById("resultText");
const meta = document.getElementById("meta");

// Inicializar selects con las monedas y banderas
function populateSelects() {
  const keys = Object.keys(rates);
  keys.forEach(code => {
    const optionFrom = document.createElement("option");
    optionFrom.value = code;
    optionFrom.textContent = `${currencies[code]?.flag ?? ""} ${code} — ${currencies[code]?.name ?? ""}`;
    fromSelect.appendChild(optionFrom);

    const optionTo = optionFrom.cloneNode(true);
    toSelect.appendChild(optionTo);
  });

  // Valores por defecto
  fromSelect.value = "USD";
  toSelect.value = "EUR";
}

// Función para validar entrada
function validarMonto(monto) {
  if (monto === "" || monto === null || isNaN(monto)) return { ok: false, msg: "Ingresa un monto válido." };
  if (monto <= 0) return { ok: false, msg: "El monto debe ser mayor que cero." };
  return { ok: true };
}

// Lógica de conversión
function convertir(monto, from, to) {
  // Fórmula: resultado = (monto / tasaOrigen) * tasaDestino
  const tasaOrigen = rates[from];
  const tasaDestino = rates[to];
  if (tasaOrigen === undefined || tasaDestino === undefined) {
    throw new Error("Moneda no soportada");
  }
  const resultado = (monto / tasaOrigen) * tasaDestino;
  return resultado;
}

// Mostrar resultado y metadatos (fecha/hora)
function mostrarResultado(nombreFrom, nombreTo, monto, resultado) {
  resultText.innerHTML = `<strong>${monto.toFixed(2)}</strong> ${nombreFrom} = <strong>${resultado.toFixed(2)}</strong> ${nombreTo}`;
  const now = new Date();
  meta.textContent = `Conversion realizada el ${now.toLocaleDateString()} a las ${now.toLocaleTimeString()}. Tasas mostradas según objeto local.`;
}

// Manejar evento submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const monto = parseFloat(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  // Validaciones
  const v = validarMonto(monto);
  if (!v.ok) {
    resultText.textContent = v.msg;
    resultText.style.color = "crimson";
    meta.textContent = "";
    return;
  }

  // Evitar convertir la misma moneda, pero permitir (resultado = monto)
  try {
    const res = convertir(monto, from, to);
    resultText.style.color = "black";
    const nameFrom = from;
    const nameTo = to;
    mostrarResultado(nameFrom, nameTo, monto, res);
  } catch (err) {
    resultText.textContent = "Error al convertir: " + err.message;
    resultText.style.color = "crimson";
    meta.textContent = "";
  }
});

// Inicialización
populateSelects();
