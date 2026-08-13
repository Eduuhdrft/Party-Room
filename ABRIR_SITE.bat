@echo off
rem ============================================================
rem  Party Room — Abre o site no navegador
rem  De 2 cliques neste arquivo para ver o site funcionando.
rem  Feche a janela preta que abrir para parar o site.
rem ============================================================
title Party Room - Abrir site
cd /d "%~dp0"

rem Gera os arquivos HTML na primeira vez (demora alguns segundos)
if not exist "out\index.html" (
    echo Gerando os arquivos do site... aguarde.
    call npm run build
)

rem Inicia o mini-servidor em uma janela propria
start "Party Room - Servidor do site" cmd /k "node servir-site.js"

rem Dá um tempinho para o servidor subir e abre o navegador
timeout /t 2 /nobreak >nul
start "" "http://localhost:8080"
