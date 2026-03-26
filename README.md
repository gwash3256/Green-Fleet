# 🚗 GreenFleet AI

**AI-powered fleet intelligence without expensive IoT hardware.** GreenFleet AI is an intelligent fleet management dashboard that leverages machine learning to optimize fuel consumption, predict vehicle maintenance, and reduce carbon emissions in real-time.

## 📋 About GreenFleet

GreenFleet AI empowers fleet operators with:

- Predictive Maintenance: Detect equipment failures before they happen using advanced ML algorithms
- Fuel Optimization: Track, analyze, and reduce fuel consumption intelligently across your fleet
- Route Intelligence: Optimize routes for time efficiency and cost savings
- Carbon Footprint Tracking: Monitor and reduce CO₂ emissions per vehicle
- Professional Analytics Dashboard: Real-time insights with intuitive, warm-themed visualizations

Designed for modern logistics companies, GreenFleet operates without expensive IoT infrastructure, making enterprise-grade fleet analytics accessible and cost-effective.

---

## Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/gwash3256/Green-Fleet.git
cd Green-Fleet

# Install dependencies
npm install
```

### Development

```bash
# Start dev server with hot reload
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```
##  Project Structure

```
Green-Fleet/
├── src/
│   ├── pages/              # Page components
│   │   ├── LandingPage.tsx   # Public landing page
│   │   ├── Dashboard.tsx      # Main analytics dashboard
│   │   ├── Analytics.tsx      # Detailed analytics view
│   │   └── Login.tsx          # Authentication page
│   ├── components/         # Reusable UI components
│   │   └── layout/
│   │       ├── Navbar.tsx     # Navigation header
│   │       └── Footer.tsx     # Footer component
│   ├── layouts/            # Layout wrappers
│   │   └── mainLayout.tsx    # Main app layout
│   ├── hooks/              # Custom React hooks
│   │   └── useFetch.ts      # API data fetching
│   ├── services/           # API & external services
│   │   └── api.ts          # Axios instance config
│   ├── styles.css          # Global styling (warm beige theme)
│   ├── index.css           # CSS entry point
│   ├── App.tsx             # Main app component with routing
│   └── main.tsx            # React DOM render entry
├── public/                 # Static assets
├── package.json             # Dependencies & scripts
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite build configuration
```
##  Tech Stack

**Frontend Framework** | React 19 + TypeScript |
**Build Tool** | Vite 8 |
**Routing** | React Router v7 |
**Styling** | Custom CSS (warm beige gradient theme) |
**HTTP Client** | Axios |
**Icons** | React Icons (FontAwesome) |
**Linting** | ESLint + TypeScript ESLint |

---

##  Key Features

### Landing Page
- Hero section with compelling value proposition
- Statistics showcase (25% fuel savings, 40% downtime reduction, 18% CO₂ reduction)
- Feature highlights with smooth animations
- Call-to-action buttons → Dashboard / Login

### Dashboard
- KPI cards displaying real-time fleet metrics
- Fuel trends visualization placeholder
- Vehicle health monitoring panel
- Recent activity feed
- Responsive grid layout

### Analytics (In Progress)
- Dedicated analytics view for deep-dive analysis
- Custom chart configurations

### Navigation
- Responsive navbar with glassy effect
- Warm gradient theme throughout
- Professional spacing and typography

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:5000
```

## 📝 Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint checks
```


## 📄 License

MIT License - See LICENSE file for details.


**Built with enthusiasm for smarter fleet management.**
