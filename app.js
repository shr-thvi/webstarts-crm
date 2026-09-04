/**
 * WEBSTARTS CRM - CORE APPLICATION
 * Vanilla JavaScript (ES6+), Zero External Libraries
 * Follows Clean Code, Single Source of Truth, Operator-First Philosophy
 */

// ============================================================================
// 1. CONSTANTS & STAGES CONFIGURATION
const DEFAULT_STAGES = ['NEW', 'CONTACTED', 'REPLIED', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON'];
let STAGES = [...DEFAULT_STAGES];
const STORAGE_KEY = 'webstarts_crm_leads_v1';
const LEGACY_STORAGE_KEY = 'samyoj_sales_board_v3';

// Date Offset Utility Helper (defined ahead for seed data)
function getRelativeDateOffset(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}

// Comprehensive realistic mock data for all 7 active stages + lost archive
const SEED_LEADS = [
  // --- 1. NEW STAGE (4 LEADS) ---
  {
    id: 'lead-101',
    name: 'Deepika Rao',
    company: 'Zest Logistics',
    role: 'Operations Head',
    project: 'Driver Dispatch UI',
    value: 165000,
    quotedValue: 165000,
    clientBudget: '₹1.5L - ₹1.7L',
    requirement: 'Real-time driver allocation board with GPS ping and status indicators.',
    source: 'LinkedIn',
    stage: 'NEW',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'note',
      text: 'Lead identified via supply chain bottlenecks post.',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Send tailored outreach note with logistics case study',
      dueDate: getRelativeDateOffset(0),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-101-1', type: 'note', title: 'Lead identified', note: 'Noticed post about dispatch delays. High relevance.', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Mutual connection with Rahul S. Mention during outreach.',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-102',
    name: 'Arjun Nair',
    company: 'PayFlow India',
    role: 'Co-founder',
    project: 'KYC Onboarding Portal',
    value: 195000,
    quotedValue: 195000,
    clientBudget: '₹1.8L - ₹2.2L',
    requirement: '3-step Aadhaar/PAN verification workflow with instant document scanner.',
    source: 'Website',
    stage: 'NEW',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'note',
      text: 'Form inquiry submitted on company website.',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Review inbound requirement & send Calendly link',
      dueDate: getRelativeDateOffset(0),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-102-1', type: 'note', title: 'Inbound submission', note: 'Customer wants prototype ready within 3 weeks.', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Raised seed round last month. Budget is flexible if delivery speed is fast.',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-103',
    name: 'Meera Sen',
    company: 'EduSphere Learning',
    role: 'VP Product',
    project: 'Student Analytics Dashboard',
    value: 120000,
    quotedValue: 120000,
    clientBudget: '₹1.0L - ₹1.3L',
    requirement: 'Cohort progression graphs, quiz submission heatmaps, and export tools.',
    source: 'Cold Outreach',
    stage: 'NEW',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'note',
      text: 'Profile researched on LinkedIn.',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Craft personalized email referencing student drop-off metrics',
      dueDate: getRelativeDateOffset(1),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-103-1', type: 'note', title: 'Lead scouted', note: 'EdTech company expanding into vernacular test prep.', timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Decision maker for UI redesigns.',
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-104',
    name: 'Rohan Deshmukh',
    company: 'QuickCart D2C',
    role: 'Founder',
    project: '1-Click Checkout Redesign',
    value: 140000,
    quotedValue: 140000,
    clientBudget: '₹1.2L - ₹1.5L',
    requirement: 'Shopify custom checkout extension with address autocomplete & UPI intent.',
    source: 'WhatsApp',
    stage: 'NEW',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'note',
      text: 'Contacted via WhatsApp intro from Kunal.',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Send audit breakdown of their current checkout drop-offs',
      dueDate: getRelativeDateOffset(0),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-104-1', type: 'note', title: 'Warm WhatsApp intro', note: 'Kunal introduced us regarding cart abandonment issues.', timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Experiencing 68% cart drop off on mobile browsers.',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
  },

  // --- 2. CONTACTED STAGE (4 LEADS) ---
  {
    id: 'lead-105',
    name: 'Sneha Verma',
    company: 'Doka Health',
    role: 'Product Lead',
    project: 'Landing Page Optimization',
    value: 85000,
    quotedValue: 80000,
    clientBudget: '₹75k - ₹90k',
    requirement: 'High-converting medical tele-consultation landing page with doctor booking modal.',
    source: 'Referral',
    stage: 'CONTACTED',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'message',
      text: 'Shared case study on doctor consultation flows.',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Follow up on case study feedback',
      dueDate: getRelativeDateOffset(0), // Today
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-105-1', type: 'message', title: 'Case study shared', note: 'Sent link to our previous telemedicine UI case study.', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Referred by Varun. High trust factor.',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-106',
    name: 'Ananya Roy',
    company: 'FinPulse Software',
    role: 'Founder',
    project: 'Payment Gateway UI',
    value: 200000,
    quotedValue: 200000,
    clientBudget: '₹2L',
    requirement: 'Embedded checkout flow redesign with multi-currency selector.',
    source: 'LinkedIn',
    stage: 'CONTACTED',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'message',
      text: 'Sent follow-up message with audit observations.',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Follow up #2 with live interactive prototype link',
      dueDate: getRelativeDateOffset(-2), // Overdue by 2 days!
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-106-1', type: 'message', title: 'Initial outreach', note: 'Outreach sent via LinkedIn InMail.', timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() },
      { id: 't-106-2', type: 'message', title: 'Follow-up #1', note: 'Sent quick note inquiring if checkout UX was on Q3 roadmap.', timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Needs gentle reminder. Follow up before Friday.',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-107',
    name: 'Karthik Menon',
    company: 'SecureCloud DevOps',
    role: 'Head of Engineering',
    project: 'Incident Alert Board',
    value: 280000,
    quotedValue: 280000,
    clientBudget: '₹2.5L - ₹3.0L',
    requirement: 'Server uptime status monitor with push notifications & PagerDuty sync.',
    source: 'LinkedIn',
    stage: 'CONTACTED',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'message',
      text: 'Sent personalized connection note regarding DevOps alerts.',
      timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Check connection acceptance on LinkedIn',
      dueDate: getRelativeDateOffset(1),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-107-1', type: 'message', title: 'Outreach sent', note: 'Pointed out clean layout benefits for high-stress on-call engineers.', timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'High value engineering client.',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-108',
    name: 'Pooja Bansal',
    company: 'UrbanNest Spaces',
    role: 'Marketing Lead',
    project: 'Commercial Property Showcase',
    value: 115000,
    quotedValue: 115000,
    clientBudget: '₹1.0L - ₹1.2L',
    requirement: 'Virtual tour floorplan viewer with 360-degree panorama embed.',
    source: 'Referral',
    stage: 'CONTACTED',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'message',
      text: 'Intro email sent with portfolio samples.',
      timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Call to confirm receipt of portfolio deck',
      dueDate: getRelativeDateOffset(0), // Today
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-108-1', type: 'message', title: 'Portfolio deck sent', note: 'Sent 3 previous property builder projects.', timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Looking to launch before Diwali.',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },

  // --- 3. REPLIED STAGE (4 LEADS) ---
  {
    id: 'lead-109',
    name: 'Rohit Sharma',
    company: 'Shopino',
    role: 'Founder',
    project: 'Website Redesign',
    value: 150000,
    quotedValue: 140000,
    clientBudget: '₹1.2L - ₹1.5L',
    requirement: 'Modern e-commerce landing + custom catalog page. Looking to boost conversion rate.',
    source: 'LinkedIn',
    stage: 'REPLIED',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'reply',
      text: 'Client replied: Interested, lets discuss requirements this week.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Schedule discovery call for tomorrow afternoon',
      dueDate: getRelativeDateOffset(1), // Tomorrow
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-109-1', type: 'message', title: 'LinkedIn message sent', note: 'Sent tailored intro regarding mobile store speed.', timestamp: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString() },
      { id: 't-109-2', type: 'reply', title: 'Client replied', note: 'Interested, lets discuss requirements this week.', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Very clear on what he wants. Needs 4-week turnaround.',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-110',
    name: 'Gaurav Khanna',
    company: 'LogiSmart India',
    role: 'CTO',
    project: 'Route Optimization Dashboard',
    value: 210000,
    quotedValue: 210000,
    clientBudget: '₹2.0L - ₹2.5L',
    requirement: 'Dynamic fleet dispatch grid with Leaflet map markers and real-time alerts.',
    source: 'LinkedIn',
    stage: 'REPLIED',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'reply',
      text: 'Replied: Can you show existing dispatch interfaces you built?',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Send demo video link and propose 20-min call',
      dueDate: getRelativeDateOffset(0), // Today
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-110-1', type: 'message', title: 'Initial pitch sent', note: 'Shared thoughts on reducing map lag.', timestamp: new Date(Date.now() - 28 * 60 * 60 * 1000).toISOString() },
      { id: 't-110-2', type: 'reply', title: 'Positive reply received', note: 'Asked for video walkthrough of prior work.', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Technical buyer. Values frontend speed and zero framework bloat.',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-111',
    name: 'Simran Kaur',
    company: 'MediTrack Lab',
    role: 'Director',
    project: 'Patient Report Delivery App',
    value: 95000,
    quotedValue: 95000,
    clientBudget: '₹90k - ₹1.1L',
    requirement: 'Patient portal with PDF report download and WhatsApp delivery trigger.',
    source: 'Website',
    stage: 'REPLIED',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'reply',
      text: 'Replied to inquiry: Available Thursday at 4 PM.',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Send Google Meet calendar invite for Thursday',
      dueDate: getRelativeDateOffset(0), // Today
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-111-1', type: 'message', title: 'Initial response sent', note: 'Shared basic pricing bands and timeline.', timestamp: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString() },
      { id: 't-111-2', type: 'reply', title: 'Meeting proposed', note: 'Client agreed to call on Thursday.', timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Need Hindi / English dual language option.',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-112',
    name: 'Aditya Joshi',
    company: 'FitVibe Gyms',
    role: 'Founder',
    project: 'Member Booking Web App',
    value: 130000,
    quotedValue: 130000,
    clientBudget: '₹1.2L',
    requirement: 'Slot reservation calendar and trainer scheduling with QR check-in.',
    source: 'Cold Outreach',
    stage: 'REPLIED',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'reply',
      text: 'Replied: Sounds relevant. Does it integrate with Razorpay?',
      timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Confirm Razorpay webhook support & share 1-pager',
      dueDate: getRelativeDateOffset(1),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-112-1', type: 'message', title: 'Cold pitch', note: 'Shared gym booking bottlenecks.', timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString() },
      { id: 't-112-2', type: 'reply', title: 'Inquiry on payments', note: 'Confirmed high intent if payment integration is smooth.', timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Has 4 locations in Pune. Potential for multi-branch license.',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },

  // --- 4. QUALIFIED STAGE (4 LEADS) ---
  {
    id: 'lead-113',
    name: 'Vikram Singh',
    company: 'CloudBase Systems',
    role: 'CTO',
    project: 'SaaS Multi-tenant UI',
    value: 240000,
    quotedValue: 240000,
    clientBudget: '₹2.5L',
    requirement: 'Overhaul of tenant administration console and billing graphs using modern clean CSS.',
    source: 'LinkedIn',
    stage: 'QUALIFIED',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'meeting',
      text: 'Discovery call completed. Architecture aligned.',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Send formal proposal & milestone estimate',
      dueDate: getRelativeDateOffset(1), // Tomorrow
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-113-1', type: 'meeting', title: 'Discovery call held', note: 'Technical discussion went well. Need 4 weeks sprint.', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Technical founder. Clean architecture is paramount.',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-114',
    name: 'Abhishek Murthy',
    company: 'NeoBank API Labs',
    role: 'VP Engineering',
    project: 'Dev Portal & Sandbox UI',
    value: 350000,
    quotedValue: 350000,
    clientBudget: '₹3.5L - ₹4.0L',
    requirement: 'API key management, request logging table, and interactive Swagger sandbox.',
    source: 'Referral',
    stage: 'QUALIFIED',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'call',
      text: '45-min technical scope review completed.',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Draft architecture overview and deliver formal scope doc',
      dueDate: getRelativeDateOffset(1), // Tomorrow
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-114-1', type: 'call', title: 'Tech alignment call', note: 'Covered security tokens, key revocation, and test credit mocking.', timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Strict security audit required before deployment.',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-115',
    name: 'Tanvi Saxena',
    company: 'StyleVibe Fashion',
    role: 'Head of Growth',
    project: 'Inventory Analytics Grid',
    value: 130000,
    quotedValue: 130000,
    clientBudget: '₹1.2L - ₹1.4L',
    requirement: 'Stock replenishment forecast table with SKU filters and CSV batch upload.',
    source: 'Website',
    stage: 'QUALIFIED',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'meeting',
      text: 'Walked through their existing Excel sheets.',
      timestamp: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Send wireframe mockup of the inventory forecast table',
      dueDate: getRelativeDateOffset(2),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-115-1', type: 'meeting', title: 'Workflow walk-through', note: 'Reviewed daily pain points with inventory stockouts.', timestamp: new Date(Date.now() - 22 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Currently losing 2 days every week doing manual reconciliations.',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-116',
    name: 'Varun Malhotra',
    company: 'FinTrack Analytics',
    role: 'CEO',
    project: 'Executive Revenue Dashboard',
    value: 185000,
    quotedValue: 185000,
    clientBudget: '₹1.8L',
    requirement: 'Clean KPI overview: MRR, Churn, CAC, LTV charts with zero chart bloat.',
    source: 'LinkedIn',
    stage: 'QUALIFIED',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'call',
      text: 'Budget and deadline confirmed: ₹1.85L / 3 weeks.',
      timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Deliver proposal with 3 payment milestones',
      dueDate: getRelativeDateOffset(1),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-116-1', type: 'call', title: 'Scope qualification', note: 'Agreed on 5 core widgets and clean SVG charts.', timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Wants delivery by end of the month for board review.',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },

  // --- 5. PROPOSAL STAGE (4 LEADS) ---
  {
    id: 'lead-117',
    name: 'Priya Patel',
    company: 'NexGen AI',
    role: 'Co-founder',
    project: 'Workflow Automation Console',
    value: 320000,
    quotedValue: 300000,
    clientBudget: '₹3L - ₹3.5L',
    requirement: 'AI automation dashboard for operational audit pipelines.',
    source: 'Website',
    stage: 'PROPOSAL',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'proposal',
      text: 'Detailed PDF proposal delivered.',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Proposal review call with co-founders',
      dueDate: getRelativeDateOffset(2),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-117-1', type: 'proposal', title: 'Proposal delivered', note: 'Scope includes 3 milestone payments with verification gates.', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Decision makers are Priya and her engineering lead.',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-118',
    name: 'Siddharth Jain',
    company: 'Omnichannel Retail',
    role: 'Director of Tech',
    project: 'POS Touch Interface',
    value: 260000,
    quotedValue: 260000,
    clientBudget: '₹2.5L',
    requirement: 'Tablet-friendly Point of Sale cashier screen with barcode scanner input.',
    source: 'Referral',
    stage: 'PROPOSAL',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'proposal',
      text: 'Scope proposal sent 4 days ago.',
      timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Follow up on proposal review status',
      dueDate: getRelativeDateOffset(-1), // Overdue by 1 day!
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-118-1', type: 'proposal', title: 'Proposal sent', note: 'Quoted ₹2.60L with 4 weeks delivery guarantee.', timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Client was on travel till Tuesday. Ready for decision.',
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-119',
    name: 'Neha Kulkarni',
    company: 'WealthCraft Advisory',
    role: 'Managing Partner',
    project: 'Client Portfolio Reporting',
    value: 175000,
    quotedValue: 175000,
    clientBudget: '₹1.5L - ₹1.8L',
    requirement: 'Automated quarterly PDF wealth statements with asset allocation charts.',
    source: 'LinkedIn',
    stage: 'PROPOSAL',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'proposal',
      text: 'Commercial quote and timeline delivered.',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Call Neha to discuss report templates and approval',
      dueDate: getRelativeDateOffset(1),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-119-1', type: 'proposal', title: 'Proposal delivered', note: 'Sent commercial breakdown with PDF generator samples.', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Very pleased with design samples. Budget is approved by partners.',
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-120',
    name: 'Manish Tewari',
    company: 'CarePulse Telehealth',
    role: 'VP Operations',
    project: 'Doctor Consultation Roster',
    value: 145000,
    quotedValue: 145000,
    clientBudget: '₹1.3L - ₹1.5L',
    requirement: 'Doctor shift planning grid with leave management & instant swap.',
    source: 'Referral',
    stage: 'PROPOSAL',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'proposal',
      text: 'Proposal delivered via email with video demo.',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Follow up to schedule closing review call',
      dueDate: getRelativeDateOffset(0), // Today
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-120-1', type: 'proposal', title: 'Proposal sent', note: 'Sent detailed timeline breaking down the roster UI.', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Need to ensure mobile browser compatibility for doctors on the move.',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },

  // --- 6. NEGOTIATION STAGE (4 LEADS) ---
  {
    id: 'lead-121',
    name: 'Amit Joshi',
    company: 'AgroVeda',
    role: 'Director',
    project: 'Supply Chain Tracker',
    value: 135000,
    quotedValue: 150000,
    clientBudget: '₹1.2L',
    requirement: 'Real-time dashboard for farm-to-warehouse dispatching.',
    source: 'Cold Outreach',
    stage: 'NEGOTIATION',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'call',
      text: 'Negotiated scope reduction to meet budget.',
      timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Send revised contract with ₹1.35L final figure',
      dueDate: getRelativeDateOffset(0), // Today
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-121-1', type: 'call', title: 'Pricing negotiation', note: 'Agreed to remove analytics export module in v1 to fit ₹1.35L.', timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Ready to close as soon as updated contract is delivered.',
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-122',
    name: 'Rajesh Singhania',
    company: 'Singhania Logistics',
    role: 'Managing Director',
    project: 'Warehouse Fleet Dashboard',
    value: 270000,
    quotedValue: 300000,
    clientBudget: '₹2.5L - ₹2.7L',
    requirement: 'Warehouse loading dock management panel with gate pass scanner.',
    source: 'Referral',
    stage: 'NEGOTIATION',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'call',
      text: 'Agreed on ₹2.70L if maintenance period is 60 days.',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Send formal SLA agreement with 60-day warranty clause',
      dueDate: getRelativeDateOffset(1), // Tomorrow
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-122-1', type: 'call', title: 'Contract negotiation', note: 'Reduced from ₹3.00L to ₹2.70L in exchange for quick 50% advance.', timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'High volume client. Has 6 additional warehouses planning rollout.',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-123',
    name: 'Devika Pillai',
    company: 'CoreSaaS Platform',
    role: 'VP Product',
    project: 'Enterprise RBAC Console',
    value: 200000,
    quotedValue: 220000,
    clientBudget: '₹1.9L - ₹2.1L',
    requirement: 'Permissions matrix, role hierarchy builder, and audit trail view.',
    source: 'LinkedIn',
    stage: 'NEGOTIATION',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'meeting',
      text: 'Legal team reviewed master service agreement.',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Deliver signed MSA and request PO creation',
      dueDate: getRelativeDateOffset(0), // Today
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-123-1', type: 'meeting', title: 'Legal & terms signoff', note: 'All terms approved. Quoted ₹2.2L adjusted to ₹2.0L flat.', timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'PO being issued this week.',
    createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-124',
    name: 'Tarun Grover',
    company: 'DocuSigner India',
    role: 'Founder',
    project: 'Digital Signatures Dashboard',
    value: 160000,
    quotedValue: 175000,
    clientBudget: '₹1.5L',
    requirement: 'Aadhaar eSign completion tracker and audit certificate generation.',
    source: 'Cold Outreach',
    stage: 'NEGOTIATION',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'message',
      text: 'Client requested split payment across 4 milestones.',
      timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Approve 4-milestone payment schedule and send invoice link',
      dueDate: getRelativeDateOffset(0), // Today
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-124-1', type: 'message', title: 'Milestone structure agreed', note: '25% upfront, 25% UI signoff, 25% integration, 25% launch.', timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Very eager to start next Monday.',
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
  },

  // --- 7. WON STAGE (4 LEADS) ---
  {
    id: 'lead-125',
    name: 'Kunal Kapoor',
    company: 'ScaleUp Ventures',
    role: 'Managing Partner',
    project: 'Portfolio Dashboard',
    value: 180000,
    quotedValue: 180000,
    clientBudget: '₹1.8L',
    requirement: 'Investor portfolio metrics consolidation board.',
    source: 'Referral',
    stage: 'WON',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'deal',
      text: 'Deal won! Advance payment received.',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Sprint 1 Kickoff & Design Sign-off',
      dueDate: getRelativeDateOffset(3),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-125-1', type: 'deal', title: 'Deal closed won', note: '₹90,000 advance cleared in bank.', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Great client. Potential for recurring monthly retainer.',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-126',
    name: 'Alok Gupta',
    company: 'PrimeFin Loans',
    role: 'CTO',
    project: 'Loan Calculator & Application Portal',
    value: 250000,
    quotedValue: 250000,
    clientBudget: '₹2.5L',
    requirement: 'Interactive EMI slider, eligibility score calculator, and document upload.',
    source: 'Website',
    stage: 'WON',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'deal',
      text: 'Contract signed. Initial milestone payment processed.',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Deliver high-fidelity prototype in Figma',
      dueDate: getRelativeDateOffset(4),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-126-1', type: 'deal', title: 'Deal closed won', note: '₹1,25,000 deposit cleared.', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Smooth sales cycle. Closed in 10 days.',
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-127',
    name: 'Ritika Sethi',
    company: 'EcoGoods Direct',
    role: 'Founder',
    project: 'Sustainable Packaging Store',
    value: 140000,
    quotedValue: 140000,
    clientBudget: '₹1.4L',
    requirement: 'Custom product customizer with sample request checkout.',
    source: 'Referral',
    stage: 'WON',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'deal',
      text: 'Deal won! Project kickoff scheduled.',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Complete architecture setup and wireframe review',
      dueDate: getRelativeDateOffset(2),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-127-1', type: 'deal', title: 'Deal won', note: 'Signed agreement received via DocuSign.', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Referred by Rohit from Shopino.',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-128',
    name: 'Farhan Akhtar',
    company: 'CodeStudio Labs',
    role: 'CEO',
    project: 'Developer Workspace Redesign',
    value: 310000,
    quotedValue: 310000,
    clientBudget: '₹3.0L - ₹3.5L',
    requirement: 'Dark-mode first developer console with code snippets & log streamer.',
    source: 'LinkedIn',
    stage: 'WON',
    isHot: true,
    contactUrl: 'https://linkedin.com',
    lastActivity: {
      type: 'deal',
      text: 'Deal closed won. 100% upfront milestone cleared.',
      timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Deliver Phase 1 UI components in staging environment',
      dueDate: getRelativeDateOffset(5),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-128-1', type: 'deal', title: 'Deal won', note: 'Full upfront payment received.', timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Premium client. Zero friction sales conversation.',
    createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString()
  },

  // --- 8. LOST DEALS ARCHIVE (5 LEADS WITH REASONS) ---
  {
    id: 'lead-129',
    name: 'Harish Mehta',
    company: 'SwiftPay Payments',
    role: 'Product Lead',
    project: 'Merchant Checkout Plugin',
    value: 180000,
    quotedValue: 180000,
    clientBudget: '₹80,000',
    requirement: 'WooCommerce & Magento payment extension.',
    source: 'Website',
    stage: 'LOST',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lostReason: 'Price',
    lostNote: 'Client budget was strictly capped at ₹80k. We declined to compromise engineering quality.',
    lastActivity: {
      type: 'deal',
      text: 'Deal archived as Lost (Price / Budget mismatch)',
      timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Keep on quarterly newsletter touchpoint',
      dueDate: getRelativeDateOffset(45),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-129-1', type: 'deal', title: 'Deal lost: Price', note: 'Client chose low-cost freelance team.', timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'May return if freelance team fails to deliver quality.',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-130',
    name: 'Bhavna Chawla',
    company: 'Medix Pharma',
    role: 'Operations Director',
    project: 'Doctor Appointment Scheduler',
    value: 110000,
    quotedValue: 110000,
    clientBudget: '₹1.1L',
    requirement: 'Clinic doctor roster and appointment slot bookings.',
    source: 'Cold Outreach',
    stage: 'LOST',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lostReason: 'Timing',
    lostNote: 'Hospital board deferred all software updates until Q4 budget allocations.',
    lastActivity: {
      type: 'deal',
      text: 'Deal archived as Lost (Timing / Postponed)',
      timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Re-engage in Q4 when hospital budget unlocks',
      dueDate: getRelativeDateOffset(60),
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-130-1', type: 'deal', title: 'Deal lost: Timing', note: 'Project postponed till next fiscal quarter.', timestamp: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Good relationship. Timing issue only.',
    createdAt: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-131',
    name: 'Naveen Reddy',
    company: 'AgroTech Cold Chain',
    role: 'COO',
    project: 'IoT Temperature Dashboard',
    value: 240000,
    quotedValue: 240000,
    clientBudget: '₹2.5L',
    requirement: 'Live sensor monitoring panel for refrigerated reefer trucks.',
    source: 'LinkedIn',
    stage: 'LOST',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lostReason: 'Competitor',
    lostNote: 'Decided to build using in-house hardware engineering team.',
    lastActivity: {
      type: 'deal',
      text: 'Deal archived as Lost (Chose competitor / in-house)',
      timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'None (Closed Archive)',
      dueDate: '',
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-131-1', type: 'deal', title: 'Deal lost: Competitor', note: 'In-house team took over the dashboard build.', timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Wished them the best.',
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-132',
    name: 'Swati Mishra',
    company: 'TalentHunt HR',
    role: 'Co-founder',
    project: 'Candidate Tracking Portal',
    value: 90000,
    quotedValue: 90000,
    clientBudget: '₹85k',
    requirement: 'Resume parser and candidate scorecard grid.',
    source: 'LinkedIn',
    stage: 'LOST',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lostReason: 'No response',
    lostNote: 'Prospect went completely dark after 3 outreach attempts and proposal delivery.',
    lastActivity: {
      type: 'deal',
      text: 'Deal archived as Lost (No response / Went cold)',
      timestamp: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'None (Dormant lead)',
      dueDate: '',
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-132-1', type: 'deal', title: 'Deal lost: No response', note: 'Marked dormant after no reply to follow-ups.', timestamp: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'No response received.',
    createdAt: new Date(Date.now() - 22 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'lead-133',
    name: 'Sameer Joshi',
    company: 'CryptoVault Labs',
    role: 'Founder',
    project: 'Web3 Staking Interface',
    value: 380000,
    quotedValue: 380000,
    clientBudget: '₹3.5L',
    requirement: 'Smart contract liquidity staking UI with wallet connector.',
    source: 'Cold Outreach',
    stage: 'LOST',
    isHot: false,
    contactUrl: 'https://linkedin.com',
    lostReason: 'Wrong fit',
    lostNote: 'Client required Solidity smart contract audit and backend re-indexing outside our frontend scope.',
    lastActivity: {
      type: 'deal',
      text: 'Deal archived as Lost (Wrong scope or technical fit)',
      timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
    },
    nextAction: {
      title: 'Referred client to Web3 audit partner',
      dueDate: '',
      owner: 'Nirbhay'
    },
    timeline: [
      { id: 't-133-1', type: 'deal', title: 'Deal lost: Wrong fit', note: 'Recommended a specialized Web3 audit firm.', timestamp: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString() }
    ],
    notes: 'Good technical discussion. Re-engage for pure UI projects.',
    createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// ============================================================================
const STORAGE_KEY_STAGES = 'webstarts_stages_v1';
const LEGACY_STORAGE_KEY_STAGES = 'samyoj_stages_v2';
const STORAGE_KEY_TASKS = 'webstarts_tasks_v1';
const LEGACY_STORAGE_KEY_TASKS = 'samyoj_tasks_v2';

const SEED_TASKS = [
  {
    id: 'task-1',
    title: 'Fix Stripe webhook signature verification on checkout API',
    category: 'coding',
    status: 'IN_PROGRESS',
    leadId: 'lead-109', // Rohit Sharma (Shopino)
    dueDate: getRelativeDateOffset(0),
    priority: 'high',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-2',
    title: 'Client call with Vikram (CTO LogiSmart) regarding SLA warranty',
    category: 'call',
    status: 'TODO',
    leadId: 'lead-110', // Gaurav Khanna (LogiSmart)
    dueDate: getRelativeDateOffset(0),
    priority: 'high',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-3',
    title: 'Prepare tailored Figma audit of mobile checkout flow',
    category: 'sales',
    status: 'TODO',
    leadId: 'lead-109', // Rohit Sharma
    dueDate: getRelativeDateOffset(1),
    priority: 'high',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-4',
    title: 'Draft SLA warranty clause for warehouse fleet contract',
    category: 'sales',
    status: 'IN_PROGRESS',
    leadId: 'lead-122', // Rajesh Singhania
    dueDate: getRelativeDateOffset(1),
    priority: 'medium',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-5',
    title: 'Optimize PostgreSQL query index on lead activity logs',
    category: 'coding',
    status: 'TODO',
    leadId: '',
    dueDate: getRelativeDateOffset(2),
    priority: 'medium',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-6',
    title: 'Review legal MSA master agreement clauses with Devika',
    category: 'call',
    status: 'DONE',
    leadId: 'lead-123', // Devika Pillai
    dueDate: getRelativeDateOffset(-1),
    priority: 'high',
    completed: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-7',
    title: 'Update agency sales deck with 2026 enterprise case studies',
    category: 'general',
    status: 'TODO',
    leadId: '',
    dueDate: getRelativeDateOffset(3),
    priority: 'low',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 'task-8',
    title: 'Configure custom domain & SSL on Vercel deployment',
    category: 'coding',
    status: 'DONE',
    leadId: '',
    dueDate: getRelativeDateOffset(-2),
    priority: 'low',
    completed: true,
    createdAt: new Date().toISOString()
  }
];

const STORAGE_KEY_DB_CONFIG = 'samyoj_db_config_v1';

function loadDbConfig() {
  const saved = localStorage.getItem(STORAGE_KEY_DB_CONFIG);
  if (saved) {
    try { return JSON.parse(saved); } catch (e) {}
  }
  return {
    provider: 'local', // 'local' | 'supabase' | 'rest'
    supabaseUrl: '',
    supabaseKey: '',
    restEndpointUrl: '',
    restAuthToken: '',
    lastSyncTime: null
  };
}

function saveDbConfig(cfg) {
  localStorage.setItem(STORAGE_KEY_DB_CONFIG, JSON.stringify(cfg));
}

let dbConfig = loadDbConfig();

// ============================================================================
// 2. APPLICATION STATE
// ============================================================================
const state = {
  leads: loadLeadsFromStorage(),
  stages: loadStagesFromStorage(),
  tasks: loadTasksFromStorage(),
  taskFilter: 'all', // 'all' | 'today' | 'high' | 'leads' | 'completed'
  currentView: 'board', // 'board' | 'table' | 'followups' | 'tasks' | 'review' | 'lost'
  activeFilter: 'all',  // 'all' | 'needs-attention' | 'waiting-client' | 'hot-leads' | 'overdue'
  searchQuery: '',
  selectedLeadId: null,
  draggedLeadId: null,
  activeComposerType: 'message'
};

// Keep STAGES in sync with state.stages
STAGES = state.stages;

// ============================================================================
// 3. STORAGE & INITIALIZATION (WITH CLEAN SLATE & DEMO MODE SUPPORT)
// ============================================================================
function isSampleDataActive() {
  if (!state.leads || state.leads.length === 0) return false;
  return state.leads.some(l => l.id === 'lead-101' || l.id === 'lead-109' || l.name === 'Deepika Rao');
}

function updateDemoDataButtonUI() {
  const btn = document.getElementById('btnManageDemoData');
  const label = document.getElementById('demoBtnLabel');
  const statusBox = document.getElementById('demoDataStatusBox');

  const hasDemo = isSampleDataActive();
  const leadCount = state.leads ? state.leads.length : 0;
  const taskCount = state.tasks ? state.tasks.length : 0;

  if (btn && label) {
    btn.classList.remove('has-demo', 'is-clean');
    if (hasDemo) {
      btn.classList.add('has-demo');
      label.textContent = '🧪 Sample Data (Active) ▾';
    } else if (leadCount === 0) {
      btn.classList.add('is-clean');
      label.textContent = '📥 Load Sample Data ▾';
    } else {
      btn.classList.add('is-clean');
      label.textContent = `✨ Original Data (${leadCount}) ▾`;
    }
  }

  if (statusBox) {
    if (hasDemo) {
      statusBox.className = 'demo-data-status-box demo-status-active';
      statusBox.innerHTML = `
        <span class="indicator-dot dot-warning"></span>
        <div>
          <strong>Sample Reference Data Active</strong> (${leadCount} demo deals, ${taskCount} tasks).
          Clear them anytime to start managing your real pipeline.
        </div>
      `;
    } else if (leadCount === 0) {
      statusBox.className = 'demo-data-status-box demo-status-clean';
      statusBox.innerHTML = `
        <span class="indicator-dot dot-success"></span>
        <div>
          <strong>Clean Slate Active</strong> (0 deals). Your pipeline is ready for your original client entries.
        </div>
      `;
    } else {
      statusBox.className = 'demo-data-status-box demo-status-clean';
      statusBox.innerHTML = `
        <span class="indicator-dot dot-success"></span>
        <div>
          <strong>Original Data Mode</strong> (${leadCount} active deals). You are working with your own data.
        </div>
      `;
    }
  }
}

function clearSampleData() {
  state.leads = [];
  state.tasks = [];
  state.selectedLeadId = null;
  localStorage.setItem('webstarts_clean_slate', 'true');
  saveLeadsToStorage();
  saveTasksToStorage();
  closeModal('modalDemoData');
  closeLeadDrawer();
  renderApp();
  showToast('Sample data cleared! Ready for your original leads 🚀', '✓');
}

function loadSampleData() {
  state.leads = JSON.parse(JSON.stringify(SEED_LEADS));
  state.tasks = JSON.parse(JSON.stringify(SEED_TASKS));
  localStorage.removeItem('webstarts_clean_slate');
  saveLeadsToStorage();
  saveTasksToStorage();
  closeModal('modalDemoData');
  renderApp();
  showToast('Sample reference data loaded ⚡', '✓');
}

function loadLeadsFromStorage() {
  const isCleanSlate = localStorage.getItem('webstarts_clean_slate') === 'true';
  if (isCleanSlate) {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    return [];
  }

  const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse saved leads, falling back to seed data.', e);
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_LEADS));
  return [...SEED_LEADS];
}

function saveLeadsToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.leads));
  triggerCloudSyncDebounced();
}

function loadStagesFromStorage() {
  const saved = localStorage.getItem(STORAGE_KEY_STAGES) || localStorage.getItem(LEGACY_STORAGE_KEY_STAGES);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length >= 2) {
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse saved stages, using defaults.', e);
    }
  }
  localStorage.setItem(STORAGE_KEY_STAGES, JSON.stringify(DEFAULT_STAGES));
  return [...DEFAULT_STAGES];
}

function saveStagesToStorage() {
  localStorage.setItem(STORAGE_KEY_STAGES, JSON.stringify(state.stages));
  STAGES = state.stages;
  triggerCloudSyncDebounced();
}

function loadTasksFromStorage() {
  const isCleanSlate = localStorage.getItem('webstarts_clean_slate') === 'true';
  if (isCleanSlate) {
    const saved = localStorage.getItem(STORAGE_KEY_TASKS);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    return [];
  }

  const saved = localStorage.getItem(STORAGE_KEY_TASKS) || localStorage.getItem(LEGACY_STORAGE_KEY_TASKS);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.map(t => ({
          ...t,
          category: t.category || (t.title.toLowerCase().includes('call') || t.title.toLowerCase().includes('walkthrough') ? 'call' : (t.title.toLowerCase().includes('figma') || t.title.toLowerCase().includes('contract') || t.title.toLowerCase().includes('sales') ? 'sales' : (t.title.toLowerCase().includes('webhook') || t.title.toLowerCase().includes('postgres') || t.title.toLowerCase().includes('domain') ? 'coding' : 'general'))),
          status: t.status || (t.completed ? 'DONE' : 'TODO'),
          completed: Boolean(t.completed || t.status === 'DONE')
        }));
      }
    } catch (e) {
      console.warn('Failed to parse saved tasks, using defaults.', e);
    }
  }
  localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(SEED_TASKS));
  return [...SEED_TASKS];
}

function saveTasksToStorage() {
  localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(state.tasks));
  triggerCloudSyncDebounced();
}

// ============================================================================
// 4. UTILITY HELPERS
// ============================================================================
function getRelativeDateOffset(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}

function formatCurrency(amount) {
  if (!amount || isNaN(amount)) return '₹0';
  if (amount >= 100000) {
    const inLakhs = (amount / 100000).toFixed(1).replace(/\.0$/, '');
    return `₹${inLakhs}L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

function formatFullCurrency(amount) {
  if (!amount || isNaN(amount)) return '₹0';
  return `₹${amount.toLocaleString('en-IN')}`;
}

function formatRelativeTime(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDays = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
}

function getDueDateStatus(dueDateString) {
  if (!dueDateString) return { label: 'No date', class: 'upcoming' };
  
  const todayStr = new Date().toISOString().split('T')[0];
  const targetDate = new Date(dueDateString);
  const todayDate = new Date(todayStr);

  const diffTime = targetDate - todayDate;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    const daysOver = Math.abs(diffDays);
    return {
      label: `${daysOver}d overdue`,
      class: 'overdue',
      isOverdue: true
    };
  } else if (diffDays === 0) {
    return {
      label: 'Today',
      class: 'today',
      isToday: true
    };
  } else if (diffDays === 1) {
    return {
      label: 'Tomorrow',
      class: 'upcoming',
      isTomorrow: true
    };
  } else {
    const formatted = targetDate.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    return {
      label: formatted,
      class: 'upcoming',
      isUpcoming: true
    };
  }
}

function getInitials(name) {
  if (!name) return '??';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function showToast(message, icon = '✓') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 200);
  }, 2600);
}

// ============================================================================
// 5. RENDERING PIPELINE & VIEWS
// ============================================================================
function renderApp() {
  updateMetricsAndBadges();
  renderBoardView();
  renderTableView();
  renderFollowupsView();
  renderTasksView();
  renderReviewView();
  renderLostView();
  checkNextActionAlerts();
  updateDemoDataButtonUI();
}

function getFilteredActiveLeads() {
  return state.leads.filter(lead => {
    // Stage must not be LOST
    if (lead.stage === 'LOST') return false;

    // Search query match
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const matchName = lead.name.toLowerCase().includes(q);
      const matchComp = lead.company.toLowerCase().includes(q);
      const matchProj = (lead.project || '').toLowerCase().includes(q);
      const matchNotes = (lead.notes || '').toLowerCase().includes(q);
      if (!matchName && !matchComp && !matchProj && !matchNotes) return false;
    }

    // Filter pill matching
    if (state.activeFilter === 'needs-attention') {
      const dueStatus = getDueDateStatus(lead.nextAction?.dueDate);
      const hasNoAction = !lead.nextAction?.title;
      const daysSinceActivity = lead.lastActivity?.timestamp 
        ? (Date.now() - new Date(lead.lastActivity.timestamp)) / (1000 * 60 * 60 * 24) 
        : 99;
      return dueStatus.isOverdue || hasNoAction || daysSinceActivity > 7;
    }

    if (state.activeFilter === 'waiting-client') {
      return lead.stage === 'PROPOSAL' || lead.stage === 'NEGOTIATION';
    }

    if (state.activeFilter === 'hot-leads') {
      return !!lead.isHot;
    }

    if (state.activeFilter === 'overdue') {
      const dueStatus = getDueDateStatus(lead.nextAction?.dueDate);
      return dueStatus.isOverdue;
    }

    return true;
  });
}

function updateMetricsAndBadges() {
  const activeLeads = state.leads.filter(l => l.stage !== 'LOST');
  const totalValue = activeLeads.reduce((acc, curr) => acc + (Number(curr.value) || 0), 0);
  
  // Pipeline summary in topbar
  const summaryDealCount = document.getElementById('summaryDealCount');
  if (summaryDealCount) summaryDealCount.textContent = `${activeLeads.length} deals`;

  const summaryDealValue = document.getElementById('summaryDealValue');
  if (summaryDealValue) summaryDealValue.textContent = formatCurrency(totalValue);

  // Sidebar badge
  const totalActiveLeadsBadge = document.getElementById('totalActiveLeadsBadge');
  if (totalActiveLeadsBadge) totalActiveLeadsBadge.textContent = activeLeads.length;

  // Overdue followups count
  let overdueCount = 0;
  let dueTodayCount = 0;
  let waitingCount = 0;
  let hotCount = 0;
  let attentionCount = 0;

  activeLeads.forEach(lead => {
    const due = getDueDateStatus(lead.nextAction?.dueDate);
    if (due.isOverdue) overdueCount++;
    if (due.isToday) dueTodayCount++;
    if (lead.stage === 'PROPOSAL' || lead.stage === 'NEGOTIATION') waitingCount++;
    if (lead.isHot) hotCount++;
    
    const daysSince = lead.lastActivity?.timestamp 
      ? (Date.now() - new Date(lead.lastActivity.timestamp)) / (1000 * 60 * 60 * 24) 
      : 99;
    if (due.isOverdue || !lead.nextAction?.title || daysSince > 7) {
      attentionCount++;
    }
  });

  const dueFollowupsBadge = document.getElementById('dueFollowupsBadge');
  if (dueFollowupsBadge) dueFollowupsBadge.textContent = overdueCount + dueTodayCount;

  const overdueCountEl = document.getElementById('overdueCount');
  if (overdueCountEl) overdueCountEl.textContent = overdueCount;

  const waitingCountEl = document.getElementById('waitingCount');
  if (waitingCountEl) waitingCountEl.textContent = waitingCount;

  const hotCountEl = document.getElementById('hotCount');
  if (hotCountEl) hotCountEl.textContent = hotCount;

  const attentionCountEl = document.getElementById('attentionCount');
  if (attentionCountEl) attentionCountEl.textContent = attentionCount;

  // Update counts in dropdown options if dropdown exists
  const optWaiting = document.querySelector('#extraFilterSelect option[value="waiting-client"]');
  if (optWaiting) optWaiting.textContent = `Waiting for Client (${waitingCount})`;

  const optOverdue = document.querySelector('#extraFilterSelect option[value="overdue"]');
  if (optOverdue) optOverdue.textContent = `Overdue Actions (${overdueCount})`;
}

function checkNextActionAlerts() {
  const banner = document.getElementById('actionAlertBanner');
  const bannerText = document.getElementById('actionAlertText');
  if (!banner || !bannerText) return;

  const activeLeads = state.leads.filter(l => l.stage !== 'LOST');
  const missingActionLeads = activeLeads.filter(l => !l.nextAction || !l.nextAction.title);

  if (missingActionLeads.length > 0) {
    banner.style.display = 'flex';
    bannerText.textContent = `Action Discipline: ${missingActionLeads.length} active lead${missingActionLeads.length > 1 ? 's have' : ' has'} no scheduled Next Action.`;
  } else {
    banner.style.display = 'none';
  }
}

// ============================================================================
// 6. KANBAN BOARD VIEW
// ============================================================================
function renderBoardView() {
  const activeLeads = getFilteredActiveLeads();
  const boardCanvas = document.getElementById('boardCanvas');
  if (!boardCanvas) return;

  boardCanvas.innerHTML = '';

  if (activeLeads.length === 0) {
    const banner = document.createElement('div');
    banner.className = 'board-empty-state-banner';
    banner.innerHTML = `
      <div class="empty-icon">🚀</div>
      <h4>Your Sales Pipeline is Ready for Real Deals!</h4>
      <p>Clean slate active. Click below to record your first client, or load sample reference data anytime to explore features.</p>
      <div class="empty-actions">
        <button type="button" class="btn btn-primary btn-sm" id="btnEmptyAddLead">+ Add First Deal</button>
        <button type="button" class="btn btn-secondary btn-sm" id="btnEmptyLoadSample">📥 Load Sample Data (Reference)</button>
      </div>
    `;
    boardCanvas.appendChild(banner);

    banner.querySelector('#btnEmptyAddLead')?.addEventListener('click', () => {
      openModal('modalAddLead');
    });
    banner.querySelector('#btnEmptyLoadSample')?.addEventListener('click', () => {
      loadSampleData();
    });
  }

  const stageClassMap = {
    NEW: 'stage-new',
    CONTACTED: 'stage-contacted',
    REPLIED: 'stage-replied',
    QUALIFIED: 'stage-qualified',
    PROPOSAL: 'stage-proposal',
    NEGOTIATION: 'stage-negotiation',
    WON: 'stage-won'
  };

  state.stages.forEach((stage) => {
    const stageLeads = activeLeads.filter(l => l.stage === stage);
    const stageTotalVal = stageLeads.reduce((acc, l) => acc + (Number(l.value) || 0), 0);
    const isCustom = !['NEW', 'WON'].includes(stage);
    const tagClass = stageClassMap[stage] || 'stage-qualified';

    const col = document.createElement('div');
    col.className = 'board-column';
    col.setAttribute('data-stage', stage);

    col.innerHTML = `
      <div class="column-header">
        <div class="col-title-wrap">
          <span class="stage-tag ${tagClass}">${escapeHtml(stage)}</span>
          <span class="column-count" id="count-${escapeHtml(stage)}">${stageLeads.length}</span>
        </div>
        <div style="display: flex; align-items: center; gap: 4px;">
          <span class="column-value" id="val-${escapeHtml(stage)}">${formatCurrency(stageTotalVal)}</span>
          ${isCustom ? `
            <button type="button" class="col-kebab-btn" title="Stage options (Delete / Rename)" data-stage="${escapeHtml(stage)}">⋮</button>
          ` : ''}
        </div>
      </div>
      <div class="cards-list" id="list-${stage}" data-stage="${stage}"></div>
    `;

    if (isCustom) {
      const kebabBtn = col.querySelector('.col-kebab-btn');
      if (kebabBtn) {
        kebabBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openStageOptionsMenu(stage, kebabBtn);
        });
      }
    }

    const cardsList = col.querySelector('.cards-list');
    stageLeads.forEach(lead => {
      const cardEl = createBoardLeadCard(lead);
      cardsList.appendChild(cardEl);
    });

    boardCanvas.appendChild(col);
  });

  // Append Add Stage Column Slot
  const addSlot = document.createElement('div');
  addSlot.className = 'board-column-add-slot';
  addSlot.id = 'btnBoardCanvasAddStageSlot';
  addSlot.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
    <span>+ Add Stage Column</span>
  `;
  addSlot.addEventListener('click', () => {
    openAddStageModal();
  });
  boardCanvas.appendChild(addSlot);

  initDragAndDrop();
  updateBoardScrollControls();
  renderMobileStageNav();
}

function renderMobileStageNav() {
  const container = document.getElementById('mobileStageNav');
  const boardCanvas = document.getElementById('boardCanvas');
  if (!container || !boardCanvas) return;

  container.innerHTML = '';
  const activeLeads = getFilteredActiveLeads();

  state.stages.forEach((stage, idx) => {
    const count = activeLeads.filter(l => l.stage === stage).length;
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = `mobile-stage-pill ${idx === 0 ? 'active' : ''}`;
    pill.setAttribute('data-stage', stage);
    pill.innerHTML = `
      <span>${escapeHtml(stage)}</span>
      <span class="pill-badge">${count}</span>
    `;

    pill.addEventListener('click', () => {
      container.querySelectorAll('.mobile-stage-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const col = boardCanvas.querySelector(`.board-column[data-stage="${stage}"]`);
      if (col) {
        col.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    container.appendChild(pill);
  });
}

function updateActiveMobileStagePill() {
  const boardCanvas = document.getElementById('boardCanvas');
  const container = document.getElementById('mobileStageNav');
  if (!boardCanvas || !container || window.innerWidth > 768) return;

  const cols = boardCanvas.querySelectorAll('.board-column');
  const canvasCenter = boardCanvas.scrollLeft + boardCanvas.clientWidth / 2;

  let closestStage = null;
  let minDistance = Infinity;

  cols.forEach(col => {
    const colCenter = col.offsetLeft + col.offsetWidth / 2;
    const dist = Math.abs(canvasCenter - colCenter);
    if (dist < minDistance) {
      minDistance = dist;
      closestStage = col.getAttribute('data-stage');
    }
  });

  if (closestStage) {
    container.querySelectorAll('.mobile-stage-pill').forEach(pill => {
      const match = pill.getAttribute('data-stage') === closestStage;
      pill.classList.toggle('active', match);
    });
  }
}

function openAddStageModal() {
  const placementSelect = document.getElementById('newStagePlacement');
  if (placementSelect) {
    placementSelect.innerHTML = '<option value="end">At the End (before WON)</option>';
    state.stages.forEach(s => {
      if (s !== 'WON') {
        const opt = document.createElement('option');
        opt.value = `after-${s}`;
        opt.textContent = `Insert after ${s}`;
        placementSelect.appendChild(opt);
      }
    });
  }
  const input = document.getElementById('newStageName');
  if (input) input.value = '';
  openModal('modalAddStage');
  setTimeout(() => {
    if (input) input.focus();
  }, 100);
}

let activeManagingStage = null;

function openStageOptionsMenu(stage, triggerBtn) {
  activeManagingStage = stage;
  const modal = document.getElementById('modalManageStage');
  if (!modal) return;

  const headerTag = document.getElementById('manageStageHeaderTag');
  const countEl = document.getElementById('manageStageDealsCount');
  const nameInput = document.getElementById('editStageNameInput');
  const btnLeft = document.getElementById('btnMoveStageLeft');
  const btnRight = document.getElementById('btnMoveStageRight');
  const deleteDesc = document.getElementById('manageStageDeleteDesc');
  const reassignGroup = document.getElementById('reassignLeadsGroup');
  const reassignSelect = document.getElementById('reassignStageSelect');
  const btnDelete = document.getElementById('btnConfirmDeleteStage');

  if (headerTag) headerTag.textContent = stage;
  if (nameInput) nameInput.value = stage;

  const leadsInStage = state.leads.filter(l => l.stage === stage);
  const totalVal = leadsInStage.reduce((acc, l) => acc + (Number(l.value) || 0), 0);

  if (countEl) {
    countEl.textContent = `${leadsInStage.length} deal${leadsInStage.length === 1 ? '' : 's'} · ${formatCurrency(totalVal)}`;
  }

  // Update reorder buttons
  const stageIdx = state.stages.indexOf(stage);
  if (btnLeft) {
    btnLeft.disabled = stageIdx <= 0;
  }
  if (btnRight) {
    btnRight.disabled = stageIdx >= state.stages.length - 1;
  }

  // Configure delete zone
  const isProtectedCore = stage === 'NEW' || stage === 'WON';
  if (btnDelete) {
    btnDelete.disabled = isProtectedCore;
    btnDelete.textContent = isProtectedCore ? 'Core Pipeline Stage (Cannot Delete)' : 'Delete This Stage';
  }

  if (isProtectedCore) {
    if (reassignGroup) reassignGroup.style.display = 'none';
    if (deleteDesc) deleteDesc.textContent = `"${stage}" is a required foundation stage of the pipeline and cannot be deleted.`;
  } else if (leadsInStage.length > 0) {
    if (reassignGroup) reassignGroup.style.display = 'block';
    if (deleteDesc) deleteDesc.textContent = `This stage currently has ${leadsInStage.length} active deal(s). Choose where to move them when deleted:`;
    if (reassignSelect) {
      reassignSelect.innerHTML = '';
      state.stages.filter(s => s !== stage).forEach(s => {
        const opt = document.createElement('option');
        opt.value = s;
        opt.textContent = `${s} (${state.leads.filter(l => l.stage === s).length} deals)`;
        if (s === 'NEW') opt.selected = true;
        reassignSelect.appendChild(opt);
      });
    }
  } else {
    if (reassignGroup) reassignGroup.style.display = 'none';
    if (deleteDesc) deleteDesc.textContent = 'This stage is empty. You can safely remove it from your pipeline.';
  }

  openModal('modalManageStage');
  setTimeout(() => {
    if (nameInput) {
      nameInput.focus();
      nameInput.select();
    }
  }, 100);
}

function setupManageStageModal() {
  const formRename = document.getElementById('formRenameStage');
  const nameInput = document.getElementById('editStageNameInput');
  const btnLeft = document.getElementById('btnMoveStageLeft');
  const btnRight = document.getElementById('btnMoveStageRight');
  const btnDelete = document.getElementById('btnConfirmDeleteStage');
  const reassignSelect = document.getElementById('reassignStageSelect');

  if (formRename) {
    formRename.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!activeManagingStage) return;

      const newName = (nameInput?.value || '').trim().toUpperCase();
      if (!newName) return;

      if (newName === activeManagingStage) {
        closeModal('modalManageStage');
        return;
      }

      if (state.stages.includes(newName)) {
        showToast('A stage with this name already exists!', '⚠️');
        return;
      }

      const oldStage = activeManagingStage;
      state.stages = state.stages.map(s => s === oldStage ? newName : s);
      state.leads.forEach(lead => {
        if (lead.stage === oldStage) lead.stage = newName;
      });

      saveStagesToStorage();
      saveLeadsToStorage();
      closeModal('modalManageStage');
      renderApp();
      showToast(`Stage renamed to "${newName}"`, '✓');
    });
  }

  if (btnLeft) {
    btnLeft.addEventListener('click', () => {
      if (!activeManagingStage) return;
      const idx = state.stages.indexOf(activeManagingStage);
      if (idx <= 0) return;

      const temp = state.stages[idx - 1];
      state.stages[idx - 1] = state.stages[idx];
      state.stages[idx] = temp;

      saveStagesToStorage();
      renderApp();
      openStageOptionsMenu(activeManagingStage);
      showToast(`Stage "${activeManagingStage}" moved left`, '‹');
    });
  }

  if (btnRight) {
    btnRight.addEventListener('click', () => {
      if (!activeManagingStage) return;
      const idx = state.stages.indexOf(activeManagingStage);
      if (idx < 0 || idx >= state.stages.length - 1) return;

      const temp = state.stages[idx + 1];
      state.stages[idx + 1] = state.stages[idx];
      state.stages[idx] = temp;

      saveStagesToStorage();
      renderApp();
      openStageOptionsMenu(activeManagingStage);
      showToast(`Stage "${activeManagingStage}" moved right`, '›');
    });
  }

  if (btnDelete) {
    btnDelete.addEventListener('click', () => {
      if (!activeManagingStage) return;
      const stage = activeManagingStage;
      if (stage === 'NEW' || stage === 'WON') {
        showToast('Core pipeline stages cannot be deleted.', '⚠️');
        return;
      }

      if (state.stages.length <= 2) {
        showToast('Pipeline must have at least 2 stages.', '⚠️');
        return;
      }

      const leadsInStage = state.leads.filter(l => l.stage === stage);
      if (leadsInStage.length > 0) {
        const targetStage = reassignSelect?.value || 'NEW';
        leadsInStage.forEach(lead => {
          lead.stage = targetStage;
          lead.timeline.unshift({
            id: 't-' + Date.now(),
            type: 'status',
            title: `Migrated from deleted stage "${stage}" to "${targetStage}"`,
            timestamp: new Date().toISOString()
          });
        });
        saveLeadsToStorage();
      }

      state.stages = state.stages.filter(s => s !== stage);
      saveStagesToStorage();
      closeModal('modalManageStage');
      renderApp();
      showToast(`Stage "${stage}" removed from pipeline`, '🗑️');
    });
  }
}

function setupBoardScrollControls() {
  const boardCanvas = document.getElementById('boardCanvas');
  const btnLeft = document.getElementById('btnScrollBoardLeft');
  const btnRight = document.getElementById('btnScrollBoardRight');
  const btnAddStage = document.getElementById('btnAddStageBtn');

  if (btnAddStage) {
    btnAddStage.addEventListener('click', openAddStageModal);
  }

  if (btnLeft && boardCanvas) {
    btnLeft.addEventListener('click', () => {
      boardCanvas.scrollBy({ left: -340, behavior: 'smooth' });
    });
  }

  if (btnRight && boardCanvas) {
    btnRight.addEventListener('click', () => {
      boardCanvas.scrollBy({ left: 340, behavior: 'smooth' });
    });
  }

  if (boardCanvas) {
    boardCanvas.addEventListener('scroll', () => {
      updateBoardScrollControls();
      updateActiveMobileStagePill();
    });
  }
}

function updateBoardScrollControls() {
  const boardCanvas = document.getElementById('boardCanvas');
  const btnLeft = document.getElementById('btnScrollBoardLeft');
  const btnRight = document.getElementById('btnScrollBoardRight');
  if (!boardCanvas || !btnLeft || !btnRight) return;

  btnLeft.disabled = boardCanvas.scrollLeft <= 5;
  btnRight.disabled = (boardCanvas.scrollLeft + boardCanvas.clientWidth) >= (boardCanvas.scrollWidth - 10);
}

function createBoardLeadCard(lead) {
  const card = document.createElement('div');
  card.className = 'lead-card';
  card.draggable = true;
  card.setAttribute('data-id', lead.id);

  const due = getDueDateStatus(lead.nextAction?.dueDate);
  const formattedVal = formatCurrency(lead.value);
  const relativeAct = formatRelativeTime(lead.lastActivity?.timestamp);
  const isClientPending = lead.stage === 'PROPOSAL' || lead.stage === 'NEGOTIATION';

  card.innerHTML = `
    <div class="card-top">
      <h3 class="card-title">${escapeHtml(lead.name)}</h3>
      <div class="card-top-right">
        ${lead.isHot ? `<span class="intent-badge">🔥 Hot</span>` : ''}
        ${isClientPending ? `<span class="actor-badge actor-client" title="Awaiting client feedback">CLIENT</span>` : ''}
        <button type="button" class="card-kebab-btn" title="Quick actions" data-id="${lead.id}">⋮</button>
      </div>
    </div>
    <div class="card-company-role">${escapeHtml(lead.role || 'Contact')} · ${escapeHtml(lead.company)}</div>
    
    <div class="card-project-row">
      <span class="card-project-name" title="${escapeHtml(lead.project || 'Project')}">${escapeHtml(lead.project || 'Opportunity')}</span>
      <span class="card-value">${formattedVal}</span>
    </div>

    <div class="card-last-activity">
      <span>↗ ${escapeHtml(relativeAct)}:</span>
      <span class="text-truncate" style="max-width: 170px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(lead.lastActivity?.text || 'No recent activity')}</span>
    </div>

    <div class="card-next-action-wrap">
      <div class="card-next-action">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        <span class="text-truncate" style="max-width: 170px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(lead.nextAction?.title || 'Set next action')}</span>
      </div>
      <div class="card-due-row">
        <span class="due-badge ${due.class}">
          ${due.isOverdue ? '● ' : ''}${due.label}
        </span>
        <span class="text-xs text-muted">${escapeHtml(lead.source)}</span>
      </div>
    </div>
  `;

  // Kebab trigger (Requirement 24)
  const kebabBtn = card.querySelector('.card-kebab-btn');
  kebabBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openCardContextMenu(lead, e);
  });

  // Click to open contextual drawer
  card.addEventListener('click', (e) => {
    if (e.target.closest('.card-kebab-btn')) return;
    openLeadDrawer(lead.id);
  });

  // Drag handlers
  card.addEventListener('dragstart', (e) => {
    state.draggedLeadId = lead.id;
    card.classList.add('dragging');
    e.dataTransfer.setData('text/plain', lead.id);
    e.dataTransfer.effectAllowed = 'move';
  });

  card.addEventListener('dragend', () => {
    state.draggedLeadId = null;
    card.classList.remove('dragging');
    document.querySelectorAll('.cards-list').forEach(col => {
      col.classList.remove('drag-over');
      const placeholder = col.querySelector('.drag-placeholder');
      if (placeholder) placeholder.remove();
    });
  });

  return card;
}

// Setup High-Performance Drag and Drop (SortableJS + Native Fallback)
let sortableInstances = [];

function initDragAndDrop() {
  if (typeof Sortable !== 'undefined') {
    // Destroy previous instances if any
    sortableInstances.forEach(inst => {
      try { inst.destroy(); } catch (e) {}
    });
    sortableInstances = [];

    document.querySelectorAll('.cards-list').forEach(col => {
      const sortable = new Sortable(col, {
        group: 'webstarts-kanban',
        animation: 150,
        ghostClass: 'sortable-ghost',
        chosenClass: 'sortable-chosen',
        dragClass: 'sortable-drag',
        fallbackOnBody: true,
        swapThreshold: 0.65,
        delay: 0,
        filter: '.card-kebab-btn',
        preventOnFilter: false,
        onStart: function () {
          document.body.classList.add('is-dragging-card');
        },
        onEnd: function (evt) {
          document.body.classList.remove('is-dragging-card');
          const itemEl = evt.item;
          const leadId = itemEl.getAttribute('data-id');
          const targetStage = evt.to.getAttribute('data-stage');
          const fromStage = evt.from.getAttribute('data-stage');

          if (leadId && targetStage && targetStage !== fromStage) {
            moveLeadOptimistic(leadId, targetStage, fromStage, itemEl);
          }
        }
      });
      sortableInstances.push(sortable);
    });
    return;
  }

  // Native HTML5 Fallback
  document.querySelectorAll('.cards-list').forEach(col => {
    col.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      col.classList.add('sortable-drag-over');

      let placeholder = col.querySelector('.drag-placeholder');
      if (!placeholder) {
        placeholder = document.createElement('div');
        placeholder.className = 'drag-placeholder';
      }

      const afterElement = getDragAfterElement(col, e.clientY);
      if (afterElement == null) {
        col.appendChild(placeholder);
      } else {
        col.insertBefore(placeholder, afterElement);
      }
    });

    col.addEventListener('dragleave', (e) => {
      if (e.currentTarget.contains(e.relatedTarget)) return;
      col.classList.remove('sortable-drag-over');
      const placeholder = col.querySelector('.drag-placeholder');
      if (placeholder) placeholder.remove();
    });

    col.addEventListener('drop', (e) => {
      e.preventDefault();
      col.classList.remove('sortable-drag-over');
      const placeholder = col.querySelector('.drag-placeholder');
      if (placeholder) placeholder.remove();

      const leadId = e.dataTransfer.getData('text/plain') || state.draggedLeadId;
      const targetStage = col.getAttribute('data-stage');

      if (leadId && targetStage) {
        moveLeadToStage(leadId, targetStage);
      }
    });
  });
}

function moveLeadOptimistic(leadId, targetStage, fromStage, itemEl) {
  const lead = state.leads.find(l => l.id === leadId);
  if (!lead) return;

  const previousStage = lead.stage;
  lead.stage = targetStage;

  // Auto-log transition in timeline
  const timelineItem = {
    id: 't-' + Date.now(),
    type: 'stage',
    title: `Moved from ${previousStage} to ${targetStage}`,
    note: `Pipeline updated directly on sales board.`,
    timestamp: new Date().toISOString()
  };
  lead.timeline.unshift(timelineItem);
  lead.lastActivity = {
    type: 'stage',
    text: `Stage moved to ${targetStage}`,
    timestamp: new Date().toISOString()
  };

  saveLeadsToStorage();

  // Instant visual feedback: pulse green highlight on dropped card
  if (itemEl) {
    itemEl.classList.remove('card-just-moved');
    void itemEl.offsetWidth; // trigger reflow
    itemEl.classList.add('card-just-moved');
    setTimeout(() => {
      itemEl.classList.remove('card-just-moved');
    }, 800);
  }

  // Update counts without tearing down DOM
  updateColumnCounters();
  updateMetricsAndBadges();
  renderMobileStageNav();

  showToast(`${lead.name} moved to ${targetStage} ⚡`, '✓');

  if (state.selectedLeadId === leadId) {
    updateDrawerUI(lead);
  }
}

function updateColumnCounters() {
  const activeLeads = getFilteredActiveLeads();
  state.stages.forEach(stage => {
    const countEl = document.getElementById(`count-${stage}`);
    if (countEl) {
      const count = activeLeads.filter(l => l.stage === stage).length;
      countEl.textContent = count;
    }
  });
}

function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.lead-card:not(.dragging)')];
  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// Floating Card Context Menu (Requirement 24)
let activeContextMenuLead = null;

function openCardContextMenu(lead, e) {
  activeContextMenuLead = lead;
  const menu = document.getElementById('cardContextMenuDropdown');
  if (!menu) return;

  // Render stage chips
  const chipsContainer = document.getElementById('contextMenuStageChips');
  chipsContainer.innerHTML = '';
  STAGES.forEach(st => {
    if (st === lead.stage) return;
    const chip = document.createElement('div');
    chip.className = 'menu-stage-chip';
    chip.textContent = st;
    chip.addEventListener('click', (ev) => {
      ev.stopPropagation();
      moveLeadToStage(lead.id, st);
      closeCardContextMenu();
    });
    chipsContainer.appendChild(chip);
  });

  menu.style.display = 'flex';
  const rect = e.target.getBoundingClientRect();
  let top = rect.bottom + 4;
  let left = rect.left - 150;
  if (left < 10) left = 10;
  if (top + 280 > window.innerHeight) {
    top = Math.max(10, rect.top - 280);
  }
  menu.style.top = `${top}px`;
  menu.style.left = `${left}px`;
}

function closeCardContextMenu() {
  const menu = document.getElementById('cardContextMenuDropdown');
  if (menu) menu.style.display = 'none';
  activeContextMenuLead = null;
}

function moveLeadToStage(leadId, targetStage) {
  const lead = state.leads.find(l => l.id === leadId);
  if (!lead || lead.stage === targetStage) return;

  const previousStage = lead.stage;
  lead.stage = targetStage;

  // Auto-log transition in timeline
  const timelineItem = {
    id: 't-' + Date.now(),
    type: 'stage',
    title: `Moved from ${previousStage} to ${targetStage}`,
    note: `Pipeline updated directly on sales board.`,
    timestamp: new Date().toISOString()
  };
  lead.timeline.unshift(timelineItem);
  lead.lastActivity = {
    type: 'stage',
    text: `Stage moved to ${targetStage}`,
    timestamp: new Date().toISOString()
  };

  saveLeadsToStorage();

  // If on board view, move the DOM card element into target column
  if (state.currentView === 'board') {
    const cardEl = document.querySelector(`.lead-card[data-id="${leadId}"]`);
    const targetCardsList = document.querySelector(`.cards-list[data-stage="${targetStage}"]`);
    if (cardEl && targetCardsList) {
      targetCardsList.prepend(cardEl);
      cardEl.classList.remove('card-just-moved');
      void cardEl.offsetWidth;
      cardEl.classList.add('card-just-moved');
      setTimeout(() => cardEl.classList.remove('card-just-moved'), 800);
      updateColumnCounters();
      updateMetricsAndBadges();
      renderMobileStageNav();
    } else {
      renderApp();
    }
  } else {
    renderApp();
  }

  if (state.selectedLeadId === leadId) {
    updateDrawerUI(lead);
  }

  showToast(`${lead.name} moved to ${targetStage} ⚡`, '✓');
}

// ============================================================================
// 7. DENSE TABLE VIEW (WITH BULK OPERATIONS - Requirement 43)
// ============================================================================
function renderTableView() {
  const tableBody = document.getElementById('leadsTableBody');
  if (!tableBody) return;
  tableBody.innerHTML = '';

  const bulkStageSelect = document.getElementById('bulkStageSelect');
  if (bulkStageSelect) {
    const currentVal = bulkStageSelect.value;
    bulkStageSelect.innerHTML = '<option value="">Move Stage...</option>';
    state.stages.forEach((s, idx) => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = `${idx + 1}. ${s}`;
      bulkStageSelect.appendChild(opt);
    });
    bulkStageSelect.value = currentVal;
  }

  const activeLeads = getFilteredActiveLeads();

  activeLeads.forEach(lead => {
    const row = document.createElement('tr');
    const due = getDueDateStatus(lead.nextAction?.dueDate);
    const stageClass = `stage-${lead.stage.toLowerCase()}`;

    row.innerHTML = `
      <td style="text-align: center;" onclick="event.stopPropagation()">
        <input type="checkbox" class="table-lead-checkbox" data-id="${lead.id}">
      </td>
      <td>
        <div style="font-weight: 600;">${escapeHtml(lead.name)}</div>
        <div class="text-xs text-muted">${escapeHtml(lead.role || 'Contact')} · <span class="source-tag">${escapeHtml(lead.source)}</span></div>
      </td>
      <td>
        <span style="font-weight: 500;">${escapeHtml(lead.company)}</span>
      </td>
      <td>
        <div style="font-weight: 600; color: var(--brand-dark);">${formatCurrency(lead.value)}</div>
        <div class="text-xs text-muted">${escapeHtml(lead.project || 'Project')}</div>
      </td>
      <td>
        <span class="stage-tag ${stageClass}">${lead.stage}</span>
      </td>
      <td>
        <div class="text-xs text-secondary">${escapeHtml(lead.lastActivity?.text || '-')}</div>
        <div class="text-xs text-muted">${formatRelativeTime(lead.lastActivity?.timestamp)}</div>
      </td>
      <td>
        <div style="font-weight: 600; font-size: 12px;">→ ${escapeHtml(lead.nextAction?.title || 'None')}</div>
      </td>
      <td>
        <span class="due-badge ${due.class}">${due.label}</span>
      </td>
      <td class="text-right">
        <button class="btn btn-sm btn-ghost btn-open-row-lead" data-id="${lead.id}">View</button>
      </td>
    `;

    row.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('input[type="checkbox"]')) return;
      openLeadDrawer(lead.id);
    });

    row.querySelector('.btn-open-row-lead').addEventListener('click', (e) => {
      e.stopPropagation();
      openLeadDrawer(lead.id);
    });

    tableBody.appendChild(row);
  });
}

