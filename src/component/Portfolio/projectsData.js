// Real project image imports from assets/job
import perfDash from "../../assets/job/performance-dashboard.png";
import perfDashAlt from "../../assets/job/performance-dashbaord.png";
import perfProhib from "../../assets/job/performance-prohibition.png";
import perfScreenshot from "../../assets/job/Screenshot 2026-10-14 161902.png";

import transHome from "../../assets/job/x-transport-home.png";
import transDash from "../../assets/job/x-transport-dash.png";
import transFlight from "../../assets/job/x-transport-flight.png";
import transUser from "../../assets/job/x-transport-user.png";
import transAi from "../../assets/job/x-transport ai.png";
import transFlowAi from "../../assets/job/x-transport-flow ai.png";
import transFlow from "../../assets/job/x-transport-flow.png";
import transFlow1 from "../../assets/job/x-transport-flow1.png";
import offerLetterMainapp from "../../assets/job/x-offfer-letter-app.png";
import offerLetterMain from "../../assets/job/x-offer Letter.png";
import offerLetterForm from "../../assets/job/x-offerletter.png";
import offerLetter1 from "../../assets/job/x-offer letter -1.png";
import offerLetter2 from "../../assets/job/x-offer letter -2.png";

import hireMain from "../../assets/job/x-hire.png";
import hireFlow from "../../assets/job/x-hire flow.png";
import hireStep2 from "../../assets/job/x-hire step 2.png";
import hireStep3 from "../../assets/job/x-hire step3.png";
import hireStep4 from "../../assets/job/x-hire step 4.png";

import taskDash from "../../assets/job/task hub dashboard.png";
import taskMain from "../../assets/job/task hab.png";
import taskSteps from "../../assets/job/task hab steps.png";

import deliMain from "../../assets/job/x-deli -telegram.png";
import deliDetail from "../../assets/job/x-deli-detail-telegram.png";
import deliUser from "../../assets/job/x-deli-user-telegram.png";
import deliAdmin from "../../assets/job/x-del-admin.png";
import deliChannel from "../../assets/job/x-channel-del-telegram.png";

import noteMain from "../../assets/job/x-note-telegram.png";
import noteDash from "../../assets/job/x-note dash-telegram.png";

// Full stack asset imports
import ecommerce from "../../assets/e-commerce.png";
import dbms from "../../assets/dbms.png";

export const categories = [
  { id: "powerplatform", label: "Power Platform Projects" },
  { id: "telegram-bots", label: "Telegram Apps & Bots" },
  { id: "fullstack", label: "Full Stack" },
  { id: "all", label: "All Projects" }
];

