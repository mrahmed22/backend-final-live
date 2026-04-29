const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

router.post('/submit', auth, async (req, res) => {
  try {
    const assessmentData = req.body;
    const userId = req.userId;
    
    console.log("📊 Assessment submitted for user:", userId);
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Generate roadmap
    const roadmap = {
      shortTerm: [
        "Complete your current education with good grades",
        "Research career options based on your interests",
        "Start learning basic skills online"
      ],
      mediumTerm: [
        "Apply for university admissions",
        "Build portfolio or internship experience",
        "Apply for scholarships"
      ],
      longTerm: [
        "Complete degree with specialization",
        "Start your career or freelancing",
        "Consider higher education or certifications"
      ],
      recommendedPath: "Based on your profile, explore technology and business fields"
    };
    
    user.assessmentCompleted = true;
    user.assessmentData = assessmentData;
    user.roadmap = roadmap;
    
    await user.save();
    
    console.log("✅ Assessment saved");
    
    res.json({ success: true, roadmap });
  } catch (error) {
    console.error("❌ Assessment error:", error);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/my-assessment', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({ 
      assessment: user?.assessmentData, 
      roadmap: user?.roadmap,
      completed: user?.assessmentCompleted || false
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;