// ============================================================================
// 8. FOLLOW-UPS VIEW
// ============================================================================
function renderFollowupsView() {
  const overdueContainer = document.getElementById('agendaOverdueList');
  const todayContainer = document.getElementById('agendaTodayList');
  const upcomingContainer = document.getElementById('agendaUpcomingList');
  if (!overdueContainer || !todayContainer || !upcomingContainer) return;

  overdueContainer.innerHTML = '';
  todayContainer.innerHTML = '';
  upcomingContainer.innerHTML = '';

  const activeLeads = state.leads.filter(l => l.stage !== 'LOST');

  let overdueCount = 0;
  let todayCount = 0;
  let upcomingCount = 0;

  activeLeads.forEach(lead => {
    const due = getDueDateStatus(lead.nextAction?.dueDate);
    const itemCard = document.createElement('div');
    itemCard.className = 'followup-item-card';
    itemCard.innerHTML = `
      <div class="followup-lead-title">
        <span>${escapeHtml(lead.name)} (${escapeHtml(lead.company)})</span>
        <span class="due-badge ${due.class}">${due.label}</span>
      </div>
      <div class="followup-action-text">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        <strong>${escapeHtml(lead.nextAction?.title || 'No action assigned')}</strong>
      </div>
      <div class="text-xs text-muted">
        Stage: <strong>${lead.stage}</strong> · ${formatCurrency(lead.value)}
      </div>
    `;

    itemCard.addEventListener('click', () => openLeadDrawer(lead.id));

    if (due.isOverdue) {
      overdueContainer.appendChild(itemCard);
      overdueCount++;
    } else if (due.isToday) {
      todayContainer.appendChild(itemCard);
      todayCount++;
    } else {
      upcomingContainer.appendChild(itemCard);
      upcomingCount++;
    }
  });

  const elAgendaOverdue = document.getElementById('agendaOverdueCount');
  if (elAgendaOverdue) elAgendaOverdue.textContent = overdueCount;
  const elAgendaToday = document.getElementById('agendaTodayCount');
  if (elAgendaToday) elAgendaToday.textContent = todayCount;
  const elAgendaUpcoming = document.getElementById('agendaUpcomingCount');
  if (elAgendaUpcoming) elAgendaUpcoming.textContent = upcomingCount;
}

