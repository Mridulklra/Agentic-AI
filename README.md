# AI Drug Repurposing Platform
### EY TechAthon 6.0 - Static Prototype

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Status](https://img.shields.io/badge/status-prototype-orange.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**Accelerating drug discovery through AI-powered multi-agent analysis**

[View Demo](#) • [Report Bug](#) • [Request Feature](#)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [Mock Data Format](#mock-data-format)
- [Customization](#customization)
- [From Prototype to Production](#from-prototype-to-production)
- [Testing Checklist](#testing-checklist)
- [Future Enhancements](#future-enhancements)
- [Team](#team)

---

## 🎯 Overview

This is a **static HTML/CSS/JS prototype** demonstrating an AI-powered drug repurposing platform that uses multiple specialized agents to analyze pharmaceutical compounds for new therapeutic opportunities.

The platform simulates how AI agents would:
- 🔬 Mine PubMed literature for relevant research
- 🧪 Search clinical trial databases for safety/efficacy data
- ⚖️ Analyze patent landscapes for IP constraints
- 📊 Evaluate market potential and competitive positioning
- 🧠 Synthesize findings using large language models

**Key Value Proposition:**
- Reduces drug discovery time from **10-15 years to minutes**
- Cuts early-stage research costs by **50-60%**
- Identifies hidden therapeutic opportunities in existing drugs

---

## ✨ Features

### Core Functionality
- ✅ **Multi-Agent Simulation**: Realistic orchestration of 5 specialized AI agents
- ✅ **Real-Time Progress Tracking**: Animated stepper showing agent activity and logs
- ✅ **Interactive Results Dashboard**: Charts, evidence lists, and market insights
- ✅ **Evidence Deep-Dive**: Modal views for detailed literature, trials, and patents
- ✅ **Data Export**: Download reports as JSON or PDF (mock)
- ✅ **Admin Panel**: Query history, saved searches, and analytics

### Design & UX
- ✅ **Responsive Design**: Mobile-first approach (≤640px, 641-1024px, ≥1025px)
- ✅ **Premium UI**: Custom design system with CSS variables and BEM methodology
- ✅ **Smooth Animations**: Fade-ins, slide-ups, and progress indicators
- ✅ **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

### Technical
- ✅ **Vanilla JavaScript**: No frameworks required (modular ES6+)
- ✅ **Chart.js Integration**: Bar, doughnut, and pie charts for visualizations
- ✅ **LocalStorage Persistence**: Save queries, results, and preferences
- ✅ **Mock Data System**: Deterministic JSON files for 4 drugs

---

## 🛠 Technology Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | HTML5, CSS3 (BEM methodology), Vanilla JavaScript (ES6+) |
| **Styling** | Custom CSS Variables, Google Fonts (Inter, Space Grotesk) |
| **Icons** | Font Awesome 6.5.1 |
| **Charts** | Chart.js 4.4.1 |
| **Storage** | localStorage (saved queries), sessionStorage (workflow state) |
| **Architecture** | Single-page app style with modular components |

**No build tools or npm dependencies required!** Just open `index.html` in a browser.

---

## 📁 Project Structure

```
Drug Suggestion prototype/
│
├── index.html                    # Landing page (hero, features, workflow)
├── input.html                    # Drug query input form
├── processing.html               # Real-time agent activity viewer
├── results.html                  # Analysis results dashboard
├── prototype-screens.html        # Demo gallery and screenshots
├── admin.html                    # Admin panel for query management
│
├── css/
│   ├── styles.css                # Core design system (2,819 lines)
│   │   ├── CSS Variables (colors, typography, spacing)
│   │   ├── Base styles (reset, typography, utilities)
│   │   ├── Layout components (header, footer, container)
│   │   └── Responsive media queries
│   │
│   └── components.css            # Reusable components (1,012 lines)
│       ├── Cards (.card variants)
│       ├── Buttons (.btn--primary, .btn--outline, etc.)
│       ├── Forms (.form-group, .form-input, .form-select)
│       ├── Modals (.modal, .modal__backdrop)
│       ├── Progress indicators (.progress, .spinner)
│       └── Animations (fade-in, slide-up, pulse)
│
├── js/
│   ├── app.js                    # Main app utilities (161 lines)
│   │   ├── Mobile menu toggle
│   │   ├── Utility functions (formatDate, formatTime, debounce)
│   │   ├── Storage helpers (saveToStorage, loadFromStorage)
│   │   └── Smooth scroll and intersection observers
│   │
│   ├── agents.js                 # Multi-agent simulation engine (186 lines)
│   │   ├── AGENT_CONFIG (duration, steps for each agent)
│   │   ├── startAgentSimulation() - orchestrator
│   │   ├── runAgent() - executes individual agent
│   │   └── generateMockResults() - fallback data
│   │
│   ├── ui.js                     # UI helpers and result display (227 lines)
│   │   ├── Modal management (openModal, closeModal)
│   │   ├── Evidence detail views (showEvidenceDetails)
│   │   ├── Report download (downloadReport)
│   │   └── Display functions (displayLiterature, displayTrials, etc.)
│   │
│   └── charts.js                 # Chart.js visualizations (150 lines)
│       ├── createEvidenceChart() - horizontal bar chart
│       ├── createTrialsChart() - doughnut chart (phase distribution)
│       └── createPatentChart() - pie chart (risk assessment)
│
├── data/
│   └── mock/
│       ├── metformin.json        # Type 2 diabetes → PCOS, aging (314 lines)
│       ├── aspirin.json          # CVD prevention → colorectal cancer (314 lines)
│       ├── ibuprofen.json        # Pain → Alzheimer's disease (320 lines)
│       └── simvastatin.json      # Hyperlipidemia → rheumatoid arthritis (298 lines)
│
└── assets/
    ├── images/                   # Placeholder for hero images, logos
    ├── icons/                    # Placeholder for custom icons (if any)
    └── demo.mp4                  # Placeholder for demo video (to be recorded)
```

**Key File Responsibilities:**

| File | Purpose | Lines | Dependencies |
|------|---------|-------|--------------|
| `css/styles.css` | Design tokens, base styles, layout | 2,819 | None |
| `css/components.css` | Reusable UI components | 1,012 | `styles.css` |
| `js/app.js` | Core utilities and initialization | 161 | None |
| `js/agents.js` | Multi-agent orchestration | 186 | `app.js` |
| `js/ui.js` | Results display and modals | 227 | `app.js`, `charts.js` |
| `js/charts.js` | Chart.js implementations | 150 | Chart.js CDN |

---

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- No server or build tools required!

### Installation

1. **Clone or download this repository**
   ```bash
   git clone <repository-url>
   cd "Drug Suggestion prototype"
   ```

2. **Open in browser**
   - Simply open `index.html` in your browser
   - Or use a local server (optional):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (http-server)
     npx http-server -p 8000
     ```
   - Navigate to `http://localhost:8000`

3. **Explore the prototype**
   - Landing page: `index.html`
   - Start an analysis: Click "Start Analysis" → Enter drug name → See agents in action
   - View demo: `prototype-screens.html`
   - Admin panel: `admin.html`

### Quick Test Flow

1. **Landing Page** (`index.html`)
   - Review features and value proposition
   - Click "Start Analysis"

2. **Input Form** (`input.html`)
   - Enter: `Metformin`
   - Target Disease (optional): `PCOS`
   - Select: "Standard Search"
   - Click "Start Analysis"

3. **Processing** (`processing.html`)
   - Watch 5 agents execute sequentially
   - See real-time logs and progress
   - Automatically redirects to results (~30 seconds)

4. **Results** (`results.html`)
   - View confidence score (87%)
   - Explore literature, trials, patents
   - Check interactive charts
   - Click evidence items to see details
   - Try "Download JSON" or "Save Query"

5. **Admin Panel** (`admin.html`)
   - See query history
   - Re-run saved analyses
   - Clear all data

---

## 🔍 How It Works

### Workflow Architecture

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Landing   │ ───> │    Input    │ ───> │ Processing  │ ───> │   Results   │
│  (Hero CTA) │      │   (Form)    │      │  (Agents)   │      │ (Dashboard) │
└─────────────┘      └─────────────┘      └─────────────┘      └─────────────┘
                            │                     │                     │
                            ↓                     ↓                     ↓
                     sessionStorage         AGENT_CONFIG          charts.js
                     { drugName,            { duration,           { Evidence,
                       targetDisease,         steps[] }             Trials,
                       searchDepth }                                Patents }
```

### Multi-Agent Simulation

**Five Specialized Agents (Sequential Execution):**

1. **Literature Agent** (`agents.js`)
   - Simulates PubMed searches for research papers
   - Returns: Title, authors, journal, DOI, PubMed ID, citations, relevance score
   - Duration: 15-25 seconds (varies by search depth)

2. **Clinical Trials Agent**
   - Simulates ClinicalTrials.gov API queries
   - Returns: NCT ID, phase, status, enrollment, sponsor, outcomes
   - Duration: 10-18 seconds

3. **Patent Agent**
   - Simulates USPTO and patent database searches
   - Returns: Patent numbers, holders, expiration dates, risk assessment
   - Duration: 8-15 seconds

4. **Market Agent**
   - Simulates market research and competitive analysis
   - Returns: Market size, growth projections, key drivers, challenges
   - Duration: 12-20 seconds

5. **LLM Summarizer**
   - Simulates GPT-4/Claude synthesis of findings
   - Returns: Confidence score, key findings, prioritized recommendations
   - Duration: 5-10 seconds

**Agent Configuration Example:**
```javascript
const AGENT_CONFIG = {
  'Literature Agent': {
    duration: { quick: 8000, standard: 15000, deep: 25000 },
    steps: [
      'Connecting to PubMed API...',
      'Searching biomedical literature...',
      'Filtering relevant publications...',
      'Analyzing citation networks...',
      'Ranking by relevance...'
    ]
  },
  // ... other agents
};
```

### Data Flow

1. **User Input** → `sessionStorage.setItem('analysisQuery', JSON.stringify(query))`
2. **Processing** → `startAgentSimulation()` executes agents sequentially
3. **Mock Data** → Load from `data/mock/{drugName}.json` or generate fallback
4. **Results** → Parse JSON → Populate UI → Initialize Chart.js
5. **Persistence** → Save to `localStorage` if user clicks "Save Query"

---

## 📊 Mock Data Format

Each mock data file (`data/mock/{drugName}.json`) follows this schema:

```json
{
  "query": {
    "drugName": "Metformin",
    "targetDisease": "PCOS",
    "searchDepth": "standard",
    "timestamp": "2025-01-15T14:23:00Z",
    "analysisTime": "4m 53s"
  },
  "summary": {
    "confidence": 87,
    "opportunities": 5,
    "keyFinding": "Short summary of main finding...",
    "riskLevel": "low|medium|high",
    "patentStatus": "expired|active"
  },
  "literature": [
    {
      "id": "lit-001",
      "title": "Paper Title",
      "authors": "Smith J, Doe A, et al.",
      "journal": "Nature Medicine",
      "year": 2020,
      "doi": "10.1038/...",
      "pubmedId": "12345678",
      "citations": 543,
      "relevanceScore": 94,
      "summary": "Key findings summary...",
      "evidenceStrength": "high|medium|low"
    }
    // ... 5-8 papers
  ],
  "clinicalTrials": [
    {
      "id": "trial-001",
      "nctId": "NCT01234567",
      "title": "Trial Title",
      "phase": "Phase 3",
      "status": "Completed|Active|Recruiting",
      "enrollment": 500,
      "sponsor": "University or Company",
      "startYear": 2015,
      "completionYear": 2020,
      "primaryOutcome": "Description...",
      "results": "Summary of findings...",
      "relevance": "high|medium|low",
      "url": "https://clinicaltrials.gov/study/NCT01234567"
    }
    // ... 4-6 trials
  ],
  "patents": {
    "total": 45,
    "relevant": 12,
    "expirationStatus": "expired|mostly_expired|active",
    "riskAssessment": "Low|Medium|High",
    "keyPatents": [
      {
        "id": "US1,234,567",
        "title": "Patent Title",
        "holder": "Company or University",
        "filingYear": 2005,
        "expirationYear": 2025,
        "status": "Active|Expired",
        "claims": "Description of claims..."
      }
      // ... 3-5 patents
    ],
    "summary": "Overall patent landscape assessment..."
  },
  "marketAnalysis": {
    "currentMarketSize": "$2.5B",
    "indication": "Current use (potential repurposing use)",
    "estimatedRepurposingMarket": "$15B+",
    "competitivePosition": "Strong|Moderate|Weak",
    "regulatoryPathway": "FDA 505(b)(2)|New Drug Application",
    "estimatedTimeline": "3-5 years",
    "keyDrivers": ["Driver 1", "Driver 2"],
    "challenges": ["Challenge 1", "Challenge 2"],
    "partnerships": ["Partner 1", "Partner 2"]
  },
  "recommendations": [
    {
      "priority": 1,
      "action": "Specific action item",
      "rationale": "Why this matters...",
      "timeline": "6-12 months",
      "resources": "Low|Moderate|High"
    }
    // ... 3-5 recommendations
  ]
}
```

**Adding New Mock Data:**

1. Copy an existing file (e.g., `metformin.json`)
2. Rename to `{drugName}.json` (lowercase, no spaces)
3. Update all fields with new drug's data
4. Test by entering the drug name in `input.html`

---

## 🎨 Customization

### Color Scheme

Edit CSS variables in `css/styles.css`:

```css
:root {
  /* Primary Colors */
  --color-primary: #0EA5E9;       /* Blue */
  --color-accent: #8B5CF6;        /* Purple */
  
  /* Semantic Colors */
  --color-success: #10B981;       /* Green */
  --color-warning: #F59E0B;       /* Orange */
  --color-danger: #EF4444;        /* Red */
  
  /* Typography */
  --font-family-sans: 'Inter', sans-serif;
  --font-family-display: 'Space Grotesk', sans-serif;
}
```

### Typography

Replace Google Fonts in `<head>` of each HTML file:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap" rel="stylesheet">
```

### Agent Configuration

Modify timing and steps in `js/agents.js`:

```javascript
const AGENT_CONFIG = {
  'Your Custom Agent': {
    duration: { quick: 5000, standard: 10000, deep: 15000 },
    steps: [
      'Step 1...',
      'Step 2...',
      'Step 3...'
    ]
  }
};
```

### Charts

Customize Chart.js styling in `js/charts.js`:

```javascript
const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'bottom',
      labels: { color: '#yourColor' }
    }
  }
};
```

---

## 🔄 From Prototype to Production

This is a **static prototype**. To build a production system:

### 1. Backend API Development

**Replace mock data with real API calls:**

```javascript
// Example: Replace in js/ui.js
async function fetchRealLiterature(drugName) {
  const response = await fetch(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${drugName}&retmode=json`);
  const data = await response.json();
  // Parse and format results
}
```

**Data Source APIs:**

| Source | API Documentation |
|--------|------------------|
| **PubMed** | https://www.ncbi.nlm.nih.gov/books/NBK25501/ |
| **ClinicalTrials.gov** | https://clinicaltrials.gov/data-api/api |
| **USPTO** | https://developer.uspto.gov/api-catalog |
| **OpenFDA** | https://open.fda.gov/apis/ |
| **Market Data** | Commercial APIs (e.g., GlobalData, Evaluate Pharma) |

### 2. AI Agent Implementation

**Use frameworks like:**
- **LangChain** (Python/JS): Multi-agent orchestration
- **AutoGen** (Microsoft): Conversational agents
- **CrewAI**: Specialized for multi-agent workflows

**Example LangChain Agent:**
```python
from langchain.agents import initialize_agent, Tool
from langchain.llms import OpenAI

tools = [
    Tool(name="PubMed Search", func=pubmed_search_function),
    Tool(name="Clinical Trials", func=trials_search_function),
    # ... other tools
]

agent = initialize_agent(tools, OpenAI(temperature=0), agent="zero-shot-react-description")
result = agent.run("Analyze Metformin for PCOS")
```

### 3. Database & Caching

- **Store results**: PostgreSQL, MongoDB for persistence
- **Cache API calls**: Redis to avoid redundant queries
- **Vector database**: Pinecone, Weaviate for semantic search

### 4. Authentication & Authorization

- **User accounts**: Clerk, Auth0, or custom JWT
- **Role-based access**: Admin vs. Researcher permissions
- **API rate limiting**: Protect backend resources

### 5. Deployment

**Frontend:**
- Static hosting: Vercel, Netlify, GitHub Pages
- CDN: Cloudflare for global distribution

**Backend:**
- Serverless: AWS Lambda, Google Cloud Functions
- Containerized: Docker + Kubernetes
- Managed: Railway, Render, Fly.io

### 6. Cost Optimization

| Component | Estimated Monthly Cost |
|-----------|----------------------|
| LLM API (GPT-4) | $500-$2,000 (depends on usage) |
| Data APIs (PubMed, etc.) | Free-$500 |
| Cloud hosting | $50-$200 |
| Database | $25-$100 |
| **Total** | **$575-$2,800** |

**Cost-saving strategies:**
- Use open-source LLMs (Llama 3, Mistral) via Ollama
- Implement aggressive caching (Redis)
- Batch API requests
- Use serverless for spiky workloads

---

## ✅ Testing Checklist

### Functional Testing

- [ ] **Landing Page** (`index.html`)
  - [ ] Hero section loads with animations
  - [ ] Feature cards display correctly
  - [ ] CTA buttons navigate to `input.html`
  - [ ] Mobile menu toggle works

- [ ] **Input Form** (`input.html`)
  - [ ] Drug name field validates (required)
  - [ ] Target disease field accepts optional input
  - [ ] Search depth radio buttons selectable
  - [ ] Form submits and saves to sessionStorage
  - [ ] Redirects to `processing.html`
  - [ ] Recent searches load from localStorage

- [ ] **Processing** (`processing.html`)
  - [ ] Query info displays (drug name, depth)
  - [ ] 5 agents execute sequentially
  - [ ] Progress bar animates
  - [ ] Activity log populates with steps
  - [ ] Agents change state: pending → active → completed
  - [ ] Auto-redirects to `results.html` after completion

- [ ] **Results Dashboard** (`results.html`)
  - [ ] Summary card shows confidence score
  - [ ] Literature section displays 6+ papers
  - [ ] Trials section displays 4+ trials
  - [ ] Patents section displays key patents
  - [ ] Charts render (evidence bar, trials doughnut, patent pie)
  - [ ] Modal opens when clicking evidence details
  - [ ] "Download JSON" exports results
  - [ ] "Save Query" persists to localStorage

- [ ] **Admin Panel** (`admin.html`)
  - [ ] Stats cards show correct metrics
  - [ ] Recent queries table populated
  - [ ] Saved queries table populated
  - [ ] "Re-run" button launches new analysis
  - [ ] "Delete" removes saved query
  - [ ] "Clear All Data" wipes localStorage

### Browser Compatibility

- [ ] Chrome/Edge (Chromium 90+)
- [ ] Firefox 88+
- [ ] Safari 14+ (macOS/iOS)
- [ ] Mobile Chrome (Android)
- [ ] Mobile Safari (iOS)

### Responsive Design

- [ ] **Mobile** (≤640px)
  - [ ] Single-column layouts
  - [ ] Mobile menu hamburger icon
  - [ ] Touch-friendly button sizes (min 44x44px)
  - [ ] Readable font sizes (≥16px body)

- [ ] **Tablet** (641-1024px)
  - [ ] 2-column grids where appropriate
  - [ ] Proper spacing and alignment

- [ ] **Desktop** (≥1025px)
  - [ ] Full-width layouts with max-width: 1200px
  - [ ] Hover states on interactive elements
  - [ ] Optimal chart sizing

### Accessibility

- [ ] Semantic HTML (`<header>`, `<main>`, `<footer>`, `<section>`)
- [ ] Proper heading hierarchy (h1 → h2 → h3)
- [ ] Alt text for images (if added)
- [ ] ARIA labels for interactive elements
- [ ] Keyboard navigation (Tab, Enter, Escape)
- [ ] Color contrast ≥4.5:1 (WCAG AA)

### Performance

- [ ] Page load time <2 seconds
- [ ] No console errors in browser DevTools
- [ ] Charts render without flickering
- [ ] Smooth animations (60fps)
- [ ] No memory leaks (check DevTools Memory tab)

---

## 🚧 Future Enhancements

### Phase 1: Enhanced Prototype
- [ ] Add more mock data files (10+ drugs)
- [ ] Implement dark mode toggle
- [ ] Add drug comparison feature (side-by-side)
- [ ] Export reports as PDF (use jsPDF library)
- [ ] Add loading states and skeleton screens

### Phase 2: Backend Integration
- [ ] Connect to real PubMed API
- [ ] Integrate ClinicalTrials.gov API
- [ ] Build patent search backend
- [ ] Add LLM summarization (OpenAI/Anthropic)
- [ ] Implement user authentication

### Phase 3: Advanced Features
- [ ] Real-time collaboration (multiple users)
- [ ] Machine learning for confidence scoring
- [ ] Natural language query interface
- [ ] Automated report generation
- [ ] Email alerts for new findings

### Phase 4: Enterprise
- [ ] Multi-tenant architecture
- [ ] SSO integration (SAML, OAuth)
- [ ] Audit logs and compliance tracking
- [ ] Custom branding per organization
- [ ] API for third-party integrations

---

## 👥 Team

**Mridul Kalra**  
*Full-Stack Developer & AI Architect*

**Skills:**
- AI & Multi-Agent Systems (CrewAI, LLMs, LangChain)
- Full-Stack Development (Python, JavaScript, APIs)
- Data Integration & Analysis
- Business & Strategy

**Contact:**
- GitHub: [@mridulkalra](#)
- LinkedIn: [mridulkalra](#)
- Email: [mridul@example.com](#)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **EY TechAthon 6.0** for the challenge and opportunity
- **PubMed/NCBI** for open-access biomedical literature
- **ClinicalTrials.gov** for clinical trial data
- **Chart.js** for beautiful, responsive charts
- **Font Awesome** for comprehensive icon library
- **Google Fonts** for beautiful typography

---

## 📞 Support

For questions, feedback, or collaboration:

- **Issues**: Open an issue on GitHub
- **Discussions**: Start a discussion in the repo
- **Email**: Contact the team directly

---

<div align="center">

**Built with ❤️ for EY TechAthon 6.0**

*Accelerating the future of pharmaceutical innovation*

</div>
