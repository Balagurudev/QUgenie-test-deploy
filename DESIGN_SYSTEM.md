# QuGenie Design System Documentation

## 📐 Design System Tokens

A comprehensive guide to the design tokens used in the QuGenie web application.

---

## 🎨 Colors

### Primary Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#030213` | Primary brand color (dark) |
| `--primary-blue` | `#0040c1` | Primary action color, CTAs, links |
| `white` | `#ffffff` | Backgrounds, light text on dark |
| `black` | `#000000` | Pure black backgrounds |

### Text Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--text-primary` | `#0d0d0d` | Headings, primary text content |
| `--text-secondary` | `#808080` | Secondary text, descriptions |
| `--text-tertiary` | `#344054` | Tertiary text content |
| `--text-light` | `#eaecf0` | Light text on dark backgrounds |
| `--text-white` | `#ffffff` | White text on dark/colored backgrounds |
| `--text-off-white` | `#fcfcfd` | Off-white text on dark backgrounds |

### Background Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#ffffff` | Main background color |
| `--bg-secondary` | `#f9f9fb` | Secondary section backgrounds |
| `--bg-dark` | `#080411` | Dark dropdown/menu backgrounds |
| `--bg-overlay-light` | `rgba(0,0,0,0.2)` | Light overlay |
| `--bg-overlay-medium` | `rgba(0,0,0,0.42)` | Medium overlay |
| `--bg-overlay-dark` | `rgba(0,0,0,0.62)` | Dark overlay |

### Border Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--border-light` | `#e5e5e5` | Light borders on cards |
| `--border-gray` | `#d0d5dd` | Standard gray borders |
| `--border-primary` | `#0040c1` | Primary colored borders |
| `--border-accent` | `#d6bbfb` | Accent borders (purple) |

### Interaction Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--hover-bg` | `rgba(255,255,255,0.05)` | Hover background on dark surfaces |

---

## 📝 Typography

### Font Families
| Family | Usage |
|--------|-------|
| `'Neue Montreal:Regular'` | Body text, paragraphs, descriptions |
| `'Neue Montreal:Medium'` | Headings, titles, emphasis |
| `'Inter:Semi_Bold'` | Buttons, navigation, UI elements |
| `'Noto_Sans:SemiBold'` | Alternative bold text |

### Font Sizes
| Token | Size | Line Height | Usage |
|-------|------|-------------|-------|
| `text-[72px]` | 72px | 90px | Hero headlines |
| `text-[48px]` | 48px | 60px | Section headings |
| `text-[32px]` | 32px | 40px | Card titles, subsection headings |
| `text-[20px]` | 20px | 30px | Body text large, subtitles |
| `text-[18px]` | 18px | 28px | Button text large, body text medium |
| `text-[16px]` | 16px | 24px | Button text, navigation, body text |

### Font Weights
| Weight | Value | Usage |
|--------|-------|-------|
| `font-semibold` | 600 | Buttons, navigation, emphasis |
| `font-medium` | 500 | Headings |
| `font-regular` | 400 | Body text |

### Text Styles
| Class | Properties | Usage |
|-------|-----------|-------|
| `.leading-[90px]` | line-height: 90px | Hero text |
| `.leading-[60px]` | line-height: 60px | Large headings |
| `.leading-[40px]` | line-height: 40px | Medium headings |
| `.leading-[30px]` | line-height: 30px | Body large |
| `.leading-[28px]` | line-height: 28px | Body medium |
| `.leading-[24px]` | line-height: 24px | Body small, buttons |

---

## 📏 Spacing System

### Padding
| Token | Value | Usage |
|-------|-------|-------|
| `p-[12px]` | 12px | Small padding (menu items) |
| `px-[15px] py-[100px]` | 15px, 100px | Section padding (services) |
| `px-[18px] py-[10px]` | 18px, 10px | Button padding small |
| `px-[28px] py-[16px]` | 28px, 16px | Button padding large |
| `px-[50px] py-[30px]` | 50px, 30px | Card padding |
| `px-[80px] py-[64px]` | 80px, 64px | Large section padding |
| `p-8` | 32px | Card content padding |

