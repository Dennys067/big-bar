-- Limpa os dados de exemplo do Big Bar. Mantém o cardápio, os horários, a referência, a cidade e o Instagram.
-- Apaga: shows, rua, WhatsApp, aviso, mesas, vendas, caixa, equipe do PDV, financeiro, dias fechados e cancelamentos.
-- NÃO mexe nos logins (equipe_acesso). Não tem volta.
begin;
update public.site_painel set dados = jsonb_set(dados || '{"shows":[]}'::jsonb, '{info}', (dados->'info') || '{"rua":"","whatsapp":"","aviso":"","avisoLigado":false}'::jsonb);
update public.site        set dados = jsonb_set(dados || '{"shows":[]}'::jsonb, '{info}', (dados->'info') || '{"rua":"","whatsapp":"","aviso":"","avisoLigado":false}'::jsonb);
update public.fin set dados = jsonb_build_object('v',1,'dias','[]'::jsonb,'pagar','[]'::jsonb,'taxas',coalesce(dados->'taxas','{"dinheiro":0,"pix":0,"debito":1.5,"credito":3.5}'::jsonb),'ini','{"caixa":0,"banco":0}'::jsonb,'diarias','{}'::jsonb,'estoque','[]'::jsonb,'importados','[]'::jsonb);
update public.pdv_geral set dados = '{"v":1,"equipe":[],"historico":[],"cancelados":[]}'::jsonb;
delete from public.pdv_caixa;
delete from public.pdv_mesas;
delete from public.dias_fechados;
delete from public.cancelamentos;
commit;
select (select count(*) from public.pdv_mesas) mesas, (select count(*) from public.dias_fechados) dias,
  (select jsonb_array_length(dados->'shows') from public.site) shows, (select jsonb_array_length(dados->'pagar') from public.fin) contas;
