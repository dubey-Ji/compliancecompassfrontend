import axiosInstance from "../config/axiosInstance";

/**
 * Get the current project ID from localStorage or return null
 */
export const getCurrentProjectId = () => {
  return localStorage.getItem("currentProjectId");
};

/**
 * Set the current project ID in localStorage
 */
export const setCurrentProjectId = (projectId) => {
  localStorage.setItem("currentProjectId", projectId);
};

/**
 * Fetch controls for a project with optional filters
 */
export const fetchControls = async (projectId, filters = {}) => {
  // If no projectId provided, try to get from localStorage
  let currentProjectId = projectId || getCurrentProjectId();

  if (!currentProjectId) {
    throw new Error("Project ID is required. Please select a project first.");
  }

  const queryParams = new URLSearchParams();

  if (filters.status && filters.status !== "All" && filters.status !== null) {
    queryParams.append(
      "status",
      filters.status.toLowerCase().replace(" ", "_")
    );
  }
  if (
    filters.category &&
    filters.category !== "All" &&
    filters.category !== null
  ) {
    queryParams.append("category", filters.category);
  }
  if (
    filters.severity &&
    filters.severity !== "All" &&
    filters.severity !== null
  ) {
    queryParams.append("severity", filters.severity);
  }
  if (filters.automatable !== undefined && filters.automatable !== null) {
    queryParams.append("automatable", filters.automatable);
  }
  if (filters.search) {
    queryParams.append("search", filters.search);
  }
  if (filters.page) {
    queryParams.append("page", filters.page);
  }
  if (filters.pageSize) {
    queryParams.append("pageSize", filters.pageSize);
  }

  const response = await axiosInstance.get(
    `/projects/${currentProjectId}/controls?${queryParams.toString()}`
  );

  // Store project ID if not already stored
  if (response.data?.data?.project?.id) {
    setCurrentProjectId(response.data.data.project.id);
  }

  return response.data;
};

/**
 * Fetch controls stats for a project
 */
export const fetchControlsStats = async (projectId) => {
  let currentProjectId = projectId || getCurrentProjectId();

  if (!currentProjectId) {
    throw new Error("Project ID is required. Please select a project first.");
  }

  const response = await axiosInstance.get(
    `/projects/${currentProjectId}/controls/stats`
  );

  return response.data;
};

/**
 * Fetch a single control by ID
 */
export const fetchControl = async (projectId, controlId) => {
  // First, fetch all controls and find the one we need
  // In a real app, you might have a dedicated endpoint for a single control
  const response = await fetchControls(projectId, { search: controlId });

  if (response?.data?.controls) {
    const control = response.data.controls.find((c) => c.id === controlId);
    return control || null;
  }

  return null;
};

/**
 * Transform backend control data to frontend format
 */
export const transformControl = (backendControl) => {
  // Map backend status format (snake_case) to frontend format (Title Case)
  const statusMap = {
    passed: "Passed",
    failed: "Failed",
    in_progress: "In Progress",
    not_started: "Not Started",
  };

  // Map backend automation format to frontend format
  const automationMap = {
    Full: "Full",
    Partial: "Partial",
    Manual: "Manual",
  };

  // Format last checked date
  const formatLastChecked = (dateString) => {
    if (!dateString) return "Not yet initiated";

    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now - date;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 60) {
        return `${diffMins} ${diffMins === 1 ? "minute" : "minutes"} ago`;
      } else if (diffHours < 24) {
        return `${diffHours} ${diffHours === 1 ? "hour" : "hours"} ago`;
      } else if (diffDays < 7) {
        return `${diffDays} ${diffDays === 1 ? "day" : "days"} ago`;
      } else {
        return date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        });
      }
    } catch (e) {
      return dateString;
    }
  };

  // Transform evidence items
  const transformEvidence = (evidence) => {
    if (!evidence || !Array.isArray(evidence)) return [];

    return evidence.map((item, index) => ({
      id: item.id || index + 1,
      type: item.type || "file",
      name: item.name || item.reference || "Untitled",
      addedBy: item.addedBy || item.added_by || "System",
      date:
        item.date ||
        item.created_at ||
        new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
    }));
  };

  // Transform automation integrations
  const transformAutomationIntegrations = (integrations) => {
    if (!integrations || !Array.isArray(integrations)) return [];

    return integrations.map((integration) => ({
      name: integration.name || integration.integration_key || "Unknown",
      status: integration.status || "Disconnected",
      detail: integration.detail || integration.description || "",
    }));
  };

  // Get status picker options based on current status
  const getStatusPicker = (currentStatus) => {
    const allStatuses = ["Passed", "Failed", "In Progress", "Not Started"];
    return allStatuses;
  };

  // Transform guidance if available
  const transformGuidance = (guidance) => {
    if (!guidance) {
      return {
        goodExamples: [],
        badExamples: [],
        downloads: [],
      };
    }

    if (typeof guidance === "string") {
      try {
        guidance = JSON.parse(guidance);
      } catch (e) {
        return {
          goodExamples: [],
          badExamples: [],
          downloads: [],
        };
      }
    }

    return {
      goodExamples: guidance.goodExamples || guidance.good_examples || [],
      badExamples: guidance.badExamples || guidance.bad_examples || [],
      downloads: guidance.downloads || [],
    };
  };

  return {
    id: backendControl.id || backendControl.control_key,
    title: backendControl.title,
    category: backendControl.category,
    severity: backendControl.severity,
    status:
      statusMap[backendControl.status] ||
      backendControl.status ||
      "Not Started",
    automation:
      automationMap[backendControl.automation] ||
      backendControl.automation ||
      "Manual",
    automatable: backendControl.automatable || false,
    hasEvidence:
      backendControl.hasEvidence || backendControl.has_evidence || false,
    evidenceCount:
      backendControl.evidenceCount || backendControl.evidence_count || 0,
    description: backendControl.description || "",
    whyItMatters:
      backendControl.whyItMatters || backendControl.why_it_matters || "",
    relevantSystems:
      backendControl.relevantSystems || backendControl.relevant_systems || [],
    integrationCallout:
      backendControl.integrationCallout ||
      backendControl.integration_callout ||
      null,
    statusPicker: getStatusPicker(backendControl.status),
    machineVerdict:
      backendControl.machine_verdict?.toUpperCase() ||
      backendControl.machineVerdict?.toUpperCase() ||
      "NO RUN",
    machineVerdictTone:
      backendControl.machineVerdictTone ||
      backendControl.machine_verdict_tone ||
      "text-slate-600 bg-slate-100 border border-slate-200",
    lastChecked: formatLastChecked(
      backendControl.lastCheckedAt || backendControl.last_checked_at
    ),
    automationStatus:
      backendControl.automationStatus ||
      backendControl.automation_status ||
      "Manual Only",
    automationIntegrations: transformAutomationIntegrations(
      backendControl.automationIntegrations ||
        backendControl.automation_integrations
    ),
    automationResults: {
      ran: backendControl.automationResults?.ran || false,
      verdict: backendControl.automationResults?.verdict || "NO RUN",
      summary: backendControl.automationResults?.summary || null,
      timestamp: backendControl.automationResults?.timestamp || null,
    },
    evidence: transformEvidence(backendControl.evidence),
    guidance: transformGuidance(backendControl.guidance),
  };
};
