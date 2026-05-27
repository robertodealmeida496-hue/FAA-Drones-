# FAA DRONES — Simulador 3D PWA

> 🎖️ **Dedicatória:** Soldado 101050392, **Roberto De Almeida Mateca Cala** — Com profunda gratidão e respeito.

---

## 🚀 Deploy no Vercel (Automático)

### Método 1 — Um clique (recomendado)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SEU_USER/faa-drones-pwa)

### Método 2 — CLI
```bash
npm i -g vercel
vercel --prod
```

### Método 3 — GitHub → Vercel Auto-Deploy
1. Push este repositório para o GitHub
2. Aceda a [vercel.com](https://vercel.com) → **Add New Project**
3. Importe o repositório GitHub
4. Clique **Deploy** — zero configuração necessária!

---

## 📲 Instalação como PWA

Após o deploy:
- **Android/Chrome:** Abre o site → menu ⋮ → "Adicionar à tela inicial"
- **iOS/Safari:** Compartilhar → "Adicionar à tela de início"
- **Desktop/Chrome:** Ícone de instalar na barra de endereço

---

## 📁 Estrutura

```
faa-drones-pwa/
├── index.html              ← App completa (HTML + CSS + Three.js)
├── manifest.json           ← PWA manifest com todos os ícones
├── sw.js                   ← Service Worker (cache offline)
├── vercel.json             ← Config Vercel (headers, cache)
├── favicon.ico             ← Favicon 32x32
├── apple-touch-icon.png    ← Ícone iOS 180x180
├── icons/
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png    ← iPad
│   ├── icon-192x192.png    ← Android (maskable)
│   ├── icon-384x384.png
│   └── icon-512x512.png    ← Splash screen (maskable)
└── .github/
    └── workflows/
        └── deploy.yml      ← Auto-deploy GitHub → Vercel
```

---

## ⚙️ Funcionalidades

- 🔧 Construtor de drones estilo Frankenstein
- 🎨 Visualizador 3D em tempo real (Three.js)
- ⚡ Simulação & Stress-Test com métricas reais
- 📦 Biblioteca com 6 presets de drones
- 💾 Exportação de projeto em JSON
- 📲 100% PWA — instala como app nativa

---

*FAA DRONES — Forças Armadas de Angola · Simulador Tecnológico*
