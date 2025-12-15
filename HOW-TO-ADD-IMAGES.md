# How to Add Images to Your Slides

## Method 1: Using the Public Folder (Recommended)

1. Add your image to the `/public` folder:
   ```
   public/
   ├── my-photo.jpg
   ├── frontend-project.png
   └── architecture-diagram.svg
   ```

2. Reference it in your slide component:
   ```tsx
   <img 
     src="/my-photo.jpg" 
     alt="Description"
     className="rounded-3xl w-full h-full object-cover"
   />
   ```

## Method 2: Using the Assets Folder

1. Add your image to `src/assets/`:
   ```
   src/assets/
   ├── my-photo.jpg
   └── project-screenshot.png
   ```

2. Import and use it:
   ```tsx
   import myPhoto from '../assets/my-photo.jpg';
   
   <img 
     src={myPhoto} 
     alt="Description"
     className="rounded-3xl w-full h-full object-cover"
   />
   ```

## Example: Adding Your Photo to AboutSpeakerSlide

### Step 1: Add your photo
Put `my-photo.jpg` in the `/public` folder

### Step 2: Update AboutSpeakerSlide.tsx

Find this section:
```tsx
<div className="aspect-square rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-white/20 flex items-center justify-center">
  <p className="text-white/60 text-2xl text-center px-8">
    [ADD YOUR PHOTO HERE]
  </p>
</div>
```

Replace with:
```tsx
<div className="aspect-square rounded-3xl overflow-hidden border-2 border-white/20">
  <img 
    src="/my-photo.jpg" 
    alt="Your Name"
    className="w-full h-full object-cover"
  />
</div>
```

## Example: Adding a Screenshot to FrontendDeveloperSlide

Find this section:
```tsx
<div className="bg-gradient-to-br from-pink-500/10 to-rose-500/10 backdrop-blur-xl rounded-3xl p-10 border-2 border-pink-500/30 flex items-center justify-center">
  <p className="text-white/60 text-2xl text-center">
    [ADD SCREENSHOT OF YOUR FRONTEND WORK]
  </p>
</div>
```

Replace with:
```tsx
<div className="bg-gradient-to-br from-pink-500/10 to-rose-500/10 backdrop-blur-xl rounded-3xl p-4 border-2 border-pink-500/30 overflow-hidden">
  <img 
    src="/frontend-project.png" 
    alt="My Frontend Project"
    className="w-full h-full object-contain rounded-2xl"
  />
</div>
```

## Example: Adding Multiple Images in a Grid

```tsx
<div className="grid grid-cols-2 gap-4">
  <img 
    src="/project1.jpg" 
    alt="Project 1"
    className="rounded-2xl w-full h-64 object-cover"
  />
  <img 
    src="/project2.jpg" 
    alt="Project 2"
    className="rounded-2xl w-full h-64 object-cover"
  />
</div>
```

## Tips for Images

1. **Optimize file sizes**: Use tools like TinyPNG or Squoosh
2. **Recommended formats**: WebP (best), PNG, JPG
3. **Max dimensions**: 1920x1080 for full-screen images
4. **Aspect ratios**: 
   - Profile photos: Square (1:1)
   - Screenshots: 16:9 or native aspect ratio
   - Diagrams: SVG when possible

## Object-fit Classes

- `object-cover`: Fills container, may crop
- `object-contain`: Fits entirely, may have empty space
- `object-fill`: Stretches to fill (distorts)
- `object-scale-down`: Shrinks if needed

## Styling Classes

Common Tailwind classes for images:
```
rounded-2xl      - Medium rounded corners
rounded-3xl      - Large rounded corners
shadow-xl        - Large shadow
border-2         - 2px border
border-white/20  - Semi-transparent white border
w-full           - Full width
h-full           - Full height
```

## Background Images

For background images, use this pattern:
```tsx
<div 
  className="h-screen bg-cover bg-center"
  style={{ backgroundImage: "url('/background.jpg')" }}
>
  {/* Your content */}
</div>
```

Or with overlay:
```tsx
<div className="relative h-screen">
  <img 
    src="/background.jpg" 
    alt="Background"
    className="absolute inset-0 w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-black/50" />
  <div className="relative z-10">
    {/* Your content */}
  </div>
</div>
```

---

Happy customizing! 🎨

