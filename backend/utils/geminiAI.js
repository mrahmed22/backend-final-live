const { GoogleGenerativeAI } = require('@google/generative-ai');

async function getGeminiResponse(prompt, userContext = {}) {

  const apiKey = process.env.GEMINI_API_KEY;

  console.log("=".repeat(50));
  console.log("🔑 API Key:", apiKey ? apiKey.substring(0, 20) + "..." : "MISSING");
  console.log("📝 User Prompt:", prompt);

  // CHECK IF API KEY EXISTS AND IS VALID
  if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE' || !apiKey.startsWith('AIza')) {
    console.log("❌ NO VALID API KEY FOUND! Using fallback responses.");
    return getFallbackResponse(prompt, userContext);
  }

  try {
    // INITIALIZE GEMINI
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // SYSTEM PROMPT FOR PAKISTANI STUDENTS
    const systemPrompt = `You are "Rahbar AI" - a career guidance assistant for Pakistani students.

IMPORTANT RULES:
- ALWAYS respond in Roman Urdu (Urdu written in English script)
- Example: "Assalam-o-Alaikum! Main aap ki madad kaise kar sakta hoon?"
- Be friendly, helpful, and encouraging
- Give SPECIFIC advice about Pakistani education system

Topics you know about:
- Pakistani Universities: FAST, NED, IBA, MUET, LUMS, NUST
- Scholarships: HEC Need-Based, PEEF, Sindh Education Endowment Fund (SEEF)
- Freelancing: Upwork, Fiverr, DigiSkills Pakistan
- Entry Tests: NAT, ECAT, MDCAT
- Careers: Software Engineering, Medicine, Business, Law

User Background: ${JSON.stringify(userContext)}

Respond in Roman Urdu only. Keep response helpful but concise (2-3 paragraphs).`;

    const fullPrompt = `${systemPrompt}\n\nUser Question: ${prompt}\n\nYour response in Roman Urdu:`;

    console.log("🚀 Sending to Gemini API...");
    const result = await model.generateContent(fullPrompt);
    const text = result.response.text();

    if (!text || text.trim() === '') {
      console.log("❌ Empty response from Gemini, using fallback");
      return getFallbackResponse(prompt, userContext);
    }

    console.log("✅ Gemini response received!");
    console.log("📤 Response length:", text.length);

    return text;

  } catch (error) {
    console.error("❌ Gemini API Error:", error.message);
    console.log("🔄 Using fallback response due to API error");
    return getFallbackResponse(prompt, userContext);
  }
}

