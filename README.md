# Terminal Portfolio - Exact Clone of gateremark.me

A modern, interactive terminal-style portfolio built with Next.js, React, and Three.js.

## Features

✅ **Draggable 3D ID Card** - Click and drag the card anywhere, releases with elastic snap-back
✅ **Terminal Interface** - Type commands to navigate (no clicking!)
✅ **Command History** - Use arrow keys (↑↓) to navigate history
✅ **Real-time Clock** - Live time display
✅ **Responsive Design** - Works on all devices
✅ **Modern Stack** - Next.js 14, React 18, Three.js

## Installation

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Available Commands

Type these commands in the terminal:

- `help` - Show all commands
- `about` - Learn about Mark Gatere
- `projects` - View projects
- `skills` - Technical skills
- `experience` - Work experience
- `contact` - Contact information
- `education` - Educational background
- `certifications` - Certifications & achievements
- `leadership` - Community involvement
- `sudo` - Easter egg 😉
- `clear` - Clear terminal

## How to Use

1. **Drag the ID Card**: Click and hold the card, drag it around, release to see elastic snap-back
2. **Type Commands**: Click in the terminal and type commands
3. **Press Enter**: Execute the command
4. **Arrow Keys**: Navigate command history (↑↓)

## Customization

Update your information in:
- `app/components/commands.js` - All command outputs
- `app/page.js` - Name and title
- `app/components/IDCard.js` - Profile image

## Tech Stack

- **Next.js 14** - React framework
- **React 18** - UI library
- **@react-three/fiber** - Three.js React renderer
- **@react-three/drei** - Three.js helpers
- **Framer Motion** - Animations

## Build for Production

```bash
npm run build
npm start
```

## Deploy

Deploy to Vercel, Netlify, or any hosting service that supports Next.js.

---

**Exact clone of gateremark.me with modern React architecture!** 🚀