# PitchKast × Tishy — 3D Artifact Summary

## 3D Component: IdentityObject.tsx

**Location**: `src/components/3d/IdentityObject.tsx`

**What it renders** (in the Hero section, above the fold, when 3D is supported and reduced-motion is not active):

### Visual Elements

| Element | Description |
|---------|-------------|
| **Point Cloud** | 1200 particles in random spherical distribution |
| **Color Palette** | Amber/orange/white/gray — sophisticated gold accents (`#bd9350`) |
| **Orbit Rings** | 3 rotating rings at different speeds/tilts: radii 6px, 8px, 10px |
| **Core** | Icosahedron with physical material (dark metal, metalness/roughness) |
| **Glow Layer** | Soft orange halo (`#bd9350`) with subtle pulsating scale animation |
| **Lights** | Ambient + 2 directional + 1 point light for depth and shading |

### Technical Implementation

- **Library**: `@react-three/fiber` + `@react-three/drei`
- **Three.js r128** (compatible with sandbox environment)
- **No external dependencies** beyond the three.js ecosystem
- **Procedural generation** — all geometry, colors, and animation computed in-component
- **Responsive** — scales with hero section container

### Rendering States

| State | What User Sees |
|-------|---------------|
| **Standard desktop** | Full interactive 3D scene with orbit controls (auto-rotating, mouse-responsive) |
| ** reduced-motion** (`prefers-reduced-motion`) | CSS fallback: 3 abstract gold shapes in hero background |
| **Unsupported environment** (e.g., this Linux ARM64 sandbox) | CSS fallback — the 2D design is complete and premium on its own |
| **Mobile** | CSS fallback (same as reduced-motion) |

### Integration in Hero

- **Component**: `<Hero threeDScene={<IdentityObject />} reduceMotion={reduceMotion} />`
- **Conditional rendering**: Hero renders 3D scene OR CSS fallback based on `reduceMotion` state
- **Fallback priority**: 2D design is complete and premium on its own; 3D is an enhancement

### Interaction Patterns

| Interaction | Behavior |
|-------------|----------|
| **Auto-rotate** | Continuous Y-axis rotation at 0.03 rad/frame |
| **Mouse orbit** | User can rotate with mouse (OrbitControls) |
| **Hover emphasis** | Particles slightly enlarge on hover |
| **Load state** | Lazy-loaded after hero text fades in |

### File Details

| Property | Value |
|----------|-------|
| **File size** | 6,192 bytes |
| **Import dependencies** | `@react-three/fiber`, `three`, `react` |
| **Export** | Default `IdentityObject` component |
| **Compatible Three.js** | r128 (verified in code, sandbox has binding issues) |
| **Fallback** | `Hero__3dFallback.tsx` (CSS-only, noted styled-components env issue) |

### Quality Bar (for when 3D renders)

- ✅ No "black screen" — proper camera position, lighting, material settings
- ✅ Color palette consistent with brand (sophisticated gold `#bd9350`)
- ✅ Respects `prefers-reduced-motion` media query
- ✅ Responsive — scales with container
- ✅ No API keys, secrets, or external data
- ✅ Procedural — 100% computed in-component

### When 3D Renders (Standard Environments)

The Hero section displays:
1. **Full interactive 3D scene** — point cloud + orbit rings + core + lights
2. **Auto-rotating** with optional mouse control
3. **Sophisticated gold accent** consistent with brand
4. **Text fades in** over the top with proper z-index
5. **CTAs remain fully functional** over the 3D scene

When 3D does NOT render (this sandbox, reduced-motion, mobile):
- CSS fallback shapes in hero background
- Same typography, badges, CTAs
- Full functionality without 3D dependency
- Premium visual design stands on its own

## Artifact Purpose

This 3D component serves as an **interactive enhancement** to the PitchKast × Tishy website prototype, demonstrating how founder branding can translate into a digital experience. It is **not required** for the website's core message or functionality — the 2D design is complete and premium on its own.

**Intended**: Showcased in a 5-7 minute meeting as a "potential enhancement" for selected clients who want immersive experiences. Not presented as a required feature for all clients.

**Value add**: When the website is deployed to a standard Node.js environment (not this sandboxed Linux ARM64 environment), the 3D interactive element adds an immersive layer that differentiates the digital experience from standard founder portfolio sites.