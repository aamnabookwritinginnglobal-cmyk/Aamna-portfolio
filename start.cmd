@echo off
cd /d "%~dp0"
set "PATH=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;%PATH%"
node node_modules\next\dist\bin\next dev --webpack -H 127.0.0.1
