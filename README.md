# Site MBF Baterias — A energia que move

Site estático (HTML, CSS e JavaScript puros). Não precisa instalar nada nem rodar build.

## Estrutura

```
index.html          Página do site (todos os textos estão aqui)
assets/styles.css   Cores, fontes e layout
assets/main.js      Configuração (WhatsApp, telefone, logo Moura) e botões
assets/img/         Coloque aqui o logo da Moura e as fotos reais
favicon.svg         Ícone da aba do navegador
og-image.png        Imagem que aparece ao compartilhar o link no WhatsApp/redes
vercel.json         Configuração da Vercel
robots.txt          Libera o site para o Google
```

## Antes de publicar (edite `assets/main.js`, bloco CONFIG)

1. **WhatsApp**: já configurado com `whatsapp: "5522981359635"` (só dígitos, com 55 + DDD). Troque aqui se mudar.
2. **Telefone escrito**: já configurado com `telefone: "(22) 98135-9635"`.
3. **Logo Moura**: salve o arquivo oficial em `assets/img/moura-logo.png` (ou .svg) e preencha
   `logoMoura: "assets/img/moura-logo.png"`. Os três selos "Revendedor Moura" passam a mostrar o logo.

Textos para validar com a MBF estão no `index.html`: "Revendedor Moura", "garantia de fábrica",
aplicações especiais (náutica, nobreak), endereço e horário, Instagram e Facebook (hoje "em breve").

## Pedir bateria com localização

Os botões "Pedir bateria agora" e o botão flutuante do WhatsApp abrem uma janela onde o cliente
escolhe o tipo de veículo (opcional) e toca em **Enviar minha localização**. O navegador pede
permissão e o site coloca um link do Google Maps na mensagem do WhatsApp. Se o cliente recusar,
ele pode continuar sem localização e enviar pelo próprio WhatsApp. A localização só funciona com
o site em HTTPS (a Vercel já entrega assim). Nada é salvo: o link vai só na mensagem.

## Ver no computador

Abra o `index.html` com dois cliques no navegador.

## Publicar na Vercel

### Opção 1: pelo GitHub (recomendado, cada alteração publica sozinha)
1. Crie um repositório no GitHub (ex.: `mbf-baterias-site`) e envie esta pasta inteira.
2. Entre em https://vercel.com, clique em **Add New → Project** e importe o repositório.
3. Em **Framework Preset** escolha **Other**. Deixe Build Command e Output Directory vazios.
4. Clique em **Deploy**. Em cerca de 1 minuto o site fica no ar em `nome-do-projeto.vercel.app`.

### Opção 2: pelo terminal (Vercel CLI)
```bash
npm i -g vercel
cd mbf-baterias-site
vercel          # primeira vez: cria o projeto (prévia)
vercel --prod   # publica em produção
```

## Domínio próprio (ex.: mbfbaterias.com.br)
1. Registre o domínio no https://registro.br.
2. Na Vercel: **Project → Settings → Domains → Add** e digite o domínio.
3. A Vercel mostra os registros DNS (A e CNAME). Cadastre-os no Registro.br, em **DNS**.
4. Depois que o domínio estiver ativo, troque em `index.html` a linha
   `<meta property="og:image" content="og-image.png">` pelo endereço completo,
   ex.: `https://mbfbaterias.com.br/og-image.png`, para a prévia do link aparecer no WhatsApp.
