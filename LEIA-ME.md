# Farol da Aprovação — controle de estudos para concurso (versão 6)

Antigo Método Calango. Funciona no celular e no computador, instala como app e funciona sem internet.
Desde a versão 6 o aluno entra com a **mesma conta do Método Camocim** e os dados ficam salvos na conta:
troca de celular ou usa o computador e continua de onde parou.

## O que tem

| Aba | Para que serve |
|---|---|
| Hoje | Contagem regressiva da prova, o que estudar hoje, revisões do dia, cadernos em andamento e caderno de erros |
| Estudar | Cronômetro por disciplina e assunto (teoria, exercícios, revisão); agenda revisões em 1, 7 e 30 dias |
| Questões | Cadernos linkados (Método Camocim, TecConcursos, Qconcursos), simulados com nota de corte e caderno de erros |
| Edital | Concurso, banca, data da prova, nota de corte, disciplinas com peso e nível, assuntos do edital e plano semanal |
| Evolução | Onde melhorar, gráfico semana a semana (horas e % de acerto), horas × meta, desempenho por disciplina e assuntos mais fracos |
| Registro | Sua conta, lançamento manual, histórico e backup |

## Conta e acesso

- Login, cadastro e "Esqueci a senha" usam o Supabase do Camocim. Quem cria a conta fica **Aguardando liberação** até o professor liberar no Camocim (Administração). A liberação e a validade valem para os dois apps.
- Os dados ficam no aparelho e vão para a conta (tabela `farol_dados`) logo depois de cada mudança. Sem internet, o Farol continua funcionando e envia quando a conexão volta.
- No primeiro login, se houver dados antigos do Farol no aparelho, o Farol pergunta se deve levá-los para a conta.
- "Sair da conta" apaga a cópia do aparelho (os dados continuam na conta).

## Integração com o Método Camocim

No Camocim, o botão **Enviar ao Farol** grava o resultado na conta (tabela `farol_eventos`) e abre o Farol,
que pergunta em qual disciplina lançar. "Agora não" guarda o resultado para a próxima abertura.
Se a gravação falhar, o Camocim usa o link com o resultado, como antes.

## Arquivos

`index.html`, `config.js` (novo: endereço e chave pública do Supabase, igual ao do Camocim), `manifest.webmanifest`, `sw.js`, `LEIA-ME.md` e a pasta `icons`.
As tabelas ficam em `supabase/farol.sql`, no repositório do Camocim.
