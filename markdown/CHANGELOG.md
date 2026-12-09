# Changelog

All notable changes to this project will be documented in this file.

## [0.6.2] - 2026-12-09

### Added – Three-Tier Mismatch Indicator System
- **Yellow "Size Mismatch" badge** (amber) added to all 6 layout components: appears when image pixels don't exactly match box pixels but aspect ratio is within 3% tolerance
- **Three-tier color system** in overlay and info bar: green (exact pixel match), amber (size mismatch only), red (aspect ratio mismatch)
- **Updated `BoxImageOverlay.tsx`**: new `ratioColor()` and `ratioColorLight()` helpers compute color tier from `arMatch` and `exactMatch` flags
- **Capture-hide support**: `.size-mismatch-badge` hidden during JPG export via CSS rules in `publish/page.tsx` and `publish/add-advi/page.tsx`, and via `querySelectorAll` in 4 DM layout components
- **Components updated**: `Pole17Section`, `Pole812Section`, `DM6AssetsHeroLayout`, `DM6AssetsV2HeroLayout`, `DM3AssetsHeroLayout`, `DM3AssetsV2HeroLayout`, `BoxImageOverlay`

## [0.6.1] - 2026-12-09

### Changed – Overlay Modal and Info Bar Redesign
- **New shared component**: `BoxImageOverlay.tsx` with `BoxImageOverlay` (center hover modal) and `BoxInfoBar` (bottom gradient bar)
- **Center hover modal** redesigned across all 7 box components:
  - Larger container (`px-8 py-6`, `min-w-[280px]`, `rounded-3xl`)
  - Structured layout: filename → "Image Size" label + resolution → divider → "Box Size" label + resolution
  - Bigger fonts: `text-lg font-semibold` for resolutions (up from `text-sm`), `text-sm` for labels (up from `text-xs`)
  - Aspect ratios simplified to decimal-only: `(1.62) · (1.63)` — removed verbose ratio notation like `207:128`
- **Bottom info bar** restyled:
  - Larger font (`fontSize: 14`, up from `12`)
  - Simplified ratio labels: `Box Ratio: (1.78)` / `Image Ratio: (1.78)`
  - Added spacing in dimension display: `Box: 1280 × 720` (instead of `1280×720`)
- **Removed** inline `calculateAspectRatio` function from 6 components (no longer needed)
- **Components updated**: `Pole17Section`, `Pole812Section`, `DM6AssetsHeroLayout`, `DM6AssetsV2HeroLayout`, `DM3AssetsHeroLayout`, `DM3AssetsV2HeroLayout`, `AddAdviSection`

## [0.6.0] - 2026-12-09

### Added – Add ADVI Stamp Tool
- **New page**: `/publish/add-advi` for stamping ADVI advertisement numbers onto previously captured layout JPGs
- **Two-section layout** mirroring the Publish page structure:
  - **Pole 1-7 section**: single 1920×900 drop zone for Pole 1-7 layout outputs
  - **Pole 8-12 section**: single 1920×960 drop zone for Pole 8-12 layout outputs
  - Gradient divider between sections (same as Publish page)
- **Each section is fully independent** with its own:
  - Click or drag-and-drop image import (single full-canvas box)
  - **Strict dimension validation**: rejects images that don't match the required canvas size exactly, with error message showing expected vs received dimensions
  - Draggable ADVI number overlay (same dual-element drag pattern as Pole sections)
  - Text color picker with swatch preview
  - DS Image Name input for export filename
  - Reset Position button (returns ADVI to bottom-right default)
  - Capture Image button exports stamped JPG via html2canvas at exact canvas resolution
  - Thumbs-up graffiti animation on successful capture
- **Reusable component**: `AddAdviSection.tsx` accepts `canvasWidth` and `canvasHeight` props
- **Header.tsx**: "Publish" converted from direct link to dropdown group with two items:
  - "Publish" → `/publish`
  - "Add ADVI" → `/publish/add-advi`
  - Desktop: hover-to-open dropdown matching DM Submission and Tools patterns
  - Mobile: accordion-style collapsible group
- **Footer.tsx**: Added "Add ADVI" link under PUBLISH column

### Technical
- New file: `src/components/AddAdviSection.tsx` (reusable, parametrized by canvas dimensions)
- New file: `src/app/publish/add-advi/page.tsx` (two-section layout with shared CSS)
- Modified: `src/components/Header.tsx` (Publish group now has items array)
- Modified: `src/components/Footer.tsx` (new link in PUBLISH column)
- Build verified: all routes compile, 0 console errors, 0 lint errors

### Fixed – ADVI Default Position
- ADVI number default position was at x=1700 (far right of 1920px canvas) instead of matching the Publish page
- Fixed to derive Box 3 geometry from canvas size and use the same formula as Pole17Section/Pole812Section:
  - Pole 1-7 (1920x900): default = (580, 855) — right edge of Box 3 area
  - Pole 8-12 (1920x960): default = (548, 915) — right edge of Box 3 area

## [0.5.1] - 2026-11-17