// ============================================================================
// 8.1. DEDICATED TASK BOARD (KANBAN ENGINE)
// ============================================================================
let taskSortableInstances = [];

function renderTasksView() {
  const allTasks = state.tasks || [];
  const openTasks = allTasks.filter(t => t.status !== 'DONE' && !t.completed);

  // Update counts
  const badge = document.getElementById('tasksNavBadge');
  if (badge) badge.textContent = openTasks.length;
  const countOpenEl = document.getElementById('tasksOpenCount');
  if (countOpenEl) countOpenEl.textContent = `${openTasks.length} open tasks`;

  const countAll = allTasks.length;
  const countToday = allTasks.filter(t => (t.status !== 'DONE' && !t.completed) && t.dueDate === getRelativeDateOffset(0)).length;
  const countHigh = allTasks.filter(t => (t.status !== 'DONE' && !t.completed) && t.priority === 'high').length;

  const elAll = document.getElementById('countTaskAll');
  const elToday = document.getElementById('countTaskToday');
  const elHigh = document.getElementById('countTaskHigh');

  if (elAll) elAll.textContent = countAll;
  if (elToday) elToday.textContent = countToday;
  if (elHigh) elHigh.textContent = countHigh;

  // Populate lead options in quick-add
  const leadSelect = document.getElementById('newTaskLeadSelect');
  if (leadSelect) {
    const selectedVal = leadSelect.value;
    leadSelect.innerHTML = '<option value="">Link to Lead (Optional)...</option>';
    const activeLeads = state.leads.filter(l => l.stage !== 'LOST');
    activeLeads.forEach(lead => {
      const opt = document.createElement('option');
      opt.value = lead.id;
      opt.textContent = `${lead.name} (${lead.company})`;
      leadSelect.appendChild(opt);
    });
    leadSelect.value = selectedVal;
  }

  // Filter tasks
  const filter = state.taskFilter || 'all';
  const filtered = allTasks.filter(t => {
    if (filter === 'coding') return t.category === 'coding';
    if (filter === 'call') return t.category === 'call';
    if (filter === 'sales') return t.category === 'sales';
    if (filter === 'general') return t.category === 'general';
    if (filter === 'high') return t.priority === 'high';
    if (filter === 'today') return t.dueDate === getRelativeDateOffset(0);
    return true; // 'all'
  });

  const listTodo = document.getElementById('list-task-TODO');
  const listProgress = document.getElementById('list-task-IN_PROGRESS');
  const listDone = document.getElementById('list-task-DONE');

  if (!listTodo || !listProgress || !listDone) return;

  listTodo.innerHTML = '';
  listProgress.innerHTML = '';
  listDone.innerHTML = '';

  const todoTasks = filtered.filter(t => t.status === 'TODO' || (!t.status && !t.completed));
  const progressTasks = filtered.filter(t => t.status === 'IN_PROGRESS');
  const doneTasks = filtered.filter(t => t.status === 'DONE' || t.completed);

  const countTodoEl = document.getElementById('count-task-TODO');
  const countProgEl = document.getElementById('count-task-IN_PROGRESS');
  const countDoneEl = document.getElementById('count-task-DONE');

  if (countTodoEl) countTodoEl.textContent = todoTasks.length;
  if (countProgEl) countProgEl.textContent = progressTasks.length;
  if (countDoneEl) countDoneEl.textContent = doneTasks.length;

  todoTasks.forEach(task => listTodo.appendChild(createKanbanTaskCard(task)));
  progressTasks.forEach(task => listProgress.appendChild(createKanbanTaskCard(task)));
  doneTasks.forEach(task => listDone.appendChild(createKanbanTaskCard(task)));

  initTaskDragAndDrop();
}

