/**
 * Data Analyzer Pro - Client-Side Data Analysis
 * 100% Browser-Based - No Server Required
 * Ready for Netlify Deployment
 */

// ===== GLOBAL STATE =====
let rawData = [];
let columns = [];
let numericColumns = [];
let categoricalColumns = [];
let currentPage = 1;
const ROWS_PER_PAGE = 100;

// Plotly Theme
const plotlyTheme = {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(24, 24, 27, 0.8)',
    font: {
        family: 'Inter, sans-serif',
        color: '#fafafa',
        size: 12
    },
    colorway: ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'],
    xaxis: {
        gridcolor: 'rgba(255,255,255,0.06)',
        zerolinecolor: 'rgba(255,255,255,0.1)',
        tickfont: { color: '#a1a1aa' }
    },
    yaxis: {
        gridcolor: 'rgba(255,255,255,0.06)',
        zerolinecolor: 'rgba(255,255,255,0.1)',
        tickfont: { color: '#a1a1aa' }
    },
    margin: { t: 50, r: 30, b: 50, l: 60 },
    hoverlabel: {
        bgcolor: '#18181b',
        bordercolor: '#6366f1',
        font: { color: '#fafafa' }
    }
};

const plotlyConfig = {
    responsive: true,
    displayModeBar: true,
    modeBarButtonsToRemove: ['lasso2d', 'select2d'],
    displaylogo: false
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...');
    try {
        initNavigation();
        console.log('Navigation initialized');
        initFileUpload();
        console.log('File upload initialized');
        initPagination();
        console.log('Pagination initialized');
        initAnalysisButtons();
        console.log('Analysis buttons initialized');
        initNewFileButton();
        console.log('App fully initialized!');
    } catch (err) {
        console.error('Initialization error:', err);
        alert('Error initializing app: ' + err.message);
    }
});

// ===== NAVIGATION =====
function initNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            if (link.classList.contains('disabled')) return;
            navigateTo(link.dataset.section);
        });
    });
}

function navigateTo(section) {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`[data-section="${section}"]`).classList.add('active');

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(`${section}-section`).classList.add('active');
}

function enableAllNavigation() {
    document.querySelectorAll('.nav-link.disabled').forEach(link => {
        link.classList.remove('disabled');
    });
    document.getElementById('new-file-btn').style.display = 'flex';
}

function initNewFileButton() {
    document.getElementById('new-file-btn').addEventListener('click', () => {
        location.reload();
    });
}

// ===== FILE UPLOAD =====
function initFileUpload() {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');

    if (!dropZone || !fileInput) {
        console.error('Upload elements not found');
        return;
    }

    // Click to upload
    dropZone.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') {
            fileInput.click();
        }
    });

    // Drag & Drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(event => {
        dropZone.addEventListener(event, e => {
            e.preventDefault();
            e.stopPropagation();
        });
    });

    ['dragenter', 'dragover'].forEach(event => {
        dropZone.addEventListener(event, () => dropZone.classList.add('drag-over'));
    });

    ['dragleave', 'drop'].forEach(event => {
        dropZone.addEventListener(event, () => dropZone.classList.remove('drag-over'));
    });

    dropZone.addEventListener('drop', e => {
        const file = e.dataTransfer.files[0];
        if (file) processFile(file);
    });

    fileInput.addEventListener('change', e => {
        const file = e.target.files[0];
        if (file) processFile(file);
    });
}

function processFile(file) {
    console.log('Processing file:', file.name);

    const validTypes = ['csv', 'txt'];
    const ext = file.name.split('.').pop().toLowerCase();

    if (!validTypes.includes(ext)) {
        showToast('Please upload a CSV or TXT file', 'error');
        return;
    }

    // Show loading
    navigateTo('loading');
    updateLoadingStatus('Parsing file...');

    Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
            console.log('Parse complete:', results.data.length, 'rows');

            if (results.errors.length > 0) {
                console.warn('Parse warnings:', results.errors);
            }

            rawData = results.data;
            columns = results.meta.fields || [];

            if (columns.length === 0 || rawData.length === 0) {
                showToast('File appears to be empty or invalid', 'error');
                navigateTo('upload');
                return;
            }

            updateLoadingStatus('Analyzing columns...');
            classifyColumns();

            updateLoadingStatus('Calculating statistics...');
            setTimeout(() => {
                try {
                    populateOverview(file.name);
                    populateStatistics();
                    populateSelects();
                    enableAllNavigation();
                    navigateTo('overview');
                    showToast(`Loaded ${rawData.length.toLocaleString()} rows × ${columns.length} columns`, 'success');
                } catch (err) {
                    console.error('Error populating data:', err);
                    showToast('Error processing data: ' + err.message, 'error');
                    navigateTo('upload');
                }
            }, 300);
        },
        error: (error) => {
            console.error('Parse error:', error);
            showToast('Error parsing file: ' + error.message, 'error');
            navigateTo('upload');
        }
    });
}