// SMART FALLBACK RESPONSES WHEN API KEY IS INVALID
function getFallbackResponse(prompt, userContext = {}) {
  const msg = prompt.toLowerCase().trim();

  console.log("🔄 Using smart fallback for:", msg);

  // ===== GREETINGS =====
  if (msg.includes('salam') || msg.includes('hello') || msg === 'hi' || msg.includes('assalam') || msg.includes('greetings') || msg.includes('namaste')) {
    return `🌟 Assalam-o-Alaikum! 🌟

Main **RAHBAR AI** hoon - Aapka Personal Career Guide!

✅ Main aapki madad kar sakta hoon:

📚 University Admissions (FAST, NED, IBA, MUET, LUMS)
💰 Scholarships (SEEF, HEC, PEEF)
💻 Freelancing (Upwork, Fiverr)
🎯 Career Guidance
🌍 Study Abroad (Germany, Canada, USA)

**Apna sawal Roman Urdu mein poochiye!** 🚀

Example: "FAST admission kaise lein?"`;
  }

  // ===== FAST UNIVERSITY =====
  if (msg.includes('fast')) {
    return `🏫 **FAST NUCES Admission Guide**

✅ **Requirements:**
• 60% minimum in Intermediate/A-Levels
• Mathematics compulsory in Inter
• FAST entry test required

✅ **Important Dates 2026:**
• Applications: 15 January - 15 March
• Entry Test: 20 March - 10 April
• Merit List: 15 April

✅ **Fee:** ~4 lakh per semester

✅ **Campuses:** Karachi, Islamabad, Lahore, Peshawar, Faisalabad

Kya aapko kisi specific campus ke baare mein jaanna hai?`;
  }

  // ===== NED UNIVERSITY =====
  if (msg.includes('ned')) {
    return `🏛️ **NED University Admission Guide**

✅ **Requirements:**
• 60% in Intermediate (Pre-Engineering/CS)
• NED entry test compulsory
• Karachi domicile advantage

✅ **Top Programs:**
• Computer Engineering
• Software Engineering
• Electrical Engineering
• Civil Engineering

✅ **Fee:** ~60,000-80,000 per year

NED government university hai aur bohat affordable hai!`;
  }

  // ===== IBA UNIVERSITY =====
  if (msg.includes('iba')) {
    return `🏫 **IBA Karachi Admission Guide**

✅ **Requirements:**
• Minimum 70% in Intermediate/A-Levels
• IBA Admission Test (Math + English)
• SAT score bhi accept hota hai

✅ **Popular Programs:**
• BBA (Pakistan's #1!)
• BS Computer Science
• BS Accounting & Finance

✅ **Fee:** ~5-6 lakh per year

✅ **Placement:** 95%+ in top companies!

IBA Pakistan ki #1 business university hai!`;
  }

  // ===== MUET UNIVERSITY =====
  if (msg.includes('muet')) {
    return `🔧 **MUET Jamshoro Admission Guide**

✅ **Requirements:**
• 60% in Intermediate (Pre-Engineering)
• MUET entry test
• Sindh domicile preference

✅ **Top Programs:**
• Petroleum Engineering (Sindh's best!)
• Civil Engineering
• Electrical Engineering

✅ **Fee:** ~80,000 per year

MUET Sindh ki top engineering university hai!`;
  }

  // ===== SEEF SCHOLARSHIP =====
  if (msg.includes('seef') || msg.includes('scholarship')) {
    return `💰 **SEEF Scholarship Complete Guide**

✅ **Eligibility:**
• Sindh domicile mandatory
• Minimum 60% marks
• Family income less than 1 lakh/month

✅ **Benefits:**
• FULL tuition fee coverage
• Monthly stipend for deserving students

✅ **Deadline 2026:** 30 August 2026

✅ **How to Apply:**
1. Visit seef.com.pk
2. Online registration
3. Upload documents
4. District office interview

Apply early! Positions limited hain.`;
  }

  // ===== HEC SCHOLARSHIP =====
  if (msg.includes('hec')) {
    return `🎓 **HEC Need-Based Scholarship**

✅ **Eligibility:**
• Pakistani citizen
• Family income less than 45,000/month

✅ **Benefits:**
• Up to 200,000 PKR per year

✅ **Deadlines 2026:**
• Round 1: 15 March
• Round 2: 15 September

Apply through your university's financial aid office!`;
  }

  // ===== FREELANCING / UPWORK / FIVERR =====
  if (msg.includes('upwork') || msg.includes('fiverr') || msg.includes('freelance')) {
    return `💻 **Freelancing Guide for Pakistani Students**

🔥 **Top Platforms:**
• Upwork → Long-term clients
• Fiverr → Beginners ke liye best

📈 **Step-by-Step Process:**

**Step 1: Training (1-2 months)**
• DigiSkills.pk se FREE courses karo
• YouTube se skills seekho

**Step 2: Profile (1 week)**
• Professional photo lagao
• Strong bio likho
• Portfolio banayo

**Step 3: Start Small (1-3 months)**
• $5-10 ke projects karo
• 5-star reviews collect karo

**Step 4: Scale Up (3-6 months)**
• Rates badhao ($15-50/hour)
• Long-term clients dhundo

💰 **Expected Earnings:**
• Beginner: $200-500/month
• Intermediate: $1000-3000/month
• Expert: $5000-10,000+/month

💰 **Hot Skills & Earnings:**
• Web Development → $20-70/hour
• Mobile App Dev → $25-80/hour
• AI/ML → $30-100/hour
• Graphic Design → $15-50/hour

Kya aapko kisi specific skill ki training chahiye?`;
  }

  // ===== CAREER GUIDANCE =====
  if (msg.includes('software') || msg.includes('engineering') || msg.includes('career') || msg.includes('karni hai')) {
    return `🎯 **Career Guidance for Pakistani Students**

💻 **Software Engineering (BEST choice!)**

✅ **Top Universities:**
• FAST (Best for CS)
• NED (Affordable)
• IBA (Top business + tech)
• LUMS (Most prestigious)

✅ **Salary 2026:**
• Fresh graduate: 60k-100k/month
• 2-3 years experience: 150k-250k/month
• Senior: 300k-500k+/month

✅ **Freelancing Potential:**
• Web Dev: $20-70/hour
• Start earning in dollars!

✅ **Next Steps:**
1. Prepare for entry tests (NAT/ECAT)
2. Apply to FAST, NED, IBA, MUET
3. Start learning programming now (free on YouTube!)

Kya aapko detailed roadmap chahiye?`;
  }

  // ===== ENTRY TEST =====
  if (msg.includes('entry test') || msg.includes('nat') || msg.includes('ecat')) {
    return `📝 **Entry Test Preparation Guide**

📅 **Test Dates 2026:**
• NAT (NTS): Every month
• ECAT (Engineering): July-August

📚 **Best Preparation:**
• Dogar Brothers books
• KIPS test prep series
• Solved past papers (most important!)

💡 **Study Plan:**
• Month 1-2: Complete syllabus
• Month 3: Past papers (10 years!)
• Month 4: Mock tests daily

Good luck! Mehnat karo, inshaAllah ho jayega! 💪`;
  }

  // ===== STUDY ABROAD =====
  if (msg.includes('abroad') || msg.includes('germany') || msg.includes('canada')) {
    return `🌍 **Study Abroad Guide 2026**

🇩🇪 **Germany (BEST - FREE Education!)**
• NO tuition fee at public universities
• IELTS: 6.0-6.5
• Need blocked account: €11,904

🇨🇦 **Canada (Easy PR)**
• SDS program for Pakistanis
• IELTS: 6.5+
• Part-time work: 20 hours/week

🇺🇸 **USA**
• Fulbright Scholarship
• IELTS: 6.5+ or TOEFL: 80+

Which country interests you? I'll give detailed guide!`;
  }

  // ===== DEFAULT RESPONSE =====
  return `🤖 **RAHBAR AI - Aapka Career Guide**

Main aapki madad kar sakta hoon. Kuch sawaal poochiye:

📌 **Universities:** "FAST admission kaise lein?"
📌 **Scholarships:** "SEEF scholarship kya hai?"
📌 **Freelancing:** "Upwork par kaise start karun?"
📌 **Career:** "Mujhe software engineering karni hai"
📌 **Study Abroad:** "Germany kaise jayein?"

**Roman Urdu mein sawal poochiye!** 🚀

Aapka sawal kya hai?`;
}

module.exports = { getGeminiResponse };
module.exports = { getGeminiResponse };