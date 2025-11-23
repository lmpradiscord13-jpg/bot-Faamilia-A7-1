// Aprovar / Negar
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isButton()) return;

  const [acao, userId] = interaction.customId.split("_");
  if (!["aprovar", "negar"].includes(acao)) return;

  const membro = await interaction.guild.members.fetch(userId);

  // Pegando a mensagem do pedido para recuperar o nome informado
  const embed = interaction.message.embeds[0];
  const nomeInformado = embed.fields.find(f => f.name === "Nome Informado")?.value;

  if (acao === "aprovar") {
    try {
      // ====== ALTERAR NICK AUTOMATICAMENTE ======
      await membro.setNickname(`A7 ${nomeInformado}`);

      // ====== DAR CARGO ======
      await membro.roles.add(CARGO_APROVADO);

      await interaction.reply({
        content: `✔ Pedido aprovado! Nick alterado para **A7 | ${nomeInformado}** e cargo aplicado em ${membro}.`,
        ephemeral: true,
      });

    } catch (err) {
      console.error(err);
      await interaction.reply({
        content: `❌ Não consegui alterar o nick ou aplicar cargo. Verifique permissões do bot.`,
        ephemeral: true,
      });
    }

  } else {
    await interaction.reply({
      content: `❌ Pedido negado para ${membro}.`,
      ephemeral: true,
    });
  }
});