### Fixed – Full App Bug Review
- **File input not resetting after selection** – All 6 layout pages (DM6, DM6 V2, DM3, DM3 V2, Design Studio, Design Studio V2) did not reset the file input `value` after a file was picked. Selecting the same file twice in a row would silently fail because the browser's `onChange` doesn't fire when the value hasn't changed. Fixed by adding `event.target.value = ''` after processing.
- **Aspect ratio badge visible in captured JPG** – The persistent red "Aspect Ratio Mismatch" badge rendered inside exported images. Fixed by:
  - Adding `.aspect-ratio-badge` class to all badge elements
  - DM pages: querying and hiding `.aspect-ratio-badge` elements during capture, restoring after
  - Design Studio pages: adding `.capturing .aspect-ratio-badge { display: none !important; }` CSS rule

### Reviewed – No Issues Found
- Console errors: 0 on all 9 pages (/, /dm6assets, /dm6assets-v2, /dm3assets, /dm3assets-v2, /design-studio, /design-studio-v2, /artwork-qc, /locations)
- Linter: 0 errors across all edited files
- TypeScript: 0 type errors (build passes)
- Navigation: all dropdown links route correctly, all footer links wire correctly
- Homepage cards link to correct pages (/dm6assets, /dm3assets, /design-studio)
- Typewriter animation cycles correctly
- Artwork QC: drag/drop, toggle, reset all functional (already had file input reset)

## [0.5.0] - 2026-11-17

### Changed – Navbar Restructured into Dropdown Groups
- **Header.tsx** rewritten with hover-to-open dropdown menus:
  - **Home** (standalone top-level link)
  - **DM Submission ▾** → DM 6 Assets, DM 6 Assets V2, DM 3 Assets, DM 3 Assets V2
  - **Publish ▾** → Design Studio, Design Studio V2
  - **Tools ▾** → Artwork QC, Locations
- Desktop: hover-to-open panels with `scale-y` + opacity transition, close on click-outside / Escape
- Active group trigger highlighted when any child route matches `pathname`
- Mobile: accordion-style collapsible groups with chevron rotation, body scroll lock, copyright at bottom
- **Footer.tsx** restructured into grouped columns: DM SUBMISSION, PUBLISH, TOOLS, CONTACT US
- Social icons moved to centered row above copyright line

### Changed – Box Dimension Text Enlarged
- Dimension text inside empty boxes increased from `text-sm` (14px) → `text-xl` (20px) + `font-semibold`
- Applied to all 6 layout files: DM6, DM6 V2, DM3, DM3 V2, Design Studio, Design Studio V2

### Added – Aspect Ratio Validation with Persistent Warning Badge
- When an image is dropped/loaded into a box, aspect ratio is validated against the box's expected ratio
- **3% relative tolerance**: `|r1 - r2| / avg(r1, r2) <= 0.03`
- Image still loads and resizes to fit (size differences are acceptable)
- Persistent red badge ("Aspect Ratio Mismatch") overlays top-right corner of the box when AR doesn't match
- Badge is `pointer-events-none` so it doesn't interfere with hover/click interactions
- Applied to all 6 layout pages (DM6, DM6 V2, DM3, DM3 V2, Design Studio, Design Studio V2)

### Technical
- Build verified: 11 routes compile, 0 console errors
- New icon import: `ChevronDownIcon`, `WrenchScrewdriverIcon` from `@heroicons/react/24/outline`

## [0.4.5] - 2026-11-17

### Added
- **Design Studio V2 page** (`/design-studio-v2`)
  - Duplicated Design Studio with new box sizes: Box 1 (672×384), Box 2 (1248×768), Box 3 (768×192)
  - Canvas recalculated: 1920×960 (was 1920×900)
  - All features carried over: drag/drop, advertisement number overlay, DS Image Name, text color picker, capture, Load Dubai Logos
  - Capture filename suffix: `_V2.jpg`
- Added box dimensions text to original Design Studio page (consistency with all layout pages)
- Added "Design Studio V2" link to Header navbar (after Design Studio) with DocumentDuplicateIcon
- Added "Design Studio V2" link to Footer quick links
- Updated mobile menu with new link and recalculated staggered animation delays (500ms–800ms)

### Technical
- Build verified: 11 routes compile (/, /_not-found, /artwork-qc, /design-studio, /design-studio-v2, /dm3assets, /dm3assets-v2, /dm6assets, /dm6assets-v2, /locations)
- Browser tested via Playwright MCP: 0 console errors

## [0.1.0] - 2024-04-25

### Added
- Initial project setup with Next.js and Tailwind CSS
- Created basic layout with Header, Hero, and Footer components
- Added three feature cards to the Hero section:
  - Dubai Municipality - 6 Assets
  - Dubai Municipality - 3 Assets
  - DFRE Schedule
- Created reusable FeatureCard component
- Added images for all cards
- Implemented responsive design for all components
- Created public/images directory for asset organization
- Added detailed page for Dubai Municipality - 6 Assets
- Implemented card navigation functionality
- Created DMBoxLayout component for image layout management
- Added interactive image upload functionality
- Implemented dynamic date display
- Added background color customization

### Changed
- Updated Hero section to include feature cards
- Modified layout to accommodate new components
- Added Dubai Municipality logo images for all cards
- Enhanced FeatureCard component with improved image handling and hover effects
- Corrected image path to use proper public/images directory structure
- Increased image container height and adjusted padding for better image display
- Updated card descriptions and content
- Replaced placeholder images with actual Dubai Municipality logos
- Added click interaction and navigation to the first card
- Enhanced card hover effects with smooth transitions
- Transformed Dubai Municipality 6 Assets page into an interactive layout tool