function createKanbanTaskCard(task) {
  const card = document.createElement('div');
  const isDone = task.status === 'DONE' || task.completed;
  card.className = `kanban-task-card ${isDone ? 'task-completed' : ''}`;
  card.setAttribute('data-task-id', task.id);

  const lead = task.leadId ? state.leads.find(l => l.id === task.leadId) : null;
  const due = getDueDateStatus(task.dueDate);

  let catBadge = '';
  if (task.category === 'coding') catBadge = `<span class="task-cat-badge cat-coding">💻 Coding</span>`;
  else if (task.category === 'call') catBadge = `<span class="task-cat-badge cat-call">📞 Client Talk</span>`;
  else if (task.category === 'sales') catBadge = `<span class="task-cat-badge cat-sales">🎯 Sales</span>`;
  else catBadge = `<span class="task-cat-badge cat-general">📝 To-Do</span>`;

  let priorityBadge = '';
  if (task.priority === 'high') priorityBadge = `<span class="task-priority-tag task-priority-high">● High</span>`;
  else if (task.priority === 'medium') priorityBadge = `<span class="task-priority-tag task-priority-medium">● Med</span>`;
  else priorityBadge = `<span class="task-priority-tag task-priority-low">● Low</span>`;

  card.innerHTML = `
    <div class="kanban-task-card-top">
      <div class="task-badges-row">
        ${catBadge}
        ${priorityBadge}
      </div>
      <button type="button" class="kanban-task-delete-btn" title="Delete Task">×</button>
    </div>
    <div class="kanban-task-title">${escapeHtml(task.title)}</div>
    <div class="kanban-task-footer">
      <div class="kanban-task-footer-left">
        ${task.dueDate ? `<span class="task-due-badge due-${due.class}">${due.label}</span>` : ''}
        ${lead ? `<span class="kanban-task-lead-link" title="Open Deal Context">@${escapeHtml(lead.name)}</span>` : ''}
      </div>
      <input type="checkbox" class="task-check" title="Toggle Done" ${isDone ? 'checked' : ''}>
    </div>
  `;

  // Toggle Done checkbox
  const chk = card.querySelector('.task-check');
  chk.addEventListener('change', (e) => {
    e.stopPropagation();
    task.completed = e.target.checked;
    task.status = e.target.checked ? 'DONE' : 'TODO';
    saveTasksToStorage();
    renderTasksView();
    showToast(task.completed ? 'Task completed ✓' : 'Task moved to To Do');
  });

  // Lead Link
  if (lead) {
    const leadLink = card.querySelector('.kanban-task-lead-link');
    if (leadLink) {
      leadLink.addEventListener('click', (e) => {
        e.stopPropagation();
        openLeadDrawer(lead.id);
      });
    }
  }

  // Delete task
  const delBtn = card.querySelector('.kanban-task-delete-btn');
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    state.tasks = state.tasks.filter(t => t.id !== task.id);
    saveTasksToStorage();
    renderTasksView();
    showToast('Task removed');
  });

  return card;
}

