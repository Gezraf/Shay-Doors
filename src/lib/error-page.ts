export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="he" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <title>העמוד לא נטען — שי דלתות יוקרה</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body {
        font: 16px/1.6 system-ui, -apple-system, "Heebo", sans-serif;
        background: #060a12;
        color: #f8fafc;
        display: grid;
        place-items: center;
        min-height: 100vh;
        margin: 0;
        padding: 1.5rem;
      }
      .card {
        max-width: 28rem;
        width: 100%;
        text-align: center;
        padding: 2.25rem;
        background: rgba(11, 18, 32, 0.85);
        border: 1px solid rgba(56, 189, 248, 0.22);
        border-radius: 1.25rem;
      }
      h1 { font-size: 1.5rem; margin: 0 0 0.75rem; }
      p { color: #94a3b8; margin: 0 0 1.75rem; }
      .actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }
      a, button {
        padding: 0.7rem 1.4rem;
        border-radius: 0.75rem;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
        text-decoration: none;
        border: 1px solid transparent;
      }
      .primary {
        background: linear-gradient(135deg, #2563eb 0%, #0284c7 100%);
        color: #fff;
      }
      .secondary {
        background: rgba(255, 255, 255, 0.06);
        color: #e2e8f0;
        border-color: rgba(255, 255, 255, 0.16);
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>העמוד לא נטען</h1>
      <p>משהו השתבש בטעינת העמוד. אפשר לנסות לרענן או לחזור לדף הבית.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">נסו שוב</button>
        <a class="secondary" href="/">חזרה לדף הבית</a>
      </div>
    </div>
  </body>
</html>`;
}