### Technical Details
- Used Next.js 14.1.0
- Implemented TypeScript for type safety
- Used Tailwind CSS for styling
- Created modular components for better maintainability
- Optimized image loading with Next.js Image component
- Implemented client-side navigation using Next.js router
- Added client-side image processing and layout management

## [0.1.1] - 2024-04-26

### Changed
- Updated the navigation for the first card on the home page to take the user to the DM6Assets page.
- Removed the unused page at `/dubai-municipality-6-assets`.
- Updated DM6Assets page to use DM6AssetsHeroLayout component for proper layout display.
- Updated Header and Footer components to use dark background color rgb(9,36,57).
- Improved text contrast in Header and Footer for better readability.
- Enhanced DM6AssetsHeroLayout:
  - Added white border around background in captured image
  - Moved date under input text
  - Improved control visibility during capture
  - Removed character limit for input text
  - Updated captured image filename to prefix with 'DM_Approval_'
  - Added interactive hover effects to boxes:
    - Scale transformation on hover
    - Blue glow effect
    - Subtle dark overlay for images
    - Smooth transitions for all effects
    - Enhanced overlay effects:
      - Gradient overlay for images
      - "Click to Change" tooltip for images
      - Subtle blue gradient for empty boxes
      - Increased glow intensity
      - Improved transition animations
- Simplified feature cards by removing assets list
- Updated card titles and descriptions for better clarity

### Fixed
- Corrected the component import in DM6Assets page to properly display the layout.
- Fixed type error in Hero component by adding proper TypeScript interface for hideButtons prop.
- Fixed text centering in DM6AssetsHeroLayout boxes
- Configured Git to handle line endings consistently across different operating systems

### Added
- Added Netlify deployment configuration with netlify.toml
- Added .gitattributes file for consistent line ending handling

