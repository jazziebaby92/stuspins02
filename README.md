# StuSpins Slots 🎰

A Vegas-style slot machine web app that always wins! Built with Next.js 14 and Tailwind CSS.

## Quick Start

### Prerequisites
- Node.js 18+ installed ([download here](https://nodejs.org/))
- Git installed ([download here](https://git-scm.com/))

### 1. Install Dependencies

```bash
cd stuspins-slots
npm install
```

### 2. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**That's it!** The app is now running locally. Any changes you make will auto-refresh.

---

## Customizing Assets

### Adding Custom Sound Effects

Replace the placeholder files in `/public/slot-assets/sounds/`:

| File | Purpose |
|------|---------|
| `spin.mp3` | Plays during reel spinning |
| `win.mp3` | Plays when the win is triggered |

**Tips:**
- Keep files short (1-3 seconds)
- MP3 format recommended for browser compatibility
- Free sound effects: [freesound.org](https://freesound.org), [mixkit.co](https://mixkit.co/free-sound-effects/)

### Adding Your Logo

Replace the placeholder file at `/public/slot-assets/logo.png`:

| File | Purpose |
|------|---------|
| `logo.png` | Main header logo (replaces "StuSpins" text) |

**Recommended specs:**
- Format: PNG with transparency
- Size: 600x160px (or similar rectangular aspect ratio)
- The image will auto-scale responsively

### Adding Slot Symbol Images (REQUIRED)

Replace the placeholder files in `/public/slot-assets/symbols/`:

| File | Purpose |
|------|---------|
| `seven.png` | **The winning symbol** - appears on all 3 reels when you win |
| `cherry.png` | Filler symbol (shown during spin) |
| `diamond.png` | Filler symbol (shown during spin) |
| `bell.png` | Filler symbol (shown during spin) |
| `star.png` | Filler symbol (shown during spin) |
| `lemon.png` | Filler symbol (shown during spin) |
| `grape.png` | Filler symbol (shown during spin) |

**Recommended specs:**
- Format: PNG with transparency
- Size: 200x200px (square)
- Style: Glossy/Vegas style with good contrast
- All symbols should have consistent styling

**Note:** The app won't display properly until you add these images!

---

## Deploying to Vercel

### Option 1: Via GitHub (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/stuspins-slots.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy" (no configuration needed!)

3. **Auto-updates:** Every push to `main` will auto-deploy.

### Option 2: Direct Deploy via Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts - it will deploy instantly.

---

## Adding Analytics (Future)

### Google Analytics

Add to `app/layout.tsx` inside the `<head>`:

```tsx
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'GA_MEASUREMENT_ID');
    `,
  }}
/>
```

### Hotjar

Add to `app/layout.tsx` inside the `<head>`:

```tsx
<script
  dangerouslySetInnerHTML={{
    __html: `
      (function(h,o,t,j,a,r){
        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
        h._hjSettings={hjid:YOUR_HOTJAR_ID,hjsv:6};
        a=o.getElementsByTagName('head')[0];
        r=o.createElement('script');r.async=1;
        r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
        a.appendChild(r);
      })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
    `,
  }}
/>
```

---

## Project Structure

```
stuspins-slots/
├── app/
│   ├── layout.tsx      # Root layout, fonts, metadata
│   ├── page.tsx        # Main slot machine page
│   └── globals.css     # Styles & animations
├── components/
│   ├── SlotMachine.tsx # Main game logic
│   ├── Reel.tsx        # Spinning reel component
│   ├── SpinButton.tsx  # The spin button
│   ├── WinModal.tsx    # Victory popup
│   └── Confetti.tsx    # Win celebration effect
├── public/
│   └── slot-assets/
│       ├── sounds/     # spin.mp3, win.mp3
│       └── symbols/    # (optional) custom PNGs
└── README.md
```

---

## Customization

### Change Winning Symbol

In `components/SlotMachine.tsx`, modify:

```tsx
const WINNING_SYMBOL = "7️⃣"; // Change to any symbol
```

### Change Available Symbols

```tsx
const SYMBOLS = ["🍒", "💎", "7️⃣", "🔔", "⭐", "🍋", "🍇"];
```

### Change Redirect URLs

In `components/SlotMachine.tsx`, find `handleModalChoice`:

```tsx
if (accepted) {
  window.location.href = "https://discord.gg/q4NdPyVKxp"; // Change this
} else {
  window.location.href = "https://www.google.com"; // Change this
}
```

### Adjust Timing

```tsx
const SPIN_DURATION = 2000; // Total spin time (ms)
const REEL_DELAY = 300;     // Delay between reels stopping
const WIN_DELAY = 1500;     // Delay before modal appears
```

---

## Browser Support

- ✅ Chrome (desktop & mobile)
- ✅ Safari (desktop & iOS)
- ✅ Firefox
- ✅ Edge
- ✅ Samsung Internet

---

## License

MIT - Feel free to use and modify!

---

## Need Help?

Join the Discord: [https://discord.gg/q4NdPyVKxp](https://discord.gg/q4NdPyVKxp)
