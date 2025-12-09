/**
 * AI Agents Simulator
 * Simulates the multi-agent drug repurposing analysis
 */

// Time elapsed tracker
let startTime = Date.now();
let progressInterval;

// Agent simulation configuration
const AGENT_CONFIG = {
  literature: {
    name: 'Literature Mining Agent',
    duration: { quick: 15000, standard: 25000, deep: 40000 }, // milliseconds
    steps: [
      'Connecting to PubMed API...',
      'Searching biomedical literature database...',
      'Found 1,247 relevant papers',
      'Filtering by relevance and publication date...',
      'Extracting key findings from top papers...',
      'Analyzing therapeutic mechanisms...',
      'Identifying drug-disease associations...',
      'Literature scan complete. 156 papers prioritized.'
    ]
  },
  trials: {
    name: 'Clinical Trials Scanner',
    duration: { quick: 12000, standard: 20000, deep: 35000 },
    steps: [
      'Connecting to ClinicalTrials.gov API...',
      'Searching trial registry...',
      'Found 89 clinical trials',
      'Analyzing trial phases and outcomes...',
      'Extracting patient population data...',
      'Reviewing trial endpoints and results...',
      'Identifying successful repurposing patterns...',
      'Clinical trials analysis complete. 23 active trials found.'
    ]
  },
  patents: {
    name: 'Patent Intelligence Agent',
    duration: { quick: 10000, standard: 18000, deep: 30000 },
    steps: [
      'Connecting to USPTO database...',
      'Searching patent filings...',
      'Found 67 related patents',
      'Analyzing patent claims and scope...',
      'Assessing freedom-to-operate...',
      'Identifying similar compounds...',
      'Evaluating IP risk level...',
      'Patent analysis complete. Medium IP risk detected.'
    ]
  },
  market: {
    name: 'Market Analysis Agent',
    duration: { quick: 8000, standard: 15000, deep: 25000 },
    steps: [
      'Analyzing market opportunity...',
      'Evaluating unmet medical needs...',
      'Researching competitive landscape...',
      'Assessing target patient population size...',
      'Calculating commercial viability score...',
      'Reviewing reimbursement landscape...',
      'Market analysis complete. High commercial potential identified.'
    ]
  },
  summarizer: {
    name: 'AI Summarizer',
    duration: { quick: 5000, standard: 10000, deep: 15000 },
    steps: [
      'Initializing GPT-4 synthesis model...',
      'Aggregating findings from all agents...',
      'Identifying key therapeutic opportunities...',
      'Calculating confidence scores...',
      'Generating evidence-based recommendations...',
      'Creating visual data representations...',
      'Compiling comprehensive report...',
      'Analysis complete! Generating results page...'
    ]
  }
};

/**
 * Start the agent simulation
 */
async function startAgentSimulation(query) {
  const depth = query.depth || 'standard';
  const agents = ['literature', 'trials', 'patents', 'market', 'summarizer'];
  
  // Update overall status
  updateStatus('Initializing multi-agent system...', 0);
  addLogEntry('System initialized successfully', 'system');
  addLogEntry(`Starting ${depth} analysis for: ${query.drugName}`, 'system');
  
  await sleep(2000);
  
  // Run agents sequentially
  for (let i = 0; i < agents.length; i++) {
    const agentName = agents[i];
    const progress = ((i + 1) / agents.length) * 100;
    
    await runAgent(agentName, depth);
    updateOverallProgress(progress);
  }
  
  // Store results and redirect
  setTimeout(() => {
    addLogEntry('Redirecting to results dashboard...', 'success');
    sessionStorage.setItem('analysisComplete', 'true');
    sessionStorage.setItem('analysisTimestamp', new Date().toISOString());
    window.location.href = '/results';
  }, 1000);
}

/**
 * Run a single agent simulation
 */
async function runAgent(agentName, depth) {
  const config = AGENT_CONFIG[agentName];
  const duration = config.duration[depth];
  const steps = config.steps;
  const stepDuration = duration / steps.length;
  
  // Mark agent as active
  setAgentStatus(agentName, 'active');
  addLogEntry(`Starting ${config.name}...`, 'system');
  updateStatus(`Running ${config.name}...`);
  
  // Execute steps
  for (let i = 0; i < steps.length; i++) {
    await sleep(stepDuration);
    addLogEntry(steps[i], 'info');
    
    // Random chance of warning message
    if (Math.random() < 0.1 && i > 2) {
      addLogEntry('Rate limit detected. Implementing backoff strategy...', 'warning');
      await sleep(500);
      addLogEntry('Resumed normal operation', 'info');
    }
  }
  
  // Mark agent as completed
  setAgentStatus(agentName, 'completed');
  addLogEntry(`${config.name} completed successfully`, 'success');
  
  await sleep(500);
}

