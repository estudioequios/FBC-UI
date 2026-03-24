@echo off
setlocal
cd /d "%~dp0"

REM Ejecuta reinicio completo (cerrar puertos + limpiar cache + levantar dev)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0restart-dev.ps1" %*
set EXITCODE=%ERRORLEVEL%

if not "%EXITCODE%"=="0" (
  echo.
  echo El script fallo con codigo %EXITCODE%.
  echo Revisa el error arriba.
  pause
)

endlocal
