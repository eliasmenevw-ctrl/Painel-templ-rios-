/**
 * Cloudflare Pages Functions Middleware — /ferramentas/*
 *
 * Estrutura preparada para os segredos configurados no Cloudflare Pages:
 *   - ADM_PASSWORD
 *   - ADM_SESSION_SECRET
 *
 * Nenhuma senha é armazenada no código-fonte.
 * O acesso permanece bloqueado até o envio dos arquivos definitivos e da
 * autenticação administrativa via GitHub.
 */

const LOCKED_HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Central de Ferramentas ADM | Templários</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background-color: #101011;
      color: #E9E1D3;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .panel {
      width: 100%;
      max-width: 460px;
      padding: 32px 24px;
      background-color: #151517;
      border: 1px solid rgba(132, 43, 37, 0.75);
      border-radius: 4px;
      text-align: center;
    }
    .kicker {
      margin: 0 0 8px 0;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: #B8544B;
    }
    h1 {
      margin: 0 0 12px 0;
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: #E9E1D3;
    }
    p {
      margin: 0 0 24px 0;
      font-size: 14px;
      line-height: 1.6;
      color: rgba(233, 225, 211, 0.75);
    }
    .btn {
      display: inline-block;
      padding: 10px 20px;
      background-color: #842B25;
      border: 1px solid #842B25;
      border-radius: 4px;
      color: #E9E1D3;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <main class="panel">
    <p class="kicker">Acesso Restrito</p>
    <h1>Central de Ferramentas ADM</h1>
    <p>
      Área bloqueada. O acesso permanecerá indisponível até a instalação dos
      arquivos definitivos e da autenticação administrativa.
    </p>
    <a class="btn" href="/">Voltar ao Portal</a>
  </main>
</body>
</html>`;

export async function onRequest(context) {
  const env = context.env || {};
  const hasAdmPassword =
    typeof env.ADM_PASSWORD === 'string' && env.ADM_PASSWORD.length > 0;
  const hasSessionSecret =
    typeof env.ADM_SESSION_SECRET === 'string' &&
    env.ADM_SESSION_SECRET.length > 0;

  // Área mantida bloqueada até a instalação definitiva.
  void hasAdmPassword;
  void hasSessionSecret;

  const accept = context.request.headers.get('Accept') || '';
  const url = new URL(context.request.url);
  const isDocumentRequest =
    accept.includes('text/html') ||
    url.pathname === '/ferramentas' ||
    url.pathname === '/ferramentas/' ||
    url.pathname === '/ferramentas/index.html';

  const securityHeaders = {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Robots-Tag': 'noindex, nofollow',
  };

  if (isDocumentRequest) {
    return new Response(LOCKED_HTML, {
      status: 403,
      headers: {
        ...securityHeaders,
        'Content-Type': 'text/html; charset=UTF-8',
      },
    });
  }

  return new Response(
    JSON.stringify({
      ok: false,
      locked: true,
      message: 'Acesso bloqueado até a instalação dos arquivos definitivos.',
    }),
    {
      status: 403,
      headers: {
        ...securityHeaders,
        'Content-Type': 'application/json; charset=UTF-8',
      },
    }
  );
}
