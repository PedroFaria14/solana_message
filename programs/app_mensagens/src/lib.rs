use anchor_lang::prelude::*;

declare_id!("FpFWfKbXDxHzyMHS82bnAzDWBETaVFFbvZrPhTpuv6w"); 

#[program]
pub mod app_mensagens {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        let message_account = &mut ctx.accounts.message_account;
        message_account.content = String::from("Cofre iniciado e aguardando...");
        Ok(())
    }

    pub fn update_message(ctx: Context<UpdateMessage>, new_message: String) -> Result<()> {
        let message_account = &mut ctx.accounts.message_account;
        message_account.content = new_message;
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(init, payer = user, space = 8 + 4 + 256)]
    pub message_account: Account<'info, MessageAccount>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct UpdateMessage<'info> {
    #[account(mut)]
    pub message_account: Account<'info, MessageAccount>,
}

#[account]
pub struct MessageAccount {
    pub content: String,
}