### Current Folder Structure
```├── .next/
├── .git/
├── .cursor/
├── node_modules/
├── public/
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   └── images/
│       ├── 6-assets.png
│       ├── card1.jpg
│       ├── card2.jpg
│       ├── DS-layout.png
│       └── facebook_icon.svg
├── src/
│   ├── app/
│   │   ├── dm6assets/
│   │   │   └── page.tsx
│   │   ├── dm3assets/
│   │   │   └── page.tsx
│   │   ├── ds/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── DM6AssetsHeroLayout.tsx
│       ├── DMBoxLayout.tsx
│       ├── FeatureCard.tsx
│       ├── Footer.tsx
│       ├── Header.tsx
│       ├── Hero.tsx
│       └── Typewriter.tsx
├── CHANGELOG.md
├── .gitignore
├── next-env.d.ts
├── netlify.toml
├── package-lock.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## [0.1.2] - 2024-04-26
### Added
- Image size warning feature in DM6Assets page
  - Shows warning when dropped image size doesn't match box dimensions
  - Displays required box size for reference
  - Warning appears below the image size display
  - Visual indicator with warning emoji and red text

### Changed
- Enhanced image size display in DM6Assets page
  - Added semi-transparent background for better visibility
  - Improved positioning and spacing
  - Added border radius for better aesthetics

## [0.1.3] - 2024-04-27
### Changed
- Updated first card on home page to use card1.jpg image.
- Reduced image padding to zero and set content padding to p-3 (then p-4) for FeatureCard on home page.
- Added sizes prop to Next.js Image component in FeatureCard to resolve warning and improve performance.
- Renamed About link in navbar to 'DM 6 Assets' and linked it to /dm6assets.
- Enhanced mobile menu design and animations:
  - Moved menu to top-right with rounded corners
  - Added slide-up animations for menu items
  - Added icons next to mobile menu links
  - Improved menu positioning and styling
  - Added staggered animations for better UX
- Improved mobile responsiveness:
  - Fixed alignment of "Layout Creation" text and typewriter effect
  - Added proper padding for mobile view
  - Ensured consistent left alignment in mobile view
  - Removed unnecessary margins in mobile layout

### Added
- New mobile menu features:
  - Rounded corners on both top and bottom left
  - Icons for each menu item
  - Smooth slide-up animations
  - Improved hover effects
  - Better spacing and visual hierarchy

## Project Structure, Pages, and Components

### Pages
- **Home Page (`src/app/page.tsx`)**: Displays the main landing content, including the Hero section with feature cards for navigation to key tools and layouts.
- **DM 6 Assets Page (`src/app/dm6assets/page.tsx`)**: Hosts the DM6AssetsHeroLayout component, providing an interactive layout for uploading, previewing, and validating images for Dubai Municipality 6 Assets approval.
- **Root Layout (`src/app/layout.tsx`)**: Wraps all pages with the Header, Footer, and main content area, applying global styles and structure.

### Components
- **Header (`src/components/Header.tsx`)**: Navigation bar at the top of the site. Contains links to Home, DM 6 Assets, Services, and Contact. Usage: Included in the root layout for site-wide navigation.
- **Footer (`src/components/Footer.tsx`)**: Footer section with company info, quick links, contact details, and social media. Usage: Included in the root layout for site-wide consistency.
- **Hero (`src/components/Hero.tsx`)**: Main hero section on the home page, featuring a welcome message and a grid of FeatureCards for navigation. Usage: Used in the home page.
- **FeatureCard (`src/components/FeatureCard.tsx`)**: Reusable card component for displaying a feature with an image, title, and description. Used in the Hero section for navigation to tools/pages. Accepts props: title, description, imageUrl, href.
- **DM6AssetsHeroLayout (`src/components/DM6AssetsHeroLayout.tsx`)**: Advanced interactive layout for the DM 6 Assets page. Allows users to drag and drop images, see size/aspect ratio warnings, and capture the layout as a JPG. Usage: Used in the DM 6 Assets page.

## [0.1.4] - 2024-04-27

### Added
- Created DM 3 Assets page at /dm3assets by duplicating DM 6 Assets page for independent editing.

### Changed
- Updated navbar: 'Services' is now 'DM 3 Assets' and links to /dm3assets; 'Contact' is now 'Design Studio'.
- Improved footer social icons: now use official SVGs, consistent sizing, and color-invert hover effect.
- Added custom tooltips to all social icons in the footer, showing instantly with white text on a dark background.

### Notes
- DM 3 Assets and DM 6 Assets pages are now independent.
- Footer and navigation are visually and functionally improved for better UX.

## [0.1.5] - 2024-04-27

### Changed
- DM3Assets page layout width reduced to 2000px, boxes reduced to 3 and centered horizontally.
- Controls overlay in DM3Assets moved to bottom right corner.
- Home page card2 (DM - 3 Assets - Arabic only) now uses card2.jpg as its image.

## [0.1.6] - 2024-04-27

### Changed
- Updated burger menu styling:
  - Changed background to gradient (red-orange-yellow)
  - Updated menu links to white color with yellow hover effect
  - Centered menu links
  - Added semi-transparent white dividers
  - Applied matching gradient to burger menu lines

## [0.1.7] - 2024-04-27

### Added
- Implemented social sharing functionality
  - Added OpenGraph and Twitter Card meta tags for better social sharing
  - Configured global sharing card using card1.jpg
  - Added Google Analytics tracking for share events
  - Added share tracking functionality
  - Implemented English-only metadata for sharing

### Technical Details
- Updated Next.js metadata configuration in layout.tsx with:
  - OpenGraph meta tags
  - Twitter Card meta tags
  - Share tracking scripts
  - Google Analytics integration
- Configured sharing card dimensions (1200x630)
- Added share event tracking through Google Analytics

### Configuration Changes
- Added metadataBase URL configuration
- Added social sharing meta tags
- Added Google Analytics tracking code
- Updated site title and description for sharing

## [0.1.8] - 2024-04-27

### Changed
- Removed Google Analytics integration
- Simplified share tracking to use console.log
- Updated TypeScript types to remove GA-related definitions

### Technical Details
- Removed Google Analytics script and measurement ID from layout.tsx
- Simplified share tracking function
- Removed unused type definitions from global.d.ts

## [0.1.9] - 2024-04-27

### Added
- Created ShareButton component for testing social sharing functionality
  - Added loading state handling
  - Implemented error handling
  - Added customizable styling through className prop
  - Added TypeScript types for props

### Technical Details
- Created new ShareButton.tsx component
- Added client-side functionality with 'use client' directive
- Implemented share handling with loading states
- Added error boundary for share failures

## [0.2.0] - 2024-04-27

### Removed
- Removed ShareButton component and related functionality
- Simplified sharing implementation to use native sharing only

## [0.2.1] - 2024-04-27

### Fixed
- Updated social sharing image path to use existing card1.jpg instead of non-existent social-share-card.jpg
- Fixed OpenGraph and Twitter Card image references

## [Latest Updates] - 2024-03-27

### Design System Page Updates
- Enhanced Box2 with full interactivity matching DM3Assets:
  - Added drag and drop functionality for images
  - Implemented image preview with proper sizing
  - Added hover effects and visual feedback
  - Included size information display and warnings
  - Added "Click to Change" tooltip
  - Implemented smooth transitions and animations
- Improved layout structure:
  - Removed scroll bars for cleaner appearance
  - Added overflow hidden to prevent unwanted scrolling
  - Fixed width containers for precise positioning
- Maintained basic page structure with:
  - White background
  - Container layout
  - Clean slate for new content

### Footer Improvements
- Added link to Design System page through footer logo
- Enhanced logo interaction with hover effects:
  - Smooth scale animation on hover
  - Text color transition
  - Improved visual feedback

### Navigation Improvements
- Added active link indication in desktop and mobile navigation:
  - Desktop: Active links show in white with permanent underline
  - Mobile: Active links have semi-transparent white background with rounded corners
  - Improved visual feedback for current page location
  - Added smooth transitions between active states
  - Implemented using Next.js usePathname hook for route tracking
- Extended active link indication to footer Quick Links:
  - Matching header navigation style
  - White text and permanent underline for active links
  - Gray text with hover effects for inactive links
  - Consistent visual feedback across all navigation elements

### DesignStudio Component Updates
- Adjusted editable text box positioning in Box3:
  - Increased text box width to 350px for more character space
  - Set fixed height to 40px for single-line text display
  - Positioned text box 10px up from bottom edge of Box3
  - Maintained right alignment with flex layout
  - Added white-space: nowrap and overflow handling for better text containment
  - Optimized padding (5px vertical, 15px horizontal)

### Enhanced
- Advertisement Number functionality
  - Refined default position in lower right corner of Box3
  - Optimized visual feedback:
    - Maintained subtle hover scale effect
    - Removed dragging scale transform
    - Enhanced position guide visibility
    - Improved border contrast
  - Added reset position button
  - Maintains position during image capture
- Footer improvements
  - Added clickable mailto link for email address
  - Added hover effect for better user feedback
  - Improved text styling and spacing

## [Unreleased]

### Enhanced
- Improved favicon implementation
  - Moved favicon files to root public directory for proper serving
  - Removed redundant manual link tags
  - Using Next.js metadata API exclusively for favicon configuration
  - Added shortcut icon and Apple touch icon support

### Added
- Added favicons and social media icons
  - Added favicon-16x16.png for small favicon
  - Added favicon-32x32.png for standard favicon
  - Added facebook_icon.svg for social media links
  - Improved site branding and social media integration
  - Properly linked favicons in HTML head and Next.js metadata

### Fixed
- Updated Design Studio navigation links
  - Changed desktop navigation link from `/designstudio` to `/ds`
  - Changed mobile navigation link from `/designstudio` to `/ds`
  - Updated active link highlighting for `/ds` route
  - Updated card3 link in homepage to point to `/ds`
- Completely removed background from Advertisement Number in captured JPG
  - Created separate display and capture versions of the Advertisement Number
  - Ensured absolutely no background or visual effects appear in the final image
  - Maintained normal interactive features during regular use

## [Unreleased] - 2024-06-09
### Changed
- Reduced navbar link and icon size on desktop to match footer links (`text-sm`, `w-4 h-4`).
- Added 8px gap between navbar link text and underline (active/hover indicator) on desktop only.
- Added Heroicons to all footer QUICK LINKS, matching navbar icons.
- Footer QUICK LINKS underline now appears only on hover and for active link, matching navbar behavior.
- Underline in footer QUICK LINKS now appears under both icon and text, not just text.
- Increased gap between footer quick link text/icon and underline to 8px, made underline 70% width and centered.
- Forced footer QUICK LINKS font size to `text-sm` for all screen sizes to match navbar links.

### Folder Structure
```
dfre-layout-factory/
  DOCS/
    CHANGELOG.md
    INPUTS.md
    PROGRESS.md
  public/
    images/
      card1.jpg
      card2.jpg
      card3.jpg
      gear.png
      facebook_icon.svg
      instagram_icon.svg
      linkedin_icon.svg
      messenger_icon.svg
      pinterest_icon.svg
      reddit_icon.svg
      tiktok_icon.svg
      x.svg
      youtube_icon.svg
    apple-touch-icon.png
    favicon-16x16.png
    favicon-32x32.png
    favicon.ico
  src/
    app/
      design-studio/
        page.tsx
      dm3assets/
        page.tsx
      dm6assets/
        page.tsx
      locations/
        page.tsx
      globals.css
      layout.tsx
      page.tsx
    components/
      DesignStudioCanvas.module.css
      DesignStudioCanvas.tsx
      DM3AssetsHeroLayout.tsx
      DM6AssetsHeroLayout.tsx
      FeatureCard.tsx
      Footer.tsx
      GearIcon.css
      GearIcon.tsx
      Header.tsx
      Hero.tsx
      Typewriter.tsx
    types/
      global.d.ts
    utils/
      share.ts
  netlify.toml
  next-env.d.ts
  package-lock.json
  package.json
  postcss.config.js
  README.md
  tailwind.config.js
  tsconfig.json
  tsconfig.tsbuildinfo
