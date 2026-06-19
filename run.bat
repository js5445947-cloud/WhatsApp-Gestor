@echo off
start "WhatsApp Backend" cmd /k node backend\whatsapp-web.js
timeout /t 3
start "WhatsApp Frontend" cmd /k node server.js
timeout /t 2
start "" "http://localhost:8080"