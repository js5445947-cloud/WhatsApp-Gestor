const Service = require('node-windows').Service;
const path = require('path');

// Crear servicio para los servidores
const svc = new Service({
  name: 'WhatsApp Gestor Backend',
  description: 'Servidores backend y frontend de WhatsApp Gestor',
  script: path.join(__dirname, 'start.js'),
  nodeOptions: ['--max_old_space_size=4096']
});

// Eventos del servicio
svc.on('install', () => {
  console.log('✅ Servicio instalado. Iniciando...');
  svc.start();
});

svc.on('start', () => {
  console.log('✅ Servicio iniciado correctamente');
});

svc.on('error', (err) => {
  console.error('❌ Error:', err);
});

// Instalar servicio
svc.install();