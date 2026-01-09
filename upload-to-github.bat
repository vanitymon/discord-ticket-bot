@echo off
echo ========================================
echo GitHub Upload Script
echo ========================================
echo.

echo Schritt 1: Git initialisieren...
git init

echo.
echo Schritt 2: Dateien hinzufuegen...
git add .

echo.
echo Schritt 3: Commit erstellen...
git commit -m "Initial commit - Discord Ticket Bot"

echo.
echo Schritt 4: GitHub Repository verbinden...
git remote add origin https://github.com/vanitymon/discord-ticket-bot.git

echo.
echo Schritt 5: Code hochladen...
git branch -M main
git push -u origin main

echo.
echo ========================================
echo Fertig! Code wurde hochgeladen.
echo ========================================
pause
