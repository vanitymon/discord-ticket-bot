const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits, ChannelType } = require('discord.js');
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages
    ]
});

// Speichert aktive Tickets: userId -> channelId
const activeTickets = new Map();


// Command Handler für Slash Commands
client.on('interactionCreate', async interaction => {
    if (interaction.isChatInputCommand()) {
        if (interaction.commandName === 'ticket-setup') {
            // Nur Admins können das Setup ausführen
            if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
                return interaction.reply({ content: '❌ Du hast keine Berechtigung, diesen Befehl zu verwenden.', ephemeral: true });
            }

            const embed = new EmbedBuilder()
                .setTitle('🎫 Ticket-System')
                .setDescription('Klicke auf den Button unten, um ein Ticket zu erstellen. Unser Team wird sich schnellstmöglich bei dir melden!')
                .setColor(0x5865F2)
                .setFooter({ text: 'Ticket-System' })
                .setTimestamp();

            const button = new ActionRowBuilder()
                .addComponents(
                    new ButtonBuilder()
                        .setCustomId('create_ticket')
                        .setLabel('Ticket erstellen')
                        .setStyle(ButtonStyle.Primary)
                        .setEmoji('🎫')
                );

            await interaction.reply({ embeds: [embed], components: [button] });
        }
    }

    if (interaction.isButton()) {
        if (interaction.customId === 'create_ticket') {
            await handleTicketCreation(interaction);
        }
    }
});

async function handleTicketCreation(interaction) {
    const userId = interaction.user.id;
    const userName = interaction.user.username;

    // Prüfe ob bereits ein Ticket existiert
    if (activeTickets.has(userId)) {
        const existingChannelId = activeTickets.get(userId);
        const existingChannel = await interaction.guild.channels.fetch(existingChannelId).catch(() => null);
        
        if (existingChannel) {
            return interaction.reply({ 
                content: `❌ Du hast bereits ein offenes Ticket: ${existingChannel}`, 
                ephemeral: true 
            });
        } else {
            // Channel existiert nicht mehr, entferne aus Map
            activeTickets.delete(userId);
        }
    }

    try {
        // Erstelle Ticket-Channel
        const ticketChannel = await interaction.guild.channels.create({
            name: `ticket-${userName.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
            type: ChannelType.GuildText,
            permissionOverwrites: [
                {
                    id: interaction.guild.id,
                    deny: [PermissionFlagsBits.ViewChannel],
                },
                {
                    id: userId,
                    deny: [PermissionFlagsBits.ViewChannel], // User kann den Channel nicht sehen
                },
                {
                    id: client.user.id,
                    allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory],
                },
            ],
        });

        // Setze Berechtigungen für Admins/Moderatoren (optional - anpassen nach Bedarf)
        // Hier können Rollen-IDs hinzugefügt werden, die Zugriff haben sollen
        // ticketChannel.permissionOverwrites.edit(roleId, { ViewChannel: true });

        activeTickets.set(userId, ticketChannel.id);

        // Sende Info-Nachricht im Ticket-Channel
        const ticketEmbed = new EmbedBuilder()
            .setTitle('🎫 Neues Ticket')
            .setDescription(`Ticket von ${interaction.user} (${interaction.user.tag})\n\n**Wichtig:** Der Benutzer kommuniziert über DMs mit dem Bot. Alle Nachrichten werden hier weitergeleitet.`)
            .addFields(
                { name: 'Benutzer-ID', value: userId, inline: true },
                { name: 'Erstellt am', value: `<t:${Math.floor(Date.now() / 1000)}:F>`, inline: true }
            )
            .setColor(0x5865F2)
            .setTimestamp();

        await ticketChannel.send({ embeds: [ticketEmbed] });

        // Sende DM an den User
        try {
            const dmEmbed = new EmbedBuilder()
                .setTitle('🎫 Ticket erstellt!')
                .setDescription(`Dein Ticket wurde erfolgreich erstellt!\n\n**Wichtig:**\n• Schreibe mir hier in den DMs, um mit dem Support-Team zu kommunizieren\n• Alle deine Nachrichten werden an das Team weitergeleitet\n• Das Team antwortet dir hier in den DMs\n• Verwende \`/close\` um das Ticket zu schließen`)
                .setColor(0x57F287)
                .setTimestamp();

            await interaction.user.send({ embeds: [dmEmbed] });
        } catch (error) {
            console.error('Fehler beim Senden der DM:', error);
        }

        await interaction.reply({ 
            content: '✅ Ticket erstellt! Bitte schaue in deine DMs für weitere Informationen.', 
            ephemeral: true 
        });

    } catch (error) {
        console.error('Fehler beim Erstellen des Tickets:', error);
        await interaction.reply({ 
            content: '❌ Es gab einen Fehler beim Erstellen des Tickets. Bitte versuche es später erneut.', 
            ephemeral: true 
        });
    }
}

