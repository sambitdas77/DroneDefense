# Design Guidelines: Autonomous Drone Swarm Simulation System

## Design Approach
**Selected Approach**: Hybrid - Reference-based (inspired by command & control interfaces like Linear/Notion for clean organization) with Material Design system elements for data visualization and technical interface components.

**Justification**: This is a utility-focused application requiring both technical precision and visual clarity for mission-critical drone operations. Users need efficient data processing while maintaining situational awareness.

## Core Design Elements

### Color Palette
**Primary Colors**:
- Background: 220 25% 6% (dark command center aesthetic)
- Surface: 220 20% 12% 
- Primary Blue: 210 100% 60% (drone indicators, active states)
- Success Green: 120 70% 50% (friendly units, successful operations)
- Warning Orange: 30 90% 55% (alerts, medium threats)
- Danger Red: 0 85% 60% (enemy units, critical threats)

**Accent Colors**:
- Electric Blue: 200 100% 70% (UI highlights, selected states)
- Neutral Gray: 220 10% 40% (secondary text, borders)

### Typography
- **Primary**: Inter (via Google Fonts CDN)
- **Monospace**: JetBrains Mono (for technical data, coordinates)
- Hierarchy: text-4xl/3xl for headers, text-lg for body, text-sm for technical data

### Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, h-8) for consistent rhythm across command interfaces.

### Component Library

#### Navigation
- Top command bar with mission status, user profile, and system controls
- Left sidebar with collapsible sections: Active Missions, Drone Fleet, Scenarios, Settings
- Breadcrumb navigation for deep scenario configurations

#### Data Displays
- **Drone Status Cards**: Compact cards showing ID, position, battery, mission status with color-coded borders
- **3D Visualization Panel**: Central area with dark background, grid overlay, and floating UI controls
- **Metrics Dashboard**: Real-time counters, progress bars, and status indicators
- **Timeline Component**: Mission events and drone actions in chronological order

#### Forms & Controls
- **Scenario Builder**: Step-by-step configuration with parameter sliders and dropdown selectors
- **Command Console**: Quick action buttons for emergency stops, formation changes, target assignment
- **Authentication**: Clean Gmail OAuth integration with minimal branding

#### Overlays
- **Mission Briefing Modal**: Full-screen overlay with scenario details and objectives
- **Drone Detail Drawer**: Slide-out panel with comprehensive drone information and controls
- **Alert System**: Toast notifications for critical events and system status

### Visual Treatment
- **Contrast**: High contrast for readability in operational environments
- **Backgrounds**: Subtle grid patterns on 3D visualization areas
- **Borders**: 1px borders in neutral gray for component separation
- **Shadows**: Minimal use - only for floating panels and modals
- **Gradients**: Subtle radial gradients on critical alert backgrounds

### Images
No large hero images required. Focus on:
- Small drone icons/avatars for fleet identification
- Mission type icons (surveillance, patrol, defense)
- Status indicator graphics (battery levels, signal strength)
- Tactical map overlays and terrain representations

### Animations
**Minimal Use Only**:
- Smooth transitions for panel slides (300ms ease)
- Subtle pulse effect on critical alerts
- Live position updates on 3D visualization
- Loading states for simulation processing

### Key Design Principles
1. **Operational Clarity**: Every element serves mission objectives
2. **Information Hierarchy**: Critical data prominently displayed
3. **Rapid Decision Making**: Quick access to controls and status
4. **Dark Interface**: Reduces eye strain during extended operations
5. **Consistent Spacing**: Predictable layout patterns for muscle memory

This design creates a professional command and control interface that balances technical functionality with modern usability standards.