@echo off
title BORU APP CELULAR - Play Store & Mobile (Codigo Independente)
echo ========================================================
echo       BORU CENTRO DE COMBATE - APLICATIVO MOBILE
echo       Pasta: Desktop\boru-app-celular
echo ========================================================
echo.
echo [1/3] Iniciando Servidor Backend (API)...
start "Backend - BORU App Mobile" cmd /k "cd /d "%~dp0backend" && npm run dev"

echo [2/3] Iniciando Aplicativo Mobile (Frontend)...
start "App Mobile - BORU" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo [3/3] Aguardando inicializacao dos servidores (4 segundos)...
timeout /t 4 /nobreak > nul

echo.
echo Abrindo o Aplicativo Mobile no navegador: http://localhost:5173
start http://localhost:5173

echo.
echo ========================================================
echo   ACESSOS DO APLICATIVO DE CELULAR:
echo   - Tela Inicial (3 Opcoes):      http://localhost:5173/
echo   - 1. Acesso para ALUNOS:        http://localhost:5173/portal
echo   - 2. Acesso para PROFESSORES:   http://localhost:5173/professor
echo   - 3. Acesso de ADMINISTRADORES: http://localhost:5173/admin
echo ========================================================
echo.
pause
