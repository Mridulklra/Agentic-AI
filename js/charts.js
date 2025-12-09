/**
 * Chart.js Visualization Functions
 */

function initializeCharts(results) {
  // Evidence Strength Chart
  createEvidenceChart(results);
  
  // Trials Distribution Chart
  createTrialsChart(results);
  
  // Patent Risk Chart
  createPatentChart(results);
}

function createEvidenceChart(results) {
  const ctx = document.getElementById('evidenceChart');
  if (!ctx) return;
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Literature', 'Clinical Trials', 'Patents', 'Market Data'],
      datasets: [{
        label: 'Evidence Strength',
        data: [
          results.literature?.length * 10 || 65,
          results.trials?.length * 15 || 75,
          85,
          results.market?.unmetNeedScore || 70
        ],
        backgroundColor: [
          'rgba(14, 165, 233, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(16, 185, 129, 0.8)'
        ],
        borderColor: [
          'rgba(14, 165, 233, 1)',
          'rgba(139, 92, 246, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(16, 185, 129, 1)'
        ],
        borderWidth: 2,
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(30, 41, 59, 0.95)',
          padding: 12,
          borderColor: 'rgba(226, 232, 240, 0.2)',
          borderWidth: 1,
          titleFont: {
            size: 14,
            weight: '600'
          },
          bodyFont: {
            size: 13
          },
          callbacks: {
            label: function(context) {
              return `Strength: ${context.parsed.y}%`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: function(value) {
              return value + '%';
            }
          },
          grid: {
            color: 'rgba(226, 232, 240, 0.5)'
          }
        },
        x: {
          grid: {
            display: false
          }
        }
      }
    }
  });
}

function createTrialsChart(results) {
  const ctx = document.getElementById('trialsChart');
  if (!ctx) return;
  
  // Count trials by phase (mock data)
  const phaseData = {
    'Phase 1': Math.floor(Math.random() * 10) + 5,
    'Phase 2': Math.floor(Math.random() * 15) + 10,
    'Phase 3': Math.floor(Math.random() * 10) + 5,
    'Phase 4': Math.floor(Math.random() * 5) + 3
  };
  
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(phaseData),
      datasets: [{
        data: Object.values(phaseData),
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(14, 165, 233, 0.8)',
          'rgba(16, 185, 129, 0.8)'
        ],
        borderColor: [
          'rgba(59, 130, 246, 1)',
          'rgba(139, 92, 246, 1)',
          'rgba(14, 165, 233, 1)',
          'rgba(16, 185, 129, 1)'
        ],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 15,
            font: {
              size: 12,
              weight: '500'
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(30, 41, 59, 0.95)',
          padding: 12,
          borderColor: 'rgba(226, 232, 240, 0.2)',
          borderWidth: 1,
          callbacks: {
            label: function(context) {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((context.parsed / total) * 100).toFixed(1);
              return `${context.label}: ${context.parsed} trials (${percentage}%)`;
            }
          }
        }
      }
    }
  });
}

function createPatentChart(results) {
  const ctx = document.getElementById('patentChart');
  if (!ctx) return;
  
  const patents = results.patents || {};
  const riskLevel = patents.riskLevel || 'Medium';
  
  // Define risk scores
  const riskScores = {
    'Low': { active: 30, expiring: 45, safe: 25 },
    'Medium': { active: 50, expiring: 30, safe: 20 },
    'High': { active: 65, expiring: 25, safe: 10 }
  };
  
  const data = riskScores[riskLevel] || riskScores['Medium'];
  
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Active Blocking Patents', 'Expiring Soon', 'Clear for Development'],
      datasets: [{
        data: [data.active, data.expiring, data.safe],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(16, 185, 129, 0.8)'
        ],
        borderColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(245, 158, 11, 1)',
          'rgba(16, 185, 129, 1)'
        ],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 15,
            font: {
              size: 12,
              weight: '500'
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(30, 41, 59, 0.95)',
          padding: 12,
          borderColor: 'rgba(226, 232, 240, 0.2)',
          borderWidth: 1,
          callbacks: {
            label: function(context) {
              return `${context.label}: ${context.parsed}%`;
            }
          }
        }
      }
    }
  });
}

// Export
window.initializeCharts = initializeCharts;
