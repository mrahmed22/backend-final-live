const express = require('express');
const router = express.Router();

const scholarshipsData = [
  { id: 1, name: "HEC Need-Based Scholarship", amount: "Up to 200,000 PKR", deadline: "2025-03-15", region: "Pakistan", provider: "HEC", eligibility: "Family income < 45,000/month" },
  { id: 2, name: "Sindh Education Endowment Fund (SEEF)", amount: "Full tuition", deadline: "2025-04-30", region: "Sindh", provider: "Govt of Sindh", eligibility: "Domicile of Sindh, 60%+ marks" },
  { id: 3, name: "PEEF Scholarship", amount: "50,000 - 150,000 PKR", deadline: "2025-05-15", region: "Punjab", provider: "PEEF", eligibility: "Punjab domicile, merit-based" },
  { id: 4, name: "Ehsaas Undergraduate Scholarship", amount: "Full tuition + stipend", deadline: "2025-06-01", region: "Pakistan", provider: "Govt of Pakistan", eligibility: "Low-income families" },
  { id: 5, name: "LUMS National Outreach Program", amount: "Full scholarship", deadline: "2025-02-28", region: "Pakistan", provider: "LUMS", eligibility: "High merit, financial need" },
  { id: 6, name: "IBA Karachi Merit Scholarship", amount: "50-100% tuition", deadline: "2025-07-15", region: "Sindh", provider: "IBA", eligibility: "High grades in entry test" }
];

router.get('/', async (req, res) => {
  res.json({ scholarships: scholarshipsData });
});

router.get('/:id', async (req, res) => {
  const scholarship = scholarshipsData.find(s => s.id === parseInt(req.params.id));
  res.json({ scholarship });
});

module.exports = router;