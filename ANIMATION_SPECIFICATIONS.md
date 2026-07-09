# Animation Specifications & Easing Reference

## Global Animation Principles

### Easing Curves Used

#### 1. **Spring-Like Easing** (Primary)
```
[0.34, 1.56, 0.64, 1]
```
- Used for: Card entrance, statistics cards
- Feel: Smooth, bouncy, natural
- Duration: 0.6s
- Example: Cards appear with slight overshoot

#### 2. **Ease Out** (Interactive)
```
"easeOut"
```
- Used for: Hover effects, hover scale/lift
- Feel: Quick initial movement, smooth ending
- Duration: 0.2-0.3s
- Example: Card lifting on hover

#### 3. **Back Out** (Logo/Brand)
```
"backOut"
```
- Used for: Logo entrance
- Feel: Playful scale-in with slight overshoot
- Duration: 0.4s
- Example: Logo bounces into view

#### 4. **Spring Physics** (Active Indicator)
```
type: "spring"
stiffness: 300
damping: 30
```
- Used for: Active menu indicator
- Feel: Bouncy but controlled
- Responds to clicks smoothly

#### 5. **Linear** (Loading)
```
"linear"
```
- Used for: Shimmer/loading animations
- Feel: Consistent, predictable
- Duration: 1.5s

## Component-Specific Animations

### AnimatedCard
```javascript
Initial State:
- opacity: 0
- y: 20
- scale: 0.9 (implicit via viewport)

Visible State:
- opacity: 1
- y: 0
- scale: 1
- duration: 0.6s
- ease: [0.34, 1.56, 0.64, 1]

Hover State:
- y: -6
- scale: 1.02
- duration: 0.3s
- ease: "easeOut"
- shadow: increase
```

### AnimatedSidebar
```javascript
Sidebar Container:
- initial: { x: -100, opacity: 0 }
- animate: { x: 0, opacity: 1 }
- duration: 0.5s
- ease: "easeOut"

Logo:
- initial: { scale: 0.8, opacity: 0 }
- animate: { scale: 1, opacity: 1 }
- duration: 0.4s
- ease: "backOut"

Nav Items (Staggered):
- delay: index * 0.05s
- initial: { x: -20, opacity: 0 }
- animate: { x: 0, opacity: 1 }
- duration: 0.4s
- ease: "easeOut"

Nav Item Hover:
- whileHover: { x: 4 }
- duration: 0.2s

Active Indicator:
- transition: { type: "spring", stiffness: 300, damping: 30 }
```

### AnimatedTopbar
```javascript
Header:
- initial: { y: -20, opacity: 0 }
- animate: { y: 0, opacity: 1 }
- duration: 0.5s
- ease: "easeOut"

Title:
- initial: { x: -20, opacity: 0 }
- animate: { x: 0, opacity: 1 }
- delay: 0.1s
- duration: 0.4s

Profile Section:
- initial: { x: 20, opacity: 0 }
- animate: { x: 0, opacity: 1 }
- delay: 0.2s
- duration: 0.4s

Profile Hover:
- whileHover: { scale: 1.02 }
- duration: 0.2s

Button Hover:
- scale: 1.05
- boxShadow: 0 8px 24px rgba(220, 38, 38, 0.15)
- duration: 0.2s

Button Tap:
- scale: 0.95
```

### AnimatedStatisticCard
```javascript
Card Container:
- initial: { opacity: 0, y: 30, scale: 0.9 }
- whileInView: { opacity: 1, y: 0, scale: 1 }
- delay: index * 0.08s
- duration: 0.6s
- ease: [0.34, 1.56, 0.64, 1]

Card Hover:
- y: -6
- scale: 1.02
- duration: 0.3s
- ease: "easeOut"

Icon:
- initial: { rotate: 0, scale: 1 }
- whileHover: { rotate: 12, scale: 1.1 }
- duration: 0.3s
- ease: "easeOut"

Counter (Animated Number):
- duration: 1.5s
- increments: every 16ms (60 FPS)
- starts on scroll intersection

Loading Shimmer:
- backgroundPosition: ["0% 0%", "100% 0%"]
- duration: 1.5s
- ease: "linear"
- repeat: Infinity
```

### AnimatedPanelCard
```javascript
Panel Container:
- initial: { opacity: 0, y: 30, scale: 0.95 }
- whileInView: { opacity: 1, y: 0, scale: 1 }
- delay: 0.4s or 0.5s
- duration: 0.6s
- ease: [0.34, 1.56, 0.64, 1]

Title:
- initial: { opacity: 0, y: -10 }
- whileInView: { opacity: 1, y: 0 }
- delay: panel_delay + 0.1s
- duration: 0.4s

Content:
- initial: { opacity: 0 }
- whileInView: { opacity: 1 }
- delay: panel_delay + 0.2s
- duration: 0.4s
- staggerChildren: 0.05s
```

