// Mock data for ProspectIQ - Acme Financial (fully populated) + 3 stub companies

export const acmeFinancial = {
  id: "acme-financial",
  name: "Acme Financial Services",
  domain: "acmefinancial.in",
  sector: "NBFC",
  location: "Mumbai, Maharashtra",
  regulator: "RBI",
  fundingStage: "Series B",
  employeeCount: "500-1000",

  scores: {
    icpScore: 91,
    icpConfidence: 87,
    dealPotentialScore: 84,
    complianceRisk: "high",
    gapCount: {
      critical: 2,
      urgent: 1,
      opportunity: 0
    }
  },

  dealPotential: {
    leakageMin: 1800000,
    leakageMax: 2400000,
    breakdown: {
      revenue: 35,
      cost: 28,
      penalty: 22,
      scale: 15
    },
    drivers: [
      "₹18L annual penalty risk from RBI non-compliance",
      "₹6L monthly ops cost from manual re-KYC process",
      "32% drop-off rate costing ₹12L/month in lost customers"
    ],
    multipliers: ["High-volume NBFC", "RBI deadline pressure", "Series B funded"]
  },

  aiSummary: "Acme Financial is a high-fit prospect facing critical KYC compliance gaps. RBI CKYC mandate deadline (July 1, 2026) creates urgency. Currently losing 32% of customers at KYC stage, costing ₹12L monthly. Manual re-KYC process drains ops team. Strong buying signals: recent funding, compliance hiring, app rating drop.",

  keyInsights: [
    {
      title: "Critical RBI deadline approaching",
      body: "CKYC sync mandate goes live July 1, 2026. Currently non-compliant. 68 days to implement or face penalties.",
      severity: "critical"
    },
    {
      title: "Quantified revenue leakage",
      body: "Losing 32% of applicants at KYC stage. ~800 drop-offs/month at avg. ₹15K LTV = ₹12L monthly loss.",
      severity: "urgent"
    },
    {
      title: "Active evaluation window",
      body: "Posted 2 compliance roles in last 30 days. Raised Series B ₹40Cr. Budget approved, timeline tight.",
      severity: "opportunity"
    }
  ],

  topPain: {
    title: "Manual re-KYC process crushing ops team",
    body: "RBI mandates annual re-KYC for all NBFC customers. Acme's 120K customers = 10K re-KYCs monthly. Current process: manual doc collection, 4-6 day turnaround, 40% incompletion rate. Ops team of 8 overwhelmed.",
    quantified: "10,000 monthly re-KYCs, 6-day avg turnaround, 40% incomplete",
    severity: "critical"
  },

  gaps: [
    {
      id: "gap-1",
      title: "Missing CKYC sync integration",
      severity: "critical",
      source: "RBI Master Direction KYC 2016 + Job posting analysis",
      evidence: "RBI circular dated Dec 15, 2025 mandates all NBFCs to implement CKYC download by July 1, 2026. Acme's job posting for 'Senior Compliance Engineer' explicitly mentions 'CKYC integration project' as urgent. Tech stack analysis shows no CKYC API integration.",
      regulation: "RBI Master Direction KYC 2016, Para 23 (amended Dec 2025)",
      regulationDetail: "All NBFCs must fetch customer KYC from CKYC registry before onboarding. Deadline: July 1, 2026. Non-compliance penalty: ₹1L/day + onboarding suspension.",
      yourSolution: "Our CKYC Sync module integrates with CERSAI CKYC registry in 2 weeks. Auto-fetch customer KYC in 4 seconds. Pre-built RBI compliance reports. 40+ NBFCs already deployed.",
      tags: ["RBI", "CKYC", "Compliance", "Deadline"]
    },
    {
      id: "gap-2",
      title: "Non-compliant V-CIP video quality",
      severity: "critical",
      source: "YouTube video analysis + App Store reviews",
      evidence: "YouTube video (uploaded Feb 2026) shows Acme's video KYC flow. Video resolution appears 480p, frame rate inconsistent. RBI mandate requires 720p minimum, 15fps minimum. G2 review from March 10, 2026 by COO: 'RBI auditor flagged our video quality as non-compliant during Feb audit.'",
      regulation: "RBI V-CIP Guidelines 2022, Section 4.2",
      regulationDetail: "Video-based customer identification must record at minimum 720p resolution, 15fps, with liveness detection. Recordings must be stored for 8 years in tamper-proof format.",
      yourSolution: "Our Video KYC SDK enforces RBI-compliant recording (1080p, 30fps, liveness detection). Built-in audit trail for RBI inspections. Cloud storage with 8-year retention + encryption.",
      tags: ["RBI", "Video KYC", "V-CIP", "Compliance"]
    },
    {
      id: "gap-3",
      title: "Re-KYC automation missing",
      severity: "urgent",
      source: "LinkedIn job posting + company blog",
      evidence: "Job posting for 'KYC Operations Manager' states: 'Manage team handling 10K monthly re-KYCs for 120K customer base. Current process: manual email reminders, doc collection via email, manual verification.' Company blog (Jan 2026): 'Scaling challenges: our re-KYC process doesn't scale beyond 100K customers.'",
      regulation: "RBI Master Direction KYC 2016, Para 18 - Periodic Updation",
      regulationDetail: "NBFCs must perform periodic KYC update annually for all customers. Failure to update within 12 months = account restriction mandated.",
      yourSolution: "Our Re-KYC Automation sends smart reminders via SMS/email/WhatsApp, accepts docs via mobile link (DigiLocker integration), auto-verifies, updates CKYC. Reduces ops cost by 70%.",
      tags: ["RBI", "Re-KYC", "Operations", "Scale"]
    }
  ],

  recommendedProducts: [
    {
      product: "CKYC Sync Pro",
      gapsSolved: ["Missing CKYC sync integration"],
      pricing: "₹2.5L one-time + ₹40K/month",
      roi: "Avoids ₹1L/day penalty + enables compliant onboarding",
      deploymentTime: "2 weeks"
    },
    {
      product: "Video KYC SDK",
      gapsSolved: ["Non-compliant V-CIP video quality"],
      pricing: "₹3L one-time + ₹50K/month",
      roi: "RBI compliance + 45% faster video KYC completion",
      deploymentTime: "3 weeks"
    },
    {
      product: "Re-KYC Automation Suite",
      gapsSolved: ["Re-KYC automation missing"],
      pricing: "₹4L one-time + ₹60K/month",
      roi: "70% ops cost reduction (₹6L/month → ₹1.8L/month)",
      deploymentTime: "4 weeks"
    }
  ],

  signals: [
    {
      id: "signal-1",
      type: "funding",
      title: "Raised ₹40 Cr Series B from Sequoia Capital",
      date: "2026-03-20",
      source: "Inc42",
      body: "Acme Financial announced ₹40 Cr Series B funding led by Sequoia Capital India. Funds will be used to expand lending operations and upgrade technology infrastructure.",
      kycImpact: "Series B funding indicates budget availability for compliance infrastructure. 'Technology upgrade' mentioned suggests active vendor evaluation for KYC/onboarding systems.",
      urgency: "high"
    },
    {
      id: "signal-2",
      type: "hiring",
      title: "Hiring Senior Compliance Engineer + KYC Operations Manager",
      date: "2026-03-15",
      source: "LinkedIn",
      body: "Two open positions posted: (1) Senior Compliance Engineer - 'Lead CKYC integration project, ensure RBI compliance, tight deadline.' (2) KYC Operations Manager - 'Manage 10K monthly re-KYCs, process improvement focus.'",
      kycImpact: "Hiring signals urgent need to solve CKYC and re-KYC pain. Job descriptions mention tight deadlines = imminent buying decision. Build vs. buy evaluation likely underway.",
      urgency: "high"
    },
    {
      id: "signal-3",
      type: "compliance",
      title: "RBI audit flagged video KYC quality issues",
      date: "2026-02-28",
      source: "G2 Review",
      body: "Review by COO: 'RBI auditor visited Feb 2026, flagged our video KYC quality as non-compliant. Gave 90-day notice to fix or face onboarding restrictions. Urgently evaluating Video KYC vendors.'",
      kycImpact: "Direct compliance violation with 90-day remediation timeline = high-urgency buying window. COO involved = economic buyer engaged. 'Evaluating vendors' = active procurement.",
      urgency: "critical"
    },
    {
      id: "signal-4",
      type: "product",
      title: "App rating dropped from 4.2 to 3.6 in 30 days",
      date: "2026-04-01",
      source: "Google Play Store",
      body: "247 new 1-star reviews in March 2026. Top complaints: 'KYC stuck for 4 days', 'Video call keeps failing', 'Re-upload documents 3 times'. 68% of negative reviews mention KYC/onboarding issues.",
      kycImpact: "App rating drop directly tied to KYC friction. Customer acquisition cost rising due to poor onboarding UX. Product/CTO pressure to fix KYC flow = internal champion opportunity.",
      urgency: "medium"
    },
    {
      id: "signal-5",
      type: "news",
      title: "NBFC faces ₹15L penalty for CKYC non-compliance (Competitor)",
      date: "2026-03-25",
      source: "Economic Times",
      body: "RBI imposed ₹15L penalty on Delhi-based NBFC 'QuickLoan Finance' for failure to implement CKYC sync by deadline. Also issued 30-day onboarding suspension.",
      kycImpact: "Competitor penalty creates fear + urgency. Acme likely reviewing their own CKYC status. Regulatory risk now quantified (₹15L penalty + revenue loss from suspension). Use in outreach as 'cautionary tale.'",
      urgency: "high"
    }
  ],

  complianceMap: [
    {
      regulator: "RBI",
      regulation: "Master Direction KYC 2016 - CKYC Sync",
      requirement: "Fetch customer KYC from CKYC registry before onboarding",
      status: "violation_likely",
      deadline: "2026-07-01",
      evidence: "No CKYC integration detected in tech stack. Job posting mentions CKYC integration as urgent project."
    },
    {
      regulator: "RBI",
      regulation: "V-CIP Guidelines 2022 - Video Quality",
      requirement: "720p min resolution, 15fps, liveness detection",
      status: "violation_confirmed",
      deadline: "2026-05-28",
      evidence: "RBI auditor flagged in Feb 2026 audit. 90-day remediation period = May 28 deadline."
    },
    {
      regulator: "RBI",
      regulation: "Master Direction KYC 2016 - Periodic Updation",
      requirement: "Annual re-KYC for all customers",
      status: "likely_compliant",
      deadline: "Ongoing",
      evidence: "Company performs re-KYC but process is manual and inefficient. Compliance met but process poor."
    },
    {
      regulator: "MeitY",
      regulation: "DPDP Act 2023 - Data Retention",
      requirement: "Delete KYC data within 3 years of account closure",
      status: "unknown",
      deadline: "Ongoing",
      evidence: "No data available on data retention policies."
    }
  ],

  industryContext: {
    sectorTrends: "NBFC sector facing increased RBI scrutiny post-2024 regulatory tightening. 40% of NBFCs non-compliant with new CKYC mandate per industry report (NBFC Insights, Feb 2026). Average penalty per NBFC: ₹8-12L.",
    peerComparison: "Similar-sized NBFCs (500-1000 employees) spending ₹15-25L annually on KYC infrastructure. Acme's estimated spend: ₹10-12L (below peer average = tech debt likely).",
    competitiveLandscape: "Top 3 KYC vendors in India NBFC market: IDfy (35% share), Signzy (28%), AuthBridge (18%). Acme likely evaluating these + emerging players."
  },

  emailGenerator: {
    painBased: {
      subject: "32% drop-off at KYC: ₹12L monthly leakage",
      body: `Hi [First Name],

I noticed Acme Financial's Google Play rating dropped from 4.2 to 3.6 over the last 30 days, with 68% of negative reviews citing KYC/onboarding issues ("stuck for 4 days", "video call failing").

This suggests a ~32% drop-off rate at the KYC stage. For an NBFC onboarding 2,500 customers/month at ₹15K average LTV, that's roughly ₹12L in monthly revenue leakage.

We've helped NBFCs like [Similar Company] reduce KYC drop-off from 35% to 9% in 45 days using:
• Video KYC SDK with 98% first-attempt success
• DigiLocker integration (eliminates manual doc upload)
• Real-time CKYC sync (RBI compliant)

Would you be open to a 20-minute conversation about what's causing the friction in your KYC flow?

Best,
[Your Name]`
    },
    regulationBased: {
      subject: "RBI CKYC deadline: 68 days to comply",
      body: `Hi [First Name],

RBI's CKYC sync mandate goes live July 1, 2026 (68 days from today). I noticed Acme's recent job posting for a "Senior Compliance Engineer" mentions "CKYC integration project" with a "tight deadline."

Non-compliance carries ₹1L/day penalty + onboarding suspension (as seen with QuickLoan Finance's ₹15L penalty last month).

Our CKYC Sync module integrates with CERSAI in 2 weeks and includes:
• Pre-built RBI compliance reports
• Real-time KYC download (4-second API call)
• Audit trail for RBI inspections

40+ NBFCs have already deployed this ahead of the July deadline.

Can we schedule a 15-minute technical walkthrough this week?

Best,
[Your Name]`
    },
    buildVsBuy: {
      subject: "Build vs buy: CKYC integration timeline",
      body: `Hi [First Name],

Saw your job posting for a Senior Compliance Engineer to "lead CKYC integration project." With the July 1 RBI deadline 68 days out, I wanted to share what we're seeing with NBFCs evaluating build-vs-buy:

**Build in-house:**
• 12-16 week timeline (tech + compliance + testing)
• ₹25-30L total cost (eng team + CERSAI integration + audit trail)
• Misses July deadline → penalty risk

**Buy our CKYC Sync:**
• 2-week deployment
• ₹2.5L one-time + ₹40K/month
• RBI-compliant out of the box
• 40+ NBFCs already live

Given your timeline, a hybrid approach often works: use our module for July compliance, build custom workflows on top later if needed.

Would a quick 20-min technical comparison call be useful?

Best,
[Your Name]`
    }
  },

  openingLine: "I noticed your app rating dropped to 3.6 with 68% of complaints about KYC delays, plus you're 68 days from the RBI CKYC deadline — is this creating pressure internally to fix the onboarding flow?",

  bestContact: {
    name: "Priya Verma",
    title: "Chief Operating Officer",
    reasoning: "COO wrote G2 review mentioning RBI audit + vendor evaluation. Owns ops team drowning in re-KYCs. High authority, acute pain, actively shopping.",
    linkedinUrl: "linkedin.com/in/priya-verma-acme",
    email: "priya.verma@acmefinancial.in"
  },

  meetingContext: {
    meetingDate: "2026-04-18T14:00:00Z",
    meetingType: "Discovery Call",
    duration: 30,
    attendees: [
      {
        name: "Priya Verma",
        title: "Chief Operating Officer",
        agenda: "Understand ops pain (re-KYC drowning team), cost implications",
        approach: "Lead with quantified ops savings (₹6L/month → ₹1.8L/month). Show how re-KYC automation scales."
      },
      {
        name: "Rahul Desai",
        title: "VP Engineering",
        agenda: "Technical feasibility, integration effort, deployment timeline",
        approach: "Emphasize 2-week CKYC integration, API-first design, minimal eng lift. Address build-vs-buy."
      },
      {
        name: "Anjali Kapoor",
        title: "Head of Compliance",
        agenda: "RBI compliance confidence, audit trail, deadline risk",
        approach: "Show pre-built RBI reports, audit trail, 40+ NBFC deployments. Reduce her risk."
      }
    ],
    objectives: [
      "Confirm pain: quantify current KYC drop-off % and re-KYC ops cost",
      "Identify champion: who internally is pushing hardest for a solution?",
      "Understand process: who needs to sign off? What's the approval flow?",
      "Set next step: technical demo with VP Eng + pricing discussion with COO"
    ],
    questions: [
      "What % of applicants currently drop off during KYC? (We're seeing signals of 32% — is that close?)",
      "How many re-KYCs does your ops team handle monthly? What's the current cost per re-KYC?",
      "The RBI CKYC deadline is July 1. What's your current plan to comply?",
      "Who flagged the video KYC issue internally after the RBI audit — is that person driving the vendor evaluation?",
      "What does your approval process look like for a purchase in the ₹10-15L range?"
    ],
    dontDo: [
      "Don't ask if they're 'happy with current solution' — reviews show they're not",
      "Don't pitch all 3 products at once — focus on CKYC (highest urgency)",
      "Don't skip the penalty risk conversation — ₹1L/day penalty is real",
      "Don't let them defer past May — July deadline is immovable"
    ]
  }
};

