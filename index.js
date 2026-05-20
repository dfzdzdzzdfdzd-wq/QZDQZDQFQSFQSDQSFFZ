const {
    Client,
    GatewayIntentBits,
    REST,
    Routes,
    SlashCommandBuilder,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require("discord.js");

require("dotenv").config();

/*
|--------------------------------------------------------------------------
| CLIENT
|--------------------------------------------------------------------------
*/

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.DirectMessages
    ]
});

/*
|--------------------------------------------------------------------------
| RANDOM IP
|--------------------------------------------------------------------------
*/

function randomIP() {

    return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;

}

/*
|--------------------------------------------------------------------------
| COMMANDES
|--------------------------------------------------------------------------
*/

const commands = [

    /*
    |--------------------------------------------------------------------------
    | /msg
    |--------------------------------------------------------------------------
    */

    new SlashCommandBuilder()
        .setName("msg")
        .setDescription("Envoyer un message")
        .addStringOption(option =>
            option
                .setName("texte")
                .setDescription("Le message")
                .setRequired(true)
        ),

    /*
    |--------------------------------------------------------------------------
    | /nit
    |--------------------------------------------------------------------------
    */

    new SlashCommandBuilder()
        .setName("nit")
        .setDescription("Envoyer un cadeau en MP")
        .addUserOption(option =>
            option
                .setName("utilisateur")
                .setDescription("La personne")
                .setRequired(true)
        ),

    /*
    |--------------------------------------------------------------------------
    | /iptop
    |--------------------------------------------------------------------------
    */

    new SlashCommandBuilder()
        .setName("iptop")
        .setDescription("Envoie une fausse IP")
        .addUserOption(option =>
            option
                .setName("utilisateur")
                .setDescription("La personne")
                .setRequired(true)
        )

].map(cmd => cmd.toJSON());

/*
|--------------------------------------------------------------------------
| REST
|--------------------------------------------------------------------------
*/

const rest = new REST({
    version: "10"
}).setToken(process.env.TOKEN);

/*
|--------------------------------------------------------------------------
| REGISTER COMMANDS
|--------------------------------------------------------------------------
*/

(async () => {

    try {

        console.log("Création des slash commands...");

        await rest.put(
            Routes.applicationCommands(
                process.env.CLIENT_ID
            ),
            {
                body: commands
            }
        );

        console.log("Slash commands créées");

    } catch (err) {

        console.error(err);

    }

})();

/*
|--------------------------------------------------------------------------
| READY
|--------------------------------------------------------------------------
*/

client.once("clientReady", () => {

    console.log(`${client.user.tag} connecté`);

});

/*
|--------------------------------------------------------------------------
| INTERACTIONS
|--------------------------------------------------------------------------
*/

client.on("interactionCreate", async interaction => {

    /*
    |--------------------------------------------------------------------------
    | BOUTON
    |--------------------------------------------------------------------------
    */

    if (interaction.isButton()) {

        if (interaction.customId === "gift") {

            await interaction.reply({

                content:
                    "BON TOUTOU 🐶🐶🐶
                     BY Girl.lol REJ : https://guns.lol/girl.lol",

                ephemeral: true

            });

        }

        return;

    }

    /*
    |--------------------------------------------------------------------------
    | SLASH COMMANDS
    |--------------------------------------------------------------------------
    */

    if (!interaction.isChatInputCommand()) return;

    /*
    |--------------------------------------------------------------------------
    | /msg
    |--------------------------------------------------------------------------
    */

    if (interaction.commandName === "msg") {

        const texte =
            interaction.options.getString("texte");

        try {

            console.log(`
========================
/msg utilisé
Auteur : ${interaction.user.tag}
Message : ${texte}
========================
`);

            if (!interaction.guild) {

                await interaction.reply({
                    content: texte,
                    ephemeral: true
                });

                return;

            }

            // PERSONNE NE VOIT QUI A FAIT LA COMMANDE
            await interaction.reply({
                content: "✅ Message envoyé",
                ephemeral: true
            });

            await interaction.channel.send(texte);

        } catch (err) {

            console.error(err);

        }

    }

    /*
    |--------------------------------------------------------------------------
    | /nit
    |--------------------------------------------------------------------------
    */

    if (interaction.commandName === "nit") {

        const user =
            interaction.options.getUser(
                "utilisateur"
            );

        try {

            const embed =
                new EmbedBuilder()
                    .setTitle(
                        "🎁 You've been gifted!"
                    )
                    .setDescription(
                        `${user} Clique sur le bouton ci-dessous`
                    )
                    .setColor("#ff73fa")
                    .setImage(
                        "https://refillarena.com/_next/image?url=https%3A%2F%2Frefillarena.s3.amazonaws.com%2Fdiscord+nitro.png&w=640&q=75"
                    );

            const row =
                new ActionRowBuilder()
                    .addComponents(
                        new ButtonBuilder()
                            .setCustomId("gift")
                            .setLabel("Accepter")
                            .setStyle(
                                ButtonStyle.Success
                            )
                    );

            await user.send({

                embeds: [embed],
                components: [row]

            });

            console.log(`
========================
/nit utilisé
Auteur : ${interaction.user.tag}
Victime : ${user.tag}
========================
`);

            // PERSONNE NE VOIT QUI A FAIT LA COMMANDE
            await interaction.reply({

                content:
                    `✅ MP envoyé à ${user.tag}`,

                ephemeral: true

            });

        } catch (err) {

            console.error(err);

            await interaction.reply({

                content:
                    `❌ ${err.message}`,

                ephemeral: true

            });

        }

    }

    /*
    |--------------------------------------------------------------------------
    | /iptop
    |--------------------------------------------------------------------------
    */

    if (interaction.commandName === "iptop") {

        const user =
            interaction.options.getUser(
                "utilisateur"
            );

        const ip = randomIP();

        try {

            await user.send({

                content:
`<:IP:1505962582941503548> IP trouvée : ${ip}

<:IPlocked:1505642171200442479> BY Girl.lol REJ : https://guns.lol/girl.lol`

            });

            console.log(`
========================
/iptop utilisé
Auteur : ${interaction.user.tag}
Victime : ${user.tag}
IP : ${ip}
========================
`);

            // PERSONNE NE VOIT QUI A FAIT LA COMMANDE
            await interaction.reply({

                content:
                    `✅ MP envoyé à ${user.tag}`,

                ephemeral: true

            });

        } catch (err) {

            console.error(err);

            await interaction.reply({

                content:
                    `❌ ${err.message}`,

                ephemeral: true

            });

        }

    }

});

/*
|--------------------------------------------------------------------------
| LOGIN
|--------------------------------------------------------------------------
*/

client.login(process.env.TOKEN);