### AnimatedListItem
```javascript
List Item:
- initial: { opacity: 0, x: -20, y: 10 }
- whileInView: { opacity: 1, x: 0, y: 0 }
- delay: index * 0.06s
- duration: 0.5s
- ease: "easeOut"

List Item Hover:
- x: 4
- backgroundColor: "rgba(226, 232, 240, 0.3)"
- duration: 0.2s
- ease: "easeOut"
```

### AnimatedStatusBadge
```javascript
Pulsing Badges (pending, new, contacted):
- animate: { opacity: [1, 0.7, 1], scale: [1, 1.02, 1] }
- duration: 2s
- ease: "easeInOut"
- repeat: Infinity
- type: "pulse"

Static Badges:
- no animation
```

### RippleButton
```javascript
Button:
- whileHover: { scale: 1.02 }
- whileTap: { scale: 0.95 }
- duration: 0.2s

Ripple Effect (per click):
- initial: { scale: 0, opacity: 0.6 }
- animate: { scale: 4, opacity: 0 }
- duration: 0.6s
- ease: "easeOut"
- starts at click coordinates
```

### AnimatedCounter
```javascript
Number Counter:
- increment: (to - from) / (duration * 60)
- tick rate: 16ms (60 FPS)
- duration: 1.5s
- triggers on: scroll intersection (Intersection Observer)
- animation: smooth without flicker
```

## Timing Sequence (Page Load)

```
Timeline for Dashboard Entrance:
0.0s   ├─ Sidebar starts (x: -100 → 0)
       │
0.1s   ├─ Topbar starts (y: -20 → 0)
       │
0.2s   ├─ Logo animates in (scale: 0.8 → 1)
       │
0.3s   ├─ Nav items start staggering
0.35s  │  ├─ Nav item 1
0.4s   │  ├─ Nav item 2
       │  └─ ... (0.05s increments)
       │
0.4s   ├─ Statistics cards start (row 1)
0.48s  │  ├─ Card 1 (delay: 0s)
0.56s  │  ├─ Card 2 (delay: 0.08s)
0.64s  │  ├─ Card 3 (delay: 0.16s)
0.72s  │  ├─ Card 4 (delay: 0.24s)
0.8s   │  ├─ Card 5 (delay: 0.32s)
0.88s  │  ├─ Card 6 (delay: 0.4s)
0.96s  │  └─ Card 7 (delay: 0.48s)
       │
0.4s   ├─ Recent Appointments panel appears
0.45s  │  ├─ Title animates in
0.46s  │  └─ List items start staggering
0.52s  │     ├─ Item 1 (delay: 0.06s)
0.58s  │     ├─ Item 2 (delay: 0.12s)
0.64s  │     └─ ... (0.06s increments)
       │
0.5s   ├─ Recent Patients panel appears
0.55s  │  ├─ Title animates in
0.56s  │  └─ List items start staggering
       │
1.5s   ├─ All counters complete (0 → N)
       │
2.0s   ├─ All animations complete
       └─ Dashboard fully interactive
```

## Color Transitions

### Background Gradients (Hover)
```javascript
// Statistics Cards
"from-primary/10 to-primary/5"      // Normal
"from-primary/5 via-transparent to-secondary/5"  // Hover

// Sidebar
"from-slate-900 to-slate-950"       // Always

// Panels
"from-primary/5 via-transparent to-secondary/5"  // Hover overlay
"from-white/40 to-transparent"      // Hover glow
```

### Shadow Transitions (Hover)
```javascript
// Default
"shadow-sm"                         // 0 1px 2px 0 rgba(0, 0, 0, 0.05)

// Hover
"shadow-lg"                         // 0 10px 15px -3px rgba(0, 0, 0, 0.1)

// Active Indicator
"shadow-lg shadow-secondary/20"     // With color tint
```

## Stagger Animation Pattern

### Pattern 1: Sequential Stagger (Nav Items)
```
Base Delay: 0s
Item Delay: index * 0.05s
Example:
  Item 0: 0.00s
  Item 1: 0.05s
  Item 2: 0.10s
  Item 3: 0.15s
  ...
```

### Pattern 2: Moderate Stagger (Statistics Cards)
```
Base Delay: 0.4s
Item Delay: index * 0.08s
Example:
  Card 0: 0.40s
  Card 1: 0.48s
  Card 2: 0.56s
  Card 3: 0.64s
  ...
```

