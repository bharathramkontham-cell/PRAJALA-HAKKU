@echo off
set PATH=C:\Program Files\nodejs;%PATH%
echo Building and Starting Prajala Hakku Production Server...
call npm run build
echo.
echo Opening http://localhost:3000 ...
call npm run start
pause
