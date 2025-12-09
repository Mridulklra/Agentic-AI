/**
 * UI Helper Functions and Components
 */

// Modal functions
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('modal--open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    modal.classList.remove('modal--open');
  });
  document.body.style.overflow = '';
}

// Show evidence details in modal
function showEvidenceDetails(type, data) {
  const modal = document.getElementById('evidenceModal');
  if (!modal) return;
  
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');
  
  if (type === 'literature') {
    title.textContent = data.title;
    body.innerHTML = `
      <div class="modal-evidence">
        <div class="modal-evidence__meta">
          <span class="badge badge--primary">${data.year}</span>
          <span class="text-muted">${data.authors}</span>
        </div>
        <p class="modal-evidence__snippet">${data.snippet}</p>
        <div class="modal-evidence__link">
          <a href="${data.link}" target="_blank" class="btn btn--outline btn--sm">
            <i class="fas fa-external-link-alt"></i>
            View on PubMed
          </a>
        </div>
      </div>
    `;
  } else if (type === 'trial') {
    title.textContent = `Clinical Trial: ${data.id}`;
    body.innerHTML = `
      <div class="modal-evidence">
        <div class="modal-evidence__meta">
          <span class="badge badge--${data.status === 'Completed' ? 'success' : 'info'}">${data.status}</span>
          <span class="text-muted">${data.start} - ${data.end || 'Ongoing'}</span>
        </div>
        <p class="modal-evidence__snippet">${data.summary}</p>
        <div class="modal-evidence__link">
          <a href="https://clinicaltrials.gov/study/${data.id}" target="_blank" class="btn btn--outline btn--sm">
            <i class="fas fa-external-link-alt"></i>
            View on ClinicalTrials.gov
          </a>
        </div>
      </div>
    `;
  }
  
  openModal('evidenceModal');
}