```

## [0.2.3] - 2024-11-20

### Added
- Complete PDF generation system for DFRE Pole Locations
  - Interactive cover page with clickable table of contents
  - 7 location pages with actual map images (JPG format)
  - Professional styling with consistent warm orange color scheme
  - All text selectable for copy/paste
  - All links and maps clickable
  - Internal page links for easy navigation

### Changed  
- Final spacing adjustments: 30mm gap between Google Maps Link and Location Map Preview
- Unified color scheme: All info boxes use warm orange background (#FFF7ED) with golden borders (#FBC02D)
- Layout reorganization: Google Maps Link → Map Preview → Coordinates
- Removed all emojis to prevent strange characters in PDF
- Changed all text colors from blue to dark grey (#374151)

### Fixed
- Overlap issue between Google Maps Link and Location Map Preview
- Map preview border added for clear definition
- Spacing above coordinates section (16mm from header)

## [0.2.2] - 2024-11-20

### Added
- **Multi-page PDF functionality to Locations page** with cover page and advanced features
  - Added "Print PDF" button at top right of page header
  - Integrated jsPDF and html2canvas libraries for professional PDF generation
  - Generates **ONE PDF with multiple pages** (8 pages total: 1 cover + 7 locations):
    - **Page 1**: Cover/Index page with "DFRE Pole Locations" title, table of contents, and document information
    - **Pages 2-8**: Each location on a separate page with location name as header
    - Each location page shows location-specific title (e.g., "Pole: Al Garhoud")
    - Professional white background with modern styling
    - Location name and all coordinate formats (decimal, DMS, short)
    - Google Maps link section with clickable links
    - Embedded map preview captured from iframe
    - Generation timestamp with date and time
    - Page numbering (Page X of Y format)
    - Filename format: `dfre-pole-locations-YYYY-MM-DD.pdf`
  
  - **Advanced PDF Features**:
    - ✅ **Cover page with table of contents** - Complete index of all locations with page numbers
    - ✅ **Document information box** - Shows total locations, pages, and generation date on cover
    - ✅ **Selectable text** - All text in PDF can be selected and copied for easy use
    - ✅ **Clickable hyperlinks** - Google Maps URLs are clickable and open in browser
    - ✅ **Clickable map images** - Map previews are clickable hotspots that open Google Maps
    - ✅ **PDF metadata** - Proper document properties (title, subject, author, keywords, creator)
    - ✅ **Professional pagination** - Each page numbered with total page count (Page X of Y)
    - ✅ **Dynamic headers** - Cover page shows main title, location pages show location names
    - ✅ **Footer disclaimers** - Professional footer on all pages
    - ✅ **Clean text** - Removed emoji characters for professional appearance
  
  - **PDF Styling Features**:
    - Clean, printer-friendly white background
    - Color-coded sections for better readability:
      - Orange header bar for branding on all pages
      - Gray background for coordinates section
      - Yellow background for Google Maps link section
      - Light gray box for document information on cover
    - Professional typography with Helvetica font family
    - Proper margins and spacing (15mm margins)
    - Border decorations and visual separators
    - High-quality map images with improved rendering (1200x600px capture size)
    - Map preview border for clear definition
  
  - **User Experience Enhancements**:
    - Loading state indicator on button ("Generating PDF...")
    - Disabled button state during PDF generation
    - Smooth async processing for all locations
    - Error handling with user-friendly alerts
    - 3-second iframe loading delay per map for quality capture
    - Improved map rendering with larger capture dimensions
    - Foreign object rendering enabled for better iframe capture
  
  - Added PrinterIcon from Heroicons for intuitive button UI

### Technical Details
- Implemented single-document multi-page PDF generation using jsPDF native text functions
- Used jsPDF text rendering instead of image-based approach for selectable text
- Leveraged `pdf.textWithLink()` for clickable hyperlinks in PDF
- Leveraged `pdf.link()` for clickable map image regions
- Configured PDF document properties using `pdf.setProperties()`
- Created temporary DOM containers for map iframe capture per location
- Used html2canvas with CORS support and high-quality scaling (scale: 2) for map images only
- Configured jsPDF with A4 page size in portrait orientation
- Implemented dynamic page layout calculation to fit content properly
- Added automatic page breaks with `pdf.addPage()` between locations
- Proper cleanup of temporary DOM elements after each capture
- Smart text splitting for long URLs with `pdf.splitTextToSize()`
- Color management using RGB values for consistent branding
- Font styling with bold/normal weights and multiple sizes

### Changed
- Refactored from multiple separate PDFs to single multi-page PDF with cover page
- Changed button text from "Print PDFs" to "Print PDF"
- Removed confirmation dialog (no longer needed for single file)
- Improved filename to include generation date for better file management
- Enhanced PDF quality by using native text rendering vs image capture
- Updated page numbering to reflect total pages including cover (Page X of 8 instead of Page X of 7)
- Changed location page headers from generic "DFRE Pole Locations" to specific location names
- Removed timestamp from location pages (only shown in cover page document info)
- Removed emoji characters from clickable link text for professional appearance
- Increased map capture dimensions from 800x450px to 1200x600px for better quality
- Extended iframe loading wait time from 2.5s to 3s for more reliable map rendering

### Dependencies Used
- jspdf: ^3.0.1 (already installed)
- html2canvas: ^1.4.1 (already installed)
- @heroicons/react: ^2.2.0 (already installed)

## [0.3.0] - 2025-05-22

### Added
- **Artwork QC page** for comparing old vs new artworks
  - New route: `/artwork-qc` with `ArtworkQCLayout` component
  - Two side-by-side comparison panels: English Artwork (EN) and Arabic Artwork (عربي)
  - Each panel features a 1280x720 pixel display area (16:9 aspect ratio, responsively scaled)
  - White drop zone background matching dm6assets page style
  - Clickable drop zone opens file browser (auto-detects old/new slot)
  - Drag-and-drop support with auto-detection (first drop = old, second = new)
  - "Old Artwork" (blue) and "New Artwork" (purple) file picker buttons per panel
  - Load status indicators directly under each button
  - "Compare" toggle button flashes between old and new artwork at 500ms intervals
  - "Reset" button clears both images and stops comparison
  - OLD/NEW status badges positioned below the drop zone (outside the artwork area)
  - Image dimensions displayed below the drop zone box
  - "Click to Change" hover overlay when artwork is loaded
  - Instructional footer text
  - Dark theme (#0f172a) consistent with tool pages
- Added "Artwork QC" navigation link with EyeIcon in Header
  - Positioned before "Locations" in both desktop and mobile menus
  - Active state highlighting consistent with other nav links
  - Mobile menu with staggered slide-up animation (400ms delay)
- Renamed `DOCS/` folder to `markdown/`

### Technical Details
- Component: `src/components/ArtworkQCLayout.tsx` (client-side)
- Page: `src/app/artwork-qc/page.tsx` (thin wrapper)
- Uses native `<img>` for pixel-accurate artwork rendering (no Next.js optimization on data URLs)
- Toggle implemented via `setInterval` at 500ms with cleanup on unmount
- Responsive flexbox layout with `flexWrap` for mobile stacking
- FileReader API for client-side image loading
- No additional dependencies required

### Current Folder Structure
```
dfre-layout-factory/
  markdown/
    CHANGELOG.md
    INPUTS.md
    MAP-IMAGES-GUIDE.md
    PROGRESS.md
  public/
    images/
      (existing images)
    favicon-16x16.png
    favicon-32x32.png
  src/
    app/
      artwork-qc/
        page.tsx
      design-studio/
        page.tsx
      dm3assets/
        page.tsx
      dm6assets/
        page.tsx
      locations/
        page.tsx
      globals.css
      layout.tsx
      page.tsx
    components/
      ArtworkQCLayout.tsx
      DesignStudioCanvas.module.css
      DesignStudioCanvas.tsx
      DM3AssetsHeroLayout.tsx
      DM6AssetsHeroLayout.tsx
      FeatureCard.tsx
      Footer.tsx
      GearIcon.css
      GearIcon.tsx
      Header.tsx
      Hero.tsx
      Typewriter.tsx
    types/
      global.d.ts
    utils/
      share.ts
  netlify.toml
  next-env.d.ts
  package-lock.json
  package.json
  postcss.config.js
  README.md
  tailwind.config.js
  tsconfig.json
