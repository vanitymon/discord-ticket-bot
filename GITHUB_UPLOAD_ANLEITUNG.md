# GitHub Upload Anleitung - Schritt für Schritt

## Schritt 1: Git installieren

1. Gehe zu https://git-scm.com/download/win
2. Lade Git für Windows herunter
3. Installiere Git (Standard-Einstellungen sind OK)
4. **WICHTIG:** Starte PowerShell/Terminal **neu** nach der Installation

---

## Schritt 2: GitHub Account erstellen

1. Gehe zu https://github.com/
2. Klicke auf "Sign up"
3. Erstelle einen kostenlosen Account

---

## Schritt 3: Neues Repository auf GitHub erstellen

1. Nach dem Login, klicke auf das **+** Symbol oben rechts
2. Wähle "New repository"
3. Repository Name: z.B. `discord-ticket-bot`
4. Beschreibung (optional): "Discord Ticket Bot"
5. Wähle **Public** oder **Private**
6. **WICHTIG:** Lasse "Initialize this repository with a README" **NICHT** angehakt
7. Klicke auf "Create repository"

---

## Schritt 4: Code auf GitHub hochladen

Öffne PowerShell in deinem Projekt-Ordner (`C:\Users\Admin\Downloads\New folder`) und führe diese Befehle aus:

### 1. Git initialisieren:
```bash
git init
```

### 2. Alle Dateien hinzufügen:
```bash
git add .
```

### 3. Ersten Commit erstellen:
```bash
git commit -m "Initial commit - Discord Ticket Bot"
```

### 4. GitHub Repository verbinden:
**WICHTIG:** Ersetze `DEIN-USERNAME` mit deinem GitHub-Benutzernamen!

```bash
git remote add origin https://github.com/DEIN-USERNAME/discord-ticket-bot.git
```

### 5. Code hochladen:
```bash
git branch -M main
git push -u origin main
```

Du wirst nach deinem GitHub-Benutzernamen und Passwort gefragt. 
**Hinweis:** Bei Passwort musst du ein **Personal Access Token** verwenden (siehe Schritt 5)

---

## Schritt 5: Personal Access Token erstellen (für Passwort)

GitHub akzeptiert keine normalen Passwörter mehr. Du musst ein Token erstellen:

1. Gehe zu https://github.com/settings/tokens
2. Klicke auf "Generate new token" → "Generate new token (classic)"
3. Name: z.B. "Discord Bot Upload"
4. Wähle Ablaufzeit: z.B. "90 days" oder "No expiration"
5. Wähle Scopes: **repo** (ganz unten)
6. Klicke auf "Generate token"
7. **WICHTIG:** Kopiere den Token sofort (du siehst ihn nur einmal!)

Wenn du nach dem Passwort gefragt wirst, verwende diesen Token statt deinem Passwort.

---

## Alternative: GitHub Desktop (Einfacher, grafisch)

Wenn du die Kommandozeile nicht magst:

1. Lade GitHub Desktop herunter: https://desktop.github.com/
2. Installiere es
3. Login mit deinem GitHub Account
4. Klicke auf "File" → "Add Local Repository"
5. Wähle deinen Ordner: `C:\Users\Admin\Downloads\New folder`
6. Klicke auf "Publish repository"
7. Wähle Name und ob Public/Private
8. Klicke auf "Publish Repository"

---

## Nach dem Upload

Dein Code ist jetzt auf GitHub! Du kannst ihn sehen unter:
`https://github.com/DEIN-USERNAME/discord-ticket-bot`

Jetzt kannst du Railway oder einen anderen Hosting-Service nutzen!

---

## Troubleshooting

**Fehler: "fatal: not a git repository"**
→ Führe `git init` aus

**Fehler: "remote origin already exists"**
→ Führe aus: `git remote remove origin` und dann Schritt 4.4 erneut

**Fehler: "Authentication failed"**
→ Stelle sicher, dass du ein Personal Access Token verwendest, nicht dein Passwort

**Fehler: "Permission denied"**
→ Prüfe, ob der Repository-Name und Username korrekt sind