function updateLoadingStatus(status) {
    document.getElementById('loading-status').textContent = status;
}

function classifyColumns() {
    numericColumns = [];
    categoricalColumns = [];

    columns.forEach(col => {
        const values = rawData.map(row => row[col]).filter(v => v !== null && v !== undefined && v !== '');
        const numericCount = values.filter(v => typeof v === 'number' && !isNaN(v)).length;

        if (numericCount > values.length * 0.7) {
            numericColumns.push(col);
        } else {
            categoricalColumns.push(col);
        }
    });
}

// ===== OVERVIEW =====
function populateOverview(fileName) {
    document.getElementById('file-name').textContent = fileName;
    document.getElementById('total-rows').textContent = rawData.length.toLocaleString();
    document.getElementById('total-cols').textContent = columns.length;

    // Count missing
    let missingCount = 0;
    rawData.forEach(row => {
        columns.forEach(col => {
            if (row[col] === null || row[col] === undefined || row[col] === '') {
                missingCount++;
            }
        });
    });
    document.getElementById('missing-count').textContent = missingCount.toLocaleString();

    renderDataPreview();
    renderColumnsInfo();
}

function renderDataPreview() {
    const table = document.getElementById('preview-table');
    const thead = table.querySelector('thead');
    const tbody = table.querySelector('tbody');

    thead.innerHTML = '<tr>' + columns.map(c => `<th>${escapeHtml(c)}</th>`).join('') + '</tr>';

    const totalPages = Math.ceil(rawData.length / ROWS_PER_PAGE);
    const start = (currentPage - 1) * ROWS_PER_PAGE;
    const end = Math.min(start + ROWS_PER_PAGE, rawData.length);
    const pageData = rawData.slice(start, end);

    tbody.innerHTML = pageData.map(row =>
        '<tr>' + columns.map(col => `<td>${formatCell(row[col])}</td>`).join('') + '</tr>'
    ).join('');

    document.getElementById('page-info').textContent = `Page ${currentPage} of ${totalPages}`;
    document.getElementById('prev-page').disabled = currentPage === 1;
    document.getElementById('next-page').disabled = currentPage === totalPages;
}

function renderColumnsInfo() {
    const container = document.getElementById('columns-info');
    container.innerHTML = columns.map(col => {
        const isNumeric = numericColumns.includes(col);
        const nullCount = rawData.filter(r => r[col] === null || r[col] === undefined || r[col] === '').length;

        return `
            <div class="column-item">
                <span class="column-type ${isNumeric ? 'numeric' : 'categorical'}">${isNumeric ? 'NUM' : 'CAT'}</span>
                <span class="column-name">${escapeHtml(col)}</span>
                <span class="column-null">${nullCount > 0 ? nullCount + ' null' : '✓'}</span>
            </div>
        `;
    }).join('');
}

// ===== PAGINATION =====
function initPagination() {
    document.getElementById('prev-page').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderDataPreview();
        }
    });

    document.getElementById('next-page').addEventListener('click', () => {
        const totalPages = Math.ceil(rawData.length / ROWS_PER_PAGE);
        if (currentPage < totalPages) {
            currentPage++;
            renderDataPreview();
        }
    });
}

// ===== STATISTICS =====
function populateStatistics() {
    renderNumericStats();
    renderCategoricalStats();
}