function initTaskDragAndDrop() {
  if (typeof Sortable === 'undefined') return;

  taskSortableInstances.forEach(inst => {
    try { inst.destroy(); } catch (e) {}
  });
  taskSortableInstances = [];

  document.querySelectorAll('.task-cards-list').forEach(list => {
    const sortable = new Sortable(list, {
      group: 'webstarts-task-kanban',
      animation: 150,
      ghostClass: 'sortable-ghost',
      chosenClass: 'sortable-chosen',
      dragClass: 'sortable-drag',
      fallbackOnBody: true,
      swapThreshold: 0.65,
      delay: 0,
      onEnd: function (evt) {
        const itemEl = evt.item;
        const taskId = itemEl.getAttribute('data-task-id');
        const targetStatus = evt.to.getAttribute('data-task-status');
        const fromStatus = evt.from.getAttribute('data-task-status');

        if (taskId && targetStatus && targetStatus !== fromStatus) {
          moveTaskOptimistic(taskId, targetStatus, fromStatus, itemEl);
        }
      }
    });
    taskSortableInstances.push(sortable);
  });
}

function moveTaskOptimistic(taskId, targetStatus, fromStatus, itemEl) {
  const task = state.tasks.find(t => t.id === taskId);
  if (!task) return;

  task.status = targetStatus;
  task.completed = (targetStatus === 'DONE');
  saveTasksToStorage();

  // Instant visual feedback
  if (itemEl) {
    itemEl.classList.remove('card-just-moved');
    void itemEl.offsetWidth;
    itemEl.classList.add('card-just-moved');
    setTimeout(() => itemEl.classList.remove('card-just-moved'), 800);

    // Update checkbox and strikethrough in real time
    const chk = itemEl.querySelector('.task-check');
    if (chk) chk.checked = task.completed;
    itemEl.classList.toggle('task-completed', task.completed);
  }

  // Update counts
  updateTaskBoardCounters();

  let statusLabel = 'To Do';
  if (targetStatus === 'IN_PROGRESS') statusLabel = 'In Progress';
  if (targetStatus === 'DONE') statusLabel = 'Done';
  showToast(`Task moved to ${statusLabel}! ⚡`, '✓');
}

function updateTaskBoardCounters() {
  const allTasks = state.tasks || [];
  const openTasks = allTasks.filter(t => t.status !== 'DONE' && !t.completed);

  const badge = document.getElementById('tasksNavBadge');
  if (badge) badge.textContent = openTasks.length;
  const countOpenEl = document.getElementById('tasksOpenCount');
  if (countOpenEl) countOpenEl.textContent = `${openTasks.length} open tasks`;

  const todoCount = allTasks.filter(t => t.status === 'TODO' || (!t.status && !t.completed)).length;
  const progressCount = allTasks.filter(t => t.status === 'IN_PROGRESS').length;
  const doneCount = allTasks.filter(t => t.status === 'DONE' || t.completed).length;

  const countTodoEl = document.getElementById('count-task-TODO');
  const countProgEl = document.getElementById('count-task-IN_PROGRESS');
  const countDoneEl = document.getElementById('count-task-DONE');

  if (countTodoEl) countTodoEl.textContent = todoCount;
  if (countProgEl) countProgEl.textContent = progressCount;
  if (countDoneEl) countDoneEl.textContent = doneCount;
}

