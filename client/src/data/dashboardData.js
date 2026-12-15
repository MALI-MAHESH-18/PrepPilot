import {
  BarChart3,
  Briefcase,
  CheckCircle2,
  Code2,
  LayoutDashboard,
  MessageSquare,
  TrendingUp,
  User,
} from "lucide-react";

/**
 * Frontend-only mock/demo data for the Phase 4 Student Dashboard.
 * No database, authentication, or backend persistence is connected.
 */

export const DEMO_STUDENT_PROFILE = {
  name: "Demo Student",
  initials: "DS",
  email: "student@example.edu",
  cohort: "Engineering Placement Cohort (Demo)",
  targetRole: "Software Engineer / Full-Stack",
  graduationYear: "2027 (Sample)",
};

export const DASHBOARD_NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    title: "Student Overview",
    subtitle: "Placement readiness snapshot using frontend demo data",
  },
  {
    id: "dsa",
    label: "DSA Tracker",
    icon: Code2,
    title: "DSA & CS Tracker",
    subtitle: "Topic-wise coding progress and sample practice queue",
  },
  {
    id: "applications",
    label: "Applications",
    icon: Briefcase,
    title: "Applications Pipeline",
    subtitle: "Track sample campus drives and interview stages",
  },
  {
    id: "interviews",
    label: "Interview Prep",
    icon: MessageSquare,
    title: "Interview Preparation",
    subtitle: "Mock interview schedule and reflection checklist (demo)",
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    title: "Preparation Analytics",
    subtitle: "Weekly consistency and readiness insights (demo)",
  },
  {
    id: "profile",
    label: "Profile",
    icon: User,
    title: "Student Profile",
    subtitle: "Generic demo student details and placement preferences",
  },
];

export const DEMO_NOTIFICATIONS = [
  {
    id: "notif-1",
    title: "Sample OA Reminder",
    detail: "VertexPay Online Assessment scheduled for Dec 18 (Demo).",
    time: "2h ago",
  },
  {
    id: "notif-2",
    title: "DSA Streak Milestone",
    detail: "You completed 5 Graphs problems this week (Mock Data).",
    time: "1d ago",
  },
  {
    id: "notif-3",
    title: "Resume Checklist",
    detail: "Add quantified impact metrics to 2 project bullets (Demo).",
    time: "3d ago",
  },
];