// Handle DM-Nachrichten vom User
client.on('messageCreate', async message => {
    // Ignoriere Bot-Nachrichten
    if (message.author.bot) return;

    // Wenn es eine DM ist
    if (message.channel.type === ChannelType.DM) {
        const userId = message.author.id;
        const ticketChannelId = activeTickets.get(userId);

        if (!ticketChannelId) {
            // Kein aktives Ticket
            return message.reply('❌ Du hast kein offenes Ticket. Bitte erstelle zuerst ein Ticket auf dem Server.');
        }

        const ticketChannel = await client.channels.fetch(ticketChannelId).catch(() => null);
        
        if (!ticketChannel) {
            activeTickets.delete(userId);
            return message.reply('❌ Dein Ticket-Channel existiert nicht mehr. Bitte erstelle ein neues Ticket.');
        }

        // Weiterleitung der Nachricht an den Ticket-Channel
        const forwardEmbed = new EmbedBuilder()
            .setAuthor({ 
                name: message.author.tag, 
                iconURL: message.author.displayAvatarURL() 
            })
            .setDescription(message.content || '*[Keine Textnachricht]*')
            .setColor(0x5865F2)
            .setTimestamp()
            .setFooter({ text: `User-ID: ${userId}` });

        // Füge Anhänge hinzu, falls vorhanden
        if (message.attachments.size > 0) {
            const attachments = message.attachments.map(att => att.url);
            forwardEmbed.addFields({ 
                name: 'Anhänge', 
                value: attachments.join('\n') 
            });
        }

        await ticketChannel.send({ embeds: [forwardEmbed] });

        // Bestätigung an den User
        await message.react('✅');
    }

    // Wenn es eine Nachricht im Ticket-Channel ist (vom Team)
    if (message.channel.type === ChannelType.GuildText) {
        // Finde den User, dem dieses Ticket gehört
        const ticketOwnerId = Array.from(activeTickets.entries()).find(
            ([_, channelId]) => channelId === message.channel.id
        )?.[0];

        if (!ticketOwnerId || message.author.bot) return;

        const ticketOwner = await client.users.fetch(ticketOwnerId).catch(() => null);
        if (!ticketOwner) return;

        // Weiterleitung der Nachricht an den User per DM
        const replyEmbed = new EmbedBuilder()
            .setAuthor({ 
                name: message.author.tag, 
                iconURL: message.author.displayAvatarURL() 
            })
            .setDescription(message.content || '*[Keine Textnachricht]*')
            .setColor(0x57F287)
            .setTimestamp()
            .setFooter({ text: 'Antwort vom Support-Team' });

        // Füge Anhänge hinzu, falls vorhanden
        if (message.attachments.size > 0) {
            const attachments = message.attachments.map(att => att.url);
            replyEmbed.addFields({ 
                name: 'Anhänge', 
                value: attachments.join('\n') 
            });
        }

        try {
            await ticketOwner.send({ embeds: [replyEmbed] });
        } catch (error) {
            console.error('Fehler beim Senden der DM an den User:', error);
            await message.channel.send('⚠️ Konnte die Nachricht nicht an den User senden. Möglicherweise hat der User DMs deaktiviert.');
        }
    }
});