function renderNumericStats() {
    const tbody = document.querySelector('#numeric-stats tbody');
    document.getElementById('numeric-count').textContent = numericColumns.length;

    if (numericColumns.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--text-muted);padding:40px;">No numeric columns found</td></tr>';
        return;
    }

    tbody.innerHTML = numericColumns.map(col => {
        const values = rawData.map(r => r[col]).filter(v => typeof v === 'number' && !isNaN(v)).sort((a, b) => a - b);
        if (values.length === 0) return '';

        const stats = calculateStats(values);
        return `
            <tr>
                <td>${escapeHtml(col)}</td>
                <td>${stats.count.toLocaleString()}</td>
                <td>${formatNum(stats.mean)}</td>
                <td>${formatNum(stats.std)}</td>
                <td>${formatNum(stats.min)}</td>
                <td>${formatNum(stats.q25)}</td>
                <td>${formatNum(stats.median)}</td>
                <td>${formatNum(stats.q75)}</td>
                <td>${formatNum(stats.max)}</td>
            </tr>
        `;
    }).join('');
}

function renderCategoricalStats() {
    const container = document.getElementById('categorical-stats');
    document.getElementById('categorical-count').textContent = categoricalColumns.length;

    if (categoricalColumns.length === 0) {
        container.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:40px;">No categorical columns found</p>';
        return;
    }

    container.innerHTML = categoricalColumns.slice(0, 12).map(col => {
        const counts = {};
        rawData.forEach(r => {
            const val = r[col];
            if (val !== null && val !== undefined && val !== '') {
                counts[val] = (counts[val] || 0) + 1;
            }
        });

        const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
        const maxCount = sorted[0]?.[1] || 1;

        return `
            <div class="categorical-card">
                <h4><i class="fas fa-tag"></i> ${escapeHtml(col)}</h4>
                <p class="cat-unique">${Object.keys(counts).length} unique values</p>
                ${sorted.map(([val, count]) => `
                    <div class="value-row">
                        <span class="value-name" title="${escapeHtml(String(val))}">${escapeHtml(String(val))}</span>
                        <div class="value-bar">
                            <div class="value-bar-fill" style="width: ${(count / maxCount) * 100}%"></div>
                        </div>
                        <span class="value-count">${count.toLocaleString()}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }).join('');
}

// ===== SELECTS =====
function populateSelects() {
    // All columns
    populateSelect('dist-column', columns);
    populateSelect('groupby-column', categoricalColumns.length > 0 ? categoricalColumns : columns);

    // Numeric only
    populateSelect('scatter-x', numericColumns);
    populateSelect('scatter-y', numericColumns);
    populateSelect('agg-column', numericColumns);
}

function populateSelect(id, options) {
    const select = document.getElementById(id);
    if (!select) return;
    select.innerHTML = options.map(opt => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join('');
}

// ===== ANALYSIS BUTTONS =====
function initAnalysisButtons() {
    document.getElementById('btn-distribution').addEventListener('click', generateDistribution);
    document.getElementById('btn-scatter').addEventListener('click', generateScatter);
    document.getElementById('btn-correlation').addEventListener('click', generateCorrelation);
    document.getElementById('btn-boxplot').addEventListener('click', generateBoxPlots);
    document.getElementById('btn-missing').addEventListener('click', analyzeMissing);
    document.getElementById('btn-duplicates').addEventListener('click', analyzeDuplicates);
    document.getElementById('btn-outliers').addEventListener('click', detectOutliers);
    document.getElementById('btn-groupby').addEventListener('click', runGroupBy);
}

// ===== VISUALIZATIONS =====
function generateDistribution() {
    const col = document.getElementById('dist-column').value;
    if (!col) return;

    const values = rawData.map(r => r[col]).filter(v => v !== null && v !== undefined && v !== '');
    const isNumeric = numericColumns.includes(col);

    let traces, layout;

    if (isNumeric) {
        const numericValues = values.filter(v => typeof v === 'number');
        traces = [{
            x: numericValues,
            type: 'histogram',
            marker: { color: '#6366f1' },
            opacity: 0.8,
            nbinsx: 30
        }];
        layout = {
            ...plotlyTheme,
            title: { text: `Distribution of ${col}`, font: { size: 16 } },
            xaxis: { ...plotlyTheme.xaxis, title: col },
            yaxis: { ...plotlyTheme.yaxis, title: 'Frequency' },
            bargap: 0.05
        };
    } else {
        const counts = {};
        values.forEach(v => counts[v] = (counts[v] || 0) + 1);
        const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 20);

        traces = [{
            x: sorted.map(s => s[0]),
            y: sorted.map(s => s[1]),
            type: 'bar',
            marker: { color: '#6366f1' }
        }];
        layout = {
            ...plotlyTheme,
            title: { text: `Value Counts: ${col}`, font: { size: 16 } },
            xaxis: { ...plotlyTheme.xaxis, title: col, tickangle: -45 },
            yaxis: { ...plotlyTheme.yaxis, title: 'Count' }
        };
    }

    Plotly.newPlot('dist-chart', traces, layout, plotlyConfig);
}