### Gaps
| Token | Value | Usage |
|-------|-------|-------|
| `gap-[4px]` | 4px | Minimal gap (badge groups) |
| `gap-[8px]` | 8px | Small gap (icons + text) |
| `gap-[12px]` | 12px | Medium gap (buttons, content) |
| `gap-[16px]` | 16px | Standard gap (menu items) |
| `gap-[20px]` | 20px | Large gap (card content) |
| `gap-[24px]` | 24px | Section elements |
| `gap-[32px]` | 32px | Large sections, stacking cards |
| `gap-[40px]` | 40px | Navigation items |
| `gap-[45px]` | 45px | About section content |
| `gap-[48px]` | 48px | Hero content sections |
| `gap-[64px]` | 64px | Major section dividers |

### Margin
| Token | Value | Usage |
|-------|-------|-------|
| `mt-4` | 16px | Top margin for buttons |

### Positioning
| Token | Value | Usage |
|-------|-------|-------|
| `top-[23px]` | 23px | Header position |
| `top-[39px]` | 39px | Dropdown menu offset |
| `left-[56px]` | 56px | Header left position |
| `top-[344px]` | 344px | Hero content position |
| `left-[246px]` | 246px | Hero content position |
| Stacking Cards | `40px` increments | Card stacking offset (40px, 80px, 120px, 160px) |

---

## 🔲 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `rounded-[8px]` | 8px | Buttons, small cards, inputs |
| `rounded-[12px]` | 12px | Images, dropdowns, medium elements |
| `rounded-[20px]` | 20px | Large cards, sections |

---

## 🎭 Shadows

| Token | Value | Usage |
|-------|-------|-------|
| Card Shadow | `0px 4px 20px rgba(0,0,0,0.1)` | Stacking cards |
| Button Shadow | `0px 1px 2px 0px rgba(16,24,40,0.05)` | Standard buttons |
| Hover Shadow | `0px 8px 16px rgba(0, 64, 193, 0.3)` | Primary button hover |
| Menu Shadow | `0px 12px 16px 0px rgba(16,24,40,0.08), 0px 4px 6px 0px rgba(16,24,40,0.03)` | Dropdown menus |

---

## 📱 Layout & Grid

### Container Widths
| Width | Value | Usage |
|-------|-------|-------|
| Desktop | `1440px` | Full desktop width |
| Content Container | `1280px` | Header width |
| Section Container | `1120px` | Main content sections |
| Hero Content | `947px` | Hero text content |
| About Text | `457px` | About left column |
| About Image | `518px` | About right column |
| Services Description | `492px` | Services right column |
| Services Title | `604px` | Services left column |
| Card Image | `352px` | Stacking card images |

### Heights
| Height | Value | Usage |
|-------|-------|-------|
| Hero Section | `1024px` | Main hero section |
| About Image | `672px` | About section image |
| Stacking Card | `600px` | Service card height |
| Card Image | `400px` | Service card image |

---

## 🔘 Components

### Buttons

#### Primary Button
```css
Background: #0040c1
Text: white, 16px, Inter Semi Bold
Padding: 18px × 10px
Border Radius: 8px
Border: 1px solid #0040c1
Shadow: 0px 1px 2px rgba(16,24,40,0.05)
Hover: scale(1.05), boxShadow: 0px 8px 16px rgba(0, 64, 193, 0.3)
Tap: scale(0.98)
```

#### Secondary Button (White)
```css
Background: white
Text: #344054, 18px, Inter Semi Bold
Padding: 28px × 16px
Border Radius: 8px
Border: 1px solid #d0d5dd
Shadow: 0px 1px 2px rgba(16,24,40,0.05)
Hover: scale(1.05), y: -2px
Tap: scale(0.98)
```

