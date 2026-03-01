# Image Setup Guide

## How Images Work in This Project

This project is configured to work with your hosting setup where images are uploaded **alongside index.html** in the same directory.

## Directory Structure (After Build & Upload)

```
your-server/
├── index.html
├── platinum.webp
├── interior-pathfinder.png
├── RockCreek.jpg
├── sv.webp
├── sl.webp
└── assets/
    ├── index-[hash].js
    └── index-[hash].css
```

## How to Reference Images in Code

Always use relative paths starting with `./`:

```jsx
// ✅ CORRECT - Works with your server structure
<img src="./platinum.webp" alt="Pathfinder" />
<img src="./interior-pathfinder.png" alt="Interior" />
<img src="./RockCreek.jpg" alt="Rock Creek" />

// ❌ WRONG - These won't work on your server
<img src="/images/platinum.webp" alt="Pathfinder" />
<img src="/platinum.webp" alt="Pathfinder" />
```

## Development Workflow

### Step 1: Place Images in Public Folder
During development, put your images in the `public` folder:

```
project/
├── public/
│   ├── platinum.webp
│   ├── interior-pathfinder.png
│   ├── RockCreek.jpg
│   ├── sv.webp
│   └── sl.webp
```

### Step 2: Reference Images in Components
Use the relative `./` path:

```jsx
<img src="./platinum.webp" alt="Pathfinder" />
```

### Step 3: Build the Project
```bash
npm run build
```

### Step 4: Upload to Server
Upload everything from the `dist` folder to your server directory.

The Vite config is set up to keep images at the root level, so they'll work immediately!

## When Requesting a Landing Page

Provide image names like this:

```
"Build a landing page with these images (they'll be uploaded to root):
- platinum.webp (hero image)
- interior-pathfinder.png (interior section)
- RockCreek.jpg (features section)
- sv.webp (trim comparison)
- sl.webp (trim comparison)"
```

## No More Manual Fixes Required

With this setup, you should no longer need to manually fix image paths after building. The paths will work correctly from development through deployment.