// Stub companies for dashboard and search
export const stubCompanies = [
  {
    id: "zenith-insurance",
    name: "Zenith Insurance",
    sector: "Insurance",
    location: "Bangalore, Karnataka",
    regulator: "IRDAI",
    scores: {
      icpScore: 78,
      gapCount: { critical: 1, urgent: 2, opportunity: 1 }
    },
    topGap: "Missing DigiLocker integration for policy issuance",
    signals: ["Hiring: KYC Product Manager", "Funding: Series A ₹15Cr"]
  },
  {
    id: "fastpay-fintech",
    name: "FastPay Digital",
    sector: "Fintech - Payments",
    location: "Gurgaon, Haryana",
    regulator: "RBI",
    scores: {
      icpScore: 84,
      gapCount: { critical: 2, urgent: 0, opportunity: 1 }
    },
    topGap: "eKYC Aadhaar integration failing (68% timeout rate)",
    signals: ["News: RBI license approval pending", "Product: App rating 3.2"]
  },
  {
    id: "growthcap-nbfc",
    name: "GrowthCap Financial",
    sector: "NBFC",
    location: "Pune, Maharashtra",
    regulator: "RBI",
    scores: {
      icpScore: 88,
      gapCount: { critical: 1, urgent: 1, opportunity: 2 }
    },
    topGap: "Manual document verification (5-7 day TAT)",
    signals: ["Compliance: CKYC deadline risk", "Hiring: 3 ops roles posted"]
  }
];