function setupTasksListeners() {
  // Quick Add Task Form
  const formQuickAdd = document.getElementById('formQuickAddTask');
  if (formQuickAdd) {
    formQuickAdd.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('newTaskTitle');
      const catSelect = document.getElementById('newTaskCategory');
      const statusSelect = document.getElementById('newTaskStatus');
      const prioritySelect = document.getElementById('newTaskPriority');
      const leadSelect = document.getElementById('newTaskLeadSelect');
      const dueInput = document.getElementById('newTaskDueDate');

      const title = (titleInput?.value || '').trim();
      if (!title) return;

      const targetStatus = statusSelect?.value || 'TODO';
      const newTask = {
        id: 'task-' + Date.now(),
        title: title,
        category: catSelect?.value || 'general',
        status: targetStatus,
        priority: prioritySelect?.value || 'medium',
        leadId: leadSelect?.value || '',
        dueDate: dueInput?.value || getRelativeDateOffset(0),
        completed: targetStatus === 'DONE',
        createdAt: new Date().toISOString()
      };

      state.tasks.unshift(newTask);
      saveTasksToStorage();
      renderTasksView();

      titleInput.value = '';
      showToast('Task added to board! ⚡', '✓');
    });
  }

  // Quick Add "+" buttons on column headers
  document.querySelectorAll('.btn-quick-add-task-col').forEach(btn => {
    btn.addEventListener('click', () => {
      const colStatus = btn.getAttribute('data-status');
      const statusSelect = document.getElementById('newTaskStatus');
      const titleInput = document.getElementById('newTaskTitle');
      if (statusSelect) statusSelect.value = colStatus;
      if (titleInput) {
        titleInput.focus();
        titleInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // Filter pills
  document.querySelectorAll('#taskCategoryFilterPills .task-filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#taskCategoryFilterPills .task-filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.taskFilter = btn.getAttribute('data-task-filter');
      renderTasksView();
    });
  });
}

// ============================================================================
// 9. WEEKLY REVIEW VIEW
// ============================================================================
function renderReviewView() {
  const grid = document.getElementById('reviewMetricsGrid');
  const insightsList = document.getElementById('reviewInsightsList');
  if (!grid || !insightsList) return;

  const totalLeads = state.leads.length;
  const contactedCount = state.leads.filter(l => ['CONTACTED', 'REPLIED', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON'].includes(l.stage)).length;
  const repliedCount = state.leads.filter(l => ['REPLIED', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON'].includes(l.stage)).length;
  const wonCount = state.leads.filter(l => l.stage === 'WON').length;
  const lostCount = state.leads.filter(l => l.stage === 'LOST').length;

  const wonRevenue = state.leads
    .filter(l => l.stage === 'WON')
    .reduce((sum, l) => sum + (Number(l.value) || 0), 0);

  const replyRate = contactedCount > 0 ? Math.round((repliedCount / contactedCount) * 100) : 0;
  const closeRate = (wonCount + lostCount) > 0 ? Math.round((wonCount / (wonCount + lostCount)) * 100) : 0;

  grid.innerHTML = `
    <div class="metric-tile">
      <div class="metric-tile-label">Approached Leads</div>
      <div class="metric-tile-number">${contactedCount}</div>
      <div class="metric-tile-sub">Total outreach in cycle</div>
    </div>
    <div class="metric-tile">
      <div class="metric-tile-label">Reply Rate</div>
      <div class="metric-tile-number">${replyRate}%</div>
      <div class="metric-tile-sub">${repliedCount} positive responses</div>
    </div>
    <div class="metric-tile">
      <div class="metric-tile-label">Closed Revenue</div>
      <div class="metric-tile-number text-primary">${formatCurrency(wonRevenue)}</div>
      <div class="metric-tile-sub">${wonCount} deal${wonCount === 1 ? '' : 's'} won</div>
    </div>
    <div class="metric-tile">
      <div class="metric-tile-label">Win Rate</div>
      <div class="metric-tile-number">${closeRate}%</div>
      <div class="metric-tile-sub">${lostCount} archived as lost</div>
    </div>
  `;

  // Lost Deals Root-Cause Breakdown
  const lostLeads = state.leads.filter(l => l.stage === 'LOST');
  const totalLostCount = lostLeads.length;
  const lostBadge = document.getElementById('totalLostDealsBadge');
  if (lostBadge) lostBadge.textContent = `${totalLostCount} Lost Deals`;

  const lossGrid = document.getElementById('lossReasonsBreakdownGrid');
  if (lossGrid) {
    if (totalLostCount === 0) {
      lossGrid.innerHTML = '<div class="text-xs text-muted">No deals lost in this cycle.</div>';
    } else {
      const reasons = [
        { key: 'Price', label: 'Price / Budget Mismatch', color: '#EF4444' },
        { key: 'Timing', label: 'Timing / Deferred to Next Quarter', color: '#F59E0B' },
        { key: 'Competitor', label: 'Competitor / In-house Assignment', color: '#6366F1' },
        { key: 'No response', label: 'No Response / Went Cold', color: '#64748B' },
        { key: 'Wrong fit', label: 'Wrong Fit / Scope Mismatch', color: '#EC4899' },
        { key: 'Other', label: 'Other Reasons', color: '#94A3B8' }
      ];

      lossGrid.innerHTML = '';
      reasons.forEach(r => {
        const matches = lostLeads.filter(l => (l.lostReason || '').toLowerCase().includes(r.key.toLowerCase()));
        if (matches.length > 0) {
          const pct = Math.round((matches.length / totalLostCount) * 100);
          const valLost = matches.reduce((sum, l) => sum + (Number(l.value) || 0), 0);

          const row = document.createElement('div');
          row.className = 'loss-bar-row';
          row.innerHTML = `
            <div class="loss-bar-meta">
              <span class="loss-bar-reason">${r.label} (${matches.length})</span>
              <span class="loss-bar-stats">${formatCurrency(valLost)} lost · <strong>${pct}%</strong></span>
            </div>
            <div class="loss-bar-track">
              <div class="loss-bar-fill" style="width: ${pct}%; background: ${r.color};"></div>
            </div>
          `;
          lossGrid.appendChild(row);
        }
      });
    }
  }

  insightsList.innerHTML = `
    <div class="insight-item">
      <span>⚡</span>
      <div>
        <strong>Outreach Momentum:</strong> 
        Reply rate stands at ${replyRate}%. Personalized intro notes referencing specific technical challenges yield 2x reply speed.
      </div>
    </div>
    <div class="insight-item">
      <span>🎯</span>
      <div>
        <strong>Primary Bottleneck:</strong> 
        Deals in PROPOSAL stage require follow-up within 48h to prevent client scope drift.
      </div>
    </div>
    <div class="insight-item">
      <span>🛡️</span>
      <div>
        <strong>Execution Discipline:</strong> 
        Maintaining one explicit Next Action per lead has kept dormant leads under 10% of active pipeline.
      </div>
    </div>
  `;
}

// ============================================================================
// 10. LOST DEALS ARCHIVE VIEW & RE-ENGAGE
// ============================================================================
function renderLostView() {
  const lostBody = document.getElementById('lostTableBody');
  if (!lostBody) return;
  lostBody.innerHTML = '';

  const lostLeads = state.leads.filter(l => l.stage === 'LOST');

  if (lostLeads.length === 0) {
    lostBody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 30px;">
          No lost deals recorded yet.
        </td>
      </tr>
    `;
    return;
  }

  lostLeads.forEach(lead => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <strong>${escapeHtml(lead.name)}</strong>
        <div class="text-xs text-muted">${escapeHtml(lead.role || '')}</div>
      </td>
      <td>${escapeHtml(lead.company)}</td>
      <td>
        <div style="font-weight: 600;">${formatCurrency(lead.value)}</div>
        <div class="text-xs text-muted">${escapeHtml(lead.project || '')}</div>
      </td>
      <td>
        <span class="stage-tag stage-lost">${escapeHtml(lead.lostReason || 'Unknown')}</span>
      </td>
      <td>
        <span class="text-xs text-secondary">${escapeHtml(lead.lostNote || 'No specific note entered')}</span>
      </td>
      <td class="text-xs text-muted">
        ${formatRelativeTime(lead.lastActivity?.timestamp)}
      </td>
      <td class="text-right">
        <button type="button" class="btn btn-sm btn-primary-outline btn-reengage-deal" data-id="${lead.id}">Re-engage ↺</button>
      </td>
    `;

    tr.querySelector('.btn-reengage-deal').addEventListener('click', (e) => {
      e.stopPropagation();
      openReengageModal(lead.id);
    });

    tr.addEventListener('click', () => openLeadDrawer(lead.id));

    lostBody.appendChild(tr);
  });
}

let activeReengageLeadId = null;

function openReengageModal(leadId) {
  const lead = state.leads.find(l => l.id === leadId);
  if (!lead) return;

  activeReengageLeadId = leadId;

  document.getElementById('reengageLeadSubtitle').textContent = `Reconnecting with ${lead.name} (${lead.company})`;
  document.getElementById('reengageReasonLost').textContent = lead.lostReason || 'Not specified';
  document.getElementById('reengageDueDate').value = getRelativeDateOffset(1);

  // Generate customized warm re-engagement note based on lost reason
  const reasonLower = (lead.lostReason || '').toLowerCase();
  const firstName = lead.name.split(' ')[0] || lead.name;
  const project = lead.project || 'the project';

  let suggestedNote = '';
  if (reasonLower.includes('timing')) {
    suggestedNote = `Hi ${firstName}, checking in as we head into the new quarter! Wanted to see if the timeline for ${project} has opened back up for your team.`;
  } else if (reasonLower.includes('price')) {
    suggestedNote = `Hi ${firstName}, following up on our previous discussions on ${project}. We have recently modularized our delivery milestones so you can start with a lean phase 1 without large upfront commitment. Would love to share the updated outline.`;
  } else if (reasonLower.includes('competitor')) {
    suggestedNote = `Hi ${firstName}, hope your recent systems launch went smoothly! Touching base to see if you need specialized UI polish or high-performance frontend optimization on top of the current foundation.`;
  } else {
    suggestedNote = `Hi ${firstName}, circling back to see if ${project} is still on your roadmap this month. Let me know if you would like a brief 10-minute catch-up.`;
  }

  document.getElementById('reengageMessage').value = suggestedNote;
  openModal('modalReengage');
}

function handleReengageSubmit(e) {
  e.preventDefault();
  if (!activeReengageLeadId) return;

  const lead = state.leads.find(l => l.id === activeReengageLeadId);
  if (!lead) return;

  const message = document.getElementById('reengageMessage').value.trim();
  const targetStage = document.getElementById('reengageTargetStage').value || 'CONTACTED';
  const dueDate = document.getElementById('reengageDueDate').value || getRelativeDateOffset(1);

  lead.stage = targetStage;
  delete lead.lostReason;
  delete lead.lostNote;

  lead.lastActivity = {
    type: 'message',
    text: `Re-engaged deal: "${message.substring(0, 50)}..."`,
    timestamp: new Date().toISOString()
  };

  lead.nextAction = {
    title: `Follow up on re-engagement outreach with ${lead.name.split(' ')[0]}`,
    dueDate: dueDate,
    owner: 'Nirbhay'
  };

  lead.timeline.unshift({
    id: 't-' + Date.now(),
    type: 'message',
    title: 'Deal Re-engaged & Reopened',
    note: message,
    timestamp: new Date().toISOString()
  });

  saveLeadsToStorage();
  closeModal('modalReengage');
  renderApp();
  showToast(`↺ Deal re-activated in ${targetStage}!`, '🔥');
}

// ============================================================================
// 11. CONTEXTUAL DRAWER INTERACTIONS
// ============================================================================
function openLeadDrawer(leadId) {
  const lead = state.leads.find(l => l.id === leadId);
  if (!lead) return;

  state.selectedLeadId = leadId;
  updateDrawerUI(lead);

  const drawer = document.getElementById('leadDrawer');
  const overlay = document.getElementById('drawerOverlay');
  drawer.classList.add('open');
  overlay.classList.add('active');

  // Reset completion sheet state
  document.getElementById('actionCompletionSheet').style.display = 'none';
}

function closeLeadDrawer() {
  state.selectedLeadId = null;
  const drawer = document.getElementById('leadDrawer');
  const overlay = document.getElementById('drawerOverlay');
  drawer.classList.remove('open');
  overlay.classList.remove('active');
}

function updateDrawerUI(lead) {
  // Identity
  document.getElementById('drawerAvatar').textContent = getInitials(lead.name);
  document.getElementById('drawerLeadName').textContent = lead.name;
  document.getElementById('drawerLeadRoleCompany').textContent = `${lead.role || 'Contact'} @ ${lead.company}`;
  document.getElementById('drawerLeadSource').textContent = lead.source;

  // Contact links
  const contactLink = document.getElementById('drawerContactLink');
  contactLink.href = lead.contactUrl || '#';
  document.getElementById('drawerContactLabel').textContent = lead.source === 'LinkedIn' ? 'LinkedIn' : 'Contact URL';

  // Stage Stepper
  const stageSelect = document.getElementById('drawerStageSelect');
  if (stageSelect) {
    stageSelect.innerHTML = '';
    state.stages.forEach((s, idx) => {
      const opt = document.createElement('option');
      opt.value = s;
      opt.textContent = `${idx + 1}. ${s}`;
      stageSelect.appendChild(opt);
    });
    stageSelect.value = lead.stage;
  }

  const track = document.getElementById('drawerStageTrack');
  track.innerHTML = '';
  const currentIdx = STAGES.indexOf(lead.stage);

  STAGES.forEach((stage, idx) => {
    const step = document.createElement('div');
    step.className = 'stepper-step';
    if (idx < currentIdx) step.classList.add('completed');
    if (idx === currentIdx) step.classList.add('active');
    step.title = stage;
    track.appendChild(step);
  });

  // Priority Next Action Box
  const due = getDueDateStatus(lead.nextAction?.dueDate);
  const duePill = document.getElementById('drawerActionDuePill');
  duePill.textContent = due.label;
  duePill.className = `action-due-pill due-badge ${due.class}`;

  // Actor Badge (YOU vs CLIENT - Requirement 36)
  const actorBadge = document.getElementById('drawerActorBadge');
  const isClientTurn = lead.stage === 'PROPOSAL' || lead.stage === 'NEGOTIATION';
  if (actorBadge) {
    if (isClientTurn) {
      actorBadge.textContent = 'CLIENT';
      actorBadge.className = 'actor-badge actor-client';
      actorBadge.title = 'Client response or decision pending';
    } else {
      actorBadge.textContent = 'YOU';
      actorBadge.className = 'actor-badge actor-you';
      actorBadge.title = 'Action required by you';
    }
  }

  document.getElementById('drawerActionTitle').textContent = lead.nextAction?.title || 'No Next Action Scheduled (Urgent)';
  document.getElementById('drawerActionOwner').textContent = `Owner: ${lead.nextAction?.owner || 'You'}`;

  // Update Contextual Stage Action Button (Requirement 75)
  updateContextualStageButton(lead);

  // Project Scope (with Inline Edit and Negotiation Variance - Requirement 55 & 72)
  document.getElementById('drawerProjectName').textContent = lead.project || 'Opportunity Scope';
  document.getElementById('drawerProjectValue').textContent = formatFullCurrency(lead.value);
  document.getElementById('drawerQuotedValue').textContent = lead.quotedValue ? formatFullCurrency(lead.quotedValue) : 'Not quoted';
  document.getElementById('drawerClientBudget').textContent = lead.clientBudget || 'Not specified';
  document.getElementById('drawerProjectRequirement').textContent = lead.requirement || 'No detailed scope notes captured yet.';

  // Negotiation Variance Strip (Requirement 72)
  const varianceStrip = document.getElementById('negotiationVarianceStrip');
  if (varianceStrip) {
    if (lead.stage === 'NEGOTIATION') {
      varianceStrip.style.display = 'flex';
      const quoted = lead.quotedValue || lead.value;
      const current = lead.value;
      const diff = quoted - current;
      document.getElementById('varianceQuotedVal').textContent = formatCurrency(quoted);
      document.getElementById('varianceCurrentVal').textContent = formatCurrency(current);
      const diffPill = document.getElementById('varianceDiffPill');
      if (diff > 0) {
        diffPill.textContent = `↓ ${formatCurrency(diff)} discount`;
      } else {
        diffPill.textContent = `At quoted terms`;
      }
    } else {
      varianceStrip.style.display = 'none';
    }
  }

  // Render Timeline
  renderDrawerTimeline(lead);

  // Notes tab
  document.getElementById('drawerGeneralNotes').value = lead.notes || '';
}

function updateContextualStageButton(lead) {
  const btn = document.getElementById('btnStageContextAction');
  const icon = document.getElementById('stageActionIcon');
  const label = document.getElementById('stageActionLabel');
  if (!btn || !icon || !label) return;

  const stageMap = {
    NEW: {
      icon: '✉️',
      label: 'Send Intro Note',
      run: () => {
        document.querySelector('.composer-chip[data-type="message"]').click();
        document.getElementById('composerNoteInput').value = 'Initial connection message sent via LinkedIn.';
        document.getElementById('composerNoteInput').focus();
      }
    },
    CONTACTED: {
      icon: '⚡',
      label: 'Log Client Reply',
      run: () => {
        document.querySelector('.composer-chip[data-type="message"]').click();
        const adv = document.getElementById('composerAdvanceStage');
        if (adv) adv.checked = true;
        document.getElementById('composerNoteInput').value = 'Client replied: ';
        document.getElementById('composerNoteInput').focus();
      }
    },
    REPLIED: {
      icon: '📅',
      label: 'Schedule Discovery Call',
      run: () => {
        const markDoneBtn = document.getElementById('btnMarkActionDone');
        if (markDoneBtn) markDoneBtn.click();
        const nextInp = document.getElementById('sheetNewNextAction');
        if (nextInp) nextInp.value = 'Conduct Discovery Call';
      }
    },
    QUALIFIED: {
      icon: '📄',
      label: 'Deliver Proposal',
      run: () => {
        const markDoneBtn = document.getElementById('btnMarkActionDone');
        if (markDoneBtn) markDoneBtn.click();
        const nextInp = document.getElementById('sheetNewNextAction');
        if (nextInp) nextInp.value = 'Send formal proposal & price estimate';
      }
    },
    PROPOSAL: {
      icon: '🔔',
      label: 'Log Proposal Follow-up',
      run: () => {
        document.querySelector('.composer-chip[data-type="message"]').click();
        document.getElementById('composerNoteInput').value = 'Follow-up regarding proposal sent.';
        document.getElementById('composerNoteInput').focus();
      }
    },
    NEGOTIATION: {
      icon: '🤝',
      label: 'Finalize Pricing Terms',
      run: () => {
        const valEl = document.getElementById('drawerProjectValue');
        if (valEl) valEl.click();
      }
    },
    WON: {
      icon: '🚀',
      label: 'Sprint Onboarding',
      run: () => {
        document.querySelector('.composer-chip[data-type="note"]').click();
        document.getElementById('composerNoteInput').value = 'Client kicked off into Sprint 1 backlog.';
        document.getElementById('composerNoteInput').focus();
      }
    }
  };

  const current = stageMap[lead.stage] || { icon: '⚡', label: 'Log Activity', run: () => {} };
  icon.textContent = current.icon;
  label.textContent = current.label;

  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);
  newBtn.addEventListener('click', current.run);
}

function renderDrawerTimeline(lead) {
  const container = document.getElementById('drawerTimelineList');
  container.innerHTML = '';

  if (!lead.timeline || lead.timeline.length === 0) {
    container.innerHTML = '<div class="text-muted text-xs p-2">No timeline items recorded yet.</div>';
    return;
  }

  lead.timeline.forEach(item => {
    const entry = document.createElement('div');
    entry.className = 'timeline-entry';
    
    let bulletIcon = '•';
    if (item.type === 'message') bulletIcon = '↗';
    if (item.type === 'reply') bulletIcon = '↙';
    if (item.type === 'call') bulletIcon = '☎';
    if (item.type === 'meeting') bulletIcon = '📅';
    if (item.type === 'note') bulletIcon = '📝';
    if (item.type === 'deal') bulletIcon = '✓';
    if (item.type === 'stage') bulletIcon = '➔';

    entry.innerHTML = `
      <div class="timeline-bullet">${bulletIcon}</div>
      <div class="timeline-header">
        <span class="timeline-title">${escapeHtml(item.title)}</span>
        <span class="timeline-time">${formatRelativeTime(item.timestamp)}</span>
      </div>
      <div class="timeline-note">${escapeHtml(item.note || '')}</div>
    `;

    container.appendChild(entry);
  });
}

// Complete Next Action Workflow
function setupActionCompletionFlow() {
  const btnMarkDone = document.getElementById('btnMarkActionDone');
  const sheet = document.getElementById('actionCompletionSheet');
  const btnSave = document.getElementById('btnSaveCompletedAction');
  const btnCancel = document.getElementById('btnCancelCompleteSheet');

  btnMarkDone.addEventListener('click', () => {
    sheet.style.display = sheet.style.display === 'none' ? 'block' : 'none';
    document.getElementById('sheetNewDueDate').value = getRelativeDateOffset(1); // Default to tomorrow
  });

  btnCancel.addEventListener('click', () => {
    sheet.style.display = 'none';
  });

  // Outcome chips selection
  document.querySelectorAll('.outcome-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.outcome-chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
    });
  });

  btnSave.addEventListener('click', () => {
    if (!state.selectedLeadId) return;
    const lead = state.leads.find(l => l.id === state.selectedLeadId);
    if (!lead) return;

    const selectedChip = document.querySelector('.outcome-chip.selected');
    const outcomeText = selectedChip ? selectedChip.getAttribute('data-outcome') : 'Completed';
    const noteText = document.getElementById('actionResultNote').value.trim();
    const newActionTitle = document.getElementById('sheetNewNextAction').value.trim();
    const newDueDate = document.getElementById('sheetNewDueDate').value;

    // 1. Add completed action to timeline
    const completedActionItem = {
      id: 't-' + Date.now(),
      type: 'deal',
      title: `Completed: ${lead.nextAction?.title || 'Action'} (${outcomeText})`,
      note: noteText || `Result: ${outcomeText}`,
      timestamp: new Date().toISOString()
    };
    lead.timeline.unshift(completedActionItem);

    // 2. Set new next action
    lead.nextAction = {
      title: newActionTitle || 'Follow up on next steps',
      dueDate: newDueDate || getRelativeDateOffset(1),
      owner: 'Nirbhay'
    };

    // 3. Update last activity
    lead.lastActivity = {
      type: 'action',
      text: `${outcomeText}: ${noteText || lead.nextAction.title}`,
      timestamp: new Date().toISOString()
    };

    saveLeadsToStorage();
    renderApp();
    updateDrawerUI(lead);
    sheet.style.display = 'none';
    document.getElementById('actionResultNote').value = '';
    document.getElementById('sheetNewNextAction').value = '';

    showToast('Action marked completed! Next action scheduled.');
  });
}