export const DASHBOARD_KPIS = [
  {
    id: "total-applications",
    label: "Total Applications",
    value: "14",
    delta: "+3 this week (demo)",
    icon: Briefcase,
    accentClass: "text-indigo-400",
    badgeClass: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
  },
  {
    id: "dsa-solved",
    label: "DSA Problems Solved",
    value: "148 / 200",
    delta: "74% target (demo)",
    icon: Code2,
    accentClass: "text-violet-400",
    badgeClass: "border-violet-500/30 bg-violet-500/10 text-violet-300",
    progress: 74,
  },
  {
    id: "interviews",
    label: "Interviews",
    value: "4",
    delta: "2 upcoming (demo)",
    icon: MessageSquare,
    accentClass: "text-emerald-400",
    badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
  {
    id: "prep-progress",
    label: "Preparation Progress",
    value: "82%",
    delta: "+6% trend (demo)",
    icon: TrendingUp,
    accentClass: "text-indigo-300",
    badgeClass: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
    progress: 82,
  },
];

export const RECENT_APPLICATIONS = [
  {
    id: "app-1",
    company: "VertexPay Systems",
    role: "SDE Intern",
    date: "Dec 14, 2026",
    stage: "Online Assessment",
    status: "OA Scheduled",
  },
  {
    id: "app-2",
    company: "CloudGrid Labs",
    role: "Full-Stack Developer",
    date: "Dec 12, 2026",
    stage: "Technical Round 1",
    status: "Interviewing",
  },
  {
    id: "app-3",
    company: "Northstar Analytics",
    role: "Software Engineer",
    date: "Dec 09, 2026",
    stage: "Resume Shortlist",
    status: "Shortlisted",
  },
  {
    id: "app-4",
    company: "BeaconStack",
    role: "Backend Trainee",
    date: "Dec 06, 2026",
    stage: "Application Sent",
    status: "Applied",
  },
  {
    id: "app-5",
    company: "PulseMetric Tech",
    role: "Product Engineering Intern",
    date: "Dec 02, 2026",
    stage: "Final HR Discussion",
    status: "Interviewing",
  },
];

export const DSA_TOPIC_PROGRESS = [
  {
    id: "arrays-hashing",
    topic: "Arrays, Hashing & Two Pointers",
    solved: 36,
    total: 40,
    percent: 90,
  },
  {
    id: "trees-graphs",
    topic: "Trees, Tries & Graph Traversal",
    solved: 29,
    total: 38,
    percent: 76,
  },
  {
    id: "sliding-window",
    topic: "Binary Search & Sliding Window",
    solved: 28,
    total: 34,
    percent: 82,
  },
  {
    id: "dynamic-programming",
    topic: "Dynamic Programming Patterns",
    solved: 21,
    total: 36,
    percent: 58,
  },
  {
    id: "core-cs-sql",
    topic: "SQL, DBMS & Core CS Queries",
    solved: 34,
    total: 52,
    percent: 65,
  },
];

export const DSA_SAMPLE_PROBLEMS = [
  {
    id: "prob-1",
    title: "Course Schedule II",
    topic: "Graphs • Topological Sort",
    difficulty: "Medium",
    status: "Solved",
  },
  {
    id: "prob-2",
    title: "LRU Cache",
    topic: "Design • HashMap + DLL",
    difficulty: "Medium",
    status: "Solved",
  },
  {
    id: "prob-3",
    title: "Longest Increasing Subsequence",
    topic: "Dynamic Programming",
    difficulty: "Medium",
    status: "In Review",
  },
  {
    id: "prob-4",
    title: "Word Ladder",
    topic: "Graphs • BFS",
    difficulty: "Hard",
    status: "Pending",
  },
];

export const UPCOMING_TASKS = [
  {
    id: "task-1",
    title: "Complete 4 Graph BFS/DFS revision problems",
    due: "Today • 6:00 PM",
    category: "DSA",
    completed: false,
  },
  {
    id: "task-2",
    title: "Review VertexPay sample OA practice set",
    due: "Tomorrow • 4:00 PM",
    category: "Assessment",
    completed: false,
  },
  {
    id: "task-3",
    title: "Update Resume v3 project latency metrics",
    due: "Dec 18",
    category: "Resume",
    completed: true,
  },
  {
    id: "task-4",
    title: "Revise DBMS normalization & indexing notes",
    due: "Dec 20",
    category: "Core CS",
    completed: false,
  },
];

export const RECENT_ACTIVITY = [
  {
    id: "act-1",
    title: "Solved 3 Medium Graph problems",
    meta: "DSA Tracker • Sample Log",
    time: "2 hours ago",
    icon: CheckCircle2,
  },
  {
    id: "act-2",
    title: "Moved CloudGrid Labs to Technical Round 1",
    meta: "Applications • Sample Log",
    time: "Yesterday",
    icon: Briefcase,
  },
  {
    id: "act-3",
    title: "Logged Mock Behavioral Session #4",
    meta: "Interview Prep • Sample Log",
    time: "2 days ago",
    icon: MessageSquare,
  },
];

export const INTERVIEW_PREP_ITEMS = [
  {
    id: "int-1",
    title: "CloudGrid Labs — Technical Round 1 Prep",
    focus: "React state flow, REST APIs, and array/tree live coding",
    date: "Dec 17 • 11:00 AM (Sample)",
    readiness: "Ready",
  },
  {
    id: "int-2",
    title: "PulseMetric Tech — HR & Behavioral Round",
    focus: "STAR stories for teamwork, conflict resolution, and project ownership",
    date: "Dec 21 • 3:00 PM (Sample)",
    readiness: "In Progress",
  },
  {
    id: "int-3",
    title: "System Design Fundamentals Checklist",
    focus: "Caching, database indexing, pagination, and rate limiting basics",
    date: "Self-paced module (Demo)",
    readiness: "Scheduled",
  },
];

export const WEEKLY_STUDY_HOURS = [
  { day: "Mon", hours: 2.5, percent: 55 },
  { day: "Tue", hours: 3.5, percent: 78 },
  { day: "Wed", hours: 2.0, percent: 45 },
  { day: "Thu", hours: 4.0, percent: 88 },
  { day: "Fri", hours: 3.0, percent: 67 },
  { day: "Sat", hours: 4.5, percent: 100 },
  { day: "Sun", hours: 2.5, percent: 55 },
];