// Download report functions
function downloadReport(format) {
  const results = JSON.parse(sessionStorage.getItem('analysisResults') || '{}');
  const query = results.query || {};
  
  if (format === 'json') {
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `drug-analysis-${query.drugName || 'report'}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    utils.showToast('JSON report downloaded successfully', 'success');
  } else if (format === 'pdf') {
    // In a real app, this would generate a PDF
    utils.showToast('PDF generation coming soon. Download JSON for now.', 'info');
  }
}

// Save query function
function saveQuery() {
  const results = JSON.parse(sessionStorage.getItem('analysisResults') || '{}');
  const query = results.query || {};
  
  // Add to saved queries in localStorage
  let savedQueries = utils.loadFromStorage('savedQueries', []);
  savedQueries.unshift({
    ...query,
    savedAt: new Date().toISOString(),
    id: utils.generateId()
  });
  savedQueries = savedQueries.slice(0, 10); // Keep last 10
  
  utils.saveToStorage('savedQueries', savedQueries);
  utils.showToast('Query saved successfully', 'success');
}

// Load and display results
function loadResults() {
  const results = JSON.parse(sessionStorage.getItem('analysisResults') || 'null');
  
  // If no results, generate mock data
  if (!results) {
    const query = JSON.parse(sessionStorage.getItem('analysisQuery') || '{}');
    generateAndLoadMockResults(query);
    return;
  }
  
  // Display results
  displayResults(results);
}

// Generate mock results
function generateAndLoadMockResults(query) {
  const drugName = query.drugName || 'Metformin';
  
  // Try to load from mock data file
  fetch(`data/mock/${drugName.toLowerCase()}.json`)
    .then(response => response.json())
    .then(data => {
      sessionStorage.setItem('analysisResults', JSON.stringify(data));
      displayResults(data);
    })
    .catch(() => {
      // Generate generic mock data
      const mockData = generateGenericMockData(query);
      sessionStorage.setItem('analysisResults', JSON.stringify(mockData));
      displayResults(mockData);
    });
}

// Generate generic mock data
function generateGenericMockData(query) {
  const drugName = query.drugName || 'Unknown Drug';
  const disease = query.disease || 'various conditions';
  
  return {
    query: query,
    timestamp: new Date().toISOString(),
    summary: {
      title: `Drug Repurposing Analysis: ${drugName}`,
      conclusion: `Analysis of ${drugName} reveals ${Math.floor(Math.random() * 5) + 3} promising repurposing opportunities for ${disease}. The compound demonstrates strong efficacy signals with a confidence score of ${Math.floor(Math.random() * 20) + 75}%.`,
      confidence: Math.floor(Math.random() * 20) + 75,
      opportunities: Math.floor(Math.random() * 5) + 3
    },
    literature: [
      {
        title: `${drugName} demonstrates novel therapeutic mechanisms in ${disease}`,
        authors: 'Smith et al.',
        year: 2023,
        snippet: 'Preclinical studies show significant efficacy...',
        link: 'https://pubmed.ncbi.nlm.nih.gov/12345678'
      },
      {
        title: `Meta-analysis of ${drugName} efficacy across multiple indications`,
        authors: 'Johnson et al.',
        year: 2024,
        snippet: 'Comprehensive analysis reveals...',
        link: 'https://pubmed.ncbi.nlm.nih.gov/87654321'
      }
    ],
    trials: [
      {
        id: 'NCT04123456',
        status: 'Recruiting',
        summary: `Phase 2 trial evaluating ${drugName} for ${disease}`,
        start: '2024-01',
        end: null
      },
      {
        id: 'NCT04789012',
        status: 'Completed',
        summary: `Phase 3 trial showing positive outcomes`,
        start: '2022-06',
        end: '2024-06'
      }
    ],
    patents: {
      total: 45,
      riskLevel: 'Medium',
      expiring: 8
    },
    market: {
      opportunity: 'High',
      targetPopulation: '3.5M',
      unmetNeedScore: 78,
      commercialViability: 82
    }
  };
}

// Display results on page
function displayResults(results) {
  // Update title and date
  document.getElementById('resultsTitle').textContent = results.summary?.title || 'Analysis Results';
  document.getElementById('analysisDate').textContent = utils.formatDate(results.timestamp);
  
  // Update summary
  document.getElementById('summaryText').textContent = results.summary?.conclusion || 'No summary available';
  document.getElementById('confidenceScore').textContent = `${results.summary?.confidence || 0}%`;
  
  // Update stats
  document.getElementById('opportunitiesCount').textContent = results.summary?.opportunities || 0;
  document.getElementById('papersCount').textContent = results.literature?.length || 0;
  document.getElementById('trialsCount').textContent = results.trials?.length || 0;
  document.getElementById('patentsCount').textContent = results.patents?.total || 0;
  
  // Update evidence lists
  displayLiterature(results.literature || []);
  displayTrials(results.trials || []);
  displayPatents(results.patents || {});
  
  // Update market metrics
  displayMarketMetrics(results.market || {});
  
  // Initialize charts
  if (window.initializeCharts) {
    initializeCharts(results);
  }
}

// Display literature
function displayLiterature(papers) {
  const container = document.getElementById('literatureList');
  document.getElementById('litCount').textContent = `${papers.length} papers`;
  
  container.innerHTML = papers.slice(0, 5).map(paper => `
    <div class="evidence-item" onclick='showEvidenceDetails("literature", ${JSON.stringify(paper).replace(/'/g, "&apos;")})'>
      <div class="evidence-item__title">${paper.title}</div>
      <div class="evidence-item__snippet">${paper.snippet}</div>
      <div class="evidence-item__meta">
        <span><i class="fas fa-user"></i> ${paper.authors}</span>
        <span><i class="fas fa-calendar"></i> ${paper.year}</span>
      </div>
    </div>
  `).join('');
}

// Display trials
function displayTrials(trials) {
  const container = document.getElementById('trialsList');
  document.getElementById('trialsCountBadge').textContent = `${trials.length} trials`;
  
  container.innerHTML = trials.slice(0, 5).map(trial => `
    <div class="evidence-item" onclick='showEvidenceDetails("trial", ${JSON.stringify(trial).replace(/'/g, "&apos;")})'>
      <div class="evidence-item__title">${trial.id}</div>
      <div class="evidence-item__snippet">${trial.summary}</div>
      <div class="evidence-item__meta">
        <span class="badge badge--${trial.status === 'Completed' ? 'success' : 'info'}">${trial.status}</span>
        <span><i class="fas fa-calendar"></i> ${trial.start}${trial.end ? ' - ' + trial.end : ''}</span>
      </div>
    </div>
  `).join('');
}

// Display patents
function displayPatents(patents) {
  const container = document.getElementById('patentsList');
  const riskBadge = document.getElementById('patentRisk');
  
  const riskColors = { Low: 'success', Medium: 'warning', High: 'danger' };
  riskBadge.className = `badge badge--${riskColors[patents.riskLevel] || 'info'}`;
  riskBadge.textContent = `${patents.riskLevel || 'Unknown'} Risk`;
  
  container.innerHTML = `
    <div class="evidence-item">
      <div class="evidence-item__title">Patent Landscape Analysis</div>
      <div class="evidence-item__snippet">
        ${patents.total || 0} related patents identified. ${patents.expiring || 0} patents expiring within 5 years.
        Overall IP risk assessment: ${patents.riskLevel || 'Unknown'}.
      </div>
    </div>
  `;
}

// Display market metrics
function displayMarketMetrics(market) {
  document.getElementById('targetPop').textContent = market.targetPopulation || '0M patients';
  document.getElementById('marketOpp').textContent = market.opportunity || 'Unknown';
  
  // Animate bars
  setTimeout(() => {
    document.getElementById('unmetNeedBar').style.width = `${market.unmetNeedScore || 0}%`;
    document.getElementById('commercialBar').style.width = `${market.commercialViability || 0}%`;
  }, 100);
}

// Export functions
window.openModal = openModal;
window.closeModal = closeModal;
window.showEvidenceDetails = showEvidenceDetails;
window.downloadReport = downloadReport;
window.saveQuery = saveQuery;
window.loadResults = loadResults;