// Slash Command registrieren (wird beim Start ausgeführt)
client.once('ready', async () => {
    console.log(`✅ Bot ist online als ${client.user.tag}`);
    
    // Registriere Commands (muss nur einmal ausgeführt werden)
    // Für Produktion sollte dies in einer separaten Datei geschehen
    try {
        const commands = [
            {
                name: 'ticket-setup',
                description: 'Erstellt das Ticket-Setup-Embed'
            },
            {
                name: 'close',
                description: 'Schließt dein aktuelles Ticket'
            }
        ];

        // Registriere Commands global (kann einige Minuten dauern)
        await client.application.commands.set(commands);
        console.log('✅ Slash Commands wurden registriert!');
    } catch (error) {
        console.error('Fehler beim Registrieren der Commands:', error);
    }
});

// Close Command Handler
client.on('interactionCreate', async interaction => {
    if (interaction.isChatInputCommand() && interaction.commandName === 'close') {
        const userId = interaction.user.id;
        const ticketChannelId = activeTickets.get(userId);

        if (!ticketChannelId) {
            return interaction.reply({ 
                content: '❌ Du hast kein offenes Ticket.', 
                ephemeral: true 
            });
        }

        const ticketChannel = await client.channels.fetch(ticketChannelId).catch(() => null);
        
        if (!ticketChannel) {
            activeTickets.delete(userId);
            return interaction.reply({ 
                content: '❌ Dein Ticket-Channel existiert nicht mehr.', 
                ephemeral: true 
            });
        }

        // Prüfe ob es eine DM ist oder im Server
        if (interaction.channel.type === ChannelType.DM) {
            // Schließe das Ticket
            activeTickets.delete(userId);
            
            // Sende Abschlussnachricht im Ticket-Channel
            const closeEmbed = new EmbedBuilder()
                .setTitle('🔒 Ticket geschlossen')
                .setDescription(`Ticket wurde von ${interaction.user.tag} geschlossen.`)
                .setColor(0xED4245)
                .setTimestamp();

            await ticketChannel.send({ embeds: [closeEmbed] });

            // Lösche den Channel nach 5 Sekunden
            setTimeout(async () => {
                try {
                    await ticketChannel.delete();
                } catch (error) {
                    console.error('Fehler beim Löschen des Channels:', error);
                }
            }, 5000);

            await interaction.reply({ 
                content: '✅ Dein Ticket wurde geschlossen. Der Channel wird in 5 Sekunden gelöscht.' 
            });
        } else {
            // Wenn im Server ausgeführt, nur für Admins
            if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
                return interaction.reply({ 
                    content: '❌ Du kannst Tickets nur über DMs schließen.', 
                    ephemeral: true 
                });
            }

            // Admin schließt Ticket
            const ticketOwnerId = Array.from(activeTickets.entries()).find(
                ([_, channelId]) => channelId === ticketChannel.id
            )?.[0];

            activeTickets.delete(ticketOwnerId);

            const closeEmbed = new EmbedBuilder()
                .setTitle('🔒 Ticket geschlossen')
                .setDescription(`Ticket wurde von ${interaction.user.tag} geschlossen.`)
                .setColor(0xED4245)
                .setTimestamp();

            await ticketChannel.send({ embeds: [closeEmbed] });

            // Benachrichtige den User per DM
            if (ticketOwnerId) {
                const ticketOwner = await client.users.fetch(ticketOwnerId).catch(() => null);
                if (ticketOwner) {
                    try {
                        await ticketOwner.send('🔒 Dein Ticket wurde vom Support-Team geschlossen.');
                    } catch (error) {
                        console.error('Fehler beim Senden der DM:', error);
                    }
                }
            }

            setTimeout(async () => {
                try {
                    await ticketChannel.delete();
                } catch (error) {
                    console.error('Fehler beim Löschen des Channels:', error);
                }
            }, 5000);

            await interaction.reply({ 
                content: '✅ Ticket wurde geschlossen.', 
                ephemeral: true 
            });
        }
    }
});

// Verbinde den Bot
client.login(process.env.BOT_TOKEN);