#### Text Button (Navigation)
```css
Background: transparent
Text: #eaecf0, 16px, Inter Semi Bold
Padding: 18px × 10px
Border Radius: 8px
Hover: scale(1.05)
Tap: scale(0.98)
```

#### Link Button
```css
Background: transparent
Text: #0040c1, 16px, Inter Semi Bold
Icon: arrow-right
Hover: x: 5px
```

### Cards

#### Stacking Service Card
```css
Background: white
Border Radius: 20px
Border: 1px solid #e5e5e5
Shadow: 0px 4px 20px rgba(0,0,0,0.1)
Padding: 32px
Height: 600px
Position: sticky with incremental top values (40px intervals)
Animation: scale, opacity, brightness transforms on scroll
```

#### About Section Card
```css
Background: #f9f9fb
Border Radius: 20px
Padding: 50px × 30px
Gap: 45px (between columns)
```

### Navigation

#### Header
```css
Position: absolute
Top: 23px
Left: 56px
Width: 1280px
Gap: 32px between nav items
Logo: 61px × 61px
```

#### Dropdown Menu
```css
Background: #080411
Border: 1px solid #d6bbfb
Border Radius: 12px
Width: 368px
Shadow: 0px 12px 16px rgba(16,24,40,0.08), 0px 4px 6px rgba(16,24,40,0.03)
Menu Item Padding: 12px
Hover: rgba(255,255,255,0.05) background, x: 4px
```

---

## 🎬 Animations

### Animation Tokens

#### Duration
| Token | Value | Usage |
|-------|-------|-------|
| `duration-0.2` | 0.2s | Quick interactions (hover) |
| `duration-0.3` | 0.3s | Standard transitions (dropdown) |
| `duration-0.6` | 0.6s | Medium animations (fade in, button interactions) |
| `duration-0.8` | 0.8s | Slow animations (scroll reveals) |

#### Easing
| Token | Value | Usage |
|-------|-------|-------|
| `ease-out` | ease-out | Default easing for most animations |

#### Delays
| Token | Value | Usage |
|-------|-------|-------|
| `delay-0.2` | 0.2s | Staggered content reveal |
| `delay-0.3` | 0.3s | Secondary element reveal |
| `delay-0.4` | 0.4s | Tertiary element reveal |

### Animation Patterns

#### Fade In + Slide Up
```javascript
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, ease: "easeOut" }}
```

#### Fade In + Slide Left
```javascript
initial={{ opacity: 0, x: -50 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8, ease: "easeOut" }}
```

#### Fade In + Slide Right
```javascript
initial={{ opacity: 0, x: 50 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.8, ease: "easeOut" }}
```

#### Scale + Fade In
```javascript
initial={{ opacity: 0, scale: 0.95 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.8, ease: "easeOut" }}
```

#### Hover Scale
```javascript
whileHover={{ scale: 1.05 }}
transition={{ duration: 0.3 }}
```

#### Hover Scale + Lift
```javascript
whileHover={{ scale: 1.05, y: -2 }}
```

#### Hover Slide
```javascript
whileHover={{ x: 4 }}
transition={{ duration: 0.2 }}
```

#### Button Tap
```javascript
whileTap={{ scale: 0.98 }}
```

#### Stacking Card Scroll Animation
```javascript
// Scale transformation
scrollYProgress: [0, 0.3, 0.65, 1]
scale: [0.95, 1, 1 - index * 0.05, 1 - index * 0.05]

// Opacity transformation
scrollYProgress: [0, 0.3, 0.65, 1]
opacity: [0.8, 1, 1, 0.8]

// Brightness transformation
scrollYProgress: [0, 0.3, 0.65, 1]
brightness: [1, 1, 0.9, 0.8]
```

---

## 🔢 Z-Index Scale

| Layer | Value | Usage |
|-------|-------|-------|
| Background | auto | Background images, overlays |
| Content | auto | Standard content |
| Stacking Cards | `0, 1, 2, 3` | Incremental z-index based on card index |
| Header | auto | Fixed header |
| Dropdown | auto | Dropdown menus |
| Overlay | auto | Modal overlays |