function generateScatter() {
    const xCol = document.getElementById('scatter-x').value;
    const yCol = document.getElementById('scatter-y').value;
    if (!xCol || !yCol) return;

    const filtered = rawData.filter(r =>
        typeof r[xCol] === 'number' && !isNaN(r[xCol]) &&
        typeof r[yCol] === 'number' && !isNaN(r[yCol])
    );

    const trace = {
        x: filtered.map(r => r[xCol]),
        y: filtered.map(r => r[yCol]),
        mode: 'markers',
        type: 'scatter',
        marker: {
            color: '#06b6d4',
            size: 8,
            opacity: 0.6,
            line: { color: '#0e7490', width: 1 }
        }
    };

    const corr = calculateCorrelation(filtered.map(r => r[xCol]), filtered.map(r => r[yCol]));

    const layout = {
        ...plotlyTheme,
        title: { text: `${xCol} vs ${yCol} (r = ${corr.toFixed(3)})`, font: { size: 16 } },
        xaxis: { ...plotlyTheme.xaxis, title: xCol },
        yaxis: { ...plotlyTheme.yaxis, title: yCol }
    };

    Plotly.newPlot('scatter-chart', [trace], layout, plotlyConfig);
}

function generateCorrelation() {
    if (numericColumns.length < 2) {
        showToast('Need at least 2 numeric columns', 'warning');
        return;
    }

    const cols = numericColumns.slice(0, 10);
    const matrix = [];

    cols.forEach(col1 => {
        const row = [];
        cols.forEach(col2 => {
            const v1 = rawData.map(r => r[col1]).filter(v => typeof v === 'number');
            const v2 = rawData.map(r => r[col2]).filter(v => typeof v === 'number');
            row.push(calculateCorrelation(v1, v2));
        });
        matrix.push(row);
    });

    const trace = {
        z: matrix,
        x: cols,
        y: cols,
        type: 'heatmap',
        colorscale: [
            [0, '#ef4444'],
            [0.5, '#18181b'],
            [1, '#10b981']
        ],
        zmin: -1,
        zmax: 1,
        hoverongaps: false,
        showscale: true,
        colorbar: {
            title: 'Correlation',
            titleside: 'right'
        }
    };

    const annotations = [];
    for (let i = 0; i < cols.length; i++) {
        for (let j = 0; j < cols.length; j++) {
            annotations.push({
                x: cols[j],
                y: cols[i],
                text: matrix[i][j].toFixed(2),
                font: { color: Math.abs(matrix[i][j]) > 0.5 ? '#fff' : '#a1a1aa', size: 10 },
                showarrow: false
            });
        }
    }

    const layout = {
        ...plotlyTheme,
        title: { text: 'Correlation Matrix', font: { size: 16 } },
        annotations: annotations,
        xaxis: { ...plotlyTheme.xaxis, tickangle: -45, side: 'bottom' },
        yaxis: { ...plotlyTheme.yaxis, autorange: 'reversed' },
        height: 500
    };

    Plotly.newPlot('correlation-chart', [trace], layout, plotlyConfig);
}

function generateBoxPlots() {
    if (numericColumns.length === 0) {
        showToast('No numeric columns found', 'warning');
        return;
    }

    const traces = numericColumns.slice(0, 8).map((col, i) => {
        const values = rawData.map(r => r[col]).filter(v => typeof v === 'number' && !isNaN(v));
        return {
            y: values,
            type: 'box',
            name: col,
            marker: { color: plotlyTheme.colorway[i % plotlyTheme.colorway.length] },
            boxpoints: 'outliers'
        };
    });

    const layout = {
        ...plotlyTheme,
        title: { text: 'Box Plot Comparison', font: { size: 16 } },
        yaxis: { ...plotlyTheme.yaxis, title: 'Value' },
        showlegend: true,
        legend: { orientation: 'h', y: -0.2 },
        height: 450
    };

    Plotly.newPlot('boxplot-chart', traces, layout, plotlyConfig);
}

