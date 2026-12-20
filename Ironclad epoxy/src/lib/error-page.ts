export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en-CA">
  <head>
    <meta charset="utf-8" />
    <title>This page did not load | Ironclad Epoxy</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <style>
      body { font: 17px/1.6 "Hanken Grotesk", system-ui, -apple-system, sans-serif; background: #e9ebec; color: #131c25; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 30rem; width: 100%; text-align: center; padding: 2.5rem 2rem; background: #fff; border-top: 8px solid #c4400c; }
      h1 { font: 800 2.25rem/1.05 "Arial Narrow", Arial, sans-serif; text-transform: none; margin: 0 0 0.75rem; }
      p { color: #46535f; margin: 0 0 1.75rem; }
      .actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.8rem 1.5rem; border-radius: 3px; font: 700 1rem inherit; font-family: inherit; cursor: pointer; text-decoration: none; border: 2px solid #131c25; }
      .primary { background: #c4400c; border-color: #c4400c; color: #fff; }
      .secondary { background: transparent; color: #131c25; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page did not load</h1>
      <p>Something went wrong on our side. Try again, or head back to the home page.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
