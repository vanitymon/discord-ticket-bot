# 24/7 Hosting für Discord Bot - Kostenlose Optionen

## Option 1: Discloud (EMPFOHLEN - Einfachste Lösung)

**Discloud** ist speziell für Discord Bots gemacht und sehr einfach zu nutzen.

### Vorteile:
- ✅ Speziell für Discord Bots optimiert
- ✅ Sehr einfache Einrichtung
- ✅ Kostenloser Plan verfügbar
- ✅ Automatische Neustarts bei Fehlern
- ✅ Web-Dashboard

### Setup:
1. Gehe zu https://discloud.app/
2. Erstelle einen Account (mit Discord)
3. Installiere die Discloud CLI:
   ```bash
   npm install -g discloud-cli
   ```
4. Erstelle eine `discloud.config` Datei (siehe unten)
5. Upload deinen Bot:
   ```bash
   discloud upload
   ```

---

## Option 2: Railway (Sehr gut, einfach)

**Railway** bietet kostenloses Hosting mit $5 Gratis-Guthaben pro Monat.

### Vorteile:
- ✅ $5 Gratis-Guthaben pro Monat
- ✅ Einfache Einrichtung
- ✅ Automatische Deployments von GitHub
- ✅ Sehr zuverlässig

### Setup:
1. Gehe zu https://railway.app/
2. Erstelle einen Account (mit GitHub)
3. Klicke auf "New Project"
4. Wähle "Deploy from GitHub repo"
5. Verbinde dein GitHub Repository
6. Füge Environment Variable hinzu: `BOT_TOKEN`
7. Railway startet automatisch deinen Bot

**Wichtig:** Erstelle eine `railway.json` oder `Procfile` (siehe unten)

---

## Option 3: Render (Gut, kostenlos)

**Render** bietet kostenloses Hosting mit Einschränkungen.

### Vorteile:
- ✅ Kostenloser Plan verfügbar
- ✅ Automatische Deployments
- ⚠️ Bot schläft nach 15 Minuten Inaktivität (kann mit UptimeRobot verhindert werden)

### Setup:
1. Gehe zu https://render.com/
2. Erstelle einen Account
3. Klicke auf "New" → "Web Service"
4. Verbinde dein GitHub Repository
5. Einstellungen:
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js`
   - **Environment Variables:** `BOT_TOKEN` hinzufügen
6. Klicke auf "Create Web Service"

**Wichtig:** Erstelle eine `render.yaml` oder nutze die Web-Oberfläche

---

## Option 4: Replit (Einfach, aber mit Einschränkungen)

**Replit** ist sehr einfach, aber der Bot schläft nach Inaktivität.

### Vorteile:
- ✅ Sehr einfache Einrichtung
- ✅ Browser-basiert
- ⚠️ Benötigt Keep-Alive Service (UptimeRobot)

### Setup:
1. Gehe zu https://replit.com/
2. Erstelle einen Account
3. Klicke auf "Create Repl"
4. Wähle "Node.js"
5. Lade deine Dateien hoch
6. Füge Secrets hinzu: `BOT_TOKEN`
7. Klicke auf "Run"

**Keep-Alive:** Nutze UptimeRobot (siehe unten)

---

## Keep-Alive für Replit/Render (UptimeRobot)

Wenn dein Bot nach Inaktivität schläft:

1. Gehe zu https://uptimerobot.com/
2. Erstelle einen Account
3. Klicke auf "Add New Monitor"
4. Monitor Type: **HTTP(s)**
5. URL: Deine Bot-URL (von Replit/Render)
6. Monitoring Interval: 5 Minuten
7. Klicke auf "Create Monitor"

---

## Notwendige Dateien für Hosting

### Für Railway/Render:

**Procfile** (für Railway):
```
worker: node index.js
```

**package.json** - Stelle sicher, dass "start" Script vorhanden ist:
```json
{
  "scripts": {
    "start": "node index.js"
  }
}
```

### Für Discloud:

**discloud.config**:
```json
{
  "main": "index.js",
  "name": "discord-ticket-bot"
}
```

### Für Render (render.yaml):
```yaml
services:
  - type: web
    name: discord-bot
    env: node
    buildCommand: npm install
    startCommand: node index.js
    envVars:
      - key: BOT_TOKEN
        sync: false
```

---

## Empfehlung

**Für Anfänger:** Discloud oder Railway
**Für Fortgeschrittene:** Railway oder Render

---

## Wichtige Hinweise

1. **Bot-Token sicher aufbewahren:** Nutze Environment Variables, nie hardcoded!
2. **GitHub Repository:** Erstelle ein Repository und lade deinen Code hoch (außer bei Discloud)
3. **.env Datei:** Füge `.env` zu `.gitignore` hinzu (bereits vorhanden)
4. **Dependencies:** Stelle sicher, dass alle in `package.json` aufgelistet sind

---

## Schnellstart: Railway (Empfohlen)

1. Erstelle GitHub Repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/dein-username/dein-repo.git
   git push -u origin main
   ```

2. Gehe zu Railway.app
3. "New Project" → "Deploy from GitHub repo"
4. Wähle dein Repository
5. Füge Environment Variable hinzu: `BOT_TOKEN`
6. Fertig! Bot läuft 24/7