// ===== ANALYSIS =====
function analyzeMissing() {
    const result = document.getElementById('missing-result');

    const missingData = columns.map(col => {
        const missing = rawData.filter(r => r[col] === null || r[col] === undefined || r[col] === '').length;
        return { col, missing, percent: ((missing / rawData.length) * 100).toFixed(1) };
    }).filter(d => d.missing > 0);

    if (missingData.length === 0) {
        result.innerHTML = `
            <div class="result-success">
                <i class="fas fa-check-circle"></i>
                <div>
                    <strong>No Missing Values!</strong>
                    <p style="margin:0;color:var(--text-secondary)">Your dataset is complete.</p>
                </div>
            </div>
        `;
        return;
    }

    const totalMissing = missingData.reduce((a, b) => a + b.missing, 0);

    result.innerHTML = `
        <div class="result-stats">
            <div class="result-stat">
                <span class="value">${totalMissing.toLocaleString()}</span>
                <span class="label">Total Missing</span>
            </div>
            <div class="result-stat">
                <span class="value">${missingData.length}</span>
                <span class="label">Columns Affected</span>
            </div>
        </div>
        <div id="missing-chart" style="height:300px"></div>
    `;

    const trace = {
        x: missingData.map(d => d.col),
        y: missingData.map(d => d.missing),
        type: 'bar',
        marker: { color: '#f59e0b' },
        text: missingData.map(d => `${d.percent}%`),
        textposition: 'outside'
    };

    Plotly.newPlot('missing-chart', [trace], {
        ...plotlyTheme,
        xaxis: { ...plotlyTheme.xaxis, tickangle: -45 },
        yaxis: { ...plotlyTheme.yaxis, title: 'Missing Count' },
        margin: { ...plotlyTheme.margin, b: 100 }
    }, plotlyConfig);
}

function analyzeDuplicates() {
    const result = document.getElementById('duplicates-result');

    const seen = new Set();
    let duplicates = 0;

    rawData.forEach(row => {
        const key = JSON.stringify(row);
        if (seen.has(key)) {
            duplicates++;
        } else {
            seen.add(key);
        }
    });

    const percent = ((duplicates / rawData.length) * 100).toFixed(2);

    if (duplicates === 0) {
        result.innerHTML = `
            <div class="result-success">
                <i class="fas fa-check-circle"></i>
                <div>
                    <strong>No Duplicate Rows!</strong>
                    <p style="margin:0;color:var(--text-secondary)">All ${rawData.length.toLocaleString()} rows are unique.</p>
                </div>
            </div>
        `;
    } else {
        result.innerHTML = `
            <div class="result-warning">
                <div style="display:flex;align-items:center;gap:12px">
                    <i class="fas fa-exclamation-triangle" style="font-size:1.5rem;color:var(--warning)"></i>
                    <div>
                        <strong>${duplicates.toLocaleString()} Duplicate Rows Found</strong>
                        <p style="margin:0;color:var(--text-secondary)">${percent}% of total data</p>
                    </div>
                </div>
            </div>
        `;
    }
}

function detectOutliers() {
    const result = document.getElementById('outliers-result');

    if (numericColumns.length === 0) {
        result.innerHTML = '<p style="color:var(--text-muted)">No numeric columns to analyze</p>';
        return;
    }

    const outlierData = numericColumns.map(col => {
        const values = rawData.map(r => r[col]).filter(v => typeof v === 'number' && !isNaN(v)).sort((a, b) => a - b);
        if (values.length < 4) return null;

        const q1 = percentile(values, 25);
        const q3 = percentile(values, 75);
        const iqr = q3 - q1;
        const lower = q1 - 1.5 * iqr;
        const upper = q3 + 1.5 * iqr;

        const outliers = values.filter(v => v < lower || v > upper);
        return { col, count: outliers.length, percent: ((outliers.length / values.length) * 100).toFixed(1) };
    }).filter(d => d && d.count > 0);

    if (outlierData.length === 0) {
        result.innerHTML = `
            <div class="result-success">
                <i class="fas fa-check-circle"></i>
                <div>
                    <strong>No Outliers Detected!</strong>
                    <p style="margin:0;color:var(--text-secondary)">All values are within expected ranges.</p>
                </div>
            </div>
        `;
        return;
    }

    result.innerHTML = `
        <div class="outlier-grid">
            ${outlierData.map(d => `
                <div class="outlier-item">
                    <h5>${escapeHtml(d.col)}</h5>
                    <p><strong>${d.count}</strong> outliers (${d.percent}%)</p>
                </div>
            `).join('')}
        </div>
    `;
}

