"use client";

export interface BookCallSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  service: string;
  source: string;
  submittedAt: string;
  status: "New" | "Contacted" | "Scheduled" | "Archived";
}

const STORAGE_KEY = "whitesea_crm_submissions";

const INITIAL_MOCK_SUBMISSIONS: BookCallSubmission[] = [
  {
    id: "sub_101",
    fullName: "Eleanor Vance",
    email: "eleanor@vance-logistics.com",
    phone: "+1 (415) 890-2134",
    businessName: "Vance Global Freight",
    service: "AI & Workflow Automation",
    source: "LinkedIn",
    submittedAt: "2026-10-10 17:45",
    status: "New",
  },
  {
    id: "sub_102",
    fullName: "Marcus Sterling",
    email: "marcus@sterlinghealth.io",
    phone: "+1 (212) 555-0198",
    businessName: "Sterling Health Tech",
    service: "Web Application Development",
    source: "Google Search",
    submittedAt: "2026-10-10 16:20",
    status: "Contacted",
  },
  {
    id: "sub_103",
    fullName: "Sophia Rodriguez",
    email: "sophia@aurastudio.fit",
    phone: "+1 (305) 442-9901",
    businessName: "AuraStudio Wellness",
    service: "Mobile App Engineering (iOS & Android)",
    source: "Instagram",
    submittedAt: "2026-10-09 19:15",
    status: "Scheduled",
  },
  {
    id: "sub_104",
    fullName: "David Chen",
    email: "dchen@apexadvisory.co",
    phone: "+1 (206) 771-4309",
    businessName: "Apex Commercial Advisory",
    service: "Custom SaaS & Cloud Infrastructure",
    source: "Friend / Referral",
    submittedAt: "2026-10-08 14:10",
    status: "Contacted",
  },
];

export function getSubmissions(): BookCallSubmission[] {
  if (typeof window === "undefined") return INITIAL_MOCK_SUBMISSIONS;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_SUBMISSIONS));
      return INITIAL_MOCK_SUBMISSIONS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_MOCK_SUBMISSIONS;
  }
}

export function addSubmission(
  data: Omit<BookCallSubmission, "id" | "submittedAt" | "status">
): BookCallSubmission {
  const current = getSubmissions();
  const now = new Date();
  const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(
    2,
    "0"
  )}:${String(now.getMinutes()).padStart(2, "0")}`;

  const newSub: BookCallSubmission = {
    id: `sub_${Date.now().toString().slice(-6)}`,
    ...data,
    submittedAt: formattedDate,
    status: "New",
  };

  const updated = [newSub, ...current];
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return newSub;
}

export function updateSubmissionStatus(
  id: string,
  status: BookCallSubmission["status"]
): BookCallSubmission[] {
  const current = getSubmissions();
  const updated = current.map((sub) => (sub.id === id ? { ...sub, status } : sub));
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return updated;
}

export function deleteSubmission(id: string): BookCallSubmission[] {
  const current = getSubmissions();
  const updated = current.filter((sub) => sub.id !== id);
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
  return updated;
}

export function exportSubmissionsCSV(submissions: BookCallSubmission[]): void {
  if (typeof window === "undefined") return;

  const headers = ["ID", "Full Name", "Email", "Phone", "Business Name", "Service", "Source", "Date Submitted", "Status"];
  const rows = submissions.map((sub) => [
    sub.id,
    `"${sub.fullName}"`,
    `"${sub.email}"`,
    `"${sub.phone}"`,
    `"${sub.businessName}"`,
    `"${sub.service}"`,
    `"${sub.source}"`,
    `"${sub.submittedAt}"`,
    `"${sub.status}"`,
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `WhiteSea_CRM_Submissions_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
