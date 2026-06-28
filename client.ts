import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";

const provider = anchor.AnchorProvider.env();
anchor.setProvider(provider);

const PROGRAM_ID = new anchor.web3.PublicKey("FpFWfKbXDxHzyMHS82bnAzDWBETaVFFbvZrPhTpuv6w");

const IDL: any = {
  version: "0.1.0",
  name: "app_mensagens",
  instructions: [
    {
      name: "initialize",
      accounts: [
        { name: "messageAccount", isMut: true, isSigner: true },
        { name: "user", isMut: true, isSigner: true },
        { name: "systemProgram", isMut: false, isSigner: false },
      ],
      args: [],
    },
    {
      name: "updateMessage",
      accounts: [{ name: "messageAccount", isMut: true, isSigner: false }],
      args: [{ name: "newMessage", type: "string" }],
    },
  ],
  accounts: [
    {
      name: "messageAccount",
      type: {
        kind: "struct",
        fields: [{ name: "content", type: "string" }],
      },
    },
  ],
};

const program = new Program(IDL, PROGRAM_ID, provider);

async function main() {
  const messageKeypair = anchor.web3.Keypair.generate();

  console.log("1️⃣ Inicializando o cofre de mensagens na rede...");
  const txInit = await program.methods
    .initialize()
    .accounts({
      messageAccount: messageKeypair.publicKey,
      user: provider.wallet.publicKey,
      systemProgram: anchor.web3.SystemProgram.programId,
    })
    .signers([messageKeypair])
    .rpc();

  console.log("Sucesso! Assinatura Init:", txInit);

  console.log("\n2️⃣ Gravando uma nova mensagem no contrato...");
  const novaMensagem = "Speedrun Web3Experts completado com sucesso pelo Pedro!";
  const txUpdate = await program.methods
    .updateMessage(novaMensagem)
    .accounts({
      messageAccount: messageKeypair.publicKey,
    })
    .rpc();

  console.log("Sucesso! Assinatura Update:", txUpdate);

  console.log("\n3️⃣ Lendo a mensagem direto da blockchain:");
  const state: any = await program.account.messageAccount.fetch(messageKeypair.publicKey);
  console.log("🔥 Mensagem salva:", state.content);
}

main();
