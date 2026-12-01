# Ligar o e-mail do bar no Supabase (para o código de confirmação chegar)

## 1. No Gmail do bar (uma vez)
1. Entre na conta Google do bar → **Gerenciar sua Conta Google → Segurança**.
2. Ligue a **Verificação em duas etapas** (se ainda não estiver ligada).
3. Procure **Senhas de app** (myaccount.google.com/apppasswords), crie uma com o nome "Supabase" e copie a senha de 16 letras.

## 2. No Supabase: remetente (SMTP)
Authentication → **Emails** → aba **SMTP Settings** → ligue **Enable Custom SMTP**:
- Sender email: o Gmail do bar
- Sender name: Big Bar e Prosa
- Host: `smtp.gmail.com`
- Port: `465`
- Username: o Gmail do bar
- Password: a senha de app de 16 letras
Salve.

## 3. No Supabase: texto do e-mail com o código
Authentication → **Emails** → aba **Templates** → **Magic Link**:
- Subject: `Seu código do painel do Big: {{ .Token }}`
- Body (troque tudo por):
```html
<h2>Painel do Big Bar e Prosa</h2>
<p>Seu código para confirmar o e-mail é:</p>
<p style="font-size:28px;font-weight:bold;letter-spacing:6px">{{ .Token }}</p>
<p>Digite esse código na tela do cadastro. Se não foi você, ignore este e-mail.</p>
```
Salve.

## 4. Avise o Claude
Depois disso o Claude roda o teste, publica a tela do código e você roda o `cadastro-email.sql` no SQL Editor.
