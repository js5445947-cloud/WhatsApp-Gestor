#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
};

const log = {
  ok: (msg) => console.log(`${colors.green}✅${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}❌${colors.reset} ${msg}`),
  warn: (msg) => console.log(`${colors.yellow}⚠️${colors.reset} ${msg}`),
  info: (msg) => console.log(`${colors.blue}ℹ️${colors.reset} ${msg}`),
};

console.log('\n' + '='.repeat(60));
console.log('  WhatsApp Gestor - Verificación de Dependencias');
console.log('='.repeat(60) + '\n');

let hasErrors = false;

// ============ 1. Verificar Node.js ============
console.log('1️⃣  Node.js');
const nodeVersion = process.version;
const nodeVersionMatch = nodeVersion.match(/v(\d+)/);
const nodeMajor = parseInt(nodeVersionMatch[1]);

if (nodeMajor >= 18) {
  log.ok(`Node.js ${nodeVersion} instalado`);
} else {
  log.error(`Node.js ${nodeVersion} detectado. Se requiere 18+`);
  hasErrors = true;
}

// ============ 2. Verificar node_modules raíz ============
console.log('\n2️⃣  Módulos Frontend (raíz)');
const rootNodeModules = path.join(__dirname, 'node_modules');

if (fs.existsSync(rootNodeModules)) {
  log.ok('node_modules/ presente');
  if (fs.existsSync(path.join(rootNodeModules, 'express'))) {
    log.ok('Express encontrado');
  } else {
    log.warn('Express no encontrado en node_modules raíz');
  }
} else {
  log.error('node_modules/ NO encontrado en raíz');
  console.log(`   Ejecutar: npm install`);
  hasErrors = true;
}

// ============ 3. Verificar node_modules backend ============
console.log('\n3️⃣  Módulos Backend (backend/)');
const backendNodeModules = path.join(__dirname, 'backend', 'node_modules');

if (fs.existsSync(backendNodeModules)) {
  log.ok('backend/node_modules/ presente');
  if (fs.existsSync(path.join(backendNodeModules, 'whatsapp-web.js'))) {
    log.ok('whatsapp-web.js encontrado');
  } else {
    log.error('whatsapp-web.js NO encontrado');
    hasErrors = true;
  }
  if (fs.existsSync(path.join(backendNodeModules, 'express'))) {
    log.ok('Express encontrado');
  }
} else {
  log.error('backend/node_modules/ NO encontrado');
  console.log(`   Ejecutar: cd backend && npm install`);
  hasErrors = true;
}

// ============ 4. Verificar Chrome ============
console.log('\n4️⃣  Chrome/Chromium');
let browserConfig;
try {
  browserConfig = require('./config/browser-config');
} catch (err) {
  log.error('No se pudo cargar config/browser-config.js');
  hasErrors = true;
}

if (browserConfig) {
  const chromePath = browserConfig.getBrowserPath();
  if (chromePath) {
    log.ok(`Chrome encontrado: ${chromePath}`);
  } else {
    log.warn('Chrome NO encontrado localmente');
    log.warn('Se intentará descargar automáticamente si es posible');
  }
}

// ============ 5. Carpeta .wwebjs_auth ============
console.log('\n5️⃣  Almacenamiento de Sesión');
const authDir = path.join(__dirname, '.wwebjs_auth');
if (fs.existsSync(authDir)) {
  log.ok('.wwebjs_auth/ presente');
} else {
  log.warn('.wwebjs_auth/ será creado automáticamente en primer uso');
}

// ============ RESUMEN ============
console.log('\n' + '='.repeat(60));
if (hasErrors) {
  console.log(`${colors.red}❌ Hay problemas que resolver${colors.reset}`);
  console.log('\nPasos a ejecutar:');
  console.log('  1. npm install              (en raíz)');
  console.log('  2. cd backend && npm install (en backend)');
  console.log('  3. Instalar Google Chrome desde https://www.google.com/chrome/');
  console.log('  4. Ejecutar nuevamente este script');
  console.log('='.repeat(60) + '\n');
  process.exit(1);
} else {
  log.ok('Todas las dependencias están OK!');
  console.log('\nPuedes ejecutar: npm start  (o  node run.bat  en Windows)');
  console.log('='.repeat(60) + '\n');
  process.exit(0);
}