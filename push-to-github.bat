@echo off
set PATH=C:\Program Files\Git\cmd;%PATH%

echo ========================================================
echo   Prajala Hakku - Pushing Code to GitHub
echo ========================================================
echo.

echo Checking Git version...
git --version
if %errorlevel% neq 0 (
    echo Error: Git not found. Please ensure Git is installed.
    pause
    exit /b
)

echo.
echo Staging latest changes...
git add .

echo.
echo Creating commit if any new changes...
git commit -m "Update Prajala Hakku project" >nul 2>&1

echo.
echo Pushing to https://github.com/bharathramkontham-cell/PRAJALA-HAKKU.git ...
echo (If a browser window opens, click 'Sign in with your browser')
echo.

git push -u origin main

echo.
echo ========================================================
echo   Push Finished! Check your repository on GitHub.
echo ========================================================
pause
