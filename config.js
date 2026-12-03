// Supabase project "twinned" (London). This is the PUBLISHABLE key, made to be public:
// the database's row level security decides what each visitor can see.
window.TWIN_CONFIG = {
  supabaseUrl: "https://jqguaynebwxaoufsuiit.supabase.co",
  supabaseAnonKey: "sb_publishable_OffF0HkzLtFD9ZaJ5xhXWQ_BS81ks-d",
  coffeeUrl: "https://buymeacoffee.com/premalsprojects",
  // Cloudflare Turnstile site key (public). Leave empty to switch the bot check off.
  turnstileSiteKey: "0x4AAAAAAGeWs2xZI92drj59",
  // Turn on once custom email (SMTP) is set up in Supabase.
  emailLogin: false
};
