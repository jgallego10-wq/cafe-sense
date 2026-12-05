// ============================================
// CAFÉSENSE - DINAMISMO Y MANIPULACIÓN DEL DOM
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('🌱 CaféSense JS cargado correctamente');

  // --------------------------------------------
  // 1. ESTRUCTURA DE DATOS (ARREGLO DE OBJETOS)
  // --------------------------------------------
  const lecturasSensores = [
    {
      id: 1,
      lote: "Parcela La Esperanza",
      humedadSuelo: "68%",
      temperatura: "22 °C",
      estadoRoya: "Bajo Riesgo",
      icon: "✅",
      statusClass: "sensor-status--ok"
    },
    {
      id: 2,
      lote: "Parcela El Ocaso",
      humedadSuelo: "42%",
      temperatura: "27 °C",
      estadoRoya: "Alerta Moderada",
      icon: "⚠️",
      statusClass: "sensor-status--warning"
    },
    {
      id: 3,
      lote: "Parcela Los Cerezos",
      humedadSuelo: "75%",
      temperatura: "20 °C",
      estadoRoya: "Condición Óptima",
      icon: "✅",
      statusClass: "sensor-status--ok"
    }
  ];

  // --------------------------------------------
  // 2. RENDERIZADO DINÁMICO EN EL DOM
  // --------------------------------------------
  const renderizarMonitoreo = () => {
    // Buscar la sección de características o solución para insertar el widget de estado
    const contenedorSolucion = document.querySelector('.solution-section__container');

    if (!contenedorSolucion) return;

    // Crear el elemento contenedor del widget mediante JS
    const widgetMonitoreo = document.createElement('div');
    widgetMonitoreo.className = 'sensor-widget';
    widgetMonitoreo.innerHTML = `
      <div class="sensor-widget__header" style="text-align: center; margin-top: 40px; margin-bottom: 20px;">
        <h3 style="color: var(--color-secondary); font-size: 1.5rem;">📊 Demo en Vivo: Estado de Sensores en Campo</h3>
        <p style="color: var(--color-text-muted); font-size: 0.95rem;">Datos generados dinámicamente desde JavaScript (DOM)</p>
      </div>
      <div class="sensor-widget__grid" style="display: flex; gap: 20px; justify-content: space-between; flex-wrap: wrap;">
        ${lecturasSensores.map(sensor => `
          <div style="flex: 1; min-width: 250px; background: #ffffff; border: 1px solid var(--border-color); border-radius: 8px; padding: 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
              <strong style="color: var(--color-secondary);">${sensor.lote}</strong>
              <span>${sensor.icon}</span>
            </div>
            <p style="margin: 5px 0; font-size: 0.9rem; color: var(--color-text-dark);"><strong>Humedad Suelo:</strong> ${sensor.humedadSuelo}</p>
            <p style="margin: 5px 0; font-size: 0.9rem; color: var(--color-text-dark);"><strong>Temperatura:</strong> ${sensor.temperatura}</p>
            <p style="margin: 10px 0 0 0; font-size: 0.85rem; font-weight: bold; color: var(--color-primary);">${sensor.estadoRoya}</p>
          </div>
        `).join('')}
      </div>
    `;

    // Insertar el widget dinámico en la página
    contenedorSolucion.appendChild(widgetMonitoreo);
  };

  // Ejecutar renderizado
  renderizarMonitoreo();

  // --------------------------------------------
  // 3. INTERACTIVIDAD: NAUFRAGIO DE MENÚ ACTIVO
  // --------------------------------------------
  const navLinks = document.querySelectorAll('.main-header__link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      navLinks.forEach(l => l.classList.remove('main-header__link--active'));
      e.target.classList.add('main-header__link--active');
    });
  });
});