```

## [0.4.4] - 2026-11-17

### Added
- **DM 3 Assets V2 page** – duplicated from DM 3 Assets with different box sizes
  - New route: `/dm3assets-v2` with `DM3AssetsV2HeroLayout` component
  - Box 1: 672 × 384 px, Box 2: 1248 × 768 px, Box 3: 768 × 192 px
  - Canvas: 1968 × 1818 px (all boxes horizontally centered, same spacing as DM3)
  - All features carried over: drag/drop upload, image capture, resolution report, Load Dubai Logos
  - Captured images prefixed with `DM_Approval_V2_`
- Added "DM 3 Assets V2" navigation link with DocumentDuplicateIcon
  - Desktop navbar: positioned after DM 3 Assets
  - Mobile menu: staggered fade-in animation at 400ms delay
  - Footer quick links: positioned after DM 3 Assets
- **Box dimensions in empty boxes** – added to ALL layout pages
  - Shows "{width} × {height}" between Box number and "Drag & Drop" text
  - Applied to: DM 6 Assets, DM 6 Assets V2, DM 3 Assets, DM 3 Assets V2
  - Provides quick visual reference for required image sizes

### Technical Details
- New component: `src/components/DM3AssetsV2HeroLayout.tsx`
- New page: `src/app/dm3assets-v2/page.tsx`
- Updated: `src/components/Header.tsx` (new nav link + mobile menu)
- Updated: `src/components/Footer.tsx` (new quick link)
- Updated: `src/components/DM6AssetsHeroLayout.tsx` (box dimensions)
- Updated: `src/components/DM6AssetsV2HeroLayout.tsx` (box dimensions)
- Updated: `src/components/DM3AssetsHeroLayout.tsx` (box dimensions)
- Build verified: 10 routes compile successfully, 0 console errors

## [0.4.3] - 2026-11-17

### Added
- **DM 6 Assets V2 page** – duplicated from DM 6 Assets with different box sizes
  - New route: `/dm6assets-v2` with `DM6AssetsV2HeroLayout` component
  - Box 1 & 4: 672 × 384 px
  - Box 2 & 5: 1248 × 768 px
  - Box 3 & 6: 768 × 192 px
  - Canvas: 3045 × 1818 px (recalculated positions maintaining same spacing pattern)
  - Box positions recalculated: 228px left margin, 139px top margin, 94px row 1→2 gap, 100px row 2→3 gap, 93px column gap
  - All features carried over: drag/drop upload, image capture as JPG, resolution report, Load Dubai Logos
  - Captured images prefixed with `DM_Approval_V2_`
  - Load Dubai Logos uses existing placeholder images (proper V2 images to be provided later)
- Added "DM 6 Assets V2" navigation link with DocumentDuplicateIcon
  - Desktop navbar: positioned after DM 6 Assets
  - Mobile menu: staggered fade-in animation at 200ms delay
  - Footer quick links: positioned after DM 6 Assets
  - Active state highlighting consistent with other nav links

### Technical Details
- New component: `src/components/DM6AssetsV2HeroLayout.tsx`
- New page: `src/app/dm6assets-v2/page.tsx`
- Updated: `src/components/Header.tsx` (new nav link + mobile menu entry)
- Updated: `src/components/Footer.tsx` (new quick link)
- Build verified: 9 routes compile successfully, 0 console errors

## [0.4.2] - 2026-11-17

### Changed
- Updated all npm dependencies within semver range (safe, non-breaking updates):
  - next: 16.1.6 → 16.4.6
  - react: 19.2.4 → 19.3.1
  - react-dom: 19.2.4 → 19.3.1
  - jspdf: 4.1.0 → 4.2.1
  - eslint-config-next: 16.1.6 → 16.4.6
  - eslint: 9.39.2 → 9.39.5
  - @types/node: 22.19.7 → 22.20.5
  - @types/react: 19.2.10 → 19.3.0
  - @types/react-dom: 19.2.3 → 19.3.0
  - autoprefixer: 10.4.21 → 10.6.2
  - postcss: 8.5.3 → 8.5.33
  - tailwindcss: 3.4.17 → 3.4.19
  - typescript: 5.8.3 → 5.9.3

### Technical Details
- Skipped major version jumps (would require migration): Tailwind CSS v4.3.5, TypeScript v7.0.2, ESLint v10.15.0, @types/node v26.6.6
- Build verified with Next.js 16.4.6 (Turbopack), all 8 routes compile successfully
- 0 npm vulnerabilities
- 0 browser console errors
- Commands used: `npm update`, `npm outdated`, `npx next build`, `npm run dev`

## [0.4.1] - 2026-06-10

### Enhanced
- **Resolution Report - UI Improvements**
  - Bigger thumbnails: fixed 100px width in UI (120px column), 30mm in PDF - all same width, proportional height
  - Removed "sRGB Color Profile" from specs text (both UI and PDF)

- **Resolution Report - 5 New Features (user-selected from 10 suggestions)**
  1. **'px' unit labels** on all resolution values (e.g. "1280 x 720 px") in both UI and PDF
  2. **Grouped by required resolution** - mismatched images grouped under blue-accented resolution headers with item counts
  3. **Total vs mismatch count** - alert shows "4 of 6 images" instead of just "4 images" for better context
  4. **Red X status column** - visual indicator at the end of each row; drawn with SVG in UI and line strokes in PDF
  5. **Print-friendly light theme** - toggle button (sun/moon icon with "Print"/"Dark" label) switches entire report to white background for browser printing

### Technical Details
- Updated: `src/components/ResolutionReport.tsx` (complete rewrite for theme system, grouping, and new columns)
- Added `useState` for theme toggle state
- Pre-computed global indices with `IndexedBox` type for clean grouped rendering
- Theme object pattern with 25+ color tokens for dark/light modes
- `Array.from(Map.entries())` used for TypeScript compatibility (no downlevelIteration)
- PDF group headers use light blue background (#EFF6FF) with bold blue text
- PDF status X drawn with crossed lines (doc.line) for font-independent rendering
- Updated: `markdown/INPUTS.md`, `markdown/PROGRESS.md`, `markdown/CHANGELOG.md`

## [0.4.0] - 2026-06-10

### Added
- **Resolution Mismatch Report feature** for DM 6 Assets and DM 3 Assets pages
  - New shared component: `ResolutionReport.tsx` for displaying and exporting resolution mismatch data
  - Red "Resolution Report" button appears in controls panel when image mismatches are detected
  - Branded report section below the layout with:
    - Layout Factory header with gear icon and promo title/date
    - Alert banner showing count of mismatched images
    - Table with columns: #, Preview (thumbnail), Filename, Required Resolution, Received Resolution, Difference
    - Color-coded data: green for required, red for received, amber for difference
    - Aspect ratio displayed for both required and received resolutions
  - **PDF Report Download** using jsPDF:
    - Branded header with Layout Factory branding, layout type badge, and date
    - Promo title displayed on report
    - Summary line showing mismatch count
    - Professional table with thumbnails, filenames, required vs received resolutions, and difference
    - Alternating row backgrounds and proper pagination
    - Footer with revision instruction message
    - Filename format: `Resolution_Report_[PromoTitle].pdf`
  - Toggle button switches between "Resolution Report" / "Hide Report"
  - Page becomes scrollable when report is shown, auto-scrolls to report section
  - When all images match, shows green success message instead of table

- **Filename tracking** for uploaded images
  - File names captured during file picker upload, drag-and-drop, and Load Dubai Logos
  - Filenames displayed in the resolution report table for easy client communication
  - Added `fileName` property to Box type in both DM6 and DM3 components

### Technical Details
- New component: `src/components/ResolutionReport.tsx` (shared between DM6 and DM3)
- Updated: `src/components/DM6AssetsHeroLayout.tsx` (filename tracking, report integration)
- Updated: `src/components/DM3AssetsHeroLayout.tsx` (filename tracking, report integration)
- Uses jsPDF for PDF generation with image embedding (thumbnails in PDF)
- Report only shows images with mismatches (filtered view)
- Container overflow switches from 'hidden' to 'auto' when report is visible

### Current Folder Structure
```
dfre-layout-factory/
  markdown/
    CHANGELOG.md
    INPUTS.md
    MAP-IMAGES-GUIDE.md
    PROGRESS.md
  public/
    images/
      (existing images)
    favicon-16x16.png
    favicon-32x32.png
  src/
    app/
      artwork-qc/
        page.tsx
      design-studio/
        page.tsx
      dm3assets/
        page.tsx
      dm6assets/
        page.tsx
      locations/
        page.tsx
      globals.css
      layout.tsx
      page.tsx
    components/
      ArtworkQCLayout.tsx
      DesignStudioCanvas.module.css
      DesignStudioCanvas.tsx
      DM3AssetsHeroLayout.tsx
      DM6AssetsHeroLayout.tsx
      FeatureCard.tsx
      Footer.tsx
      GearIcon.css
      GearIcon.tsx
      Header.tsx
      Hero.tsx
      ResolutionReport.tsx      <-- NEW
      Typewriter.tsx
    types/
      global.d.ts
    utils/
      share.ts
  netlify.toml
  next-env.d.ts
  package-lock.json
  package.json
  postcss.config.js
  README.md
  tailwind.config.js
  tsconfig.json
``` 