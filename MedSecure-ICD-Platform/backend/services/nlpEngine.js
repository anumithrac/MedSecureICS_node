// Simple NLP engine for discharge summary analysis
const fs = require('fs');
const path = require('path');

const icd = JSON.parse(fs.readFileSync(path.join(__dirname, '../database/icd.json')));

const DECEASED_KEYWORDS = ['expired', 'dead', 'deceased'];

function analyzeDischargeSummary(summary) {
  let detectedDiseases = [];
  let riskScore = 0;
  let deceased = false;
  const summaryLower = summary.toLowerCase();
  for (const kw of DECEASED_KEYWORDS) {
    if (summaryLower.includes(kw)) deceased = true;
  }
  for (const disease of icd) {
    for (const kw of disease.keywords) {
      if (summaryLower.includes(kw.toLowerCase())) {
        detectedDiseases.push({
          name: disease.name,
          icdCode: disease.code,
          risk: disease.risk || 1,
        });
        riskScore += disease.risk || 1;
        break;
      }
    }
  }
  let riskLevel = 'Low';
  if (riskScore > 5) riskLevel = 'High';
  else if (riskScore > 2) riskLevel = 'Medium';
  return { detectedDiseases, riskLevel, deceased };
}

module.exports = { analyzeDischargeSummary };