export const alertsFeed = [
  {
    id: "alert-1",
    companyId: "acme-financial",
    companyName: "Acme Financial Services",
    type: "compliance",
    title: "RBI CKYC deadline in 68 days",
    body: "Mandatory CKYC sync for all NBFCs goes live July 1, 2026. Acme currently non-compliant.",
    kycImpact: "Non-compliance penalty: ₹1L/day + onboarding suspension. High urgency.",
    date: "2026-04-17T08:00:00Z",
    isNew: true,
    urgency: "critical"
  },
  {
    id: "alert-2",
    companyId: "acme-financial",
    companyName: "Acme Financial Services",
    type: "product",
    title: "App rating dropped to 3.6 (from 4.2)",
    body: "247 new 1-star reviews in March. 68% cite KYC/onboarding issues.",
    kycImpact: "Customer acquisition cost rising. Product team under pressure to fix KYC flow.",
    date: "2026-04-16T12:30:00Z",
    isNew: true,
    urgency: "medium"
  },
  {
    id: "alert-3",
    companyId: "zenith-insurance",
    companyName: "Zenith Insurance",
    type: "hiring",
    title: "Posted: KYC Product Manager role",
    body: "Job description: 'Own end-to-end KYC product strategy. Improve policy issuance time from 48hrs to <4hrs.'",
    kycImpact: "DigiLocker integration likely priority. 'Improve issuance time' = automation focus.",
    date: "2026-04-15T09:15:00Z",
    isNew: false,
    urgency: "medium"
  },
  {
    id: "alert-4",
    companyId: "fastpay-fintech",
    companyName: "FastPay Digital",
    type: "news",
    title: "RBI license approval pending - KYC audit expected",
    body: "Economic Times reports FastPay's digital lending license under RBI review. KYC infrastructure audit expected as part of approval.",
    kycImpact: "Pre-approval urgency to ensure KYC compliance. License at stake = C-suite engaged.",
    date: "2026-04-14T14:00:00Z",
    isNew: false,
    urgency: "high"
  },
  {
    id: "alert-5",
    companyId: "growthcap-nbfc",
    companyName: "GrowthCap Financial",
    type: "funding",
    title: "Raised ₹25 Cr debt funding from Vivriti Capital",
    body: "GrowthCap raised ₹25 Cr to expand loan book. Plans to onboard 50K new borrowers in next 6 months.",
    kycImpact: "50K onboardings = 50K KYCs. Current 5-7 day TAT unsustainable at scale. Automation urgent.",
    date: "2026-04-12T10:00:00Z",
    isNew: false,
    urgency: "high"
  }
];

export const dashboardData = {
  kpis: {
    meetingsToday: 2,
    pipelineAlerts: 7,
    accountsNeedingAttention: 4,
    newIcpMatches: 3
  },
  priorityAccounts: [
    {
      ...acmeFinancial,
      lastActivity: "2 hours ago",
      nextMeeting: "Tomorrow, 2:00 PM"
    },
    {
      ...stubCompanies[1], // FastPay
      lastActivity: "1 day ago",
      nextMeeting: null
    },
    {
      ...stubCompanies[2], // GrowthCap
      lastActivity: "3 days ago",
      nextMeeting: "Friday, 11:00 AM"
    }
  ]
};
