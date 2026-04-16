/* =============================================
   RBI - Database on Indian Economy
   Scripts: rbi_scripts.js
   ============================================= */

// ===== LOGIN =====
function doLogin() {
  const u = document.getElementById('username-input').value.trim();
  const p = document.getElementById('password-input').value;
  const err = document.getElementById('login-error');
  if (u === 'chaitanyatushar' && p === 'Chinu2005') {
    document.getElementById('login-page').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    initChart();
  } else {
    err.classList.add('show');
    setTimeout(() => err.classList.remove('show'), 3000);
  }
}

document.getElementById('password-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') doLogin();
});
document.getElementById('username-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') doLogin();
});

// ===== NAV =====
function setNav(el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
}

// ===== CHART =====
function initChart() {
  const labels = [
    '18-04-2025','02-05-2025','16-05-2025','30-05-2025','13-06-2025',
    '27-06-2025','11-07-2025','25-07-2025','08-08-2025','22-08-2025',
    '05-09-2025','19-09-2025','03-10-2025','17-10-2025','31-10-2025',
    '14-11-2025','28-11-2025','12-12-2025','26-12-2025','09-01-2026',
    '23-01-2026','06-02-2026','20-02-2026','06-03-2026','20-03-2026',
    '03-04-2026'
  ];

  // All values in USD millions (approx real data)
  const totalReserves  = [685000,683000,688000,692000,695000,697000,700000,703000,706000,705000,702000,699000,703000,706000,710000,712000,714000,710000,706000,703000,700000,697000,698000,695000,693000,692000];
  const foreignAssets  = [580000,578000,582000,586000,589000,591000,593000,596000,598000,597000,595000,592000,595000,598000,601000,603000,605000,601000,597000,594000,591000,588000,589000,586000,584000,582000];
  const gold           = [55000, 54500, 55500, 55500, 55800, 55600, 56000, 56200, 56500, 56300, 56000, 56000, 56500, 56500, 57000, 57200, 57000, 56800, 56500, 56000, 56500, 56800, 56500, 56500, 56000, 57000];
  const sdrs           = [18500, 18400, 18600, 18600, 18700, 18700, 18800, 18800, 18900, 18900, 18700, 18700, 18800, 18800, 18900, 18900, 19000, 18900, 18900, 18800, 18700, 18700, 18700, 18700, 18700, 18500];
  const imf            = [3800,  3800,  3900,  3900,  3900,  4000,  4000,  4000,  4100,  4100,  4000,  4000,  4100,  4100,  4200,  4200,  4200,  4200,  4100,  4100,  4100,  4000,  4000,  4000,  4000,  3900];

  const ctx = document.getElementById('reservesChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Foreign Currency Assets',
          data: foreignAssets,
          backgroundColor: '#5ba8d8',
          stack: 'stack',
          order: 2,
        },
        {
          label: 'Gold',
          data: gold,
          backgroundColor: '#6c3d9e',
          stack: 'stack',
          order: 2,
        },
        {
          label: 'SDRs',
          data: sdrs,
          backgroundColor: '#8b6bc8',
          stack: 'stack',
          order: 2,
        },
        {
          label: 'Reserve Position in the IMF',
          data: imf,
          backgroundColor: '#d64242',
          stack: 'stack',
          order: 2,
        },
        {
          label: 'Total Reserves',
          data: totalReserves,
          type: 'line',
          borderColor: '#111',
          borderWidth: 2.5,
          pointRadius: 0,
          fill: false,
          tension: 0.3,
          order: 1,
          stack: undefined,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: 'Foreign Exchange Reserves',
          color: '#374151',
          font: { size: 13, weight: '600', family: "'Source Sans 3', sans-serif" },
          padding: { bottom: 10 }
        },
        tooltip: {
          callbacks: {
            label: function(ctx) {
              return ctx.dataset.label + ': ' + (ctx.raw/1000).toFixed(0) + ' Bn USD';
            }
          }
        }
      },
      scales: {
        x: {
          stacked: true,
          ticks: {
            font: { size: 9 },
            maxRotation: 90,
            minRotation: 45,
            color: '#555'
          },
          grid: { display: false }
        },
        y: {
          stacked: true,
          title: {
            display: true,
            text: 'USD (in Millions)',
            font: { size: 10 },
            color: '#555',
            rotation: -90
          },
          ticks: {
            font: { size: 10 },
            callback: function(value) {
              return (value/100000).toFixed(1).replace(/\.0$/,'') + ',00,000';
            },
            color: '#555'
          },
          grid: { color: '#e5e7eb' }
        }
      }
    }
  });
}
