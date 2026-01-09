# Discord Ticket Bot

Ein Discord-Bot, der ein Ticket-System mit DM-Kommunikation ermöglicht. Benutzer können Tickets über ein Embed erstellen und kommunizieren dann über DMs mit dem Bot, während das Support-Team im Ticket-Channel antworten kann.

## Features

- 🎫 Ticket-Erstellung über Embed-Button
- 💬 Zwei-Wege-Kommunikation zwischen User (DMs) und Team (Ticket-Channel)
- 🔒 User können den Ticket-Channel nicht sehen
- 📎 Unterstützung für Anhänge
- ✅ Automatische Nachrichten-Weiterleitung
- 🔐 Ticket-Schließung durch User oder Admins

## Installation

1. **Node.js installieren** (Version 18 oder höher empfohlen)

2. **Dependencies installieren:**
   ```bash
   npm install
   ```

3. **Bot-Token erstellen:**
   - Gehe zu [Discord Developer Portal](https://discord.com/developers/applications)
   - Erstelle eine neue Application
   - Gehe zu "Bot" und erstelle einen Bot
   - Kopiere den Bot-Token
   - Aktiviere folgende Privileged Gateway Intents:
     - MESSAGE CONTENT INTENT (wichtig!)

4. **Bot einladen:**
   - Gehe zu "OAuth2" > "URL Generator"
   - Wähle Scopes: `bot` und `applications.commands`
   - Wähle Bot Permissions:
     - Manage Channels
     - Send Messages
     - Read Message History
     - View Channels
   - Kopiere die URL und lade den Bot in deinen Server ein

5. **Umgebungsvariablen einrichten:**
   - Kopiere `.env.example` zu `.env`
   - Füge deinen Bot-Token ein:
     ```
     BOT_TOKEN=dein_bot_token_hier
     ```

## Verwendung

### Bot starten:
```bash
npm start
```

### Ticket-System einrichten:

1. Führe im Discord-Server den Slash-Command aus:
   ```
   /ticket-setup
   ```
   (Nur für Admins)

2. Ein Embed mit einem Button wird erstellt

3. Benutzer klicken auf "Ticket erstellen"

4. Ein neuer Channel `ticket-username` wird erstellt (User kann ihn nicht sehen)

5. User kommuniziert über DMs mit dem Bot

6. Team antwortet im Ticket-Channel

### Ticket schließen:

- **User:** Schreibe `/close` in den DMs mit dem Bot
- **Admin:** Schreibe `/close` im Ticket-Channel

## Berechtigungen

Standardmäßig können nur Admins die Ticket-Channels sehen. Um bestimmten Rollen Zugriff zu geben, bearbeite die Datei `index.js` in der Funktion `handleTicketCreation()`:

```javascript
// Beispiel: Rolle mit ID "123456789" Zugriff geben
ticketChannel.permissionOverwrites.edit('123456789', { 
    ViewChannel: true 
});
```

## Wichtige Hinweise

- Der Bot benötigt den **MESSAGE CONTENT INTENT** im Discord Developer Portal
- User müssen DMs vom Bot akzeptieren können
- Slash Commands müssen einmal registriert werden (passiert automatisch beim Start)
- Tickets werden im Speicher gehalten - bei Neustart des Bots gehen aktive Tickets verloren

## Fehlerbehebung

**Bot antwortet nicht:**
- Prüfe, ob der Bot online ist
- Prüfe die Console auf Fehler
- Stelle sicher, dass der Bot die nötigen Berechtigungen hat

**DMs funktionieren nicht:**
- User muss DMs vom Bot akzeptieren können
- Prüfe, ob MESSAGE CONTENT INTENT aktiviert ist

**Commands funktionieren nicht:**
- Warte einige Minuten nach dem Start (Discord braucht Zeit zum Registrieren)
- Prüfe, ob der Bot `applications.commands` Scope hat

## Lizenz

ISC
