# UX Decisions for SideQuests.io

## Design Philosophy
SideQuests.io is built with a **mobile-first, QR-first** approach. Every design decision prioritizes the mobile experience, assuming users will primarily interact with the app while exploring their city.

## Mobile-First Constraints

### Viewport
- **Baseline**: 375px width (iPhone SE, smallest modern device)
- **Max width**: 448px (md breakpoint) to maintain readability on larger screens
- **Height**: Using `100dvh` (dynamic viewport height) for better mobile browser support

### Typography
- **Font**: Inter (Google Fonts) for clean, modern readability
- **Scale**: Base 16px, with larger sizes for headings
- **Line height**: Relaxed for mobile reading comfort

## Color Palette

### Brand Colors
- **Privacy Purple**: `#7c3aed` - Primary brand color, represents privacy and mystery
- **Quest Gold**: `#fbbf24` - Accent color for rewards, achievements, and active states
- **Accent Cyan**: `#06b6d4` - Secondary accent for interactive elements
- **Accent Pink**: `#ec4899` - Tertiary accent for special highlights

### Neutrals
- **Background**: `#0f172a` (slate-900) - Dark base for reduced eye strain
- **Surface**: `#1e293b` (slate-800) - Card backgrounds
- **Foreground**: `#f8fafc` (slate-50) - Primary text
- **Muted**: `#94a3b8` (slate-400) - Secondary text

### Semantic
- **Success**: `#10b981` (emerald-500)
- **Error**: `#ef4444` (red-500)
- **Warning**: `#f59e0b` (amber-500)

## Tap Targets

All interactive elements meet or exceed **44px minimum tap target** size (iOS Human Interface Guidelines):
- Buttons: `min-h-[44px]` (medium), `min-h-[52px]` (large)
- Navigation items: Full height of 64px nav bar
- Cards: Entire card is tappable when linked

## Layout Decisions

### MobileContainer
- Constrains content to `max-w-md` (448px) on larger screens
- Full width on mobile devices
- Centers content horizontally for tablet/desktop viewing

### Navigation
- **Fixed bottom navigation** for thumb-friendly access
- 64px height with safe area padding (`pb-safe`)
- Active state uses Quest Gold color
- Icons + labels for clarity

### Header
- Sticky top positioning for context retention
- Back button on left (standard mobile pattern)
- Optional action slot on right
- 56px height for comfortable tap targets

## Accessibility

### Semantic HTML
- Proper heading hierarchy (h1 → h2 → h3)
- `<nav>`, `<main>`, `<header>`, `<footer>` landmarks
- Descriptive link text and button labels

### Focus States
- Visible focus rings on interactive elements
- Keyboard navigation support
- Screen reader friendly labels

### Color Contrast
- All text meets WCAG AA standards
- Interactive elements have clear hover/active states

## Performance Optimizations

### Font Loading
- `display: swap` for Inter font to prevent FOIT (Flash of Invisible Text)
- Preconnect to Google Fonts in production

### Images
- Lazy loading for quest images
- Optimized with Next.js Image component
- Placeholder states for loading

### Animations
- Subtle `active:scale-95` for tactile feedback
- Minimal motion for accessibility
- Hardware-accelerated transforms

## Copy Tone

### Voice
- **Playful but not cringe**: "Discover the hidden side of your city" vs. "Epic adventure awaits!"
- **Clear and concise**: Short sentences, scannable content
- **No blockchain/crypto language**: "Points" not "tokens", "Quests" not "NFTs"

### Examples
- ✅ "Real-world quests. Privacy-first social discovery."
- ✅ "Scan a quest to begin."
- ❌ "Embark on your legendary journey!"
- ❌ "Mint your achievement NFT!"

## Future Considerations

### Progressive Web App (PWA)
- Manifest already configured
- Service worker for offline support (future)
- Add to home screen prompt

### Geolocation
- Request permission only when needed
- Clear explanation of why location is needed
- Fallback for denied permissions

### Animations
- Consider reduced motion preferences
- Skeleton loaders for better perceived performance
- Optimistic UI updates for form submissions

## Component Patterns

### Cards
- Glassmorphism effect: `bg-white/5 backdrop-blur-md`
- Subtle borders: `border-white/10`
- Rounded corners: `rounded-2xl` for modern feel

### Buttons
- Rounded full for pill shape
- Shadow on primary/secondary for depth
- Active scale feedback for tactile response

### Forms (Future)
- Large input fields (min 44px height)
- Clear labels above inputs
- Inline validation messages
- Submit buttons at bottom, always visible

## Testing Checklist

- [ ] Test on iPhone SE (375px)
- [ ] Test on iPhone 14 Pro (393px)
- [ ] Test on Pixel 5 (393px)
- [ ] Verify no horizontal scroll at 375px
- [ ] Check tap targets with finger (not cursor)
- [ ] Test navigation while walking (real-world scenario)
- [ ] Verify readability in bright sunlight (contrast)
- [ ] Test with VoiceOver/TalkBack
