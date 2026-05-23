// College Database - Loads from CSV file
let collegesData = [];
let dataLoaded = false;

// Load colleges from CSV
async function loadCollegesData() {
    try {
        const basePath = window.location.pathname.includes('/pages/') ? '../data/colleges.csv' : 'data/colleges.csv';
        const response = await fetch(basePath);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const csvText = await response.text();
        collegesData = parseCSV(csvText);
        dataLoaded = true;
        return collegesData;
    } catch (error) {
        // Silent fail in production, show user-friendly message if needed
        dataLoaded = false;
        return [];
    }
}

// Parse CSV to array of objects
function parseCSV(csvText) {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',');

    return lines.slice(1).map(line => {
        const values = parseCSVLine(line);
        const college = {};

        headers.forEach((header, index) => {
            const value = values[index] || '';

            if (header === 'majors') {
                college[header] = value.split(',').map(m => m.trim());
            } else if (['jee_percentile', 'board_percentage', 'tuition', 'acceptance_rate', 'ranking', 'placements_avg', 'placements_highest'].includes(header)) {
                college[header] = parseFloat(value);
            } else {
                college[header] = value;
            }
        });

        // Convert placements to nested object
        college.placements = {
            avg: college.placements_avg,
            highest: college.placements_highest
        };
        delete college.placements_avg;
        delete college.placements_highest;

        return college;
    });
}

// Parse a single CSV line (handles quoted fields with commas)
function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    result.push(current.trim());

    return result;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', async () => {
    await loadCollegesData();
    // Dispatch event when data is loaded
    window.dispatchEvent(new Event('collegesDataLoaded'));
});

