// Farol da Aprovação — configuração pública.
// Usa o MESMO Supabase do Método Camocim (mesmo login para os dois apps).
// Os dois valores abaixo são os mesmos do config.js do Camocim
// (Supabase > Project Settings > API: Project URL e a chave "anon public").
// A chave anon pode ficar aqui: quem protege os dados são as regras do banco (farol.sql).
// NUNCA coloque aqui a chave service_role.
window.FAROL_CONFIG = {
  supabaseUrl: "https://dipobcbjpqpgpxejnnvh.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpcG9iY2JqcHFwZ3B4ZWpubnZoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ1MDkzNjYsImV4cCI6MjExMDA4NTM2Nn0.oRR5gPyoMFgXjAcFbPdQ1PMLQ7tqFMDeIOpTo0zW6Uk",
  // Endereço do Método Camocim (botão "Abrir o Método Camocim" em Registro > Sua conta)
  camocimUrl: "https://metodo-camocim.vercel.app",
  contato: "WhatsApp (95) 99121-8946 · fdahmsb@gmail.com"
};
