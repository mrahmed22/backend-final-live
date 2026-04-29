const express = require('express');
const router = express.Router();
const ChatHistory = require('../models/ChatHistory');
const auth = require('../middleware/auth');

function getChatbotResponse(message) {
  const msg = message.toLowerCase().trim();
  
  // Language detection
  const isUrdu = /[\u0600-\u06FF]/.test(message);
  const isRomanUrdu = /(hai|hain|kya|kaise|mujhe|tumhe|apko|karna|jana|aana|dena|lena|acha|theek|sahi|galat|btao|batao|karo|do|lo)/i.test(msg);
  
  // ============================================================
  // GREETINGS
  // ============================================================
  
  if (msg.includes('salam') || msg.includes('hello') || msg.includes('hi') || msg === 'salam') {
    if (isUrdu) {
      return `🌟 وعلیکم السلام! 🌟

میں **رحبر AI** ہوں - آپ کا دوست اور کیریئر گائیڈ!

😊 آج کا دن کیسا گزر رہا ہے؟

میں آپ کی مدد کر سکتا ہوں:
• کیریئر گائیڈنس
• یونیورسٹی ایڈمیشنز (FAST, NED, IBA, MUET, LUMS)
• اسکالرشپس (SEEF, HEC, PEEF)
• فری لانسنگ (اپ ورک، فائیور)
• سوشل میڈیا سے پیسہ کمانا (YouTube, Instagram, TikTok)
• نوکری کی تیاری

آپ کا سوال کیا ہے؟ 🚀`;
    }
    return `🌟 Hello friend! 🌟

I'm **RAHBAR AI** - your friend and career guide!

😊 How's your day going?

I can help you with:
• Career guidance
• University admissions (FAST, NED, IBA, MUET, LUMS)
• Scholarships (SEEF, HEC, PEEF)
• Freelancing (Upwork, Fiverr)
• Social media earning (YouTube, Instagram, TikTok)
• Job preparation

What's your question? 🚀`;
  }

  // ============================================================
  // HOW ARE YOU
  // ============================================================
  
  if (msg.includes('how are you') || msg.includes('kaise ho') || msg.includes('kya haal')) {
    if (isRomanUrdu) {
      return `😇 Alhamdulillah! Main bilkul theek hoon!

Aap sunao, aap kaise ho? Koi naya plan hai career ka?

Koi problem ho toh batao, main help karunga! 💪`;
    }
    return `😊 I'm doing great, Alhamdulillah!

How about you? Any progress in your career?

Any problems? I'm here to help! 💪`;
  }

  // ============================================================
  // BYE / GOODBYE
  // ============================================================
  
  if (msg.includes('bye') || msg.includes('khuda hafiz') || msg.includes('allah hafiz') || msg.includes('goodbye')) {
    if (isRomanUrdu) {
      return `👋 Khuda Hafiz dost!

✨ Allah aapko kamyabi de! Ameen

😊 Acha laga baat karke! Kabhi bhi career guidance chahiye, main yahan hoon.

Take care! 💪`;
    }
    return `👋 Goodbye friend!

✨ May Allah grant you success! Ameen

😊 It was nice talking to you! I'm always here for career guidance.

Take care! 💪`;
  }

  // ============================================================
  // WHAT'S YOUR NAME
  // ============================================================
  
  if (msg.includes('your name') || msg.includes('apka naam')) {
    return `🤖 My name is **RAHBAR AI**!

"Rahbar" means "guide" - I guide students in their careers.

I was created by **Waleed Nizamani** under the guidance of **Sir Uzaif Talpur** at **PITP Sindh**.

You can call me "Rahbar"! 🌟

What's your name?`;
  }

  // ============================================================
  // THANK YOU
  // ============================================================
  
  if (msg.includes('thank') || msg.includes('shukriya') || msg.includes('jazakallah')) {
    if (isRomanUrdu) {
      return `✨ Shukriya dost! 🤗

Acha laga aapki help karke! Kabhi bhi sawaal ho, pooch lena.

Allah aapko kamyabi de! Ameen 🌟`;
    }
    return `✨ You're welcome friend! 🤗

Glad I could help! Feel free to ask anytime.

May Allah bless you with success! Ameen 🌟`;
  }

  // ============================================================
  // I LOVE YOU
  // ============================================================
  
  if (msg.includes('i love you') || msg.includes('love you')) {
    if (isRomanUrdu) {
      return `💖 Aap bhi bohat pyare ho!

Main bhi aapse pyaar karta hoon (batarah dost)!

Aapki kamyabi meri khushi hai! 🌟`;
    }
    return `💖 You're so sweet!

I love you too (as a friend)!

Your success is my happiness! 🌟`;
  }

  // ============================================================
  // MOTIVATION
  // ============================================================
  
  if (msg.includes('motivation') || msg.includes('himmat') || msg.includes('inspire')) {
    if (isRomanUrdu) {
      return `💪 **Aapke liye motivation!** 💪

"Kamyabi raaton raat nahi milti. Ye rozana ki mehnat, lagn aur istiqamat se aati hai."

"Jo log haar nahi maante, wohi kamyab hote hain."

"Aaj ka ek chota qadam kal ki badi kamyabi hai!"

🎯 Aaj hi shuru karo! Main tumhare saath hoon! 🚀`;
    }
    return `💪 **MOTIVATION FOR YOU!** 💪

"Success doesn't come overnight. It comes from daily hard work, dedication, and persistence."

"Those who never give up are the ones who succeed."

"Today's small step is tomorrow's big success!"

🎯 Start today! I'm with you! 🚀`;
  }

  // ============================================================
  // SUCCESS STORIES
  // ============================================================
  
  if (msg.includes('success story') || msg.includes('kamyab log') || msg.includes('inspirational story')) {
    if (isRomanUrdu) {
      return `🏆 **Kamyab Pakistani Logon Ki Stories** 🏆

📖 **Ducky Bhai (YouTuber)**
• Pehle videos par views nahi aate the
• Consistent raha, quality improve ki
• Aaj 5M+ subscribers, 5-10 lakh per video

📖 **Jannat Mirza (TikToker)**
• Normal girl from Gujranwala
• Consistent posting kiya
• Aaj 10M+ followers, 40-60 lakh/month

📖 **Irfan Junejo (Filmmaker)**
• Editing seekhi, quality improve ki
• Aaj Pakistan ke top filmmaker

💡 **Seekho:** Consistent raho, quality pe focus karo, kabhi haar mat mano! 🚀`;
    }
    return `🏆 **Success Stories of Pakistani Creators** 🏆

📖 **Ducky Bhai** - Failed initially, now 5M+ subs, 5-10 lakh/video
📖 **Jannat Mirza** - Consistent TikToker, 10M+ followers, 40-60 lakh/month
📖 **Irfan Junejo** - Learned editing, now top filmmaker

💡 **Key lessons:** Consistency, quality focus, never give up! 🚀`;
  }

  // ============================================================
  // YOUTUBE EARNING
  // ============================================================
  
  if ((msg.includes('youtube') && msg.includes('paise')) || (msg.includes('youtube') && msg.includes('kamao'))) {
    if (isRomanUrdu) {
      return `🎥 **YouTube Se Paise Kamane Ka Complete Guide**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ **YouTube se paise kaise kamayein:**

1. **Ads Revenue** - 1000 subscribers, 4000 watch hours chahiye
2. **Sponsorships** - Brands pay for videos (50k-5 lakh per video)
3. **Affiliate Marketing** - Commission on product sales
4. **Digital Products** - Sell courses, ebooks

💰 **Pakistani YouTubers earnings:**
• 10k subs: 20k-50k/month
• 50k subs: 1-2 lakh/month
• 100k subs: 3-5 lakh/month
• 1M+ subs: 30-50 lakh/month

🔥 **Ducky Bhai:** 5-10 lakh per video
🔥 **Mooroo:** 3-5 lakh per video

📈 **Kaise start karein:**
1. Niche choose karo (gaming, cooking, education)
2. Quality content banao
3. Consistent raho (1-2 videos weekly)
4. Thumbnail achi banao

⚠️ Pehle 6-12 months mehnat karni paregi! 🚀`;
    }
    return `🎥 **YouTube Earning Complete Guide**

✅ **Ways to earn:**
1. Ad Revenue - Need 1000 subs + 4000 watch hours
2. Sponsorships - 50k-5 lakh per video
3. Affiliate Marketing
4. Digital Products

💰 **Earnings:** 10k subs = 20k-50k/month, 100k subs = 3-5 lakh/month

📈 **How to start:** Choose niche, quality content, be consistent

Want detailed guide for a specific niche? 🚀`;
  }

  // ============================================================
  // INSTAGRAM EARNING
  // ============================================================
  
  if ((msg.includes('instagram') && msg.includes('paise')) || (msg.includes('insta') && msg.includes('kamao'))) {
    if (isRomanUrdu) {
      return `📸 **Instagram Se Paise Kamane Ka Complete Guide**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ **Instagram se paise kaise kamayein:**

1. **Sponsored Posts** - Brands pay for posts
   • 10k followers: 5k-10k per post
   • 50k followers: 25k-50k per post
   • 100k+ followers: 50k-1 lakh per post

2. **Affiliate Marketing** - Commission on sales

3. **Sell Your Products** - T-shirts, jewelry, digital products

💰 **Pakistani Rates:**
• 10k followers: 5k-10k per post
• 50k followers: 25k-50k per post
• 100k+ followers: 50k-1 lakh per post

🔥 **Growth tips:**
• Daily 1-2 quality posts
• Engaging captions likho
• Relevant hashtags use karo
• Reels banao (Instagram prefers reels)

Kya aapko Instagram growth tips chahiye? 🚀`;
    }
    return `📸 **Instagram Earning Complete Guide**

✅ **Ways to earn:**
1. Sponsored Posts - 10k followers = 5k-10k per post
2. Affiliate Marketing
3. Sell Products

💰 **Rates:** 10k followers = 5k-10k/post, 50k = 25k-50k/post

📈 **Growth tips:** Daily posts, good captions, relevant hashtags, reels

Need detailed guide? 🚀`;
  }

  // ============================================================
  // TIKTOK EARNING
  // ============================================================
  
  if ((msg.includes('tiktok') && msg.includes('paise')) || (msg.includes('tik tok') && msg.includes('kamao'))) {
    if (isRomanUrdu) {
      return `🎵 **TikTok Se Paise Kamane Ka Complete Guide**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ **TikTok se paise kaise kamayein:**

1. **Creator Fund** - 1M views = $20-50
2. **Brand Sponsorships** - Brands pay for videos
3. **Live Gifts** - Fans send gifts that convert to money

💰 **Pakistani TikTokers earnings:**
• Jannat Mirza: 5-10 lakh per video
• Alishba Anjum: 3-5 lakh per video
• Small creators (50k): 20k-50k/month

🔥 **Viral tips:**
• Trending sounds use karo
• Daily 2-3 videos post karo
• 15-30 second videos best hain
• Duet aur Stitch karo

🎯 Start today! Be consistent! 🚀`;
    }
    return `🎵 **TikTok Earning Complete Guide**

✅ **Ways to earn:**
1. Creator Fund - 1M views = $20-50
2. Brand Sponsorships
3. Live Gifts

💰 **Earnings:** Jannat Mirza = 5-10 lakh/video

📈 **Viral tips:** Trending sounds, post daily, 15-30 sec videos

Start creating today! 🚀`;
  }

  // ============================================================
  // FREELANCING GUIDES
  // ============================================================
  
  if (msg.includes('fiverr')) {
    if (isRomanUrdu) {
      return `🎯 **FIVERR Complete Guide for Beginners**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ **Kaise start karein:**

1. Fiverr.com par account banao
2. Gig create karo (apni service)
3. Price set karo ($5 se start karo)
4. Orders lao aur deliver karo
5. 5-star reviews collect karo
6. Phir prices badhao

💰 **Kitna kama sakte ho:**
• Beginner: $200-500/month
• Expert: $1000-5000/month

🔥 **Pakistan mein demand skills:**
• Logo Design ($10-50)
• Video Editing ($20-100)
• Website Design ($50-200)
• Social Media Posts ($10-30)

Start with small gigs, get reviews, then increase prices! 🚀`;
    }
    return `🎯 **Fiverr Complete Guide for Beginners**

✅ **How to start:**
1. Create account on Fiverr.com
2. Create a gig (your service)
3. Set price (start at $5)
4. Get orders and deliver
5. Collect 5-star reviews
6. Increase prices

💰 **Earnings:** Beginner $200-500/month, Expert $1000-5000/month

🔥 **In-demand skills:** Logo Design, Video Editing, Website Design

Start small, get reviews, scale up! 🚀`;
  }

  if (msg.includes('upwork')) {
    if (isRomanUrdu) {
      return `💻 **UPWORK Complete Guide for Pakistanis**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ **Kaise start karein:**

1. Upwork.com par account banao
2. Professional profile banayo (photo, bio, portfolio)
3. Small projects apply karo ($5-20)
4. 5-star reviews collect karo
5. Rates badhao ($15-70/hour)

💰 **Kitna kama sakte ho:**
• Beginner: $200-500/month
• Intermediate: $1000-3000/month
• Expert: $5000-10,000+/month

🔥 **Demand skills & rates:**
• Web Development: $20-70/hour
• Mobile App: $25-80/hour
• Graphic Design: $15-50/hour

⚠️ Never work without milestone payment! 🚀`;
    }
    return `💻 **Upwork Complete Guide for Pakistanis**

✅ **How to start:**
1. Create account on Upwork.com
2. Create professional profile
3. Apply for small projects ($5-20)
4. Get 5-star reviews
5. Increase rates ($15-70/hour)

💰 **Earnings:** Beginner $200-500/month, Expert $5000-10,000+/month

⚠️ Never work without milestone payment! 🚀`;
  }

  // ============================================================
  // SOCIAL MEDIA EARNING (GENERAL)
  // ============================================================
  
  if ((msg.includes('social media') && msg.includes('paise')) || (msg.includes('social media earning'))) {
    if (isRomanUrdu) {
      return `📱 **Social Media Se Paise Kamane Ka Complete Guide**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔥 **Har platform par kitna kama sakte ho:**

1. **YouTube** 🎥
   • 10k subs: 20k-50k/month
   • 100k subs: 3-5 lakh/month
   • 1M+ subs: 30-50 lakh/month

2. **Instagram** 📸
   • 10k followers: 5k-10k per post
   • 50k followers: 25k-50k per post
   • 100k+ followers: 50k-1 lakh per post

3. **TikTok** 🎵
   • 50k followers: 20k-50k/month
   • 100k followers: 50k-1 lakh/month
   • 1M+ followers: 10-20 lakh/month

4. **Facebook** 📘
   • 50k page likes: 20k-50k/month

5. **LinkedIn** 💼
   • Content creators: 50k-2 lakh/month

💡 **General tips for all platforms:**
✅ Consistent raho (daily post karo)
✅ Quality content banao
✅ Audience se interact karo
✅ Niche choose karo
✅ Patience rakho (6 months mehnat)

🚀 Kya aap kisi specific platform ke baare mein jaanna chahte ho? 🎯`;
    }
    return `📱 **Social Media Earning Complete Guide**

🔥 **Earnings per platform:**

1. **YouTube** - 10k subs = 20k-50k/month, 100k subs = 3-5 lakh/month
2. **Instagram** - 10k followers = 5k-10k/post, 50k = 25k-50k/post
3. **TikTok** - 50k followers = 20k-50k/month
4. **Facebook** - 50k likes = 20k-50k/month
5. **LinkedIn** - 50k-2 lakh/month

💡 **Tips:** Be consistent, quality content, engage with audience, choose a niche, be patient

Which platform do you want detailed guide for? 🚀`;
  }

  // ============================================================
  // AGE TO LEARN
  // ============================================================
  
  if (msg.includes('kitni umar') || msg.includes('age to learn') || msg.includes('sikhne ki umar')) {
    if (isRomanUrdu) {
      return `🎓 **Sikhne Ki Koi Umar Nahi Hoti!** 🎓

✅ **Real examples:**
• Colonel Sanders (KFC) → 65 saal mein successful
• Grandma Moses → 76 saal mein painting seekhi
• Pakistani senior → 70 saal mein freelancing seekhi

📚 **Aap is umar mein ye seekh sakte ho:**

| Umar | Kya Seekh Sakte Ho |
|------|-------------------|
| 15-20 | Web dev, Graphic design, YouTube |
| 20-25 | Freelancing, Digital marketing |
| 25-35 | AI tools, Advanced programming |
| 35-50 | Digital skills, Online business |
| 50+ | Basic computer, Social media |

💡 **Fact:** 60% successful freelancers started after 25!

🚀 **Start today - chahe koi bhi umar ho!**

Aap kitne saal ke ho? Batao, main guide karunga! 💪`;
    }
    return `🎓 **There's No Age Limit to Learn!** 🎓

✅ **Real examples:**
• Colonel Sanders - succeeded at 65
• Grandma Moses - started painting at 76
• Pakistani senior - learned freelancing at 70

💡 **Fact:** 60% successful freelancers started after 25!

🚀 **Start today - any age!**

How old are you? Tell me, I'll guide you! 💪`;
  }

  // ============================================================
  // CREATIVE EARNING IDEAS
  // ============================================================
  
  if (msg.includes('earning ideas') || msg.includes('paise kamane ke tareeqe')) {
    if (isRomanUrdu) {
      return `💡 **50+ Creative Earning Ideas (Ghar Bethay)** 💡

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔥 **Quick start ideas (No investment):**

1. **Voice Over Artist** - $50-500 per video
2. **Thumbnail Designer** - $10-50 per thumbnail
3. **AI Prompt Engineer** - $30-200/hour
4. **Canva Template Seller** - Passive income
5. **Virtual Assistant** - $200-1000/month
6. **Content Writer** - 20k-1 lakh/month
7. **Data Entry** - 15k-40k/month

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📱 **Social media niche ideas:**
• Faceless YouTube channel (motivation, facts)
• Clip channel (sports, celebs highlights)
• Cooking channel (reels, shorts)
• Tech review channel
• Educational channel

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💻 **Freelancing niche ideas:**
• Web Development (React, Node.js) - $20-70/hour
• SEO Specialist - $30-100/hour
• Google/Facebook Ads Expert - Commission based
• Video Editor - $20-200 per video

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 **Sabse best for beginners:**
Fiverr/Upwork par chotay gigs start karo, ChatGPT + Canva + Capcut seekho (free)

Kis idea ke baare mein detail chahiye? Batao! 🎯`;
    }
    return `💡 **50+ Creative Earning Ideas (Work from Home)** 💡

🔥 **Quick start ideas:**
1. Voice Over Artist - $50-500/video
2. Thumbnail Designer - $10-50/thumbnail
3. AI Prompt Engineer - $30-200/hour
4. Canva Template Seller - Passive income
5. Virtual Assistant - $200-1000/month
6. Content Writer - 20k-1 lakh/month

📱 **Social media niche:** Faceless YouTube, Clip channel, Cooking channel
💻 **Freelancing niche:** Web Dev ($20-70/hour), SEO ($30-100/hour)

💡 **Best for beginners:** Start small on Fiverr/Upwork, learn free tools

Need detailed guide for any idea? 🎯`;
  }

  // ============================================================
  // FREE LEARNING RESOURCES
  // ============================================================
  
  if (msg.includes('free course') || msg.includes('kahan se seekho') || msg.includes('free mein sikho')) {
    if (isRomanUrdu) {
      return `📚 **Free Learning Resources (Kahan Se Seekho)** 📚

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 **Best platforms (100% FREE):**

1. **YouTube** - Sab kuch free!
   • CodeWithHarry (Web dev)
   • Apna College (Programming)

2. **DigiSkills.pk** (Government of Pakistan)
   • Freelancing, Digital Marketing, WordPress
   • FREE certificate!

3. **Google Digital Garage**
   • Digital marketing
   • FREE certificate

4. **Coursera** (Financial aid available)
   • Top university courses for FREE

5. **HubSpot Academy**
   • Marketing, Sales, SEO
   • FREE certificates

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 **Roadmap for beginners:**
• Week 1-2: YouTube se basics seekho
• Week 3-4: DigiSkills course karo
• Week 5-6: Practice karo (projects)
• Week 7-8: Fiverr/Upwork par profile banao
• Month 3: Start earning!

💡 2-3 ghante daily do, 3 months mein results dikhenge!

Aap kaunsa skill seekhna chahte ho? Batao! 🚀`;
    }
    return `📚 **Free Learning Resources** 📚

🎯 **Best platforms (FREE):**
1. YouTube - CodeWithHarry, Apna College
2. DigiSkills.pk - Government of Pakistan, FREE certificate
3. Google Digital Garage - Free certificates
4. Coursera - Financial aid available
5. HubSpot Academy - Free certificates

🚀 **Beginner roadmap:**
• Week 1-2: Learn basics (YouTube)
• Week 3-4: DigiSkills course
• Week 5-6: Practice projects
• Week 7-8: Create Fiverr/Upwork profile
• Month 3: Start earning!

💡 2-3 hours daily, 3 months = results!

Which skill do you want to learn? 🚀`;
  }

  // ============================================================
  // UNIVERSITY ADMISSIONS
  // ============================================================
  
  if (msg.includes('fast') && (msg.includes('admission') || msg.includes('university'))) {
    return `🏫 **FAST NUCES Admission Guide**

✅ Requirements: 60% in Inter, entry test required
✅ Fee: ~4 lakh/semester
✅ Campuses: Karachi, Islamabad, Lahore, Peshawar, Faisalabad
✅ Placement: 90%+ in top companies

📅 Dates: Applications Jan 15, Test Feb-Mar, Merit April

Need campus details? 🚀`;
  }

  if (msg.includes('ned') && (msg.includes('admission') || msg.includes('university'))) {
    return `🏛️ **NED University Admission Guide**

✅ Requirements: 60% in Inter, entry test required
✅ Fee: 60,000-80,000/year (very affordable!)
✅ Top Programs: Computer, Software, Electrical, Civil Engineering
✅ Government university - highly respected!

Need program guidance? 🚀`;
  }

  if (msg.includes('iba') && (msg.includes('admission') || msg.includes('university'))) {
    return `🏫 **IBA Karachi Admission Guide**

✅ Requirements: 70%+ in Inter, IBA Test or SAT
✅ Fee: 5-6 lakh/year
✅ Top Programs: BBA (#1 in Pakistan), BS CS, Accounting & Finance
✅ Placement: 95%+ in top companies (HBL, Unilever, P&G)

Need test preparation help? 🚀`;
  }

  if (msg.includes('muet') && (msg.includes('admission') || msg.includes('university'))) {
    return `🔧 **MUET Jamshoro Admission Guide**

✅ Requirements: 60% in Inter, Sindh domicile, entry test
✅ Fee: ~80,000/year
✅ Best Program: Petroleum Engineering (Sindh's best!)
✅ Hostel available at affordable rates

Need more details? 🚀`;
  }

  if (msg.includes('lums') && (msg.includes('admission') || msg.includes('university'))) {
    return `🏆 **LUMS Admission Guide**

✅ Requirements: 80%+ marks, LCAT or SAT (1350+)
✅ Fee: 12-15 lakh/year
✅ Scholarship: NOP (National Outreach Program) - FULL scholarship!
✅ Placement: 98%+, avg salary 150k+

Need scholarship details? 🚀`;
  }

  // ============================================================
  // SCHOLARSHIPS
  // ============================================================
  
  if (msg.includes('seef') || (msg.includes('scholarship') && msg.includes('sindh'))) {
    return `💰 **SEEF Scholarship - Complete Guide**

✅ Eligibility: Sindh domicile, 60% marks, income < 1 lakh/month
✅ Benefits: FULL tuition fee + monthly stipend
✅ Deadline: 30 August 2026
✅ Apply at: seef.com.pk

⚠️ Apply early! Limited positions. 🚀`;
  }

  if (msg.includes('hec') && msg.includes('scholarship')) {
    return `🎓 **HEC Need-Based Scholarship**

✅ Eligibility: Family income < 45,000/month
✅ Benefits: Up to 200,000 PKR per year
✅ Deadlines: Round 1: 15 March, Round 2: 15 September
✅ Apply through: Your university's financial aid office

Apply early! 🚀`;
  }

  // ============================================================
  // JOB GUIDE
  // ============================================================
  
  if (msg.includes('job') || msg.includes('naukri') || msg.includes('resume') || msg.includes('interview')) {
    if (isRomanUrdu) {
      return `💼 **Job Application Guide**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 **Resume/CV kaise banayein:**

✅ Name, email, phone number
✅ Education (degree, university, year)
✅ Skills (jo aati hain)
✅ Projects (jo banaye hain)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 **Job apply kahan karein:**

1. Rozee.pk (Pakistan's largest)
2. LinkedIn (professional jobs)
3. Mustakbil.com

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 **Interview tips:**

✅ Company ke baare mein research karo
✅ Common questions practice karo
✅ Formal dress pehno
✅ Time se pehle pahuncho
✅ Confidence rakho

Need help with resume or interview? Batao! 💪`;
    }
    return `💼 **Job Application Guide**

📝 **How to make resume:** Name, email, education, skills, projects

🎯 **Where to apply:** Rozee.pk, LinkedIn, Mustakbil.com

🎯 **Interview tips:** Research company, practice questions, formal dress, reach early, be confident

Need resume or interview help? Let me know! 💪`;
  }

  // ============================================================
  // WEBSITE DETAILS
  // ============================================================
  
  if (msg.includes('website') || msg.includes('uraan') || msg.includes('kisne banaya')) {
    if (isRomanUrdu) {
      return `🌐 **Uraan Career Website Details**

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👨‍💻 **Developer:** Waleed Nizamani
👨‍🏫 **Teacher:** Sir Uzaif Talpur
📚 **Course:** Web Development (PITP - Sindh)
🎓 **Project:** Final Year Project

━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ **Website features:**

1. 🤖 AI Chatbot "Rahbar" - Career guidance
2. 📝 Career Assessment - 4 questions se apna career path
3. 📊 Dashboard - Personalized roadmap
4. 💰 Scholarship Radar - SEEF, HEC, PEEF
5. 🏫 University Comparator - Compare FAST, NED, IBA, MUET, LUMS
6. 🌓 Dark/Light Theme

💡 "URAAN" means "FLIGHT" - helping students fly high!

🇵🇰 Made for Pakistani students! 🚀`;
    }
    return `🌐 **Uraan Career Website Details**

👨‍💻 **Developer:** Waleed Nizamani
👨‍🏫 **Teacher:** Sir Uzaif Talpur
📚 **Course:** Web Development (PITP - Sindh)

✅ **Features:** AI Chatbot, Career Assessment, Dashboard, Scholarship Radar, University Comparator, Dark/Light Theme

💡 "URAAN" means "FLIGHT" - helping students fly high!

🇵🇰 Made for Pakistani students! 🚀`;
  }

  // ============================================================
  // BORED / TIRED / HAPPY
  // ============================================================
  
  if (msg.includes('bore') || msg.includes('boring')) {
    if (isRomanUrdu) {
      return `😄 Bore ho rahe ho? Aao kuch productive karte hain!

💡 **Options:**
1. Career Assessment karo (5 minutes)
2. Freelancing seekho (DigiSkills.pk)
3. Scholarship apply karo (SEEF, HEC)
4. Naya skill seekho (YouTube)

Ya main aapko joke suna doon? 😂

Batao kya karna chahte ho? 🚀`;
    }
    return `😄 Bored? Let's do something productive!

💡 **Options:**
1. Take Career Assessment (5 minutes)
2. Learn Freelancing (DigiSkills.pk)
3. Apply for Scholarships
4. Learn a new skill (YouTube)

Or should I tell you a joke? 😂

What would you like to do? 🚀`;
  }

  if (msg.includes('thak gaya') || msg.includes('tired') || msg.includes('stress')) {
    if (isRomanUrdu) {
      return `😔 Main samajhta hoon, life mein stress hota hai.

💪 **Motivation:** "Thakna progress hai! Jo thakte nahi, woh kuch nahi karte."

🌟 **Thoda aaram karo:**
• 15 minute ka break lo
• Pani piyo
• Acha gana suno
• Deep breathing karo

Main tumhare saath hoon dost! 💪

Koi help chahiye? Batao!`;
    }
    return `😔 I understand, life has stress.

💪 **Motivation:** "Being tired is progress! Those who don't get tired, don't do anything."

🌟 **Take a break:**
• 15 minute break
• Drink water
• Listen to good music
• Deep breathing

I'm with you friend! 💪

Need any help? Let me know!`;
  }

  if (msg.includes('happy') || msg.includes('khushi') || msg.includes('maza aa raha')) {
    if (isRomanUrdu) {
      return `🎉 Wow! Bohot achha sun kar laga!

😊 Positive energy hai toh career mein bhi success milegi!

💡 Isi enthusiasm se naye skills seekho aur freelancing start karo!

Kya baat hai, kis cheez ki khushi hai? Batao! 🌟`;
    }
    return `🎉 Wow! Great to hear that!

😊 With positive energy, you'll succeed in your career too!

💡 Learn new skills and start freelancing with this enthusiasm!

What made you happy? Tell me! 🌟`;
  }

  // ============================================================
  // TELL ME SOMETHING
  // ============================================================
  
  if (msg.includes('kuch batao') || msg.includes('tell me something')) {
    if (isRomanUrdu) {
      return `😊 Kuch interesting baatein suno!

💡 **Did you know?**
• Pakistan has 2.5M+ freelancers earning in dollars!
• FAST, NED, IBA, MUET, LUMS are top universities!
• SEEF scholarship covers full tuition for Sindh students!

🎯 **Career tips:**
• Consistent raho - learn 1 hour daily
• Portfolio banao - showcase projects
• LinkedIn pe active raho

Aur kya janna chahte ho? 🚀`;
    }
    return `😊 Some interesting facts!

💡 **Did you know?**
• Pakistan has 2.5M+ freelancers earning in dollars!
• FAST, NED, IBA, MUET, LUMS are top universities!
• SEEF scholarship covers full tuition for Sindh students!

🎯 **Career tips:**
• Be consistent - learn 1 hour daily
• Build portfolio
• Stay active on LinkedIn

What else would you like to know? 🚀`;
  }

  // ============================================================
  // JOKE
  // ============================================================
  
  if (msg.includes('joke') || msg.includes('mazaak')) {
    if (isRomanUrdu) {
      return `😂 **Sunao mazaak!** 😂

Student: "Sir, mujhe software engineering karni hai"
Teacher: "Tumhare numbers kya hain?"
Student: "Google search ke numbers aate hain!"

🤣 Samaajh aaya?

Another one:
Student university mein seedhi lekar kyun aaya?
Kyuki woh "higher education" mein jaana chahta tha! 📚

Ok ok... ab career guidance pe wapas! 🚀`;
    }
    return `😂 **Here's a joke!** 😂

Student: "Sir, I want to do software engineering"
Teacher: "What are your grades?"
Student: "I know Google search!"

🤣 Get it?

Another one:
Why did the student bring a ladder to university?
Because they wanted to go to HIGHER education! 📚

Okay okay... back to career guidance! 🚀`;
  }

  // ============================================================
  // DEFAULT RESPONSE
  // ============================================================
  
  if (isRomanUrdu) {
    return `🤖 **Rahbar AI - Aapka Dost**

Dost, main aapki madad kar sakta hoon:

📌 "FAST admission kaise lein?"
📌 "SEEF scholarship kya hai?"
📌 "YouTube se paise kaise kamayein?"
📌 "Instagram se paise kaise kamayein?"
📌 "Fiverr par kaise start karun?"
📌 "Job apply kaise karein?"
📌 "Website kisne banayi?"
📌 "Kuch batao"
📌 "Motivation chahiye"
📌 "Joke sunao"

**English, Urdu, Roman Urdu - teeno mein jawab doonga!**

Aapka sawal kya hai dost? 🚀`;
  }
  
  return `🤖 **Rahbar AI - Your Friend**

Friend, I can help you with:

📌 "FAST admission kaise lein?"
📌 "SEEF scholarship kya hai?"
📌 "YouTube se paise kaise kamayein?"
📌 "Instagram se paise kaise kamayein?"
📌 "How to start on Fiverr?"
📌 "How to apply for jobs?"
📌 "Who made this website?"
📌 "Tell me something"
📌 "Need motivation"
📌 "Tell me a joke"

**English, Urdu, Roman Urdu - I respond in all three!**

What's your question friend? 🚀`;
}

// ============================================================
// ROUTES
// ============================================================

router.post('/message', auth, async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.userId;
    
    console.log("💬 User:", message);
    
    const response = getChatbotResponse(message);
    
    await ChatHistory.findOneAndUpdate(
      { userId },
      { 
        $push: { 
          messages: {
            $each: [
              { role: 'user', content: message, timestamp: new Date() },
              { role: 'assistant', content: response, timestamp: new Date() }
            ]
          }
        }
      },
      { upsert: true }
    );
    
    res.json({ response });
  } catch (error) {
    console.error("❌ Error:", error);
    res.json({ response: "Assalam-o-Alaikum friend! I'm Rahbar AI. What's your question? 🚀" });
  }
});

router.get('/history', auth, async (req, res) => {
  try {
    const history = await ChatHistory.findOne({ userId: req.userId });
    res.json({ history: history?.messages || [] });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/history', auth, async (req, res) => {
  try {
    await ChatHistory.findOneAndDelete({ userId: req.userId });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;