export const projects = [
  // ==========================================
  // POWER PLATFORM ENTERPRISE PROJECTS (DEFAULT)
  // ==========================================
  {
    id: 1,
    title: "Employee Performance Measurement & Appraisal Suite",
    category: "powerplatform",
    categoryLabel: "Power Platform",
    tagline: "Enterprise appraisal platform integrating 20+ SharePoint data sources & automated large-scale data export",
    description: "An enterprise-grade system built for one of the country's top corporate enterprises to run company-wide employee performance reviews, competency ratings, and automated report exports.",
    fullDescription: "I designed and deployed this system to replace fragmented manual appraisals across a major corporate enterprise. Currently running live in production, it connects over 20 distinct data sources—including relational SharePoint Online lists and Office 365 user profiles. Employees define their annual goals and work targets against company-standard core competencies. The app calculates weighted performance metrics through multi-tier supervisor reviews. Because evaluating the entire organization generates large data volumes that normally hit Canvas App delegation limits, I wrote an asynchronous Power Automate flow and background processing script that queries the filtered datasets, compiles formatted Excel/CSV tables on the backend, and sends a secure direct download link back to the user.",
    features: [
      "Live in corporate production across all company departments and business units",
      "Connects to 20+ data sources across SharePoint Online and Office 365 Users",
      "Aligns employee target setting with standardized company-level competencies and scoring metrics",
      "Multi-stage evaluation lifecycle covering self-appraisal, manager scoring, and executive sign-off",
      "Asynchronous export pipeline: solves large-dataset delegation barriers by building tables in the cloud and delivering instant download links",
      "Clean role-based security ensuring managers and staff only access authorized reviews"
    ],
    technologies: ["Power Apps (Canvas)", "Power Automate", "SharePoint Online", "Office 365 Users", "Data Modeling", "Asynchronous Export Flows"],
    image: perfDash,
    images: [
      perfDash,
      perfDashAlt,
      perfProhib 
    ],
    live: null,
    github: null,
    impact: "Running in active production across the enterprise, replacing weeks of paper appraisals with real-time scoring and instant reporting"
  },
  {
    id: 2,
    title: "Enterprise Transport & Travel Request State Machine (with Google AI Studio)",
    category: "powerplatform",
    categoryLabel: "Power Platform",
    tagline: "State machine managing domestic & international travel with Google AI Studio grounding",
    description: "An enterprise state machine orchestrating domestic vehicle fleet dispatch and international flight bookings, featuring an embedded Google AI Studio assistant trained on internal travel policies.",
    fullDescription: "This enterprise Power Platform solution manages every aspect of domestic ground transportation and international flight logistics. Built around a robust state machine architecture, each request moves through a strict 4-step governance chain: Requestor → Direct Manager → Admin Coordinator → Department Admin. Each gate validates role permissions, logs audit trails, and triggers notifications. To solve employee confusion around complex travel guidelines, I integrated a Google AI Studio model into the app. I provided the model with context resources of our data sources, per diem rates, and travel policies, allowing staff to ask natural questions like 'What is my baggage allowance for regional flights?' or 'What stage is my car dispatch request currently at?' and receive instant, grounded answers.",
    features: [
      "Rigorous 4-stage State Machine lifecycle: Requestor → Direct Manager → Admin Coordinator → Department Admin",
      "Integrated Google AI Studio assistant grounded on system schemas and corporate travel policies for 24/7 staff support",
      "Handles both domestic vehicle dispatching and international flight reservation logistics",
      "Interactive status tracker displaying live approval progression and assigned coordinators",
      "Automated Power Automate approval flows with instant Outlook cards and Microsoft Teams notifications",
      "Administrative dispatch dashboard tracking vehicle fleet availability and driver assignments"
    ],
    technologies: ["Power Apps (Canvas)", "Power Automate", "SharePoint Online", "Google AI Studio API", "State Machine Architecture", "Office 365"],
    image: transHome,
    images: [
      transHome,
      transDash,
      transFlight,
      transUser,
      transAi,
      transFlowAi,
      transFlow,
      transFlow1
    ],
    live: null,
    github: null,
    impact: "Automated end-to-end travel approvals across 4 operational tiers and introduced instant AI policy assistance for employees"
  },
  {
    id: 3,
    title: "Automated Offer Letter Generator & State Machine",
    category: "powerplatform",
    categoryLabel: "Power Platform",
    tagline: "Custom SharePoint Canvas app with dynamic Word document population & automated PDF output",
    description: "An enterprise custom form and state machine that streamlines hiring offers by dynamically populating Word templates and generating approved, tamper-proof PDFs.",
    fullDescription: "Drafting formal offer letters by hand was historically slow, inconsistent, and prone to typographical errors in salaries or benefit terms. I built this SharePoint-integrated custom Canvas Power App to turn offer generation into a structured, automated pipeline. The hiring lead inputs candidate details, compensation bands, department, and start date. The request then follows a state machine approval flow through department managers and HR leadership. Once approved, a Power Automate flow utilizes the 'Populate a Microsoft Word template' action to merge the dynamic variables into a standardized company template, secures final digital signatures, and converts the document into an official PDF ready for release to the candidate.",
    features: [
      "SharePoint-integrated custom Canvas App replacing manual document drafting",
      "State machine workflow guiding proposed offer packages through tiered management sign-offs",
      "Power Automate Word template population: dynamically maps candidate name, position, salary, benefits, and dates into official templates",
      "Automated cloud conversion to secure PDF upon final approval to maintain document integrity",
      "Comprehensive audit trail recording every approval decision, timestamp, and modification"
    ],
    technologies: ["Power Apps (Canvas)", "Power Automate", "SharePoint Online", "Word Template Connector", "OneDrive PDF Engine", "Office 365"],
    image: offerLetterMain,
    images: [
      offerLetterMainapp,
      offerLetterMain,
      offerLetterForm,
      offerLetter1,
      offerLetter2
    ],
    live: null,
    github: null,
    impact: "Eliminated manual Word formatting errors and cut offer letter turnaround time from days to under two hours"
  },
  {
    id: 4,
    title: "New Hire Onboarding State Machine",
    category: "powerplatform",
    categoryLabel: "Power Platform",
    tagline: "Cross-departmental onboarding workflow coordinating Hiring Leads, Finance, and HR",
    description: "An enterprise onboarding system coordinating employee intake through a state machine that connects Requestors, Finance budget clearance, and HR provisioning.",
    fullDescription: "Bringing a new hire into an enterprise requires tight coordination across multiple business units. I architected this application as a multi-step state machine with clear handoffs: Requestor → Finance → HR. The hiring manager initiates the record with position requirements and proposed start dates. Finance reviews and validates the departmental budget allocation and salary grade. Upon financial sign-off, the record transitions automatically to HR to complete employment paperwork, generate employee IDs, and coordinate IT equipment provisioning. Every step has clear ownership, preventing new hires from falling through administrative cracks.",
    features: [
      "Structured 3-tier State Machine: Requestor → Finance Clearance → HR Completion",
      "Automated cross-departmental handoffs eliminating loose email chains and paperwork delays",
      "Finance budget and payroll validation checkpoint before hiring commitments are finalized",
      "Centralized tracking dashboard showing active onboarding candidates and bottlenecks",
      "Automated notifications and task reminders dispatched via Microsoft Teams and Outlook"
    ],
    technologies: ["Power Apps (Canvas)", "Power Automate", "SharePoint Online", "Office 365", "State Machine Flows", "Teams Notifications"],
    image: hireMain,
    images: [
      hireMain,
      hireFlow,
      hireStep2,
      hireStep3,
      hireStep4
    ],
    live: null,
    github: null,
    impact: "Standardized enterprise onboarding handoffs between Finance and HR with zero lost onboarding files"
  },
  {
    id: 5,
    title: "Task Hub - Enterprise Operational Task Assignment & Tracking",
    category: "powerplatform",
    categoryLabel: "Power Platform",
    tagline: "Operational state machine streamlining task delegation & tracking between HR and Administration",
    description: "A centralized operational task hub allowing team leads to assign, monitor, and verify business tasks across departments through an automated state machine.",
    fullDescription: "Operational requests between HR and Administration frequently suffered from lost email threads and unclear accountability. I built Task Hub as a centralized operational coordination app. Users and department heads can create and delegate tasks with deadlines, priority weights, and required deliverables. The app guides each task through a state machine (such as Initiation → HR Assignment → Administrative Execution & Verification → Completion). Team members get a focused view of what they owe, while leadership has bird's-eye visibility into team bandwidth, overdue milestones, and operational throughput.",
    features: [
      "Centralized task assignment interface tailored for cross-departmental operations",
      "State machine progression tracking tasks through each operational milestone (HR to Admin)",
      "Real-time operational dashboard highlighting priority queues, pending verifications, and deadlines",
      "Automatic status alerts and reminders triggered when tasks approach or exceed SLAs",
      "Historical audit logs preserving task revisions, notes, and completion sign-offs"
    ],
    technologies: ["Power Apps (Canvas)", "Power Automate", "SharePoint Online", "Teams Integration", "State Machine Workflow"],
    image: taskDash,
    images: [
      taskDash,
      taskMain,
      taskSteps
    ],
    live: null,
    github: null,
    impact: "Provided total operational visibility between HR and Admin teams, cutting task resolution delays significantly"
  },

  // ==========================================
  // TELEGRAM MINI APPS & BOTS
  // ==========================================
  {
    id: 6,
    title: "Telegram Cross-Border Package Delivery Mini App",
    category: "telegram-bots",
    categoryLabel: "Telegram Mini App",
    tagline: "P2P peer delivery platform connecting senders, international travelers & importers with 3,000+ community members",
    description: "A full-featured Telegram Mini App that connects senders who need packages delivered with international travelers who have spare luggage capacity, backed by a 3,000+ member Telegram community.",
    fullDescription: "Cross-border parcel delivery can be expensive and slow through traditional carriers. I built this Telegram Mini App to create a peer-to-peer delivery network. When travelers journey from country to country, they can list their upcoming travel dates and available luggage space. Senders and commercial importers post package delivery requests with photos, dimensions, and compensation. The Mini App provides an intuitive mobile interface directly within Telegram to match routes, negotiate terms, coordinate handoffs, and track package delivery statuses. The platform is actively supported by a dedicated Telegram channel and community group of more than 3,000 users, and includes an administrative console to moderate listings and resolve user queries.",
    features: [
      "Sleek mobile-first Telegram Mini App running seamlessly inside the Telegram client",
      "Connects three key stakeholders: package senders, international travelers, and commercial importers",
      "Backed by an active Telegram channel and group with over 3,000 engaged users",
      "Comprehensive package details view with weight, photos, origin/destination countries, and delivery fees",
      "Admin moderation console to review listings, verify active travelers, and maintain trust",
      "Interactive channel broadcasts pushing new delivery opportunities directly to subscribers"
    ],
    technologies: ["Telegram WebApp API", "Telegram Bot API", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    image: deliMain,
    images: [
      deliMain,
      deliDetail,
      deliUser,
      deliAdmin,
      deliChannel
    ],
    live: null,
    github: null,
    impact: "Built a functional P2P cross-border logistics marketplace serving a community of 3,000+ Telegram users"
  },
  {
    id: 7,
    title: "Telegram Notebook & Schedule Manager Mini App",
    category: "telegram-bots",
    categoryLabel: "Telegram Mini App",
    tagline: "All-in-one personal productivity Mini App for scheduling events, storing links, files, notes & automated reminders",
    description: "A fast, integrated Telegram Mini App designed to store critical event schedules, save categorized web links with notes, upload files, and send automated push reminders.",
    fullDescription: "Built to eliminate the friction of switching between multiple note and calendar apps, this Telegram Mini App provides an all-in-one personal productivity hub right where users already spend their time. Users can schedule upcoming meetings and deadlines, save important web links alongside custom context notes, upload reference documents or photos, and take quick scratchpad notes. The app features an automated background reminder engine: whenever a user sets a reminder date and time, the backend scheduler dispatches a prompt push alert directly through the Telegram bot at the exact moment requested.",
    features: [
      "Intuitive Telegram Mini App interface with responsive touch navigation",
      "Event and milestone scheduler with calendar overview and urgency flags",
      "Link repository allowing users to save URLs with title, description, and searchable tags",
      "Cloud file and attachment upload support for quick document retrieval",
      "Automated reminder engine delivering scheduled push notifications directly to Telegram chats",
      "Lightweight database storage keeping personal notes and bookmarks synced in real time"
    ],
    technologies: ["Telegram WebApp API", "Telegram Bot API", "Node.js", "MongoDB", "Express.js", "Scheduled Cloud Triggers"],
    image: noteMain,
    images: [
      noteMain,
      noteDash
    ],
    live: null,
    github: null,
    impact: "Consolidated scheduling, bookmarking, and note-taking into a single Telegram hub with automated reminder alerts"
  },

  // ==========================================
  // FULL STACK PROJECTS
  // ==========================================
  {
    id: 8,
    title: "WKU Dormitory Management System",
    category: "fullstack",
    categoryLabel: "Full Stack",
    tagline: "Comprehensive Residence Hall Management, Room Allocation & Student Portal",
    description: "A full-scale dormitory management system for university residential halls built with MERN stack. Features room allocation, maintenance requests, and admin dashboard.",
    fullDescription: "A full-scale university residential management platform developed using the MERN stack (MongoDB, Express, React, Node.js). It replaced manual administrative processes with automated room allocation algorithms, digital student check-in/out workflows, and real-time maintenance dispatching across campus residence halls.",
    features: [
      "Automated room assignment matching student preferences and room availability",
      "Maintenance ticketing module with priority tags, status updates, and photo uploads",
      "Secure JWT-based authentication with role-based routing (Student, RA, Administrator)",
      "Administrative analytics overview detailing occupancy rates, complaints, and facility statuses",
      "RESTful API backend with robust error handling and MongoDB Mongoose schemas"
    ],
    technologies: ["React", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
    image: dbms,
    images: [
      dbms,
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop&q=80"
    ],
    github: "https://github.com/xulkif/DBMS",
    live: "https://dbms-wku.onrender.com/",
    impact: "Streamlined residential hall operations and maintenance request turnaround"
  },
  {
    id: 9,
    title: "Full-Stack E-Commerce Platform",
    category: "fullstack",
    categoryLabel: "Full Stack",
    tagline: "Modern Online Retail Platform with Product Filtering & Stripe Checkout",
    description: "A responsive full-stack e-commerce web platform built with React, Node.js, and MongoDB. Features secure payment integration, product filtering, and cart state.",
    fullDescription: "A responsive online shopping platform featuring an intuitive user interface, dynamic search and filtering, user account management, persistent shopping carts, and secure checkout processing with Stripe. Includes an administrative dashboard to manage products, pricing, and view transaction history.",
    features: [
      "Dynamic product filtering by category, price range, and search keyword",
      "Persistent user shopping cart and wishlist with MongoDB synchronization",
      "Secure credit card processing integration with Stripe API and webhook confirmation",
      "Protected user authentication and administrative dashboard for product CRUD",
      "Fully responsive design optimized for mobile, tablet, and desktop viewports"
    ],
    technologies: ["React", "Node.js", "MongoDB", "Express.js", "Stripe"],
    image: ecommerce,
    images: [
      ecommerce,
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80"
    ],
    github: "https://github.com/xulkif/E-commerce",
    live: "https://xulkif-e-commerce-h46f.onrender.com",
    impact: "End-to-end shopping experience with frictionless checkout and real-time cart state"
  },
  {
    id: 10,
    title: "Doctor Appointment & Healthcare Portal",
    category: "fullstack",
    categoryLabel: "Full Stack",
    tagline: "Patient Consultation Scheduling, Specialist Directory & Medical Bookings",
    description: "A doctor's appointment booking platform to discuss health, receive diagnoses, schedule consultations, and manage practitioner appointments seamlessly.",
    fullDescription: "A digital healthcare portal created to streamline patient-to-practitioner appointment booking. Patients can browse specialized medical departments, select available time slots with verified doctors, view booking confirmations, and receive automated appointment reminders.",
    features: [
      "Specialist doctor directory categorized by medical discipline and department",
      "Real-time calendar slot availability checking to prevent double-booking",
      "Patient booking history with status tracking and appointment cancellation options",
      "Doctor administrative view to oversee daily appointments and patient consultations",
      "Clean, user-friendly interface designed for accessible healthcare navigation"
    ],
    technologies: ["React", "JavaScript", "PHP", "MySQL", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=80"
    ],
    github: "https://github.com/niceman1234man/Doctor_Appointment",
    live: "https://github.com/niceman1234man/Doctor_Appointment",
    impact: "Simplified patient appointment scheduling with real-time calendar slot reservation"
  }
];
