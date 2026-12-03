# CELINE WORLD · Regra de inatividade dos terrenos

O jogo mostra um aviso a partir de 45 dias sem uma sessão no **Mundo online**. Aos
60 dias o terreno aparece livre. Não há uma tarefa de exclusão: quando alguém
ocupa o terreno, a troca e o registro do modelo antigo ocorrem juntos. O arquivo
de decoração não muda de dono e continua no caminho privado do dono original.
O jogador pode restaurar o mesmo modelo e decoração em qualquer terreno livre.
As casas antigas sem data ganham pelo menos 60 dias após a ativação.

## Ativação (administrador do Realtime Database)

1. Faça backup dos dados e copie as regras atuais do Realtime Database para um
   arquivo local `regras-atuais.json`. Não publique esse backup.
2. Rode `node firebase/merge-lease-rules.mjs regras-atuais.json > regras-mescladas.json`.
   Se o comando recusar a configuração, não use regras genéricas: revise a
   configuração atual com quem administra o banco. Não conceda leituras de
   registros privados nem escritas amplas no nó residencial.
3. Compare os dois arquivos e teste as regras mescladas em um ambiente de teste
   antes de publicá-las no painel de regras do projeto **celine-world**.
   As permissões de perfis, personagens, pets e presença não devem ser alteradas.
4. No painel **Dados** do mesmo Realtime Database, crie apenas o campo booleano
   `true` em `residential/v1/leaseEnabled`. Não substitua o nó `residential`
   nem apague `plots`. O primeiro acesso da versão nova registra o início da
   carência em `leaseEpoch` com o horário do servidor.
5. Entre de novo no jogo online. Para suspender a regra sem apagar nenhum dado,
   mude `leaseEnabled` para `false` e recarregue o jogo. Não remova os registros
   de restauração nem a data inicial.

Nada é liberado enquanto o sinal de ativação não estiver habilitado. Não é
necessário plano pago, Cloud Functions ou chave de conta de serviço no jogo.

### Troca de estilo no mesmo terreno

Para uma instalação que já tem a regra de inatividade ativa, aplique a atualização
estreita `node firebase/add-home-style-rule.mjs regras-atuais.json > regras-estilo.json`.
O script preserva todas as outras regras. Com a atualização, apenas o dono de
um terreno ainda ativo pode trocar o modelo, sem alterar dono, nome, vínculo
da decoração ou último acesso nessa mesma operação. Não há migração nem
reescrita de decoração, cozinha ou terrenos existentes.
