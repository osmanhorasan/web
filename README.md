# web — Playground

`@horasan/webmodules` editör motorunun React/Vite playground kabuğu.

## Çalıştırma

```bash
# Önce motoru derleyin
cd ../webmodules && npm run build

cd ../web
npm install
npm run dev
```

Açılan uygulama FakeStore API ile ürün listesi demosu yükler (`playground-project.ts` + `App.tsx`).

## Notlar

- Bağımlılık: `@horasan/webmodules` → `file:../webmodules`
- Vite `optimizeDeps.exclude` ile dist değişikliklerini izler
- Opsiyonel registry / persistence: `cd ../webmodules && npm run serve` → `http://localhost:3920`
- Deploy (statik): `npm run build` → `dist/` (GitHub Pages / Cloudflare Pages)

## Headless örnek

```ts
new Editor({ container: "#wm", ui: false, project });
```