### Pattern 3: List Stagger (Appointments/Patients)
```
Base Delay: 0.46s or 0.56s
Item Delay: index * 0.06s
Example:
  Row 0: 0.46s
  Row 1: 0.52s
  Row 2: 0.58s
  Row 3: 0.64s
  ...
```

## Viewport Triggers

### viewport.once = true
- Animation plays only once (on first scroll)
- Used for entrance animations
- Improves performance (stops observing after first trigger)

### viewport.amount = 0.3
- Trigger when 30% of element is visible
- Balance between early and late triggers
- Prevents animations from starting off-screen

### viewport.amount = 0.5
- Trigger when 50% of element is visible
- Used for titles and important content
- Ensures element is clearly in view

## Performance Optimization

### FPS Target: 60
- All animations use 16ms tick rate
- No CPU-intensive calculations during animation
- GPU acceleration for transforms/opacity

### No Layout Shifts (CLS = 0)
- All animated elements have explicit dimensions
- Padding/margin never changes during animation
- Transform/opacity only (GPU-accelerated)

### Lazy Animation Triggers
- Use `whileInView` instead of `animate`
- Animations only start when scrolled into view
- Reduces initial load CPU usage

### Motion Value Persistence
- Animations don't reset on re-render
- Component state preserved during animation
- Smooth experience even with state updates

## Accessibility Considerations

### prefers-reduced-motion Support
Framer Motion automatically handles this via:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

### Animation Removal
If user has reduced-motion enabled:
- Animations complete instantly
- All elements still appear
- Functionality unchanged
- Content fully accessible

## Browser-Specific Notes

### Chrome/Edge
- Full GPU acceleration
- Best performance
- All animations at 60 FPS

### Firefox
- Good animation support
- Slightly higher CPU usage
- Still achieves 60 FPS

### Safari
- Full support (iOS 14+)
- Good performance
- Transform animations preferred

### Mobile Browsers
- Touch events may interrupt animations
- Use `pointerEvents: "none"` on animated elements
- Keep animations short (< 0.6s) for responsive feel

## Customization Guide

### To Change Animation Speed
```typescript
// Current: 0.6s
transition: { duration: 0.6, ... }

// Faster: 0.3s
transition: { duration: 0.3, ... }

// Slower: 0.9s
transition: { duration: 0.9, ... }
```

### To Change Stagger Delay
```typescript
// Current: 0.08s (statistics cards)
delay: index * 0.08

// Faster: 0.04s
delay: index * 0.04

// Slower: 0.12s
delay: index * 0.12
```

### To Change Hover Lift Distance
```typescript
// Current: -6px
whileHover: { y: -6 }

// Higher: -12px
whileHover: { y: -12 }

// Lower: -3px
whileHover: { y: -3 }
```

### To Change Easing Curve
```typescript
// Spring-like (current)
ease: [0.34, 1.56, 0.64, 1]

// Linear
ease: "linear"

// Ease in
ease: "easeIn"

// Ease out
ease: "easeOut"

// Ease in-out
ease: "easeInOut"

// Custom cubic bezier
ease: [0.17, 0.67, 0.83, 0.67]
```

## Testing Recommendations

### Visual Testing
- Record video at 60 FPS
- Review frame-by-frame
- Check for stuttering or jank
- Verify smooth easing

### Performance Testing
- Use Chrome DevTools Performance tab
- Record 10+ second session
- Analyze FPS graph (should be 60)
- Check for red markers (jank)

### Accessibility Testing
- Enable `prefers-reduced-motion`
- Verify all animations stop
- Verify content still accessible
- Test with screen reader

### Cross-Browser Testing
- Test on Chrome, Firefox, Safari
- Test on mobile browsers
- Test with VPN (network throttling)
- Test with low-end devices

## Common Customization Requests

### "Make animations faster"
```
Reduce all durations by 30%:
0.6s → 0.4s
0.5s → 0.35s
0.4s → 0.28s
```

### "Add more bounce"
```
Increase easing curve bounce:
From: [0.34, 1.56, 0.64, 1]
To:   [0.34, 1.8, 0.64, 1]
```

### "Make hover effects less aggressive"
```
Reduce hover scale:
From: scale: 1.02
To:   scale: 1.01

Reduce hover lift:
From: y: -6
To:   y: -3
```

### "Delay animations more"
```
Increase base delays:
Nav items:    0.05s → 0.08s
Cards:        0.08s → 0.12s
List items:   0.06s → 0.10s
```

This specification document serves as a reference for understanding, maintaining, and customizing all animations in the dashboard.
