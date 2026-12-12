/* ============================================================
   CUENTA REGRESIVA (se muestra en la sección Timeline del HTML)
   Solo cambia la fecha en "target". Formato: AAAA-MM-DDThh:mm:ss-06:00
   ============================================================ */

// Cuenta regresiva: 17 de abril de 2027, 2:30 p.m. (hora de Guatemala, UTC-6)
// FECHA Y HORA DEL EVENTO (17 abril 2027, 2:30 p.m., hora Guatemala)
const target = new Date("2027-04-17T14:30:00-06:00").getTime();
// Atajo para buscar un elemento por su id
const $ = id => document.getElementById(id);
// Calcula el tiempo que falta y actualiza los 4 números (días, horas, minutos, segundos)
function tick() {
  let diff = Math.max(0, target - Date.now());
  const s = Math.floor(diff / 1000);
  $("d").textContent = Math.floor(s / 86400);
  $("h").textContent = Math.floor(s % 86400 / 3600);
  $("m").textContent = Math.floor(s % 3600 / 60);
  $("s").textContent = s % 60;
}
// Ejecuta una vez al cargar y luego se repite cada 1 segundo
tick(); setInterval(tick, 1000);