---

## 📐 Responsive Breakpoints

Note: The current design is desktop-first at **1440px** width. Mobile responsiveness should be considered for future iterations.

| Breakpoint | Width | Usage |
|------------|-------|-------|
| Desktop | 1440px | Primary design target |

---

## 🎯 Icon System

### Icon Sizes
| Size | Value | Usage |
|------|-------|-------|
| `size-[20px]` | 20px × 20px | Button icons, navigation icons |

### Icon Stroke
| Property | Value | Usage |
|----------|-------|-------|
| `strokeWidth` | 1.66667 | Standard icon stroke width |
| `strokeLinecap` | round | Rounded line caps |
| `strokeLinejoin` | round | Rounded line joins |

### Icon Colors
| Color | Value | Usage |
|-------|-------|-------|
| Primary | `#0040C1` | Primary action icons |
| White | `white` | Icons on dark backgrounds |

---

## 🎨 Design Principles

### Spacing System
- Uses **4px base unit** with multiples (4, 8, 12, 16, 20, 24, 32, 40, 48, 64)
- **Stacking cards** use 40px incremental spacing for visual hierarchy

### Typography Hierarchy
- **Display (72px)**: Hero headlines only
- **H1 (48px)**: Main section headings
- **H2 (32px)**: Card titles, subsection headings
- **Body Large (20px)**: Subtitles, important descriptions
- **Body (18px)**: Standard descriptions
- **UI (16px)**: Buttons, navigation, links

### Color Usage
- **Primary Blue (#0040c1)**: CTAs, links, interactive elements
- **Dark (#0d0d0d)**: Primary text, headings
- **Gray (#808080)**: Secondary text, descriptions
- **White (#ffffff)**: Backgrounds, contrast text

### Animation Philosophy
- **Micro-interactions**: 0.2-0.3s for immediate feedback
- **Content reveals**: 0.6-0.8s with scroll detection
- **Staggered animations**: Use 0.2s delays for sequential reveals
- **Hover states**: Always provide visual feedback
- **Scroll-based**: Stacking cards use scroll progress for dynamic effects

---

## 📦 Component Inventory

### Major Components
1. **Hero Section** - Full-width hero with background overlay, centered content
2. **Header/Navigation** - Fixed position with logo, nav links, CTAs
3. **About Us Section** - Two-column layout (text + image)
4. **Services Section** - Stacking cards with scroll-based animations
5. **Stacking Card** - Interactive service card with alternating layouts
6. **Dropdown Menu** - Dark themed dropdown with border accent
7. **Button Group** - Primary + secondary button combinations

### Utility Patterns
- **Image with Overlay**: Image + semi-transparent dark overlay
- **Content Wrapper**: Centered content with max-width constraints
- **Flex Layouts**: Extensive use of flexbox for responsive layouts
- **Sticky Positioning**: Used for stacking card effect
- **Scroll Progress Tracking**: Framer Motion scroll hooks for animations

---

## 🔍 Accessibility Considerations

### ARIA Labels
- `aria-hidden="true"` used for decorative overlays
- Semantic HTML with `data-name` attributes for component identification

### Focus States
- Ring color: `--ring: oklch(0.708 0 0)`
- Outline: `.outline-ring/50`

### Interactive States
- All buttons have hover, tap, and focus states
- Clear visual feedback for all interactive elements
- Sufficient color contrast ratios

---

## 📝 Notes

- **Font Loading**: Custom fonts (Neue Montreal, Inter) should be loaded via `/src/styles/fonts.css`
- **SVG Icons**: Icons imported from `svg-fkvg6xd5th` path library
- **Images**: Using `figma:asset` scheme for raster images
- **Motion Library**: Using `motion/react` (formerly Framer Motion)
- **CSS Framework**: Tailwind CSS v4.0

---

**Last Updated**: Generated from current design implementation
**Version**: 1.0