/**
 * Update agent status in UI
 */
function setAgentStatus(agentName, status) {
  const agentStep = document.querySelector(`.agent-step[data-agent="${agentName}"]`);
  if (!agentStep) return;
  
  const statusBadge = agentStep.querySelector('.agent-step__status .badge');
  const loader = agentStep.querySelector('.agent-step__loader');
  
  // Remove previous status classes
  agentStep.classList.remove('agent-step--active', 'agent-step--completed');
  
  if (status === 'active') {
    agentStep.classList.add('agent-step--active');
    statusBadge.className = 'badge badge--warning';
    statusBadge.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing';
    loader.style.display = 'flex';
  } else if (status === 'completed') {
    agentStep.classList.add('agent-step--completed');
    statusBadge.className = 'badge badge--success';
    statusBadge.innerHTML = '<i class="fas fa-check"></i> Complete';
    loader.style.display = 'none';
  }
}

/**
 * Update overall status text
 */
function updateStatus(text, timeElapsed) {
  const statusEl = document.getElementById('statusText');
  if (statusEl) {
    statusEl.textContent = text;
  }
  
  if (timeElapsed !== undefined) {
    const timeEl = document.getElementById('timeEstimate');
    if (timeEl) {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      timeEl.textContent = `Time elapsed: ${utils.formatTime(elapsed)}`;
    }
  }
}

/**
 * Update overall progress bar
 */
function updateOverallProgress(percentage) {
  const progressBar = document.getElementById('overallProgress');
  if (progressBar) {
    progressBar.style.width = `${percentage}%`;
  }
}

/**
 * Add log entry to activity log
 */
function addLogEntry(text, type = 'info') {
  const logEntries = document.getElementById('logEntries');
  if (!logEntries) return;
  
  const elapsed = Math.floor((Date.now() - startTime) / 1000);
  const timeStr = utils.formatTime(elapsed);
  
  const entry = document.createElement('div');
  entry.className = `log-entry log-entry--${type}`;
  entry.innerHTML = `
    <span class="log-entry__time">[${timeStr}]</span>
    <span class="log-entry__text">${text}</span>
  `;
  
  logEntries.appendChild(entry);
  
  // Auto-scroll to bottom
  const logContent = document.getElementById('activityLogContent');
  if (logContent) {
    logContent.scrollTop = logContent.scrollHeight;
  }
}

/**
 * Sleep utility
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate mock analysis results
 */
function generateMockResults(query) {
  const drugName = query.drugName || 'Unknown Drug';
  const disease = query.disease || 'Various Conditions';
  
  const results = {
    query: query,
    timestamp: new Date().toISOString(),
    summary: {
      title: `Drug Repurposing Analysis: ${drugName}`,
      conclusion: `Based on comprehensive analysis of ${drugName}, we have identified ${Math.floor(Math.random() * 5) + 3} promising repurposing opportunities with strong evidence from literature, clinical trials, and market data. The compound shows particular promise for ${disease} with a confidence score of ${Math.floor(Math.random() * 20) + 75}%.`,
      confidence: Math.floor(Math.random() * 20) + 75,
      opportunities: Math.floor(Math.random() * 5) + 3
    },
    literature: {
      totalPapers: Math.floor(Math.random() * 500) + 1000,
      relevantPapers: Math.floor(Math.random() * 100) + 100,
      keyFindings: [
        `${drugName} demonstrates significant efficacy in preclinical models`,
        'Multiple mechanisms of action identified',
        'Strong safety profile across diverse populations',
        'Synergistic effects with existing therapies observed'
      ]
    },
    trials: {
      totalTrials: Math.floor(Math.random() * 50) + 50,
      activeTrials: Math.floor(Math.random() * 15) + 10,
      completedTrials: Math.floor(Math.random() * 30) + 20,
      phases: {
        phase1: Math.floor(Math.random() * 5) + 5,
        phase2: Math.floor(Math.random() * 10) + 8,
        phase3: Math.floor(Math.random() * 8) + 5,
        phase4: Math.floor(Math.random() * 5) + 3
      }
    },
    patents: {
      totalPatents: Math.floor(Math.random() * 40) + 30,
      riskLevel: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
      expiringPatents: Math.floor(Math.random() * 10) + 5
    },
    market: {
      opportunity: 'High',
      targetPopulation: `${Math.floor(Math.random() * 5) + 2}M patients`,
      unmetNeedScore: Math.floor(Math.random() * 30) + 65,
      commercialViability: Math.floor(Math.random() * 20) + 75
    }
  };
  
  // Store results
  sessionStorage.setItem('analysisResults', JSON.stringify(results));
  
  return results;
}

// Export functions
window.startAgentSimulation = startAgentSimulation;
window.generateMockResults = generateMockResults;
