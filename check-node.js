const { execSync } = require('child_process');
const https = require('https');
const fs = require('fs');
const path = require('path');
const { Extract } = require('tar');
const zlib = require('zlib');

// Verificar si Node está instalado
function isNodeInstalled() {
  try {
    execSync('node --version', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

// Descargar Node
function downloadNode() {
  return new Promise((resolve, reject) => {
    const nodeVersion = 'v24.16.0';
    const url = `https://nodejs.org/dist/${nodeVersion}/node-${nodeVersion}-win-x64.zip`;
    const dest = path.join(__dirname, 'node-portable.zip');

    console.log('📥 Descargando Node.js...');

    https.get(url, (res) => {
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('✅ Node.js descargado');
        resolve(dest);
      });
    }).on('error', reject);
  });
}

// Extraer y configurar Node
async function setupNode() {
  if (isNodeInstalled()) {
    console.log('✅ Node.js ya está instalado');
    return;
  }

  console.log('⚠️ Node.js no encontrado. Descargando...');

  try {
    const zipPath = await downloadNode();
    console.log('📦 Extrayendo Node.js...');
    
    // Aquí necesitarías unzip, así que vamos a usar una solución más simple
    execSync(`powershell -Command "Expand-Archive -Path '${zipPath}' -DestinationPath '${__dirname}'"`, {
      stdio: 'inherit',
    });

    console.log('✅ Node.js configurado correctamente');
  } catch (error) {
    console.error('❌ Error configurando Node.js:', error);
    process.exit(1);
  }
}

module.exports = { setupNode, isNodeInstalled };

