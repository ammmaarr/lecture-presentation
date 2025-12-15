# Customization Guide

## How to Customize Your Presentation

### 1. Add Your Personal Information

Replace the placeholders in the following slides with your actual information:

- **TitleSlide.tsx**: Add your name, company, course name, and date
- **AboutSpeakerSlide.tsx**: Add your experience, what you do, why you teach, and your photo
- **ThankYouSlide.tsx**: Add your email, GitHub, and LinkedIn

### 2. Add Screenshots and Images

Look for placeholders like `[ADD SCREENSHOT...]` in these slides:

- **AboutSpeakerSlide.tsx**: Your professional photo
- **FrontendDeveloperSlide.tsx**: Frontend work examples
- **BackendDeveloperSlide.tsx**: Backend architecture diagrams
- **RequirementsDesignSlide.tsx**: Design mockups/wireframes
- **DevEnvironmentSlide.tsx**: Your dev setup
- **FrontendImplementationSlide.tsx**: Code snippets
- **BackendAPISlide.tsx**: API examples
- **DeploymentSlide.tsx**: Deployment pipeline
- **DemoCodeSlide.tsx**: Starter code examples

### 3. Customize Colors

Each slide has a unique gradient. To change them, modify the `gradient` prop in each slide component:

```tsx
<SlideContainer gradient="from-indigo-950 via-purple-900 to-pink-900">
```

Choose from Tailwind's color palette: slate, gray, zinc, blue, indigo, violet, purple, fuchsia, pink, rose, red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, etc.

### 4. Add or Remove Slides

To add a new slide:
1. Create a new component in `src/slides/YourSlide.tsx`
2. Use the reusable components from `src/components/`
3. Import it in `src/App.tsx`
4. Add it to the slide list
5. Update `totalSlides` count in App.tsx

To remove a slide:
1. Remove the import from `src/App.tsx`
2. Remove it from the slide list
3. Update `totalSlides` count in App.tsx

### 5. Reusable Components

Use these components to maintain consistency:

- **SlideContainer**: Wrapper for each slide with gradient
- **AnimatedTitle**: Large animated heading
- **AnimatedCard**: Card with fade-in animation
- **GlassCard**: Glassmorphism card effect
- **IconBadge**: Icon in gradient badge
- **BulletList**: Animated bullet point list

### 6. Navigation

The presentation supports:
- **Mouse wheel**: Scroll up/down to navigate
- **Arrow keys**: Up/Down or PageUp/PageDown
- **Navigation buttons**: Fixed bottom-right corner
- **Slide counter**: Fixed bottom-left corner

### 7. Animations

All slides use Framer Motion for smooth animations. To adjust:
- Change `delay` prop for staggered animations
- Modify `transition` duration in components
- Customize `initial` and `whileInView` states

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AnimatedCard.tsx
│   ├── AnimatedTitle.tsx
│   ├── BulletList.tsx
│   ├── GlassCard.tsx
│   ├── IconBadge.tsx
│   └── SlideContainer.tsx
├── slides/             # Individual slide components (31 total)
│   ├── TitleSlide.tsx
│   ├── AgendaSlide.tsx
│   ├── AboutSpeakerSlide.tsx
│   └── ... (28 more)
├── App.tsx            # Main app with navigation logic
└── index.css          # Global styles & scroll behavior
```

## Tips

- Keep content concise for better visual impact
- Use high-quality images (compress them for web)
- Test on different screen sizes
- Practice navigation before presenting
- Consider adding your portfolio screenshots to make it personal

## Running the Presentation

```bash
npm run dev     # Development mode
npm run build   # Production build
npm run preview # Preview production build
```

Visit http://localhost:5174 to view your presentation.

Enjoy your presentation! 🚀

