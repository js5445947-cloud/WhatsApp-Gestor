const { spawn } = require('child_process');
const path = require('path');
const { setupNode } = require('./check-node');

async function start() {
  console.log('🚀 Iniciando aplicación...');

  // Verificar y descargar Node si es necesario
  try {
    await setupNode();
  } catch (e) {
    console.log('⚠️ Salteando setupNode en modo empaquetado si es necesario.');
  }

  console.log('📱 Levantando servidores...');

  // Usamos process.execPath (el Node de Electron) en lugar del 'node' global de la PC
  const nodeExecutable = process.env.ELECTRON_RUN_AS_NODE ? process.execPath : 'node';

  // Backend (whatsapp-web.js)
  console.log('  -> Iniciando WhatsApp Web backend...');
  spawn(nodeExecutable, [path.join(__dirname, 'backend', 'whatsapp-web.js')], {
    cwd: path.join(__dirname, 'backend'),
    stdio: 'inherit',
    env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' }
  });

  // Frontend (server.js - Puerto 8080)
  setTimeout(() => {
    console.log('  -> Iniciando Express frontend (Puerto 8080)...');
    spawn(nodeExecutable, [path.join(__dirname, 'server.js')], {
      cwd: __dirname,
      stdio: 'inherit',
      env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' }
    });
  }, 3000);
}

start().catch(console.error);