// Activity Composer Logic
function setupActivityComposer() {
  document.querySelectorAll('.composer-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.composer-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.activeComposerType = chip.getAttribute('data-type');
    });
  });

  const btnSubmit = document.getElementById('btnLogActivitySubmit');
  btnSubmit.addEventListener('click', () => {
    if (!state.selectedLeadId) return;
    const lead = state.leads.find(l => l.id === state.selectedLeadId);
    if (!lead) return;

    const noteInput = document.getElementById('composerNoteInput');
    const noteText = noteInput.value.trim();
    if (!noteText) {
      showToast('Please enter a note for the activity.', '⚠️');
      return;
    }

    const type = state.activeComposerType;
    let title = 'Activity logged';
    if (type === 'message') title = 'Message sent';
    if (type === 'call') title = 'Call completed';
    if (type === 'meeting') title = 'Meeting held';
    if (type === 'note') title = 'Internal note';

    // Auto-advance stage if checkbox checked
    const advanceStageCheckbox = document.getElementById('composerAdvanceStage');
    if (advanceStageCheckbox.checked) {
      const currentIdx = STAGES.indexOf(lead.stage);
      if (currentIdx !== -1 && currentIdx < STAGES.length - 1) {
        lead.stage = STAGES[currentIdx + 1];
        showToast(`Advanced stage to ${lead.stage}`);
      }
    }

    // Add to timeline
    const timelineItem = {
      id: 't-' + Date.now(),
      type: type,
      title: title,
      note: noteText,
      timestamp: new Date().toISOString()
    };
    lead.timeline.unshift(timelineItem);

    // Update last activity
    lead.lastActivity = {
      type: type,
      text: noteText,
      timestamp: new Date().toISOString()
    };

    noteInput.value = '';
    advanceStageCheckbox.checked = false;

    saveLeadsToStorage();
    renderApp();
    updateDrawerUI(lead);
    showToast('Activity logged to timeline');
  });

  // Save plain notes
  const btnSaveNotes = document.getElementById('btnSaveLeadNotes');
  if (btnSaveNotes) {
    btnSaveNotes.addEventListener('click', () => {
      if (!state.selectedLeadId) return;
      const lead = state.leads.find(l => l.id === state.selectedLeadId);
      if (!lead) return;

      const notesEl = document.getElementById('drawerGeneralNotes');
      if (notesEl) lead.notes = notesEl.value;
      saveLeadsToStorage();
      showToast('Notes saved successfully');
    });
  }

  // Stage dropdown inside drawer
  const drawerStageSelect = document.getElementById('drawerStageSelect');
  if (drawerStageSelect) {
    drawerStageSelect.addEventListener('change', (e) => {
      if (!state.selectedLeadId) return;
      moveLeadToStage(state.selectedLeadId, e.target.value);
    });
  }
}

// ============================================================================
// 12. MODALS (Add Lead, Lost Reason, Edit Scope)
// ============================================================================
function setupModals() {
  // Modal close handlers
  document.querySelectorAll('.btn-close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-modal');
      closeModal(modalId);
    });
  });

  // Add Lead Modal Triggers
  const openAddModal = () => {
    const formAdd = document.getElementById('formAddLead');
    if (formAdd) formAdd.reset();
    const dueDateInput = document.getElementById('addLeadDueDate');
    if (dueDateInput) dueDateInput.value = getRelativeDateOffset(0); // Today default
    openModal('modalAddLead');
    const nameInput = document.getElementById('addLeadName');
    if (nameInput) setTimeout(() => nameInput.focus(), 50);
  };

  const btnAddSidebar = document.getElementById('btnQuickAddSidebar');
  if (btnAddSidebar) btnAddSidebar.addEventListener('click', openAddModal);

  const btnAddTop = document.getElementById('btnQuickAddTop');
  if (btnAddTop) btnAddTop.addEventListener('click', openAddModal);

  // Form Add Lead Submit
  const formAddLead = document.getElementById('formAddLead');
  if (formAddLead) {
    formAddLead.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('addLeadName')?.value || '').trim();
      const company = (document.getElementById('addLeadCompany')?.value || '').trim();
      const role = (document.getElementById('addLeadRole')?.value || '').trim() || 'Founder / Lead';
      const project = (document.getElementById('addLeadProject')?.value || '').trim() || 'New Requirement';
      const value = Number(document.getElementById('addLeadValue')?.value) || 100000;
      const contactUrl = (document.getElementById('addLeadContact')?.value || '').trim() || 'https://linkedin.com';
      const source = document.getElementById('addLeadSource')?.value || 'LinkedIn';
      const nextActionTitle = (document.getElementById('addLeadNextAction')?.value || '').trim() || 'Initial contact outreach';
      const dueDate = document.getElementById('addLeadDueDate')?.value || getRelativeDateOffset(0);

      const newLead = {
        id: 'lead-' + Date.now(),
        name,
        company,
        role,
        project,
        value,
        quotedValue: value,
        clientBudget: formatCurrency(value),
        requirement: project,
        source,
        stage: 'NEW',
        isHot: false,
        contactUrl,
        lastActivity: {
          type: 'note',
          text: 'Lead created in system',
          timestamp: new Date().toISOString()
        },
        nextAction: {
          title: nextActionTitle,
          dueDate: dueDate,
          owner: 'Nirbhay'
        },
        timeline: [
          {
            id: 't-' + Date.now(),
            type: 'note',
            title: 'Lead created',
            note: `Added via Quick Add. Source: ${source}.`,
            timestamp: new Date().toISOString()
          }
        ],
        notes: '',
        createdAt: new Date().toISOString()
      };

      state.leads.unshift(newLead);
      saveLeadsToStorage();
      closeModal('modalAddLead');
      renderApp();
      showToast(`Lead created for ${name}! Card placed in NEW stage.`);
    });
  }

  // Mark Won Button
  const btnWon = document.getElementById('btnMarkDealWon');
  if (btnWon) {
    btnWon.addEventListener('click', () => {
      if (!state.selectedLeadId) return;
      moveLeadToStage(state.selectedLeadId, 'WON');
      showToast(`🎉 Congratulations! Deal marked as WON!`, '🏆');
    });
  }

  // Mark Lost Button -> Opens Lost Reason Modal
  const btnLost = document.getElementById('btnMarkDealLost');
  if (btnLost) {
    btnLost.addEventListener('click', () => {
      if (!state.selectedLeadId) return;
      const formLost = document.getElementById('formLostReason');
      if (formLost) formLost.reset();
      openModal('modalLostReason');
    });
  }

  // Form Lost Reason Submit
  const formLostReason = document.getElementById('formLostReason');
  if (formLostReason) {
    formLostReason.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!state.selectedLeadId) return;
      const lead = state.leads.find(l => l.id === state.selectedLeadId);
      if (!lead) return;

      const reasonEl = document.querySelector('input[name="lostReason"]:checked');
      const reason = reasonEl ? reasonEl.value : 'Other';
      const note = (document.getElementById('lostReasonNote')?.value || '').trim();

      lead.stage = 'LOST';
      lead.lostReason = reason;
      lead.lostNote = note;
      lead.lastActivity = {
        type: 'deal',
        text: `Deal closed lost (${reason})`,
        timestamp: new Date().toISOString()
      };
      lead.timeline.unshift({
        id: 't-' + Date.now(),
        type: 'deal',
        title: `Deal marked as Lost: ${reason}`,
        note: note || 'Moved to archive.',
        timestamp: new Date().toISOString()
      });

      saveLeadsToStorage();
      closeModal('modalLostReason');
      closeLeadDrawer();
      renderApp();
      showToast(`Deal moved to Lost Archive (${reason})`);
    });
  }

  // Edit Project Scope Modal Button
  const btnEditScope = document.getElementById('btnEditProjectScope');
  if (btnEditScope) {
    btnEditScope.addEventListener('click', () => {
      if (!state.selectedLeadId) return;
      const lead = state.leads.find(l => l.id === state.selectedLeadId);
      if (!lead) return;

      const editName = document.getElementById('editProjectName');
      const editEst = document.getElementById('editProjectEstimated');
      const editQuote = document.getElementById('editProjectQuoted');
      const editBudget = document.getElementById('editClientBudget');
      const editReq = document.getElementById('editScopeRequirement');

      if (editName) editName.value = lead.project || '';
      if (editEst) editEst.value = lead.value || '';
      if (editQuote) editQuote.value = lead.quotedValue || '';
      if (editBudget) editBudget.value = lead.clientBudget || '';
      if (editReq) editReq.value = lead.requirement || '';

      openModal('modalEditScope');
    });
  }

  const formEditScope = document.getElementById('formEditScope');
  if (formEditScope) {
    formEditScope.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!state.selectedLeadId) return;
      const lead = state.leads.find(l => l.id === state.selectedLeadId);
      if (!lead) return;

      lead.project = (document.getElementById('editProjectName')?.value || '').trim();
      lead.value = Number(document.getElementById('editProjectEstimated')?.value) || 0;
      lead.quotedValue = Number(document.getElementById('editProjectQuoted')?.value) || 0;
      lead.clientBudget = (document.getElementById('editClientBudget')?.value || '').trim();
      lead.requirement = (document.getElementById('editScopeRequirement')?.value || '').trim();

      saveLeadsToStorage();
      closeModal('modalEditScope');
      updateDrawerUI(lead);
      renderApp();
      showToast('Project scope updated!');
    });
  }

  // Form Add Stage Submit
  const formAddStage = document.getElementById('formAddStage');
  if (formAddStage) {
    formAddStage.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('newStageName');
      const placementSelect = document.getElementById('newStagePlacement');
      const stageName = (nameInput?.value || '').trim().toUpperCase();
      if (!stageName) return;

      if (state.stages.includes(stageName)) {
        showToast('A stage with this name already exists!', '⚠️');
        return;
      }

      const placement = placementSelect?.value || 'end';
      if (placement === 'end') {
        const wonIdx = state.stages.indexOf('WON');
        if (wonIdx !== -1) {
          state.stages.splice(wonIdx, 0, stageName);
        } else {
          state.stages.push(stageName);
        }
      } else if (placement.startsWith('after-')) {
        const refStage = placement.replace('after-', '');
        const refIdx = state.stages.indexOf(refStage);
        if (refIdx !== -1) {
          state.stages.splice(refIdx + 1, 0, stageName);
        } else {
          state.stages.push(stageName);
        }
      }

      saveStagesToStorage();
      closeModal('modalAddStage');
      renderApp();
      showToast(`Stage "${stageName}" added to board! 🚀`);
    });
  }

  // Form Re-engage Submit
  const formReengage = document.getElementById('formReengage');
  if (formReengage) {
    formReengage.addEventListener('submit', handleReengageSubmit);
  }
}

function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('open');
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('open');
}

// ============================================================================
// 13. NAVIGATION, SHORTCUTS & EVENT LISTENERS
// ============================================================================
function setupEventListeners() {
  // Sidebar view links
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      const view = item.getAttribute('data-view');
      switchView(view);
    });
  });

  // Topbar segmented control (Board vs Table)
  document.querySelectorAll('.segment-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.segment-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const view = btn.getAttribute('data-view-target');
      switchView(view);
    });
  });

  // Saved view filters (Streamlined)
  document.querySelectorAll('.pill-btn').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.pill-btn').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const extraSelect = document.getElementById('extraFilterSelect');
      if (extraSelect) extraSelect.value = '';

      state.activeFilter = pill.getAttribute('data-filter');
      const resetBtn = document.getElementById('btnResetFilters');
      if (resetBtn) resetBtn.style.display = state.activeFilter === 'all' ? 'none' : 'inline-block';
      
      renderApp();
    });
  });

  const extraFilterSelect = document.getElementById('extraFilterSelect');
  if (extraFilterSelect) {
    extraFilterSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val) {
        document.querySelectorAll('.pill-btn').forEach(p => p.classList.remove('active'));
        state.activeFilter = val;
        const resetBtn = document.getElementById('btnResetFilters');
        if (resetBtn) resetBtn.style.display = 'inline-block';
        renderApp();
      }
    });
  }

  const btnResetFilters = document.getElementById('btnResetFilters');
  if (btnResetFilters) {
    btnResetFilters.addEventListener('click', () => {
      state.activeFilter = 'all';
      document.querySelectorAll('.pill-btn').forEach(p => p.classList.remove('active'));
      const allPill = document.querySelector('.pill-btn[data-filter="all"]');
      if (allPill) allPill.classList.add('active');
      const extraSelect = document.getElementById('extraFilterSelect');
      if (extraSelect) extraSelect.value = '';
      btnResetFilters.style.display = 'none';
      renderApp();
    });
  }

  // Demo / Sample Data Controls
  const btnManageDemo = document.getElementById('btnManageDemoData');
  if (btnManageDemo) {
    btnManageDemo.addEventListener('click', () => {
      updateDemoDataButtonUI();
      openModal('modalDemoData');
    });
  }

  const btnClearDemo = document.getElementById('btnClearDemoData');
  if (btnClearDemo) {
    btnClearDemo.addEventListener('click', () => {
      clearSampleData();
    });
  }

  const btnLoadDemo = document.getElementById('btnLoadDemoData');
  if (btnLoadDemo) {
    btnLoadDemo.addEventListener('click', () => {
      loadSampleData();
    });
  }

  // Search input
  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      renderApp();
    });
  }

  // Action alert banner action
  const btnResolveAlert = document.getElementById('btnResolveAlertAction');
  if (btnResolveAlert) {
    btnResolveAlert.addEventListener('click', () => {
      state.activeFilter = 'needs-attention';
      document.querySelectorAll('.pill-btn').forEach(p => p.classList.remove('active'));
      const alertPill = document.querySelector('.pill-btn[data-filter="needs-attention"]');
      if (alertPill) alertPill.classList.add('active');
      renderApp();
    });
  }

  // Drawer Overlay & Close Button
  const btnCloseDrawerEl = document.getElementById('btnCloseDrawer');
  if (btnCloseDrawerEl) btnCloseDrawerEl.addEventListener('click', closeLeadDrawer);
  
  const drawerOverlayEl = document.getElementById('drawerOverlay');
  if (drawerOverlayEl) drawerOverlayEl.addEventListener('click', closeLeadDrawer);

  // Drawer Tabs switching
  document.querySelectorAll('.drawer-tabs-header .tab-btn').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.drawer-tabs-header .tab-btn').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const target = tab.getAttribute('data-tab');
      if (target === 'timeline') document.getElementById('tabTimeline')?.classList.add('active');
      if (target === 'notes') document.getElementById('tabNotes')?.classList.add('active');
    });
  });

  // Toggle Sidebar
  const btnToggleSidebarEl = document.getElementById('btnToggleSidebar');
  if (btnToggleSidebarEl) {
    btnToggleSidebarEl.addEventListener('click', () => {
      document.getElementById('sidebar')?.classList.toggle('collapsed');
    });
  }

  // Keyboard Shortcuts (C for create, / for search, Esc to close)
  document.addEventListener('keydown', (e) => {
    // Ignore if typing inside input / textarea
    const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);

    if (e.key === 'Escape') {
      closeLeadDrawer();
      document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
    }

    if (!isTyping) {
      if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        document.getElementById('btnQuickAddSidebar').click();
      }

      if (e.key === '/' || e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        document.getElementById('globalSearchInput').focus();
      }
    }
  });

  // Quick log call / message inside drawer
  document.getElementById('btnLogCallContact').addEventListener('click', () => {
    document.querySelector('.composer-chip[data-type="call"]').click();
    document.getElementById('composerNoteInput').focus();
  });

  document.getElementById('btnLogMessageContact').addEventListener('click', () => {
    document.querySelector('.composer-chip[data-type="message"]').click();
    document.getElementById('composerNoteInput').focus();
  });

  // Reset Demo Data button
  const btnResetDemo = document.getElementById('btnResetDemoData');
  if (btnResetDemo) {
    btnResetDemo.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state.leads = [...SEED_LEADS];
      saveLeadsToStorage();
      renderApp();
      showToast('Pipeline reset to full 29 mock leads!', '🔄');
    });
  }
}