function runGroupBy() {
    const groupCol = document.getElementById('groupby-column').value;
    const aggCol = document.getElementById('agg-column').value;
    const aggFunc = document.getElementById('agg-function').value;

    if (!groupCol || !aggCol) return;

    const groups = {};
    rawData.forEach(row => {
        const key = row[groupCol] ?? 'null';
        if (!groups[key]) groups[key] = [];
        const val = row[aggCol];
        if (typeof val === 'number' && !isNaN(val)) {
            groups[key].push(val);
        }
    });

    const results = Object.entries(groups).map(([key, vals]) => {
        let result;
        switch (aggFunc) {
            case 'mean': result = vals.reduce((a, b) => a + b, 0) / vals.length; break;
            case 'sum': result = vals.reduce((a, b) => a + b, 0); break;
            case 'count': result = vals.length; break;
            case 'min': result = Math.min(...vals); break;
            case 'max': result = Math.max(...vals); break;
            default: result = vals.length;
        }
        return { key, result };
    }).sort((a, b) => b.result - a.result).slice(0, 25);

    const trace = {
        x: results.map(r => r.key),
        y: results.map(r => r.result),
        type: 'bar',
        marker: { color: '#10b981' }
    };

    const layout = {
        ...plotlyTheme,
        title: { text: `${aggFunc.toUpperCase()}(${aggCol}) by ${groupCol}`, font: { size: 16 } },
        xaxis: { ...plotlyTheme.xaxis, tickangle: -45 },
        yaxis: { ...plotlyTheme.yaxis, title: `${aggFunc}(${aggCol})` },
        margin: { ...plotlyTheme.margin, b: 120 }
    };

    Plotly.newPlot('groupby-chart', [trace], layout, plotlyConfig);
}

// ===== HELPER FUNCTIONS =====
function calculateStats(values) {
    const n = values.length;
    const mean = values.reduce((a, b) => a + b, 0) / n;
    const variance = values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / n;

    return {
        count: n,
        mean: mean,
        std: Math.sqrt(variance),
        min: values[0],
        max: values[n - 1],
        q25: percentile(values, 25),
        median: percentile(values, 50),
        q75: percentile(values, 75)
    };
}

function percentile(arr, p) {
    const idx = (p / 100) * (arr.length - 1);
    const lower = Math.floor(idx);
    const upper = Math.ceil(idx);
    if (lower === upper) return arr[lower];
    return arr[lower] + (arr[upper] - arr[lower]) * (idx - lower);
}

function calculateCorrelation(x, y) {
    const n = Math.min(x.length, y.length);
    if (n === 0) return 0;

    const meanX = x.slice(0, n).reduce((a, b) => a + b, 0) / n;
    const meanY = y.slice(0, n).reduce((a, b) => a + b, 0) / n;

    let num = 0, denX = 0, denY = 0;
    for (let i = 0; i < n; i++) {
        const dx = x[i] - meanX;
        const dy = y[i] - meanY;
        num += dx * dy;
        denX += dx * dx;
        denY += dy * dy;
    }

    const den = Math.sqrt(denX * denY);
    return den === 0 ? 0 : num / den;
}

function formatNum(num) {
    if (num === null || num === undefined || isNaN(num)) return '-';
    if (Math.abs(num) >= 1000000) return (num / 1000000).toFixed(2) + 'M';
    if (Math.abs(num) >= 1000) return (num / 1000).toFixed(2) + 'K';
    return Number.isInteger(num) ? num.toLocaleString() : num.toFixed(2);
}

function formatCell(val) {
    if (val === null || val === undefined) return '<span style="color:var(--text-disabled)">null</span>';
    if (val === '') return '<span style="color:var(--text-disabled)">empty</span>';
    return escapeHtml(String(val));
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ===== TOAST =====
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span class="toast-message">${escapeHtml(message)}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}
