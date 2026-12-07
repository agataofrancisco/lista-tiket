# Lista Tiket

Protótipo de bilhetes para eventos infantis. **Reservas, pagamentos, webhooks e emissão de bilhetes estão suspensos.** A implementação anterior confirmava pagamentos sem consultar um fornecedor e emitia bilhetes antes de receber confirmação financeira. Não deve ser usada para vender bilhetes.

## Executar localmente

```bash
npm ci
npm run dev
```

Os endpoints `POST /api/payment` e `POST /api/webhook` devolvem `503` e não iniciam cobranças nem emitem bilhetes. A interface bloqueia a passagem ao pagamento. `npm run build` verifica a compilação.

`npm test` verifica que os dois endpoints continuam a recusar pedidos de pagamento e notificações enquanto o fluxo seguro não existe.

## Requisitos antes de reabrir vendas

1. Confirmar com o fornecedor de pagamentos o contrato da API, a autenticação dos webhooks e o comportamento de reenvio.
2. Criar armazenamento persistente para pedidos, pagamentos e eventos recebidos. O preço deve ser calculado no servidor a partir das idades, nunca aceite do cliente.
3. Iniciar um pagamento real e guardar o identificador do fornecedor. Nunca emitir bilhete com base na página de retorno ou num estado inicial fictício.
4. Verificar a autenticidade de cada webhook. Guardar o evento antes de responder com sucesso, rejeitar eventos não autenticados e repetir falhas transitórias.
5. Processar cada evento e emitir cada bilhete uma só vez, com restrições únicas na base de dados e uma transação. Reconciliar pedidos cujo webhook não chegou.
6. Testar cobrança recusada, duplicados, eventos fora de ordem, falha de base de dados e reinício do servidor. Documentar os resultados medidos.

## Credenciais

Uma chave privada foi publicada numa versão anterior deste README. O valor foi removido da versão atual, mas **continua no histórico Git até ser removido de forma coordenada**. O titular deve revogar ou rodar a chave no serviço e atualizar qualquer deployment que a utilize. Não coloques credenciais em README, commits ou variáveis `NEXT_PUBLIC_*`.

## Limitações

Este projeto não integra atualmente AppyPay, Google Forms ou envio de emails. O código do formulário legado permanece no projeto para futura revisão, mas a página abre apenas no estado de suspensão e a submissão está bloqueada. Não há fluxo de pagamento utilizável nem resultados comerciais medidos.
