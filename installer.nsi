!include "MUI2.nsh"

Name "WhatsApp Gestor"
OutFile "WhatsApp-Gestor-Installer.exe"
InstallDir "$PROGRAMFILES\WhatsApp Gestor"

!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Spanish"

Section "Install"
  SetOutPath "$INSTDIR"
  File "run.bat"
  File "index.html"
  File "server.js"
  File "start.js"
  File "package.json"
  File /r "assets"
  File /r "backend"
  File /r "node_modules"
  
  CreateDirectory "$SMPROGRAMS\WhatsApp Gestor"
  CreateShortCut "$SMPROGRAMS\WhatsApp Gestor\WhatsApp Gestor.lnk" "$INSTDIR\run.bat"
  CreateShortCut "$DESKTOP\WhatsApp Gestor.lnk" "$INSTDIR\run.bat"
SectionEnd