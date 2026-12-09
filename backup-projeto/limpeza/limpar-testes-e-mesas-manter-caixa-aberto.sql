-- Big Bar · limpa os testes e mantém SÓ a abertura do caixa de hoje (09/12)
-- Rode no Supabase: SQL Editor > New query > cole tudo > Run.
-- Apaga: TODAS AS MESAS/COMANDAS ABERTAS, vendas e sangrias/suprimentos do caixa de hoje, contas reabertas, contagem da gaveta,
--        histórico de fechamentos, itens cancelados, ranking de mais pedidos, dias fechados,
--        os dias importados no financeiro.
-- Mantém: caixa aberto (hora, quem abriu, troco inicial), equipe, cardápio,
--         site, logins, contas a pagar, estoque, taxas e saldo inicial do financeiro.
-- Não tem volta.
begin;
update public.pdv_caixa set dados = jsonb_build_object(
  'data', dados->'data', 'aberto', dados->'aberto', 'abertoEm', dados->'abertoEm', 'abertoPor', dados->'abertoPor',
  'troco', dados->'troco', 'ger', (extract(epoch from now())*1000)::bigint, 'vendas','[]'::jsonb, 'movs','[]'::jsonb), em = now();
update public.pdv_geral set dados = dados || jsonb_build_object('historico','[]'::jsonb,'cancelados','[]'::jsonb,'vendidos','{}'::jsonb,
  'cancGer',(extract(epoch from now())*1000)::bigint), em = now();
update public.fin set dados = dados || jsonb_build_object('dias','[]'::jsonb,'importados','[]'::jsonb), em = now();
delete from public.dias_fechados;
delete from public.cancelamentos;
delete from public.pdv_mesas;
commit;
select dados->>'abertoEm' aberto_em, dados->>'abertoPor' aberto_por, (dados->>'troco')::int/100.0 troco,
  jsonb_array_length(dados->'vendas') vendas, (select count(*) from public.pdv_mesas) mesas_abertas,
  (select count(*) from public.dias_fechados) dias_fechados
from public.pdv_caixa;