function switchView(viewName) {
  state.currentView = viewName;

  // Update Page Title
  const titles = {
    board: 'Sales Board',
    table: 'All Leads',
    followups: 'Follow-ups Agenda',
    tasks: 'Sales & Client Tasks',
    review: 'Weekly Sales Review',
    lost: 'Lost Deals Archive'
  };
  const pageTitleEl = document.getElementById('pageTitle');
  if (pageTitleEl) pageTitleEl.textContent = titles[viewName] || 'Sales Board';

  // Toggle view panels
  document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
  
  if (viewName === 'board') document.getElementById('viewBoard')?.classList.add('active');
  if (viewName === 'table') document.getElementById('viewTable')?.classList.add('active');
  if (viewName === 'followups') document.getElementById('viewFollowups')?.classList.add('active');
  if (viewName === 'tasks') document.getElementById('viewTasks')?.classList.add('active');
  if (viewName === 'review') document.getElementById('viewReview')?.classList.add('active');
  if (viewName === 'lost') document.getElementById('viewLost')?.classList.add('active');

  // Synchronize segmented control
  document.querySelectorAll('.segment-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view-target') === viewName);
  });

  renderApp();
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ============================================================================
// 13B. INLINE EDITING, BULK ACTIONS & CONTEXT MENU (Requirements 24, 43, 55)
// ============================================================================
function setupInlineEditing() {
  const fields = [
    { id: 'drawerProjectName', prop: 'project', isTextarea: false, isNumber: false },
    { id: 'drawerProjectValue', prop: 'value', isTextarea: false, isNumber: true },
    { id: 'drawerQuotedValue', prop: 'quotedValue', isTextarea: false, isNumber: true },
    { id: 'drawerClientBudget', prop: 'clientBudget', isTextarea: false, isNumber: false },
    { id: 'drawerProjectRequirement', prop: 'requirement', isTextarea: true, isNumber: false }
  ];

  fields.forEach(field => {
    const el = document.getElementById(field.id);
    if (!el) return;

    el.addEventListener('click', () => {
      if (el.querySelector('input, textarea')) return;
      if (!state.selectedLeadId) return;
      const lead = state.leads.find(l => l.id === state.selectedLeadId);
      if (!lead) return;

      const rawVal = lead[field.prop] || '';
      const input = field.isTextarea ? document.createElement('textarea') : document.createElement('input');
      input.className = 'inline-edit-input';
      if (field.isNumber) {
        input.type = 'number';
        input.value = rawVal || 0;
      } else {
        input.value = rawVal;
      }

      el.textContent = '';
      el.appendChild(input);
      input.focus();

      let saved = false;
      const saveValue = () => {
        if (saved) return;
        saved = true;
        let newVal = input.value.trim();
        if (field.isNumber) {
          newVal = Number(newVal) || 0;
        }
        lead[field.prop] = newVal;
        saveLeadsToStorage();
        updateDrawerUI(lead);
        renderApp();
        showToast('Updated inline!');
      };

      input.addEventListener('blur', saveValue);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !field.isTextarea) {
          input.blur();
        } else if (e.key === 'Escape') {
          saved = true;
          updateDrawerUI(lead);
        }
      });
    });
  });
}

function setupBulkActions() {
  const selectAll = document.getElementById('selectAllTableLeads');
  const bulkBar = document.getElementById('tableBulkActionsBar');
  const countBadge = document.getElementById('bulkSelectedCount');
  const stageSelect = document.getElementById('bulkStageSelect');
  const btnWon = document.getElementById('btnBulkMarkWon');
  const btnLost = document.getElementById('btnBulkMarkLost');
  const btnDeselect = document.getElementById('btnBulkDeselect');

  function updateBulkBar() {
    const checked = [...document.querySelectorAll('.table-lead-checkbox:checked')];
    if (checked.length > 0) {
      if (bulkBar) bulkBar.style.display = 'flex';
      if (countBadge) countBadge.textContent = checked.length;
    } else {
      if (bulkBar) bulkBar.style.display = 'none';
      if (selectAll) selectAll.checked = false;
    }
  }

  if (selectAll) {
    selectAll.addEventListener('change', () => {
      document.querySelectorAll('.table-lead-checkbox').forEach(cb => {
        cb.checked = selectAll.checked;
      });
      updateBulkBar();
    });
  }

  document.addEventListener('change', (e) => {
    if (e.target.classList.contains('table-lead-checkbox')) {
      updateBulkBar();
    }
  });

  if (btnDeselect) {
    btnDeselect.addEventListener('click', () => {
      document.querySelectorAll('.table-lead-checkbox').forEach(cb => cb.checked = false);
      if (selectAll) selectAll.checked = false;
      updateBulkBar();
    });
  }

  if (stageSelect) {
    stageSelect.addEventListener('change', () => {
      const targetStage = stageSelect.value;
      if (!targetStage) return;
      const selectedIds = [...document.querySelectorAll('.table-lead-checkbox:checked')].map(cb => cb.getAttribute('data-id'));
      selectedIds.forEach(id => {
        const lead = state.leads.find(l => l.id === id);
        if (lead) {
          lead.stage = targetStage;
          lead.timeline.unshift({
            id: 't-' + Date.now(),
            type: 'stage',
            title: `Moved to ${targetStage} (Bulk)`,
            note: 'Updated via bulk table action.',
            timestamp: new Date().toISOString()
          });
        }
      });
      saveLeadsToStorage();
      renderApp();
      stageSelect.value = '';
      showToast(`Moved ${selectedIds.length} leads to ${targetStage}`);
      updateBulkBar();
    });
  }

  if (btnWon) {
    btnWon.addEventListener('click', () => {
      const selectedIds = [...document.querySelectorAll('.table-lead-checkbox:checked')].map(cb => cb.getAttribute('data-id'));
      selectedIds.forEach(id => {
        const lead = state.leads.find(l => l.id === id);
        if (lead) lead.stage = 'WON';
      });
      saveLeadsToStorage();
      renderApp();
      showToast(`Marked ${selectedIds.length} deals as WON!`, '🏆');
      updateBulkBar();
    });
  }

  if (btnLost) {
    btnLost.addEventListener('click', () => {
      const selectedIds = [...document.querySelectorAll('.table-lead-checkbox:checked')].map(cb => cb.getAttribute('data-id'));
      selectedIds.forEach(id => {
        const lead = state.leads.find(l => l.id === id);
        if (lead) {
          lead.stage = 'LOST';
          lead.lostReason = 'Bulk Archive';
        }
      });
      saveLeadsToStorage();
      renderApp();
      showToast(`Moved ${selectedIds.length} leads to Lost Archive`);
      updateBulkBar();
    });
  }
}

function setupCardContextMenu() {
  const menu = document.getElementById('cardContextMenuDropdown');
  if (!menu) return;

  menu.querySelectorAll('.menu-action-item').forEach(item => {
    item.addEventListener('click', () => {
      if (!activeContextMenuLead) return;
      const action = item.getAttribute('data-action');
      const lead = activeContextMenuLead;
      closeCardContextMenu();

      if (action === 'open') {
        openLeadDrawer(lead.id);
      } else if (action === 'activity') {
        openLeadDrawer(lead.id);
        setTimeout(() => document.getElementById('composerNoteInput').focus(), 150);
      } else if (action === 'followup') {
        openLeadDrawer(lead.id);
        setTimeout(() => {
          const markDoneBtn = document.getElementById('btnMarkActionDone');
          if (markDoneBtn) markDoneBtn.click();
        }, 150);
      } else if (action === 'won') {
        moveLeadToStage(lead.id, 'WON');
        showToast(`🎉 Deal marked WON for ${lead.name}!`, '🏆');
      } else if (action === 'lost') {
        state.selectedLeadId = lead.id;
        openModal('modalLostReason');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#cardContextMenuDropdown') && !e.target.closest('.card-kebab-btn')) {
      closeCardContextMenu();
    }
  });
}

// ============================================================================
// 13.1. CLOUD DATABASE & GIT SYNC ENGINE
// ============================================================================
const SUPABASE_SCHEMA_SQL = `-- WEBSTARTS CRM - SUPABASE 1-TABLE WORKSPACE SYNC SCHEMA
-- Run this once in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql):

create table if not exists webstarts_workspace (
  id text primary key default 'primary_workspace',
  leads jsonb not null default '[]'::jsonb,
  stages jsonb not null default '[]'::jsonb,
  tasks jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table webstarts_workspace enable row level security;

-- Allow personal read/write access via public anon key
create policy "Allow anon access" on webstarts_workspace
  for all
  using (true)
  with check (true);
`;

let syncTimeout = null;

function triggerCloudSyncDebounced() {
  if (dbConfig.provider === 'local') {
    updateDbUIStatus();
    return;
  }
  clearTimeout(syncTimeout);
  syncTimeout = setTimeout(() => {
    syncDataWithCloud(false);
  }, 1200);
}

async function syncDataWithCloud(manual = false) {
  if (dbConfig.provider === 'local') {
    if (manual) showToast('Working in Offline Local Storage Mode', '💾');
    updateDbUIStatus();
    return;
  }

  const dot = document.getElementById('topbarSyncDot');
  if (dot) dot.style.background = '#F59E0B'; // Yellow syncing

  try {
    if (dbConfig.provider === 'supabase') {
      await syncWithSupabase();
    } else if (dbConfig.provider === 'rest') {
      await syncWithRest();
    }

    dbConfig.lastSyncTime = new Date().toISOString();
    saveDbConfig(dbConfig);
    updateDbUIStatus();

    if (manual) {
      showToast('Synced successfully with Cloud Database! ⚡', '✓');
    }
  } catch (err) {
    console.error('Cloud Sync failed:', err);
    if (dot) dot.style.background = '#EF4444'; // Red error
    if (manual) {
      showToast(`Cloud Sync Error: ${err.message || 'Check connection settings'}`, '❌');
    }
  }
}

async function syncWithSupabase() {
  const { supabaseUrl, supabaseKey } = dbConfig;
  if (!supabaseUrl || !supabaseKey) throw new Error('Missing Supabase URL or Anon Key.');

  const cleanUrl = supabaseUrl.replace(/\/$/, '');
  const headers = {
    'apikey': supabaseKey,
    'Authorization': `Bearer ${supabaseKey}`,
    'Content-Type': 'application/json',
    'Prefer': 'resolution=merge-duplicates'
  };

  const payload = {
    id: 'primary_workspace',
    leads: state.leads,
    tasks: state.tasks,
    stages: state.stages,
    updated_at: new Date().toISOString()
  };

  let res = await fetch(`${cleanUrl}/rest/v1/webstarts_workspace?on_conflict=id`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload)
  });

  // Fallback if user previously created samyoj_workspace
  if (!res.ok && res.status === 404) {
    res = await fetch(`${cleanUrl}/rest/v1/samyoj_workspace?on_conflict=id`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ ...payload, id: 'samyoj_workspace' })
    });
  }

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Supabase HTTP ${res.status}: ${txt}`);
  }
}

async function syncWithRest() {
  const { restEndpointUrl, restAuthToken } = dbConfig;
  if (!restEndpointUrl) throw new Error('Missing REST Endpoint URL.');

  const headers = {
    'Content-Type': 'application/json'
  };
  if (restAuthToken) {
    headers['Authorization'] = `Bearer ${restAuthToken}`;
    headers['X-Master-Key'] = restAuthToken;
  }

  const payload = {
    leads: state.leads,
    tasks: state.tasks,
    stages: state.stages,
    updated_at: new Date().toISOString()
  };

  const res = await fetch(restEndpointUrl, {
    method: 'PUT',
    headers,
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    throw new Error(`REST HTTP ${res.status}`);
  }
}

function updateDbUIStatus() {
  const sidebarLabel = document.getElementById('sidebarDbStatusLabel');
  const dot = document.getElementById('topbarSyncDot');
  const bannerIcon = document.getElementById('dbStatusIcon');
  const bannerTitle = document.getElementById('dbStatusTitle');
  const bannerSubtitle = document.getElementById('dbStatusSubtitle');

  if (dbConfig.provider === 'supabase') {
    if (sidebarLabel) sidebarLabel.textContent = 'Database: Supabase ⚡';
    if (dot) {
      dot.className = 'sync-indicator-dot';
      dot.style.background = '#10B981';
      dot.title = `Connected to Supabase · Last sync: ${dbConfig.lastSyncTime ? formatRelativeTime(dbConfig.lastSyncTime) : 'just now'}`;
    }
    if (bannerIcon) bannerIcon.textContent = '⚡';
    if (bannerTitle) bannerTitle.textContent = 'Supabase Cloud Connected';
    if (bannerSubtitle) bannerSubtitle.textContent = `Syncing automatically. Last synced: ${dbConfig.lastSyncTime ? formatRelativeTime(dbConfig.lastSyncTime) : 'Never'}`;
  } else if (dbConfig.provider === 'rest') {
    if (sidebarLabel) sidebarLabel.textContent = 'Database: Custom REST';
    if (dot) {
      dot.className = 'sync-indicator-dot';
      dot.style.background = '#10B981';
      dot.title = 'Connected to REST Endpoint';
    }
    if (bannerIcon) bannerIcon.textContent = '🌐';
    if (bannerTitle) bannerTitle.textContent = 'Custom REST Cloud Connected';
    if (bannerSubtitle) bannerSubtitle.textContent = `Connected to ${dbConfig.restEndpointUrl || 'Endpoint'}`;
  } else {
    if (sidebarLabel) sidebarLabel.textContent = 'Database: Local';
    if (dot) {
      dot.className = 'sync-indicator-dot offline';
      dot.style.background = '#94A3B8';
      dot.title = 'Local Storage Mode (Offline-First)';
    }
    if (bannerIcon) bannerIcon.textContent = '💾';
    if (bannerTitle) bannerTitle.textContent = 'Local Storage Mode (Offline-First)';
    if (bannerSubtitle) bannerSubtitle.textContent = 'Data is saved in browser cache. Connect Supabase for free multi-device cloud sync.';
  }
}

function setupDatabaseModal() {
  const btnOpen = document.getElementById('btnOpenDatabaseModal');
  const btnSync = document.getElementById('btnSyncCloud');
  const form = document.getElementById('formDatabaseSettings');
  const btnTest = document.getElementById('btnTestDbConnection');
  const btnCopySQL = document.getElementById('btnCopySupabaseSQL');

  const panelSupabase = document.getElementById('panelSupabaseConfig');
  const panelRest = document.getElementById('panelRestConfig');

  function refreshProviderPanels(provider) {
    if (panelSupabase) panelSupabase.style.display = provider === 'supabase' ? 'block' : 'none';
    if (panelRest) panelRest.style.display = provider === 'rest' ? 'block' : 'none';

    document.querySelectorAll('.provider-radio-card').forEach(card => {
      const input = card.querySelector('input[type="radio"]');
      card.classList.toggle('active', input && input.value === provider);
    });
  }

  document.querySelectorAll('input[name="dbProvider"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
      refreshProviderPanels(e.target.value);
    });
  });

  const openDbModal = () => {
    const radio = document.querySelector(`input[name="dbProvider"][value="${dbConfig.provider}"]`);
    if (radio) radio.checked = true;
    refreshProviderPanels(dbConfig.provider);

    const inputUrl = document.getElementById('supabaseUrl');
    const inputKey = document.getElementById('supabaseKey');
    const inputRest = document.getElementById('restEndpointUrl');
    const inputRestToken = document.getElementById('restAuthToken');

    if (inputUrl) inputUrl.value = dbConfig.supabaseUrl || '';
    if (inputKey) inputKey.value = dbConfig.supabaseKey || '';
    if (inputRest) inputRest.value = dbConfig.restEndpointUrl || '';
    if (inputRestToken) inputRestToken.value = dbConfig.restAuthToken || '';

    updateDbUIStatus();
    openModal('modalDatabaseSettings');
  };

  if (btnOpen) btnOpen.addEventListener('click', openDbModal);
  if (btnSync) btnSync.addEventListener('click', () => {
    if (dbConfig.provider === 'local') {
      openDbModal();
    } else {
      syncDataWithCloud(true);
    }
  });

  if (btnTest) {
    btnTest.addEventListener('click', () => {
      syncDataWithCloud(true);
    });
  }

  if (btnCopySQL) {
    btnCopySQL.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(SUPABASE_SCHEMA_SQL).then(() => {
          showToast('Supabase SQL Schema copied! 📋');
        }).catch(() => {
          fallbackCopyText(SUPABASE_SCHEMA_SQL);
        });
      } else {
        fallbackCopyText(SUPABASE_SCHEMA_SQL);
      }
    });
  }

  function fallbackCopyText(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Supabase SQL Schema copied! 📋');
    } catch (e) {
      showToast('Could not auto-copy schema', '⚠️');
    }
    document.body.removeChild(ta);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const selectedProvider = document.querySelector('input[name="dbProvider"]:checked')?.value || 'local';
      const supabaseUrl = (document.getElementById('supabaseUrl')?.value || '').trim();
      const supabaseKey = (document.getElementById('supabaseKey')?.value || '').trim();
      const restEndpointUrl = (document.getElementById('restEndpointUrl')?.value || '').trim();
      const restAuthToken = (document.getElementById('restAuthToken')?.value || '').trim();

      dbConfig.provider = selectedProvider;
      dbConfig.supabaseUrl = supabaseUrl;
      dbConfig.supabaseKey = supabaseKey;
      dbConfig.restEndpointUrl = restEndpointUrl;
      dbConfig.restAuthToken = restAuthToken;

      saveDbConfig(dbConfig);
      closeModal('modalDatabaseSettings');
      updateDbUIStatus();

      if (selectedProvider !== 'local') {
        syncDataWithCloud(true);
      } else {
        showToast('Using local offline storage');
      }
    });
  }

  updateDbUIStatus();
}

function setupMobileInteractions() {
  const btnToggleSidebar = document.getElementById('btnToggleSidebar');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarMobileOverlay');

  if (btnToggleSidebar && sidebar) {
    btnToggleSidebar.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        sidebar.classList.toggle('open');
        overlay?.classList.toggle('active');
      } else {
        sidebar.classList.toggle('collapsed');
      }
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar?.classList.remove('open');
      overlay.classList.remove('active');
    });
  }

  // Close sidebar on mobile when navigating
  document.querySelectorAll('.sidebar .nav-item').forEach(item => {
    item.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        sidebar?.classList.remove('open');
        overlay?.classList.remove('active');
      }
    });
  });
}

// ============================================================================
// 14. BOOTSTRAP APPLICATION
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initDragAndDrop();
  setupActionCompletionFlow();
  setupActivityComposer();
  setupInlineEditing();
  setupBulkActions();
  setupCardContextMenu();
  setupModals();
  setupBoardScrollControls();
  setupTasksListeners();
  setupDatabaseModal();
  setupManageStageModal();
  setupMobileInteractions();
  setupEventListeners();
  renderApp();
});
