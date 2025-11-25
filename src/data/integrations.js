export const integrationsData = [
  {
    id: "github",
    name: "GitHub",
    logo: "https://logo.clearbit.com/github.com",
    category: "Version Control",
    status: "connected",
    description:
      "Automates change management, pull requests, and branch protection checks.",
    tags: ["Version Control", "Automates 6 Controls"],
    controlsUnlocked: 6,
    impactScore: 95,
    recommended: true,
    automates: ["Branch protection", "PR approvals", "Review workflows"],
    controlsPowered: [
      { id: "CC2.1", name: "Branch Protection" },
      { id: "CC6.2", name: "Change Review" },
      { id: "CC7.4", name: "Commit Signature" },
    ],
    automatedControls: [
      { id: "CC6.2", name: "Branch Protection", result: "pass" },
      { id: "CC9.1", name: "PR Review Enforcement", result: "pass" },
      { id: "CC4.3", name: "Audit Trail", result: "fail" },
    ],
    syncHistory: [
      {
        status: "success",
        message: "Synced successfully",
        timeAgo: "2 hours ago",
        details: "Scanned 34 repos",
      },
      {
        status: "error",
        message: "Sync failed",
        timeAgo: "Yesterday",
        details: "Unauthorized",
      },
      {
        status: "success",
        message: "Synced successfully",
        timeAgo: "2 days ago",
        details: "Scanned 28 repos",
      },
    ],
    dataAccess: {
      reads: ["Repository metadata", "Branch settings", "Protection rules"],
      disclaimer: "We never access source code contents.",
    },
    credentials: {
      oauth: {
        permissions: ["Read:Org", "Read:Repo", "Read:Branch protection"],
      },
      apiKey: {
        fields: ["API Key", "App Secret"],
      },
    },
  },
  {
    id: "aws",
    name: "AWS",
    logo: "https://logo.clearbit.com/aws.amazon.com",
    category: "Infrastructure",
    status: "not_connected",
    description:
      "Infrastructure security posture, IAM monitoring, and evidence snapshots.",
    tags: ["Infrastructure", "Automates 12 Controls"],
    controlsUnlocked: 12,
    impactScore: 92,
    recommended: true,
    pendingValue: true,
    automates: [
      "IAM configuration",
      "CloudTrail monitoring",
      "GuardDuty alerts",
    ],
    controlsPowered: [
      { id: "CC5.2", name: "CloudTrail Logging" },
      { id: "CC5.3", name: "IAM Hardening" },
      { id: "CC8.1", name: "Infrastructure Monitoring" },
    ],
    automatedControls: [
      { id: "CC5.2", name: "Cloud Logging", result: "pending" },
      { id: "CC5.3", name: "IAM MFA Enforcement", result: "pending" },
    ],
    syncHistory: [],
    dataAccess: {
      reads: [
        "IAM Roles & Policies",
        "CloudTrail settings",
        "Config snapshots",
      ],
      disclaimer: "No customer data or resource payloads are accessed.",
    },
    credentials: {
      aws: {
        steps: [
          "Create a dedicated IAM role in AWS.",
          "Attach the ComplianceCompass managed policy.",
          "Paste the generated Role ARN below.",
        ],
      },
    },
  },
  {
    id: "okta",
    name: "Okta",
    logo: "https://logo.clearbit.com/okta.com",
    category: "Identity",
    status: "needs_attention",
    attentionMessage: "Token expires in 3 days",
    description:
      "Identity provider for user access, MFA coverage, and SSO policies.",
    tags: ["Identity", "Automates 5 Controls"],
    controlsUnlocked: 5,
    impactScore: 74,
    automates: ["User lifecycle", "MFA coverage reports"],
    controlsPowered: [
      { id: "CC3.1", name: "Access Reviews" },
      { id: "CC3.3", name: "MFA Enforcement" },
    ],
    automatedControls: [
      { id: "CC3.1", name: "Quarterly Access Review", result: "pass" },
      { id: "CC3.3", name: "MFA Coverage", result: "needs_attention" },
    ],
    syncHistory: [
      {
        status: "success",
        message: "Synced successfully",
        timeAgo: "5 hours ago",
        details: "Pulled 182 users",
      },
      {
        status: "warning",
        message: "Refresh token expiring soon",
        timeAgo: "2 days ago",
        details: "Re-auth recommended",
      },
    ],
    dataAccess: {
      reads: ["User directory metadata", "MFA policy configuration"],
      disclaimer: "We never store user passwords or sensitive secrets.",
    },
  },
  {
    id: "jira",
    name: "Jira",
    logo: "https://logo.clearbit.com/atlassian.com",
    category: "Workflow",
    status: "connected",
    description: "Maps tickets to change management controls automatically.",
    tags: ["Change Management", "Automates 4 Controls"],
    controlsUnlocked: 4,
    impactScore: 70,
    automates: ["Change tickets", "Approval capture"],
    controlsPowered: [
      { id: "CC6.3", name: "Ticket Approvals" },
      { id: "CC6.4", name: "Change Logs" },
    ],
    automatedControls: [
      { id: "CC6.3", name: "Change Ticket Linkage", result: "pass" },
    ],
    syncHistory: [
      {
        status: "success",
        message: "Synced successfully",
        timeAgo: "4 hours ago",
        details: "Processed 18 tickets",
      },
    ],
  },
  {
    id: "datadog",
    name: "Datadog",
    logo: "https://logo.clearbit.com/datadoghq.com",
    category: "Monitoring",
    status: "error",
    description: "Streaming observability data for control alerts.",
    tags: ["Monitoring", "Automates 3 Controls"],
    controlsUnlocked: 3,
    impactScore: 65,
    automates: ["Alert coverage", "Incident response"],
    controlsPowered: [{ id: "CC5.5", name: "Alerting" }],
    automatedControls: [{ id: "CC5.5", name: "Alert Routing", result: "fail" }],
    syncHistory: [
      {
        status: "error",
        message: "Sync failed",
        timeAgo: "3 hours ago",
        details: "Token revoked",
      },
      {
        status: "success",
        message: "Synced successfully",
        timeAgo: "2 days ago",
        details: "Monitored 56 alerts",
      },
    ],
  },
  {
    id: "slack",
    name: "Slack",
    logo: "https://logo.clearbit.com/slack.com",
    category: "Collaboration",
    status: "not_connected",
    description:
      "Pushes automated evidence and alert notifications to channels.",
    tags: ["Communication", "Automates 2 Controls"],
    controlsUnlocked: 2,
    impactScore: 50,
    automates: ["Change approvals", "Incident communication"],
    controlsPowered: [{ id: "CC7.2", name: "Incident Comms" }],
    automatedControls: [],
    syncHistory: [],
  },
];

export const integrationMetrics = {
  controlsUnlocked: 22,
  systemsActive: "1 / 6",
  pendingValue: 2,
};

export const integrationFilters = {
  status: ["Connected", "Error", "Needs Attention", "Not Connected"],
  categories: [
    "Infrastructure",
    "Identity",
    "Version Control",
    "Workflow",
    "Monitoring",
    "Collaboration",
  ],
  sortOptions: [
    { value: "impact", label: "Most Impactful" },
    { value: "alpha", label: "Alphabetical" },
  ],
};
