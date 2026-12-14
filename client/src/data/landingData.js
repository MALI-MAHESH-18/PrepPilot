import {
  Briefcase,
  Code2,
  FileCheck2,
  LineChart,
  Mic,
  Sparkles,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Preview", href: "#preview" },
  { label: "System Status", href: "#system-status" },
];

export const HERO_HIGHLIGHTS = [
  "Structured DSA & Core CS Roadmaps",
  "Campus Drive & OA Pipeline",
  "Built for College Placement Season",
];

export const FEATURES = [
  {
    id: "dsa-roadmap",
    icon: Code2,
    tag: "Core Prep",
    title: "Structured DSA & CS Roadmaps",
    description:
      "Follow curated pattern-based coding sheets alongside OS, DBMS, CN, and OOP revision checklists without getting lost in scattered tabs.",
  },
  {
    id: "resume-readiness",
    icon: FileCheck2,
    tag: "Applications",
    title: "Resume & ATS Readiness",
    description:
      "Organize project impact metrics, refine role-specific resume versions, and keep verified portfolio links ready for every shortlist deadline.",
  },
  {
    id: "drive-pipeline",
    icon: Briefcase,
    tag: "Tracking",
    title: "Campus Drive Pipeline",
    description:
      "Track every company from pre-placement talk to online assessment, technical rounds, and HR interviews in one unified timeline.",
  },
  {
    id: "mock-interviews",
    icon: Mic,
    tag: "Practice",
    title: "Mock Interview Readiness",
    description:
      "Log mock round feedback, structure behavioral STAR stories, and pinpoint recurring mistakes before real campus interviews begin.",
  },
  {
    id: "readiness-analytics",
    icon: LineChart,
    tag: "Insights",
    title: "Readiness Score & Insights",
    description:
      "See your placement readiness across coding speed, core subjects, and interview consistency so you always know what to prioritize next.",
  },
  {
    id: "career-copilot",
    icon: Sparkles,
    tag: "Command Center",
    title: "Guided Weekly Focus",
    description:
      "Turn overwhelming placement syllabi into focused daily blocks tailored to your upcoming company deadlines and target engineering roles.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Set Your Placement Targets",
    description:
      "Choose your target roles—SDE, Full-Stack, or Data—and map your semester timeline around upcoming campus recruitment drives.",
  },
  {
    step: "02",
    title: "Execute Structured Daily Prep",
    description:
      "Work through high-yield DSA patterns, core CS revision blocks, and resume checkpoints with clear progress visibility.",
  },
  {
    step: "03",
    title: "Convert Drives Into Offers",
    description:
      "Track every OA and interview stage, review round-by-round notes, and walk into placement day confident and organized.",
  },
];

/**
 * Frontend-only demonstration data for the interactive Dashboard Preview section.
 * No database or backend persistence is connected in Phase 2.
 */
export const MOCK_PREVIEW_DATA = {
  tabs: [
    { id: "overview", label: "Overview" },
    { id: "dsa", label: "DSA Tracker" },
    { id: "drives", label: "Drive Pipeline" },
  ],
  overview: {
    kpis: [
      {
        label: "Placement Readiness",
        value: "82%",
        delta: "+6% this week",
        accent: "text-indigo-400",
      },
      {
        label: "DSA Patterns Mastered",
        value: "148 / 200",
        delta: "74% complete",
        accent: "text-violet-400",
      },
      {
        label: "Active Campus Drives",
        value: "5 Drives",
        delta: "2 OAs this week",
        accent: "text-emerald-400",
      },
    ],
    readinessBreakdown: [
      { topic: "Data Structures & Algorithms", percent: 84 },
      { topic: "Core CS (OS, DBMS, CN)", percent: 78 },
      { topic: "Projects & Resume Impact", percent: 90 },
      { topic: "Mock & Behavioral Prep", percent: 72 },
    ],
    upcomingMilestones: [
      {
        title: "Razorpay — Online Assessment",
        meta: "Tomorrow • 7:00 PM • 90 mins",
        badge: "OA Scheduled",
      },
      {
        title: "Graphs & Shortest Path Revision",
        meta: "Daily Block • 6 problems remaining",
        badge: "In Progress",
      },
      {
        title: "Resume v3 — Backend Role Polish",
        meta: "Checklist • Quantify API latency metrics",
        badge: "Due Fri",
      },
    ],
  },
  dsa: {
    topics: [
      { name: "Arrays, Hashing & Two Pointers", solved: "36 / 40", percent: 90 },
      { name: "Trees, Tries & Graph Traversal", solved: "29 / 38", percent: 76 },
      { name: "Dynamic Programming Patterns", solved: "21 / 36", percent: 58 },
      { name: "DBMS Queries & SQL Joins", solved: "26 / 30", percent: 87 },
    ],
    recentProblems: [
      {
        name: "Course Schedule II",
        pattern: "Topological Sort",
        difficulty: "Medium",
        status: "Solved",
      },
      {
        name: "LRU Cache Design",
        pattern: "HashMap + DLL",
        difficulty: "Medium",
        status: "Solved",
      },
      {
        name: "Edit Distance",
        pattern: "2D DP",
        difficulty: "Hard",
        status: "Review",
      },
    ],
  },
  drives: [
    {
      company: "Razorpay",
      role: "SDE Intern / FTE",
      stage: "Online Assessment",
      date: "Dec 16",
      status: "OA Scheduled",
    },
    {
      company: "Atlassian",
      role: "Software Engineer (Campus)",
      stage: "Technical Round 1",
      date: "Dec 19",
      status: "Shortlisted",
    },
    {
      company: "Freshworks",
      role: "Full-Stack Trainee",
      stage: "Resume Screening",
      date: "Dec 22",
      status: "Applied",
    },
    {
      company: "Zoho",
      role: "Member Technical Staff",
      stage: "System & Coding Prep",
      date: "Dec 27",
      status: "Prep Ready",
    },
  ],
};

export const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Workspace Preview", href: "#preview" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "Get Started", href: "#get-started" },
      { label: "System Status", href: "#system-status" },
      { label: "Back to Top", href: "#top" },
    ],
  },
];

