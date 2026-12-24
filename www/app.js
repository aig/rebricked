(() => {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const resultsEl = $("#results");
  const searchEl = $("#search");
  // Chips row was removed from the DOM; fall back to a detached element so the
  // (now inert) chip queries elsewhere stay harmless instead of throwing on null.
  const chipsEl = $("#chips") || document.createElement("div");
  const toastEl = $("#toast");

  // GoatCounter custom events: the name becomes the event path, the data its title. No-op if
  // the analytics script is blocked, absent, or not yet loaded - tracking must never affect
  // the app, so every call is guarded.
  function track(name, data) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: data ? JSON.stringify(data) : name, event: true }); } catch (e) {}
  }

  let DATA = [];
  let activeCategory = null;
  let activeSection = null; // {label, ids} when a rail section is selected
  // Multi-select status filter, keyed on the badge a card shows (see bucketOf), not on
  // kindOf. "All" is derived: it's active exactly when all three buckets are selected.
  // Click semantics (legend-style): from the all-on default a click ISOLATES that bucket
  // (one click = filter to just it); clicking the only active bucket restores all three;
  // any other click toggles the bucket, so multi-select is still reachable.
  const KIND_KEYS = ["current", "deprecation", "renamed"];
  let activeKinds = new Set(KIND_KEYS);
  const allKindsSelected = () => KIND_KEYS.every((k) => activeKinds.has(k));
  const filterOn = (key) => (key === "all" ? allKindsSelected() : activeKinds.has(key));
  const resetKinds = () => { activeKinds = new Set(KIND_KEYS); };
  let activeYear = null;    // "2025" etc. when a timeline bar is selected
  let tlView = "year";      // which lens the Home chart shows: "year" (changes over time) or "stage" (current release maturity)
  let focusId = null;       // a deep-linked entry (#id / ?id=): sets its crawlable meta and gets scrolled to
  let lastRouletteId = null; // last randomizer winner, to avoid picking it twice running

  // Rotated on each empty render so the deadpan doesn't get stale.
  const EMPTY_LINES = [
    "Either it was never renamed,<br>or it was renamed to something you haven't heard yet.",
    "Nothing here. Check back after the next summit keynote.",
    "No matches. It may have been renamed to a synonym of the word you typed.",
    "Zero results - which, for Databricks, is statistically surprising.",
    "Couldn't find it. Try the old name. Or the older name. Or the oldest name.",
  ];
  let emptyIdx = 0;

  // Inline SVGs for the card action toolbar. Stroke-based to match the app's icon
  // set; LinkedIn is its filled brand glyph (like the GitHub mark in the footer).
  const ICON = {
    link:
      '<svg viewBox="0 0 24 24" width="15" height="15" class="ic" aria-hidden="true">' +
      '<path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 1 0-7.07-7.07l-1.72 1.71" />' +
      '<path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 1 0 7.07 7.07l1.71-1.71" /></svg>',
    source:
      '<svg viewBox="0 0 24 24" width="15" height="15" class="ic" aria-hidden="true">' +
      '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />' +
      '<path d="M15 3h6v6" /><path d="M10 14 21 3" /></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" width="15" height="15" class="gh-icon" aria-hidden="true">' +
      '<path fill="currentColor" stroke="none" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57zM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0z" /></svg>',
  };

  // The status filter (top of results). Orthogonal to section/category/search.
  // Keys match the buckets bucketOf() returns and the badges the cards show.
  const FILTERS = [
    { key: "current", label: "Latest", hint: "In use now - new, preview and current names. Click to show only these" },
    { key: "deprecation", label: "Legacy", hint: "Deprecated or retired. Click to show only these" },
    { key: "renamed", label: "Renamed", hint: "Superseded former names. Click to show only these" },
  ];

  // Status sort order within a year, and the order the filter buttons render in:
  // Active first, then Legacy, then Renamed. Keys match bucketOf().
  const BUCKET_ORDER = { current: 0, deprecation: 1, renamed: 2 };

  // ---- sidebar config: mirrors the Databricks console rail ----
  // Every item is clickable. `ids` lists the entries that changed under that section - each id
  // is a kb/databricks/<id>.yaml file; those items get a dot. Sections with no renames show an
  // empty state.
  // Home clears the filter and shows everything.
  const NAV = [
    { label: "", items: [
      { label: "Home", icon: "home", home: true },
      // The one rail item that leaves the app: guides are static pages under /learn/, not
      // entries, so this navigates instead of filtering. `href` items render as anchors.
      { label: "Learn", icon: "learn", href: "/learn/" },
      { label: "Workspace", icon: "workspace", ids: ["git-folders", "git-folder-serverless", "shared-serverless", "databricks-repos", "legacy-git-integration", "legacy-databricks-cli", "databricks-cli", "scope-modifiers", "compromised-credential-protection", "notification-recipient-controls", "serverless-workspaces", "custom-url", "databricks-free-edition", "databricks-community-edition", "personal-access-tokens", "databricks-managed-passwords", "oauth-token-federation", "legacy-databricks-connect", "databricks-connect", "ssh-tunnel", "databricks-ide-extension", "databricks-extension-for-visual-studio-code", "databricks-hosted-rstudio-server", "bamboolib", "mission-critical", "genie-migrate", "agentic-code-converter", "lakebridge-agentic-converter", "spaces", "enhanced-security-monitoring", "compliance-security-profile", "enhanced-security-and-compliance", "databricks-terraform-provider", "databricks-sdk-for-python", "databricks-sdk-for-go", "databricks-cloud", "databricks", "databricks-unified-analytics-platform", "databricks-unified-data-analytics-platform", "databricks-lakehouse-platform", "databricks-data-intelligence-platform", "databricks-data-ai-platform", "databricks-projects", "sparkr", "library-utility"] },
      { label: "Recents", icon: "recents" },
      { label: "Catalog", icon: "catalog", ids: ["catalog-explorer", "data-explorer", "unity-catalog", "unity-catalog-volumes", "files-api-3-0", "secrets-in-unity-catalog", "external-secrets-in-unity-catalog", "flows-in-unity-catalog", "dbfs-mounts", "lakehouse-federation", "opensharing", "opensharing-global-distribution", "delta-sharing", "secureconnect", "delta-lake", "databricks-delta", "transactions", "variant", "liquid-clustering", "optimize-extended", "change-data-feed", "legacy-change-data-feed", "automatic-change-data-feed", "hive-metastore", "attribute-based-access-control", "role-based-access-control", "governance-hub", "data-profiling", "lakehouse-monitoring", "anomaly-detection", "unity-catalog-managed-iceberg-tables", "managed-iceberg-materialized-views", "databricks-clean-rooms", "governed-tags", "tag-policies", "tag-automations", "system-tables", "table-metrics-history-system-table", "credential-passthrough", "hive-metastore-table-access-control", "external-lineage", "bring-your-own-lineage", "data-classification", "identity-attributes", "unity-catalog-skills", "unity-gateway-skills", "auto-optimize", "billable-usage-log-delivery", "disable-legacy-features", "predictive-optimization", "search-optimization", "full-text-search-indexes", "deletion-vectors", "efficient-column-updates", "serverless-usage-policies", "serverless-budget-policies", "budget-policies", "budgets", "lakewatch", "lakewatch-investigations", "lakewatch-explorations", "event-recovery-queue", "lineage-in-unity-catalog", "impact-analysis", "ai-generated-comments", "unity-catalog-wikis"] },
      { label: "Jobs & Pipelines", icon: "jobs", ids: ["lakeflow-pipelines", "lakeflow-spark-declarative-pipelines", "lakeflow-declarative-pipelines", "delta-live-tables", "lakeflow-jobs", "workflows", "declarative-automation-bundles", "databricks-asset-bundles", "dbx", "lakeflow-pipelines-editor", "multi-file-editor", "standalone-pipelines", "jobs-api-2-2", "job-completion-triggers", "ai-function-tasks-for-jobs", "flows-in-unity-catalog", "genie-zeroops", "real-time-mode", "databricks-jobs", "apply-changes", "auto-cdc"] },
      { label: "Compute", icon: "compute", ids: ["databricks-sandbox", "lakebase", "lakebase-autoscaling", "lakebase-provisioned", "lake-transactional-analytical-processing", "register-lakebase-in-unity-catalog", "synced-tables", "ltap-direct-writes", "lakebase-change-data-feed", "lakebase-streaming-sink", "lakebase-migrations", "lakehouse-sync", "lakebase-insights", "lakebase-advanced-postgres-telemetry", "ai-runtime", "lakehouse-replay", "standard-and-dedicated-access-modes", "shared-single-user-access-modes", "no-isolation-shared-access-mode", "high-concurrency-clusters", "serverless-pools", "all-purpose-compute", "interactive-clusters", "job-compute", "automated-clusters", "init-scripts-on-dbfs", "photon", "disk-cache", "dataframe-caching-on-serverless-compute", "delta-cache", "databricks-light", "private-network-gateway", "koalas", "pandas-api-on-spark", "ganglia-metrics", "compute-metrics", "databricks-runtime-for-genomics", "serverless-compute-access-control", "serverless-rate-limits", "genie-migrate-for-serverless", "artifact-registry", "serverless-environments", "lakebase-search", "compute-policies", "instance-pools", "databricks-runtime-for-machine-learning", "customer-managed-vpc", "vnet-injection", "private-link", "network-connectivity-configuration", "standard-clusters"] },
      { label: "Discover", icon: "discover", ids: ["discover", "pages", "metric-views", "databricks-marketplace"] },
      { label: "Marketplace", icon: "marketplace" },
      { label: "Apps", icon: "apps", ids: ["databricks-apps", "genie-app-builder", "lakehouse-apps"] },
    ]},
    { label: "Analytics", items: [
      { label: "Dashboards", icon: "dashboards", ids: ["ai-bi-dashboards", "lakeview-dashboards", "legacy-dashboards", "databricks-sql-dashboards"] },
      { label: "Genie Agents", icon: "genie", ids: ["genie-agents", "genie-spaces", "genie-one", "genie", "databricks-one", "genie-code", "genie-code-cli", "unity-ontology", "ontology-manager", "genie-ontology", "unity-search", "genie-search", "genie-for-industries", "external-knowledge-sources", "databricks-genie-app-for-slack", "databricks-genie-app-in-microsoft-teams", "genie-one-desktop-app", "genie-one-chrome-extension", "artifacts-in-genie-one", "dashboards-in-genie-one", "code-execution-in-genie-one", "databricks-genie-plugins","databricks-assistant", "agent-mode", "research-agent", "partner-powered-ai-features"] },
      { label: "Alerts", icon: "alerts", ids: ["legacy-sql-alerts", "databricks-sql-alerts"] },
      { label: "Visual Data Prep", icon: "dataprep", ids: ["lakeflow-designer"] },
    ]},
    { label: "Lakehouse", items: [
      { label: "SQL Editor", icon: "sqlEditor", ids: ["databricks-sql", "sql-analytics", "legacy-sql-editor", "new-sql-editor", "spatial-sql"] },
      { label: "Queries", icon: "queries" },
      { label: "Query History", icon: "history" },
      { label: "SQL Warehouses", icon: "warehouse", ids: ["sql-warehouse", "sql-endpoint", "databricks-odbc-driver", "simba-spark-odbc-driver", "databricks-jdbc-driver", "simba-jdbc-driver", "databricks-excel-add-in", "lakehouse-real-time", "default-warehouse", "databricks-connector-for-google-sheets", "query-tags", "serverless-sql-warehouses"] },
    ]},
    { label: "Data Engineering", items: [
      { label: "Runs", icon: "runs" },
      { label: "Data Ingestion", icon: "ingestion", ids: ["lakeflow-connect", "query-based-connectors", "community-connectors", "custom-connectors", "1password-event-logs-connector", "adobe-analytics-connector", "aha-connector", "akamai-waf-connector", "amplitude-connector", "anaplan-connector", "anthropic-connector", "anysphere-audit-logs-connector", "anysphere-organization-connector", "asana-connector", "atlassian-audit-logs-connector", "box-audit-logs-connector", "celigo-connector", "confluence-connector", "crowdstrike-falcon-event-stream-connector", "github-connector", "gitlab-connector", "glean-connector", "gmail-connector", "google-ads-connector", "google-analytics-aggregated-connector", "google-analytics-raw-data-connector", "google-drive-connector", "google-search-console-connector", "google-workspace-connector", "hubspot-connector", "jira-connector", "meta-ads-connector", "microsoft-365-unified-audit-logs-connector", "microsoft-dynamics-365-connector", "microsoft-graph-logs-connector", "microsoft-sql-server-connector", "monday-com-connector", "mysql-connector", "netskope-logs-connector", "netsuite-connector", "notion-connector", "okta-connector", "sentinelone-activity-logs-connector", "teamdesk-connector", "twilio-connector", "appfigures-connector", "okta-system-logs-connector", "openai-connector", "oracle-eloqua-connector", "oracle-integrated-cdc-connector", "outlook-connector", "pagerduty-connector", "pendo-connector", "postgresql-connector", "productboard-connector", "quickbooks-connector", "rabbitmq-connector", "reddit-ads-connector", "salesforce-connector", "salesforce-marketing-cloud-connector", "sendgrid-connector", "servicenow-connector", "sharepoint-connector", "shopify-connector", "smartsheet-connector", "square-connector", "strac-connector", "surveymonkey-connector", "tiktok-ads-connector", "veeva-vault-connector", "verkada-connector", "wiz-audit-logs-connector", "workday-activity-logging-connector", "workday-hcm-connector", "workday-reports-connector", "workiva-connector", "xero-connector", "zendesk-support-connector", "zip-connector", "zoho-books-connector", "zerobus-ingest", "auto-loader", "partner-connect", "copy-into"] },
    ]},
    { label: "AI/ML", items: [
      { label: "Playground", icon: "playground" },
      { label: "Agents", icon: "agents", ids: ["databricks-ai-search", "databricks-vector-search", "mosaic-ai-vector-search", "agent-bricks", "custom-agents", "mosaic-ai-agent-framework", "information-extraction", "knowledge-assistant", "classification", "custom-llm", "supervisor-agent", "agent-bricks-multi-agent-supervisor", "databricks-managed-mcp-servers", "genie-one-mcp-server", "genie-agent-mcp-server", "ai-search-mcp-server", "databricks-sql-mcp-server", "unity-catalog-functions-mcp-server", "omnigent", "ai-functions", "mlflow-tracing", "managed-warehouse-for-mlflow", "databricks-document-intelligence", "customerlake", "ai-playground", "agent-inference-tables", "agent-bricks-cli", "agent-runtime", "supervisor-api", "managed-agent-memory", "managed-agent-sessions"] },
      { label: "AI Gateway", icon: "gateway", ids: ["unity-gateway", "unity-gateway-insights", "unity-ai-gateway", "ai-gateway", "model-services"] },
      { label: "Experiments", icon: "experiments" },
      { label: "Features", icon: "features", ids: ["workspace-feature-store", "feature-engineering-in-unity-catalog", "declarative-feature-engineering", "databricks-online-feature-stores", "databricks-online-tables"] },
      { label: "Models", icon: "models", ids: ["workspace-model-registry", "models-in-unity-catalog", "automl", "hyperopt", "horovodrunner", "mleap-ml-model-export", "managed-mlflow", "deployment-jobs"] },
      { label: "Serving", icon: "serving", ids: ["model-serving", "serverless-real-time-inference", "foundation-model-apis", "legacy-mlflow-model-serving", "feature-function-serving", "feature-serving", "dbrx", "mlflow-ai-gateway", "external-models"] },
      { label: "Training", icon: "models", ids: ["foundation-model-fine-tuning", "mosaic-ai-model-training", "foundation-model-training"] },
    ]},
  ];

  const ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>',
    learn: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20"/>',
    workspace: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
    recents: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    catalog: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
    jobs: '<circle cx="6" cy="6" r="2.3"/><circle cx="18" cy="6" r="2.3"/><circle cx="12" cy="18" r="2.3"/><path d="M6 8.3v1.7a3 3 0 0 0 3 3h.5M18 8.3v1.7a3 3 0 0 1-3 3h-.5M12 13v2.7"/>',
    compute: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    discover: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
    marketplace: '<path d="M4 9h16l-1-4H5z"/><path d="M4.5 9v10h15V9"/><path d="M9 19v-5h6v5"/>',
    apps: '<circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="18" cy="6" r="1.6"/><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/>',
    sqlEditor: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"/>',
    queries: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    dashboards: '<rect x="3" y="3" width="7" height="9" rx="1.4"/><rect x="14" y="3" width="7" height="5" rx="1.4"/><rect x="14" y="12" width="7" height="9" rx="1.4"/><rect x="3" y="16" width="7" height="5" rx="1.4"/>',
    genie: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M18.5 14.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    alerts: '<path d="M18 9a6 6 0 0 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9"/><path d="M10.3 20a2 2 0 0 0 3.4 0"/>',
    history: '<path d="M3.5 12a8.5 8.5 0 1 0 2.8-6.3L3 8"/><path d="M3 4v4h4"/><path d="M12 8v4l3 2"/>',
    warehouse: '<rect x="3" y="4.5" width="18" height="6.5" rx="1.4"/><rect x="3" y="13" width="18" height="6.5" rx="1.4"/><path d="M6.5 7.7h.01M6.5 16.2h.01"/>',
    runs: '<path d="M6 4l13 8-13 8z"/>',
    ingestion: '<path d="M12 3v10m0 0 4-4m-4 4-4-4"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    dataprep: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    playground: '<path d="M9 3l1.6 4.4L15 9l-4.4 1.6L9 15l-1.6-4.4L3 9l4.4-1.6z"/><path d="M17.5 13l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    agents: '<rect x="5" y="8" width="14" height="10" rx="2.5"/><path d="M12 8V4.5M9 13h.01M15 13h.01"/><circle cx="12" cy="3.2" r="1.1"/>',
    gateway: '<path d="M12 3 5 6v5c0 4.4 3 8 7 9 4-1 7-4.6 7-9V6z"/>',
    experiments: '<path d="M9.5 3h5M10.5 3v5.5l-5.2 8.7A2 2 0 0 0 7 20h10a2 2 0 0 0 1.7-2.8L13.5 8.5V3"/><path d="M8 15h8"/>',
    features: '<circle cx="7" cy="7" r="2.1"/><circle cx="17" cy="7" r="2.1"/><circle cx="7" cy="17" r="2.1"/><circle cx="17" cy="17" r="2.1"/>',
    models: '<path d="M12 3 21 8v8l-9 5-9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    serving: '<circle cx="12" cy="12" r="2.2"/><path d="M7.5 7.5a6.5 6.5 0 0 0 0 9M16.5 7.5a6.5 6.5 0 0 1 0 9M4.8 4.8a10 10 0 0 0 0 14.4M19.2 4.8a10 10 0 0 1 0 14.4"/>',
  };

  // ---- easter egg: "Federal Re-Bricking Mode" ----
  // Searching one of EGG_TRIGGERS (whole query, not a prefix - "war" alone would fire
  // halfway through typing "warehouse") swaps DATA for EGG_DATA: US government renames in
  // the exact entry shape, so every card, chain, badge and filter renders unmodified. The
  // one-rule still holds: every fact carries an official link; only `prediction` is made up.
  // Clearing the search, ESC, or the banner's button restores the real catalogue.
  const EGG_TRIGGERS = new Set([
    "45", "47", "eo 14172", "14172", "eo 14347", "14347", "executive order",
    "gulf of america", "fort bragg", "fort liberty", "department of war", "mount mckinley",
    "super intelligence", "superintelligence",
    "lake america", "lake ontario", "eo 14422", "14422",
    "space force", "cape canaveral", "cape kennedy", "banana river", "patrick space force base",
  ]);
  const EO_14172 = "https://www.whitehouse.gov/presidential-actions/2025/01/restoring-names-that-honor-american-greatness/";
  const DOI_2025 = "https://www.doi.gov/pressreleases/interior-department-advances-restoration-historic-names-honoring-american-greatness";
  const DOI_2015 = "https://www.doi.gov/pressreleases/secretary-jewell-announces-nation%E2%80%99s-highest-peak-will-now-bear-native";
  const EO_14347 = "https://www.whitehouse.gov/presidential-actions/2025/09/restoring-the-united-states-department-of-war/";
  const ARMY_2023 = "https://www.army.mil/article/267236/fort_bragg_redesignates_to_fort_liberty_in_historic_ceremony";
  const ARMY_2025 = "https://www.army.mil/article/282972/secretary_of_defense_pete_hegseth_renames_fort_liberty_to_fort_roland_l_bragg";
  const USTR_USMCA = "https://ustr.gov/trade-agreements/free-trade-agreements/united-states-mexico-canada-agreement";
  const USMCA_CH34 = "https://ustr.gov/sites/default/files/files/agreements/FTA/USMCA/Text/34_Final_Provisions.pdf";
  const WH_UNGA_2026 = "https://www.whitehouse.gov/releases/2026/09/president-trump-at-the-united-nations-while-others-have-talked-i-have-acted/";
  const EO_14422 = "https://www.whitehouse.gov/presidential-actions/2026/08/honoring-the-american-history-of-the-great-lakes-and-renaming-lake-ontario-as-lake-america-3a36/";
  const PENCE_2020 = "https://trumpwhitehouse.archives.gov/briefings-statements/remarks-vice-president-pence-installation-renaming-ceremony-cape-canaveral-fl/";
  const USSF_2020 = "https://www.spaceforce.mil/News/Article/2441804/2-famed-bases-re-designated-to-highlight-space-force-connection/";
  const SLD45_2020 = "https://www.patrick.spaceforce.mil/News/Article-Display/Article/2445557/patrick-afb-cape-canaveral-afs-renamed-as-space-force-installations/";
  const NASA_KSC = "https://www.nasa.gov/kennedy/kennedy-space-center-history";
  const DARTMOUTH_AI = "https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth";
  const EGG_ST = (value, link) => ({ value, link, date: "2026-09-23" });
  const EGG_DATA = [
    // Artificial Intelligence -> Super Intelligence (announced at the UN, 2026-09-22)
    { id: "artificial-intelligence", name: "Artificial Intelligence", abbr: "AI", category: "Technology", status: EGG_ST("renamed", WH_UNGA_2026),
      from: { date: "1956", link: DARTMOUTH_AI }, to: { date: "2026-09", link: WH_UNGA_2026 }, successorId: "super-intelligence",
      what: { note: "The field of making machines do things that look intelligent, under the name a 1956 Dartmouth summer workshop gave it.", link: DARTMOUTH_AI },
      fact: [{ note: "Seventy years in production under one name - longer than any Databricks product has kept one by roughly six decades.", link: DARTMOUTH_AI }] },
    { id: "super-intelligence", name: "Super Intelligence", category: "Technology", status: EGG_ST("active", WH_UNGA_2026),
      from: { date: "2026-09", link: WH_UNGA_2026 }, occasion: { date: "2026-09", link: WH_UNGA_2026, note: "UN General Assembly" },
      what: { note: "Artificial intelligence, under the name the President announced for it from the UN General Assembly podium on September 22, 2026.", link: WH_UNGA_2026 },
      fact: [
        { note: "Announced mid-sentence: \"the Artificial Intelligence being spoken of so much now - hereinafter officially called 'Super Intelligence.'\" A rename shipped inline, like a column alias.", link: WH_UNGA_2026 },
        { note: "It renames the term, not anyone's product - so AI/BI, Mosaic AI, and AI Functions keep their names. For now. Databricks has never needed a government to rename something.", link: WH_UNGA_2026 },
      ],
      limitations: { note: "Announced in a speech; the White House release quotes the remark, not an executive order, so for now the migration path is the transcript.", link: WH_UNGA_2026, date: "2026-09-23" },
      prediction: ["SI/BI Dashboards", "Mosaic SI", "Artificial Super Intelligence (Serverless)"] },

    // Lake Ontario -> Lake America (EO 14422, 2026-08-27)
    { id: "lake-ontario", name: "Lake Ontario", category: "Geography", status: EGG_ST("renamed", EO_14422),
      to: { date: "2026-08", link: EO_14422 }, successorId: "lake-america",
      what: { note: "The easternmost Great Lake, bounded by New York State on the south and east and by the Canadian province of Ontario on the north, west, and southwest.", link: EO_14422 },
      fact: [{ note: "The lake carried the name Ontario on early explorers' maps long before the province used it - so the upstream table got renamed while the downstream one kept the old column name.", link: "https://www.snopes.com/fact-check/lake-ontario-name-canada/" }] },
    { id: "lake-america", name: "Lake America", category: "Geography", status: EGG_ST("active", EO_14422),
      from: { date: "2026-08", link: EO_14422 }, occasion: { date: "2026-08", link: EO_14422, note: "Executive Order 14422" },
      what: { note: "Lake Ontario, renamed by executive order on August 27, 2026 - the whole lake, Canadian shoreline included.", link: EO_14422 },
      fact: [
        { note: "The release notes cite prior contributions: a historic fort at Oswego, War of 1812 shipbuilding at Sackets Harbor, and the US Coast Guard supplying 9 of the 11 ice-breaking vessels. Ice-breaking as a naming right is a new licensing model.", link: EO_14422 },
        { note: "The Interior Department gets 30 days to apply it, which puts the migration deadline at September 26, 2026. Tight, even for a Databricks Preview.", link: EO_14422 },
      ],
      limitations: { note: "Scope creep by design: unlike the Gulf order, which stopped at the seaward boundary, this one defines the lake by its Canadian shores too - yet it can only instruct the US Secretary of the Interior and Board on Geographic Names.", link: EO_14422, date: "2026-09-23" },
      prediction: ["Lake America (Great Lakes Edition)", "Lake Formerly Known as Ontario", "Lakebase America"] },

    // Cape Canaveral: Missile Test Annex -> Cape Kennedy AFS -> Cape Canaveral AFS -> Space Force Station
    { id: "cape-canaveral-missile-test-annex", name: "Cape Canaveral Missile Test Annex", category: "Military bases", status: EGG_ST("renamed", NASA_KSC),
      to: { date: "1963", link: NASA_KSC }, successorId: "cape-kennedy-air-force-station",
      what: { note: "The Air Force's missile launch site on Cape Canaveral, under its early name.", link: NASA_KSC },
      fact: [{ note: "Named, sensibly, after the cape it sits on. This would not last.", link: NASA_KSC }] },
    { id: "cape-kennedy-air-force-station", name: "Cape Kennedy Air Force Station", category: "Military bases", status: EGG_ST("renamed", SLD45_2020),
      from: { date: "1963", link: NASA_KSC }, to: { date: "1973", link: SLD45_2020 }, successorId: "cape-canaveral-air-force-station",
      what: { note: "The same launch site, renamed after President Johnson designated NASA's neighbouring launch facilities the John F. Kennedy Space Center in November 1963.", link: NASA_KSC },
      fact: [{ note: "A downstream rename: NASA changed its name first, and the Air Force \"subsequently\" followed - the dependency graph, in NASA's own wording.", link: NASA_KSC }] },
    { id: "cape-canaveral-air-force-station", name: "Cape Canaveral Air Force Station", category: "Military bases", status: EGG_ST("renamed", PENCE_2020),
      from: { date: "1973", link: SLD45_2020 }, to: { date: "2020-12", link: PENCE_2020 }, successorId: "cape-canaveral-space-force-station",
      what: { note: "The same launch site, back on the Cape Canaveral name after its decade as Cape Kennedy.", link: SLD45_2020 },
      fact: [{ note: "The rollback only applied to one side of the river: NASA's Kennedy Space Center kept its name, and the two neighbours are now jointly branded the Cape Canaveral Spaceport. A view over two namespaces.", link: NASA_KSC }] },
    { id: "cape-canaveral-space-force-station", name: "Cape Canaveral Space Force Station", category: "Military bases", status: EGG_ST("active", PENCE_2020),
      from: { date: "2020-12", link: PENCE_2020 }, occasion: { date: "2020-12", link: PENCE_2020, note: "Renamed by Vice President Pence" },
      what: { note: "The same launch site, redesignated on December 9, 2020 as one of the first two installations of the US Space Force.", link: USSF_2020 },
      fact: [
        { note: "\"Today we make history with the first two installations in the history of the United States Space Force to bear the name of this new branch of the service.\" One word changed: Air to Space.", link: USSF_2020 },
        { note: "Shipped with a live demo: the Vice President unveiled the new signs on stage, in the run-up to the Space Force's first anniversary.", link: USSF_2020 },
      ],
      limitations: { note: "Renames the installation only - NASA's Kennedy Space Center next door keeps its name, so the Cape still serves two brands.", link: NASA_KSC, date: "2026-09-23" },
      prediction: ["Cape Canaveral Star Fleet Station", "Cape Kennedy Space Force Station", "Cape Canaveral Space Force Station (Serverless)"] },

    // Patrick: Naval Air Station Banana River -> Patrick AFB -> Patrick SFB
    { id: "naval-air-station-banana-river", name: "Naval Air Station Banana River", category: "Military bases", status: EGG_ST("renamed", SLD45_2020),
      from: { date: "1940", link: SLD45_2020 }, to: { date: "1947", link: SLD45_2020 }, successorId: "patrick-air-force-base",
      what: { note: "A US Navy air station on Florida's Space Coast, named for the Banana River it sat on.", link: SLD45_2020 },
      fact: [{ note: "Several original hangars, runway segments, and seaplane ramps into the Banana River are still part of the modern base - legacy code nobody dares delete.", link: SLD45_2020 }] },
    { id: "patrick-air-force-base", name: "Patrick Air Force Base", category: "Military bases", status: EGG_ST("renamed", PENCE_2020),
      to: { date: "2020-12", link: PENCE_2020 }, successorId: "patrick-space-force-base",
      what: { note: "The same installation after it passed from the Navy to the Air Force.", link: SLD45_2020 },
      fact: [{ note: "Got here via an intermediate release, the \"Joint Long Range Proving Ground\", which the Air Force renamed again before anyone finished saying it.", link: SLD45_2020 }] },
    { id: "patrick-space-force-base", name: "Patrick Space Force Base", category: "Military bases", status: EGG_ST("active", PENCE_2020),
      from: { date: "2020-12", link: PENCE_2020 }, occasion: { date: "2020-12", link: PENCE_2020, note: "Renamed by Vice President Pence" },
      what: { note: "The same installation, redesignated on December 9, 2020 alongside Cape Canaveral as one of the first two Space Force bases.", link: USSF_2020 },
      fact: [{ note: "Same Patrick, new branch - a batch rename: both bases were migrated in one ceremony, held on the other base.", link: SLD45_2020 }],
      prediction: ["Patrick Space Force Base Pro", "Naval Air Station Banana River (Classic)", "Patrick Galactic Command"] },

    // Gulf of Mexico -> Gulf of America
    { id: "gulf-of-mexico", name: "Gulf of Mexico", category: "Geography", status: EGG_ST("renamed", EO_14172),
      to: { date: "2025-01", link: DOI_2025 }, successorId: "gulf-of-america",
      what: { note: "The ocean basin south of the continental United States, under its legacy name - still the one Mexico, Cuba, and most of the planet resolve to.", link: EO_14172 },
      fact: [{ note: "Deprecated only in the US federal namespace; other nations never received the migration notice and were not required to apply it.", link: DOI_2025 }] },
    { id: "gulf-of-america", name: "Gulf of America", category: "Geography", status: EGG_ST("active", EO_14172),
      from: { date: "2025-01", link: DOI_2025 }, occasion: { date: "2025-01", link: EO_14172, note: "Executive Order 14172" },
      what: { note: "The US Continental Shelf portion of the same basin, bounded by Texas, Louisiana, Mississippi, Alabama and Florida, out to the seaward boundary with Mexico and Cuba.", link: EO_14172 },
      fact: [
        { note: "Rolled out as a hot patch: the Interior Department declared it effective immediately for federal use four days after the order, while the Board on Geographic Names was still rebuilding the GNIS index.", link: DOI_2025 },
        { note: "Agencies then shipped the rename as regulations, find-and-replacing \"Gulf of Mexico\" across their chapters of the Code of Federal Regulations.", link: "https://www.federalregister.gov/documents/2025/06/06/2025-10068/restoring-names-that-honor-american-greatness-gulf-of-america" },
      ],
      limitations: { note: "Scope is the US Continental Shelf only - the order stops at the seaward boundary with Mexico and Cuba, so the rest of the basin still serves the legacy name. Fish and hurricanes were not consulted.", link: EO_14172, date: "2026-09-23" },
      prediction: ["Gulf of America Premium", "Gulf of America (Serverless)", "Lakeflow Gulf"] },

    // Denali <-> Mount McKinley, twice
    { id: "denali-original", name: "Denali", category: "Geography", status: EGG_ST("renamed", DOI_2015),
      to: { date: "1896", link: DOI_2015 }, successorId: "mount-mckinley-1896",
      what: { note: "The Koyukon Athabascan name for North America's highest peak, known by that name for centuries before any federal naming board existed.", link: DOI_2015 },
      fact: [{ note: "The original release. Every later version is, technically, a fork.", link: DOI_2015 }] },
    { id: "mount-mckinley-1896", name: "Mount McKinley", category: "Geography", status: EGG_ST("renamed", DOI_2015),
      from: { date: "1896", link: DOI_2015 }, to: { date: "2015-08", link: DOI_2015 }, successorId: "denali-2015",
      what: { note: "The same peak, named in 1896 by a prospector for William McKinley, then a presidential candidate.", link: DOI_2015 },
      fact: [{ note: "McKinley never set foot in Alaska. The mountain shipped as a remote deployment.", link: DOI_2015 }, { note: "Named for a president who, by the 2025 order's own account, championed tariffs - a feature that also later came back.", link: EO_14172 }] },
    { id: "denali-2015", name: "Denali", category: "Geography", status: EGG_ST("renamed", DOI_2015),
      from: { date: "2015-08", link: DOI_2015 }, to: { date: "2025-01", link: DOI_2025 }, successorId: "mount-mckinley",
      what: { note: "The peak's original name, restored by Secretary of the Interior Sally Jewell in 2015.", link: DOI_2015 },
      fact: [{ note: "A rollback to v1 that lasted just under a decade - an LTS window, by federal standards.", link: DOI_2015 }] },
    { id: "mount-mckinley", name: "Mount McKinley", category: "Geography", status: EGG_ST("active", EO_14172),
      from: { date: "2025-01", link: DOI_2025 }, occasion: { date: "2025-01", link: EO_14172, note: "Executive Order 14172" },
      what: { note: "North America's highest peak, reverted to the name of the 25th President, assassinated in office.", link: DOI_2025 },
      fact: [{ note: "Classic namespace clash: the order renames the mountain but explicitly keeps the park around it as Denali National Park and Preserve - a McKinley object inside a Denali catalog.", link: EO_14172 }],
      limitations: { note: "The surrounding national park keeps the name Denali National Park and Preserve, by the order's own text.", link: EO_14172, date: "2026-09-23" },
      prediction: ["Denali (again)", "Mount McKinley One", "Peak Formerly Known as Denali"] },

    // Department of War -> NME -> Department of Defense -> Department of War
    { id: "department-of-war-1789", name: "Department of War", category: "Federal departments", status: EGG_ST("renamed", EO_14347),
      from: { date: "1789", link: EO_14347 }, to: { date: "1947", link: "https://www.militarytimes.com/veterans/military-history/2025/09/17/why-truman-changed-the-war-department-to-the-department-of-defense/" },
      successorId: "national-military-establishment",
      what: { note: "The executive department George Washington signed into law on August 7, 1789, to run the nation's army.", link: EO_14347 },
      fact: [{ note: "Strictly, the 1789 War Department became the Department of the Army in 1947; the umbrella above it was a brand-new product. The lineage is marketing, not a migration.", link: "https://www.militarytimes.com/veterans/military-history/2025/09/17/why-truman-changed-the-war-department-to-the-department-of-defense/" }] },
    { id: "national-military-establishment", name: "National Military Establishment", category: "Federal departments", status: EGG_ST("renamed", "https://www.militarytimes.com/veterans/military-history/2025/09/17/why-truman-changed-the-war-department-to-the-department-of-defense/"),
      from: { date: "1947", link: "https://www.militarytimes.com/veterans/military-history/2025/09/17/why-truman-changed-the-war-department-to-the-department-of-defense/" }, to: { date: "1949", link: "https://www.militarytimes.com/veterans/military-history/2025/09/17/why-truman-changed-the-war-department-to-the-department-of-defense/" },
      successorId: "department-of-defense",
      what: { note: "The 1947 umbrella over the Army, the Navy, and the newly created Air Force.", link: "https://www.militarytimes.com/veterans/military-history/2025/09/17/why-truman-changed-the-war-department-to-the-department-of-defense/" },
      fact: [{ note: "Lasted two years in what amounts to Public Preview before Congress amended the National Security Act and shipped it GA as the Department of Defense.", link: "https://www.militarytimes.com/veterans/military-history/2025/09/17/why-truman-changed-the-war-department-to-the-department-of-defense/" }] },
    { id: "department-of-defense", name: "Department of Defense", category: "Federal departments", status: EGG_ST("renamed", EO_14347),
      from: { date: "1949", link: "https://www.militarytimes.com/veterans/military-history/2025/09/17/why-truman-changed-the-war-department-to-the-department-of-defense/" }, to: { date: "2025-09", link: EO_14347 },
      successorId: "department-of-war",
      what: { note: "The cabinet-level department created by the 1949 amendments to the National Security Act.", link: "https://www.militarytimes.com/veterans/military-history/2025/09/17/why-truman-changed-the-war-department-to-the-department-of-defense/" },
      fact: [{ note: "\"Renamed\" is doing a lot of work here: statutorily, this is still the name - see the Limitations on its successor.", link: EO_14347 }] },
    { id: "department-of-war", name: "Department of War", category: "Federal departments", status: EGG_ST("active", EO_14347),
      from: { date: "2025-09", link: EO_14347 }, occasion: { date: "2025-09", link: EO_14347, note: "Executive Order 14347" },
      what: { note: "The Department of Defense, under a secondary title authorised by executive order on September 5, 2025.", link: EO_14347 },
      fact: [
        { note: "A full rollback to the 1789 display name after a 76-year run under the Defense branding. Same five-sided building.", link: EO_14347 },
        { note: "Shipped as an alias rather than a migration: the order asks the Secretary for recommendations on the actions required to make the change permanent.", link: EO_14347 },
      ],
      limitations: { note: "Display name only: usable in official correspondence, public communications, ceremonial contexts, and non-statutory documents. Statutory references to the Department of Defense remain controlling until Congress changes the law.", link: EO_14347, date: "2026-09-23" },
      prediction: ["Department of War (Serverless)", "Department of Peace Preview", "Agent Bricks: Pentagon"] },

    // Fort Bragg -> Fort Liberty -> Fort Bragg (a different Bragg)
    { id: "fort-bragg-braxton", name: "Fort Bragg", category: "Military bases", status: EGG_ST("renamed", ARMY_2023),
      to: { date: "2023-06", link: ARMY_2023 }, successorId: "fort-liberty",
      what: { note: "The Army installation in North Carolina, originally named for Confederate General Braxton Bragg.", link: ARMY_2025 },
      fact: [{ note: "Home of the XVIII Airborne Corps. Also, from 2023, home of a very large signage-replacement budget line.", link: ARMY_2023 }] },
    { id: "fort-liberty", name: "Fort Liberty", category: "Military bases", status: EGG_ST("renamed", ARMY_2025),
      from: { date: "2023-06", link: ARMY_2023 }, to: { date: "2025-02", link: ARMY_2025 }, successorId: "fort-bragg",
      what: { note: "The same installation, redesignated on June 2, 2023 as part of removing Confederate names from Army bases.", link: ARMY_2023 },
      fact: [{ note: "Survived about twenty months - a shorter deprecation window than most Databricks Preview features.", link: ARMY_2025 }] },
    { id: "fort-bragg", name: "Fort Bragg", category: "Military bases", status: EGG_ST("active", ARMY_2025),
      from: { date: "2025-02", link: ARMY_2025 }, occasion: { date: "2025-02", link: ARMY_2025, note: "SecDef memorandum" },
      what: { note: "The same installation, renamed on February 10, 2025 - this time for Pfc. Roland L. Bragg, a World War II paratrooper decorated for the Battle of the Bulge.", link: ARMY_2025 },
      fact: [
        { note: "Zero characters changed on the gate; the entire rename lives in the metadata. Same name, different Bragg - a textbook backwards-compatible release.", link: ARMY_2025 },
        { note: "The memo was signed aboard a C-17 somewhere between Joint Base Andrews and Stuttgart. True in-flight deployment.", link: ARMY_2025 },
      ],
      prediction: ["Fort Bragg (the other other Bragg)", "Fort Bragg v3", "Fort Liberty LTS"] },

    // NAFTA -> USMCA (and CUSMA, and T-MEC)
    { id: "nafta", name: "NAFTA", category: "Trade agreements", status: EGG_ST("renamed", USTR_USMCA),
      from: { date: "1994-01", link: USTR_USMCA }, to: { date: "2020-07", link: USTR_USMCA }, successorId: "usmca",
      aliases: ["North American Free Trade Agreement"],
      what: { note: "The North American Free Trade Agreement between the United States, Canada, and Mexico.", link: USTR_USMCA },
      fact: [{ note: "Twenty-six years in production, which in trade-agreement years is roughly a Hadoop cluster.", link: USTR_USMCA }] },
    { id: "usmca", name: "USMCA", category: "Trade agreements", status: EGG_ST("active", USTR_USMCA),
      from: { date: "2020-07", link: USTR_USMCA }, occasion: { date: "2020-07", link: USTR_USMCA, note: "Entered into force July 1, 2020" },
      aliases: ["CUSMA", "T-MEC", "United States-Mexico-Canada Agreement"],
      what: { note: "The United States-Mexico-Canada Agreement, which replaced NAFTA.", link: USTR_USMCA },
      fact: [
        { note: "One product, per-region display names: the same agreement is USMCA in Washington and CUSMA in Ottawa. A multi-cloud naming fracture, ratified.", link: "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/cusma-aceum/index.aspx?lang=eng" },
      ],
      limitations: { note: "Ships with a 16-year term and a built-in joint review on its sixth anniversary; without all three parties confirming an extension, it heads for end of life.", link: USMCA_CH34, date: "2026-09-23" },
      prediction: ["USMCA Pro", "NAFTA (Classic)", "North America One"] },
  ];

  // The egg's own rail, swapped in for NAV by renderNav() while EGG is on. Same shape as
  // NAV: items with `ids` filter to those cards; items without are the honest empty state.
  Object.assign(ICONS, {
    "egg-flag": '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    "egg-wave": '<path d="M3 9c2 0 2-2 4.5-2S10 9 12 9s2.5-2 4.5-2S19 9 21 9"/><path d="M3 15c2 0 2-2 4.5-2s2.5 2 4.5 2 2.5-2 4.5-2 2.5 2 4.5 2"/>',
    "egg-lake": '<ellipse cx="12" cy="13" rx="9" ry="6"/><path d="M7 13c1.2 0 1.2-1 2.5-1s1.3 1 2.5 1 1.2-1 2.5-1 1.3 1 2.5 1"/>',
    "egg-rocket": '<path d="M12 3c3 2 4.5 5.5 4.5 9.5L14 16h-4l-2.5-3.5C7.5 8.5 9 5 12 3z"/><circle cx="12" cy="9.5" r="1.6"/><path d="M10 16l-1.5 4M14 16l1.5 4M12 16v5"/>',
    "egg-mountain": '<path d="m3 20 6.5-11 4 6.5 2.5-4L21 20z"/><path d="m8 11.5 1.5 1.5 1.5-1.5"/>',
    "egg-building": '<path d="M12 3 21 8v1H3V8z"/><path d="M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18"/>',
    "egg-base": '<path d="M12 3 5 6v5c0 4.4 3 8 7 9 4-1 7-4.6 7-9V6z"/><path d="m9.5 12 2 2 3.5-4"/>',
    "egg-trade": '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    "egg-spark": '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    "egg-globe": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.5 5.7 3.5 9s-1 6.3-3.5 9c-2.5-2.7-3.5-5.7-3.5-9s1-6.3 3.5-9z"/>',
    "egg-doc": '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
  });
  const EGG_NAV = [
    { label: "", items: [
      { label: "Home", icon: "home", home: true },
      { label: "All Executive Orders", icon: "egg-flag", ids: EGG_DATA.map((d) => d.id) },
      { label: "Federal Register", icon: "egg-doc" },
    ] },
    { label: "Geography", items: [
      { label: "Gulfs & Oceans", icon: "egg-wave", ids: ["gulf-of-mexico", "gulf-of-america"] },
      { label: "Lakes", icon: "egg-lake", ids: ["lake-ontario", "lake-america"] },
      { label: "Mountains", icon: "egg-mountain", ids: ["denali-original", "mount-mckinley-1896", "denali-2015", "mount-mckinley"] },
      { label: "Greenland", icon: "egg-globe" },
    ] },
    { label: "Defense", items: [
      { label: "Departments", icon: "egg-building", ids: ["department-of-war-1789", "national-military-establishment", "department-of-defense", "department-of-war"] },
      { label: "Military Bases", icon: "egg-base", ids: ["fort-bragg-braxton", "fort-liberty", "fort-bragg"] },
      { label: "Space Force", icon: "egg-rocket", ids: ["cape-canaveral-missile-test-annex", "cape-kennedy-air-force-station", "cape-canaveral-air-force-station", "cape-canaveral-space-force-station", "naval-air-station-banana-river", "patrick-air-force-base", "patrick-space-force-base"] },
    ] },
    { label: "Commerce", items: [
      { label: "Trade Agreements", icon: "egg-trade", ids: ["nafta", "usmca"] },
    ] },
    { label: "Technology", items: [
      { label: "Super Intelligence", icon: "egg-spark", ids: ["artificial-intelligence", "super-intelligence"] },
    ] },
  ];

  let EGG = false;
  let eggSaved = null; // { data, sub, edition } - the real catalogue, restored on exit

  const eggNorm = (q) => q.toLowerCase().replace(/[.]/g, "").replace(/\s+/g, " ").trim();
  const isEggTrigger = (q) => EGG_TRIGGERS.has(eggNorm(q));

  // Called at the top of render(): the query decides the mode, so every path that sets
  // the search (typing, ?q= links, the "/" clear, Home, roulette) enters or leaves it.
  function syncEgg() {
    const q = searchEl.value;
    if (!EGG && isEggTrigger(q)) enterEgg(q);
    else if (EGG && q.trim() === "" && !activeSection) exitEgg();
  }

  function enterEgg(q) {
    EGG = true;
    const sub = $(".page-sub");
    const edition = $(".brand-edition");
    eggSaved = { data: DATA, sub: sub ? sub.innerHTML : "", edition: edition ? edition.textContent : "" };
    DATA = EGG_DATA;
    document.documentElement.dataset.egg = "federal";
    if (edition) edition.textContent = "federal edition";
    renderNav();
    if (sub) {
      sub.textContent = "Every geographic feature, military base, federal department, trade deal, and branch of computer science the executive branch has renamed - sourced, dated, and occasionally renamed back.";
    }
    let banner = $("#egg-banner");
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "egg-banner";
      banner.className = "egg-banner";
      banner.setAttribute("role", "alert");
      banner.innerHTML =
        `<span class="egg-banner-icon" aria-hidden="true">⚠</span>` +
        `<span class="egg-banner-text"><b>You are viewing Executive Re-Bricks.</b> ` +
        `Click <button type="button" class="egg-revoke">Revoke Executive Order</button> or press <kbd>Esc</kbd> ` +
        `to return to Apache Spark &amp; Unity Catalog deprecations.</span>`;
      banner.querySelector(".egg-revoke").addEventListener("click", revokeEgg);
      resultsEl.insertAdjacentElement("beforebegin", banner);
    }
    banner.hidden = false;
    renderCounter();
    track("easter-egg", { egg: "federal", term: eggNorm(q) });
  }

  function exitEgg() {
    EGG = false;
    if (eggSaved) {
      DATA = eggSaved.data;
      const sub = $(".page-sub");
      if (sub) sub.innerHTML = eggSaved.sub;
      const edition = $(".brand-edition");
      if (edition) edition.textContent = eggSaved.edition;
    }
    eggSaved = null;
    renderNav();
    delete document.documentElement.dataset.egg;
    const banner = $("#egg-banner");
    if (banner) banner.hidden = true;
    renderCounter();
  }

  // The banner's button and ESC: clearing the query is what leaves the mode.
  function revokeEgg() {
    if (!EGG) return;
    searchEl.value = "";
    focusId = null;
    activeSection = null;
    writeURL();
    render();
    searchEl.focus();
  }

  // ---- boot ----
  init();

  async function init() {
    wireStaticControls();
    renderNav();
    try {
      DATA = await loadData();
    } catch (err) {
      renderError();
      return;
    }
    renderCounter();
    renderFooterLine();
    renderChips();
    renderFilters();
    renderTimeline();
    renderSpotlight();
    renderChallenge();   // show a "beat this score" banner from a shared ?quiz= link
    applyRoute();        // honor ?q= / #id from the address bar
    render();
    // Badge pages return here with this flag so their CTA behaves exactly like the
    // in-app quiz button, rather than merely landing on the catalogue.
    if (new URLSearchParams(location.search).get("startQuiz") === "1") {
      const url = new URL(location.href);
      url.searchParams.delete("startQuiz");
      try { history.replaceState(null, "", url.pathname + url.search + url.hash); } catch (e) {}
      openQuiz();
      return;
    }
    if (!focusId) searchEl.focus();
  }

  // Rows in the current section/category/search scope, before the kind & year
  // filters. The kind-filter counts and the main list both start from this pool,
  // so the counts always reflect the active sidebar section (or category/search).
  function contextRows() {
    if (activeSection) {
      const ids = activeSection.ids;
      return DATA.filter((d) => ids.includes(d.id));
    }
    let rows = DATA.slice();
    if (activeCategory) rows = rows.filter((d) => d.category === activeCategory);
    const q = searchEl.value.trim().toLowerCase();
    // In the easter egg the trigger itself shows the whole federal catalogue.
    if (q && !(EGG && isEggTrigger(q))) rows = rows.filter((d) => haystack(d).includes(q));
    return rows;
  }

  // ---- status filter (Active / Renamed / Deprecated) ----
  function renderFilters() {
    const el = $("#filters");
    if (!el) return;
    el.innerHTML = FILTERS.map((f) => {
      const title = f.hint ? ` title="${escapeAttr(f.hint)}"` : "";
      return `<button class="filter" data-kind="${escapeAttr(f.key)}"${title} aria-pressed="false">${escapeHtml(f.label)}<span class="filter-count">0</span></button>`;
    }).join("");
    el.querySelectorAll(".filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.kind;
        if (allKindsSelected()) {
          activeKinds = new Set([key]); // all-on default: one click isolates the bucket
        } else if (activeKinds.size === 1 && activeKinds.has(key)) {
          resetKinds(); // clicking the sole active bucket brings everything back
        } else if (activeKinds.has(key)) {
          activeKinds.delete(key);
        } else {
          activeKinds.add(key);
        }
        focusId = null; // a deliberate filter leaves the deep-linked entry's focus
        track("filter-toggle", { filter: key, on: activeKinds.has(key) });
        writeURL();
        render();
      });
    });
    updateFilterCounts();
  }

  // Refresh each filter button's count (scoped to the active section/category/
  // search) and its active/pressed state.
  function updateFilterCounts() {
    const el = $("#filters");
    if (!el) return;
    const pool = contextRows();
    el.querySelectorAll(".filter").forEach((b) => {
      const key = b.dataset.kind;
      const span = b.querySelector(".filter-count");
      if (span) span.textContent = pool.filter((d) => bucketOf(d) === key).length;
      const on = filterOn(key);
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
  }

  function syncFilterButtons() {
    const el = $("#filters");
    if (!el) return;
    el.querySelectorAll(".filter").forEach((b) => {
      const on = filterOn(b.dataset.kind);
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
  }

  function renderNav() {
    const nav = $("#nav");
    if (!nav) return;
    nav.innerHTML = (EGG ? EGG_NAV : NAV).map((group) => {
      const label = group.label
        ? `<div class="nav-group-label">${escapeHtml(group.label)}</div>`
        : "";
      const items = group.items.map((it) => {
        const ids = it.ids || [];
        const renamed = ids.length > 0;
        const svg = `<svg class="ic" viewBox="0 0 24 24" width="18" height="18">${ICONS[it.icon] || ""}</svg>`;
        const dot = renamed ? `<span class="renamed-dot" title="${ids.length} change${ids.length === 1 ? "" : "s"} under this section"></span>` : "";
        const cls = "nav-item" + (renamed ? " is-renamed" : "");
        // An item with an href leaves the app (the guides live at /learn/), so it renders as a
        // real anchor - middle-click and "open in new tab" work, and no click handler is wired.
        if (it.href) {
          return `<a class="${cls}" href="${escapeAttr(it.href)}" data-nav-link="1"><span class="ic-wrap">${svg}</span><span class="label">${escapeHtml(it.label)}</span>${dot}</a>`;
        }
        const data = it.home ? ` data-home="1"` : ` data-ids="${escapeAttr(ids.join(","))}"`;
        return `<button class="${cls}"${data}><span class="ic-wrap">${svg}</span><span class="label">${escapeHtml(it.label)}</span>${dot}</button>`;
      }).join("");
      return label + items;
    }).join("");

    nav.querySelectorAll(".nav-item").forEach((el) => {
      // Link items navigate on their own; wiring a handler would only fight the browser.
      if (el.dataset.navLink) {
        el.addEventListener("click", () => track("nav", { section: "Learn" }));
        return;
      }
      el.addEventListener("click", () => {
        setActiveNav(el);
        setSidebarOpen(false); // on mobile the rail overlays the content - close it after a pick
        if (el.dataset.home !== undefined) {
          track("nav", { section: "Home" });
          goHome();
        } else {
          const label = el.querySelector(".label").textContent;
          const ids = (el.dataset.ids || "").split(",").filter(Boolean);
          track("nav", { section: label });
          setSection(label, ids);
        }
      });
    });
  }

  function setActiveNav(el) {
    document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
    if (el) el.classList.add("active");
  }

  // Mobile-only sidebar state; a no-op on desktop where the rail is always visible.
  function setSidebarOpen(open) {
    const sb = document.querySelector(".sidebar");
    if (!sb) return;
    sb.classList.toggle("open", open);
    const scrim = $("#scrim");
    if (scrim) scrim.hidden = !open;
    const btn = $("#menu-toggle");
    if (btn) btn.setAttribute("aria-expanded", String(open));
  }

  // Filter the list to one rail section's renames.
  function setSection(label, ids) {
    activeSection = { label, ids };
    focusId = null;
    activeYear = null;
    searchEl.value = "";
    activeCategory = null;
    chipsEl.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    writeURL();
    render();
    scrollToFilters();
  }

  function goHome() {
    activeSection = null;
    focusId = null;
    activeYear = null;
    searchEl.value = "";
    activeCategory = null;
    resetKinds();
    chipsEl.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    syncFilterButtons();
    writeURL();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function loadData() {
    // Primary source of truth. On GitHub Pages / any http(s) server this just works.
    const res = await fetch("databricks.features.json", { cache: "no-store" });
    if (!res.ok) throw new Error("bad response " + res.status);
    return res.json();
  }

  // ---- document metadata (title + description) ----
  // Deep-linked entries (?id=/#id) are the shareable, crawlable URLs, so give each its
  // own <title> and description; the list view falls back to the page defaults.
  const DEFAULT_TITLE = document.title;
  const DEFAULT_DESC = (document.querySelector('meta[name="description"]') || {}).content || "";
  function setMeta(title, desc) {
    document.title = title;
    const m = document.querySelector('meta[name="description"]');
    if (m && desc) m.setAttribute("content", desc);
  }
  function entryMeta(entry) {
    const succ = entry.successorId && DATA.find((d) => d.id === entry.successorId);
    const title = (succ ? entry.name + " -> " + succ.name : entry.name) + " - REbricked";
    const desc = (whatNote(entry) || factNote(entry) || "").trim();
    setMeta(title, desc || DEFAULT_DESC);
  }

  // ---- rendering ----
  function render() {
    syncEgg();
    // A deep-linked entry (#id / ?id=) gets its own crawlable <title>/description, but
    // it still renders inside the full list - focusEntry() scrolls to and flashes the
    // card rather than collapsing the page down to that single entry.
    const focused = focusId ? DATA.find((d) => d.id === focusId) : null;
    if (focusId && !focused) focusId = null; // unknown id - treat as the plain list
    if (focused) entryMeta(focused);
    else setMeta(DEFAULT_TITLE, DEFAULT_DESC);

    // The kind-filter counts must track this same scope, so update them now.
    updateFilterCounts();

    const q = searchEl.value.trim().toLowerCase();
    let rows = contextRows();

    // The status filter is orthogonal - it narrows whatever's showing.
    if (!allKindsSelected()) {
      rows = rows.filter((d) => activeKinds.has(bucketOf(d)));
    }

    // The timeline year filter is likewise orthogonal.
    if (activeYear) {
      rows = rows.filter((d) => shortYear(changedAt(d)) === activeYear);
    }

    // Newest year on top; within a year, order by status - Active, then Legacy, then
    // Renamed (matching the filter buttons) - and by most recent change inside each.
    rows.sort(byRecency);

    updateHomeExtras();

    if (rows.length === 0) {
      const selectedKinds = FILTERS.filter((f) => f.key !== "all" && activeKinds.has(f.key));
      const kindNote =
        !allKindsSelected() && selectedKinds.length
          ? ` matching <b>${selectedKinds.map((f) => escapeHtml(f.label)).join(", ")}</b>`
          : "";
      const yearNote = activeYear ? ` in <b>${escapeHtml(activeYear)}</b>` : "";
      const line = EMPTY_LINES[emptyIdx++ % EMPTY_LINES.length];
      resultsEl.innerHTML = activeSection
        ? `<div class="empty">Nothing${kindNote}${yearNote} under <b>${escapeHtml(activeSection.label)}</b> - yet.<br>${EGG ? "Either it kept its name, or no one has signed the order yet." : "Either it kept its name, or Databricks hasn't gotten to it."}</div>`
        : `<p class="empty">No results${kindNote}${yearNote}. ${line}</p>`;
      return;
    }

    // Collapse each lineage family to a single card: keep only the first-sorted member of
    // each family (the rest render as its tabs), so a rename chain shows once, not once
    // per name.
    const seenFamily = new Set();
    rows = rows.filter((d) => {
      const key = lineageFamily(d).map((x) => x.id).sort().join("|");
      if (seenFamily.has(key)) return false;
      seenFamily.add(key);
      return true;
    });

    resultsEl.innerHTML = groupedByPeriod(rows, activeSection ? "" : q);
    wireRows();
  }

  // Newest year on top; within a year, order by status - Active, then Legacy, then
  // Renamed (matching the filter buttons) - and by most recent change inside each.
  function byRecency(a, b) {
    const ya = shortYear(changedAt(a));
    const yb = shortYear(changedAt(b));
    if (ya !== yb) return yb.localeCompare(ya);
    const ra = BUCKET_ORDER[bucketOf(a)] ?? 9;
    const rb = BUCKET_ORDER[bucketOf(b)] ?? 9;
    if (ra !== rb) return ra - rb;
    return dateKey(changedAt(b)).localeCompare(dateKey(changedAt(a)));
  }

  // The full lineage family of an entry: every predecessor, the entry itself, and
  // every successor, as one de-duplicated set. Focusing an entry shows this whole
  // set together so the chain nodes have real sibling cards to scroll to.
  function lineageFamily(d) {
    const seen = new Set();
    const out = [];
    [...predecessorsOf(d), d, ...successorsOf(d)].forEach((x) => {
      if (x && !seen.has(x.id)) {
        seen.add(x.id);
        out.push(x);
      }
    });
    return out.sort(byRecency);
  }

  // Group key + label for the chronological dividers: the year of the change.
  function periodOf(d) {
    const y = shortYear(changedAt(d));
    return { key: y || "-", label: y || "undated" };
  }

  // The list is already sorted newest-change-first, so walking it top-to-bottom and
  // emitting a divider each time the year flips groups the cards into a chronological
  // path - one dated section per year, newest at the top.
  function groupedByPeriod(rows, q) {
    const counts = {};
    rows.forEach((d) => {
      const { key } = periodOf(d);
      counts[key] = (counts[key] || 0) + 1;
    });
    let last = null;
    return rows
      .map((d) => {
        const { key, label } = periodOf(d);
        let sep = "";
        if (key !== last) {
          last = key;
          sep = periodSepHTML(label, counts[key]);
        }
        return sep + rowHTML(d, q);
      })
      .join("");
  }

  function periodSepHTML(label, n) {
    const count = `${n} change${n === 1 ? "" : "s"}`;
    return (
      `<div class="year-sep" role="separator" aria-label="Changed in ${escapeAttr(label)} - ${escapeAttr(count)}">` +
      `<span class="year-num">${escapeHtml(label)}</span>` +
      `<span class="year-rule"></span>` +
      `<span class="year-count">${escapeHtml(count)}</span>` +
      `</div>`
    );
  }

  // The spotlight + timeline belong to the neutral Home view; hide them the
  // moment any filter, search, section, or deep link is active.
  function isHome() {
    return (
      !focusId &&
      !activeSection &&
      !activeCategory &&
      !activeYear &&
      allKindsSelected() &&
      searchEl.value.trim() === ""
    );
  }

  function updateHomeExtras() {
    const tl = $("#timeline");
    const sp = $("#spotlight");
    // Home-ish view, ignoring the kind filter: on the main list with no entry/section/
    // category/search open. Toggling a filter must NOT hide the home extras, so neither
    // the timeline nor the spotlight keys off allKindsSelected().
    const onList = !focusId && !activeSection && !activeCategory && searchEl.value.trim() === "";
    if (tl) {
      // The timeline *is* the kind filter's view, so it must stay up even when not all
      // buckets are selected. Also visible while a year is selected.
      const visible = onList || activeYear;
      if (visible) renderTimeline();      // keep segments/heights in sync with the filter
      tl.hidden = !visible;
      tl.querySelectorAll(".tl-bar").forEach((b) =>
        b.classList.toggle("active", b.dataset.year === activeYear)
      );
    }
    // Spotlight stays up across filter toggles and year selections - anything on the
    // main list. It hides only when the user drills into an entry/section/category/search.
    if (sp) sp.hidden = !onList;
    // The quiz/badge banner and the page's intro blurb (the text under the "They changed
    // it" title) are Home invitations - once someone is actively searching, they're just
    // noise above the results, so tuck both away while a query is present. Applies on every
    // device; the "They changed it" title and the filters stay put.
    const searching = searchEl.value.trim() !== "";
    const sub = $(".page-sub");
    if (sub) sub.hidden = searching && !EGG; // the egg's tagline is the joke - keep it up
  }

  // A record's lifecycle as a flow key shared by the chain arrows' colors: a
  // deprecation is amber (slate when legacy), a superseded rename is orange, everything
  // live is green.
  function flowStatusOf(x) {
    if (kindOf(x) === "deprecation") return (statusValue(x) === "legacy") ? "legacy" : "deprecated";
    if (kindOf(x) === "rename" && (statusValue(x) || "current") === "renamed") return "renamed";
    return "active";
  }

  // One family member's card body: its status badge, description, dates, fact, note,
  // and the reference/action footer. The lineage names now live in the bookmark tabs
  // above (see rowHTML); the release pill is removed for now. Returns { spine, html }.
  function memberBody(d) {
    const kind = kindOf(d);
    // `fact` is an array of up to three { note, link }, rendered as a list with a 💡 marker on
    // each item (via CSS ::before); each item carries a 🔗 to its official source.
    const factItems = factList(d);
    const fact = factItems.length
      ? `<ul class="row-fact">${factItems
          .map(
            (f) =>
              `<li class="fact-item">${escapeHtml(f.note)}${
                f.link ? " " + srcLink("", f.link, "Fun fact - source") : ""
              }</li>`
          )
          .join("")}</ul>`
      : "";
    // `occasion` is now { date, link, note } - a dated milestone with its own confirmation.
    // We render its note text (linked to the source), still accepting a bare string.
    const occObj = d.occasion && typeof d.occasion === "object" ? d.occasion : null;
    const occText = occObj ? (occObj.note || "") : (d.occasion || "");
    const occasion = occText
      ? ` · ${srcLink(occText, occObj ? (occObj.link || "") : "", "")}`
      : "";
    let dateText = "", urgent = "", spine = "";
    if (kind === "feature") {
      spine = "is-feature";
      dateText = `Introduced ${dateLinkHTML(d.introducedAt || "?")}${occasion}`;
    } else if (kind === "deprecation") {
      const status = statusValue(d) || "deprecated";
      spine = status === "legacy" ? "is-legacy" : "is-deprecation";
      const verb = status === "legacy" ? "Legacy since" : "Deprecated";
      // Lead with when it was first available/introduced so a deprecation shows its full
      // span (e.g. "Available from 2016 · Deprecated 2024"); the origin date carries its
      // confirmation link like renames do. Falls back to introducedAt if there's no `from`.
      const origin = d.from != null ? d.from : d.introducedAt;
      const intro = dateOf(origin) ? `Available from ${dateLinkHTML(origin)} · ` : "";
      dateText = `${intro}${verb} ${dateLinkHTML(d.deprecatedAt || "?")}${occasion}`;
      // A `removedAt` in the future is a scheduled sunset, not a finished one - saying
      // "Access ended" of a date that has not arrived is simply false, and these dates are
      // routinely announced months ahead (see lakebase-provisioned).
      if (dateOf(d.removedAt)) {
        const ended = !isFutureToken(dateOf(d.removedAt));
        urgent = `<span class="meta-urgent">⚠ Access ${ended ? "ended" : "ends"} ${dateLinkHTML(d.removedAt)}</span>`;
      }
    } else if ((statusValue(d) || "current") === "renamed") {
      spine = "is-former";
      const fromD = dateOf(d.from), toD = dateOf(d.to);
      const span = fromD && toD
        ? `${dateLinkHTML(d.from)} – ${dateLinkHTML(d.to)}`
        : toD ? `until ${dateLinkHTML(d.to)}` : dateLinkHTML(d.from || "?");
      dateText = `In use ${span}${occasion}`;
    } else {
      spine = "is-current";
      dateText = `Current since ${dateLinkHTML(d.from || "?")}${occasion}`;
    }

    // The copy/share actions now ride the card's top-right corner (see rowHTML), and sources
    // live inline, so the body no longer has a footer.
    // Each member's body carries its own date line: "Current since / In use / Introduced …"
    // for live / former / feature members, "Deprecated …" for deprecations. (The flow-chain
    // header omits the current name's year, so the body is where that date now lives.)
    const dateHTML = dateText ? `<span class="date">${dateText}</span>` : "";
    const meta = (dateHTML || urgent)
      ? `<div class="row-meta">${dateHTML}${urgent}</div>`
      : "";
    return {
      spine,
      html: `<p class="row-what">${escapeHtml(whatNote(d))}${whatLink(d) ? " " + srcLink("", whatLink(d), "What it is - official docs") : ""}</p>${meta}${fact}${limitationsHTML(d)}`,
    };
  }

  // `what` is a required { note, link } object: the one-line description plus the official
  // doc it's drawn from. (Older data stored a bare string; tolerate it so a half-migrated
  // file still renders.) These accessors are the only spots that need to know the shape.
  function whatNote(d) {
    const w = d && d.what;
    if (w && typeof w === "object") return w.note || "";
    return typeof w === "string" ? w : "";
  }
  function whatLink(d) {
    const w = d && d.what;
    return w && typeof w === "object" && w.link ? String(w.link) : "";
  }

  // `fact` is a required array of up to three { note, link } - sourced real-but-fun one-liners
  // about this card's thing. (Older data stored a bare string; tolerate it so a half-migrated
  // file still renders.) factNote(d) is the first fact's text, used for share/meta blurbs.
  function factList(d) {
    const f = d && d.fact;
    if (Array.isArray(f))
      return f
        .filter((x) => x && x.note)
        .map((x) => ({ note: String(x.note), link: x.link ? String(x.link) : "" }));
    if (typeof f === "string" && f.trim()) return [{ note: f, link: "" }];
    return [];
  }
  function factNote(d) {
    const l = factList(d);
    return l.length ? l[0].note : "";
  }

  // `status` is a required { value, link, date } object: the lifecycle value (the sole
  // discriminator), the official doc backing it, and the date it was confirmed. (Older data
  // stored a bare string; tolerate it so a half-migrated file still renders.) statusValue is
  // the only spot the rest of the app needs; statusLink/statusDate feed the badge tooltip.
  function statusValue(d) {
    const s = d && d.status;
    if (s && typeof s === "object") return s.value || "";
    return typeof s === "string" ? s : "";
  }
  function statusLink(d) {
    const s = d && d.status;
    return s && typeof s === "object" && s.link ? String(s.link) : "";
  }
  function statusDate(d) {
    const s = d && d.status;
    return s && typeof s === "object" && s.date ? String(s.date) : "";
  }

  // Documented limitations, sourced: a single { note, link, date } - a short summary of the
  // feature's caveats, the official page it came from, and the date it was fetched (shown in
  // the source link's tooltip). Entries with no documented limitations carry no field and
  // render nothing.
  function limitationsHTML(d) {
    const lim = d.limitations;
    if (!lim || typeof lim !== "object" || !lim.note) return "";
    const link = lim.link ? String(lim.link) : "";
    const when = lim.date ? `Limitations - official docs, checked ${lim.date}` : "Limitations - official docs";
    const src = link ? ` ${srcLink("", link, when)}` : "";
    return `<p class="row-limitations"><span class="lim-icon" aria-hidden="true">⚠</span> ` +
      `<span><span class="lim-label">Limitations:</span> ${escapeHtml(lim.note)}${src}</span></p>`;
  }

  // A whole lineage family collapsed into ONE card. Its names read as an inline flow chain
  // in a header strip - former names linking to their own cards, the active name as the
  // inverted "now" chip (see lineageChain) - above the active member's body. The active
  // member's release-maturity pill + status badge ride the right of that strip. `activeD`
  // is the member shown; clicking a former name in the chain deep-links to it, which
  // re-renders the card with that member active.
  function rowHTML(activeD) {
    const body = memberBody(activeD);
    // The status badge is a bookmark on the card's top-right edge (active/latest shows none);
    // the copy/share actions sit on the bottom-right edge, on the badge's line.
    const badge = statusBadge(activeD);
    const corner = badge ? `<span class="fam-badge">${badge}</span>` : "";
    const actions = `<div class="row-actions fam-actions">
            <button class="row-act" data-act="link" title="Copy a link to this entry" aria-label="Copy link to this entry">${ICON.link}</button>
            <button class="row-act" data-act="share" title="Create a LinkedIn post" aria-label="Create a LinkedIn post">${ICON.linkedin}</button>
          </div>`;
    // the maturity stepper rides just below the chain header's hairline, at the top of the body
    const stepper = flowStatusOf(activeD) === "active" ? releaseStepper(activeD) : "";
    const head = `<div class="fam-chainbar">${lineageChain(activeD)}</div>`;
    return `
      <article class="row family-card ${body.spine}" data-id="${escapeAttr(activeD.id)}">
        ${actions}
        ${head}
        ${stepper}
        <div class="fam-body ${body.spine}" data-mid="${escapeAttr(activeD.id)}">${body.html}</div>
        ${corner}
      </article>`;
  }

  // The card's lifecycle badge. The live state (stored as "active", shown elsewhere as
  // "latest") gets NO card badge - only the noteworthy states do. Each maps to a color
  // class: renamed the slate "former" look, etc. Release maturity rides beside it.
  const STATUS_BADGE_CLASS = {
    renamed: "badge-former",
    deprecated: "badge-deprecated",
    legacy: "badge-legacy",
    retired: "badge-retired",
  };
  // The live/"latest" state (stored as "active"). Recognized either way; it shows no badge.
  const LIVE_STATUSES = new Set(["latest", "active"]);
  function statusBadge(d) {
    const s = statusValue(d) || "latest";
    if (LIVE_STATUSES.has(s)) return "";
    const cls = STATUS_BADGE_CLASS[s] || "badge-current";
    const date = statusDate(d);
    const title = date ? ` title="Status confirmed ${escapeAttr(date)}"` : "";
    return `<span class="badge ${cls}"${title}>${escapeHtml(s)}</span>`;
  }

  // Release maturity is its own axis, orthogonal to the lifecycle badge above: a thing can
  // be active-but-Public-Preview or even legacy-but-Beta. `releases` is a stage timeline;
  // the pill shows the LAST stage. A stage is either reached (has a `date`) or merely
  // announced (`is_announced: true`, no date) - an announced stage renders "<Stage> soon"
  // with a dashed border. Only an entry with no `releases` (a superseded name, where
  // maturity is moot) shows no pill.
  const RELEASE_LABELS = {
    "private-preview": "Private Preview",
    "beta": "Beta",
    "public-preview": "Public Preview",
    "ga": "GA",
  };
  function releasePill(d) {
    const rels = d.releases;
    if (!Array.isArray(rels) || !rels.length) return ""; // no timeline -> no pill
    const cur = rels[rels.length - 1];                   // last stage = current maturity
    const label = RELEASE_LABELS[cur.type];
    if (!label) return "";
    const announced = cur.is_announced === true && cur.date == null;
    const text = announced ? label + " soon" : label;
    // full stage history in the tooltip (e.g. "Beta June 2025 -> Public Preview March 2026",
    // or an announced-but-unreached stage as "GA (announced)")
    const hist = rels.map((r) => `${RELEASE_LABELS[r.type] || r.type} ${r.date ? fmtDate(r.date) : "(announced)"}`).join(" -> ");
    // one cool hue per stage; `badge-rel-soon` dashes the border for an announced stage
    const cls = `badge-rel-${escapeAttr(cur.type)}${announced ? " badge-rel-soon" : ""}`;
    // Each release stage now carries a `link` confirming its date; the pill (which shows
    // the current stage) links out to that stage's confirmation when present. The full
    // stage history still rides in the hover tooltip.
    const url = cur.link ? String(cur.link) : "";
    const tip = url ? `${hist} · click for source` : hist;
    if (url) {
      return `<a class="badge ${cls} badge-release badge-release-link" href="${escapeAttr(url)}" ` +
        `target="_blank" rel="noopener" title="${escapeAttr(tip)}">${escapeHtml(text)}</a>`;
    }
    return `<span class="badge ${cls} badge-release" title="${escapeAttr(hist)}">${escapeHtml(text)}</span>`;
  }

  // The same four-stage maturity ramp as releasePill, drawn as a stepper instead of a single
  // pill: one segment per canonical stage (Private Preview -> Beta -> Public Preview -> GA),
  // so the whole journey - and any stage the thing skipped - reads at a glance under the chain
  // header. A reached stage fills with its ramp color; the last reached is the bold "· now";
  // a stage never hit reads hatched; an announced-but-unreached future stage reads dashed.
  const RELEASE_ORDER = ["private-preview", "beta", "public-preview", "ga"];
  const RELEASE_SHORT = {
    "private-preview": "Private",
    "beta": "Beta",
    "public-preview": "Public",
    "ga": "GA",
  };
  function releaseStepper(d) {
    const rels = d.releases;
    if (!Array.isArray(rels) || !rels.length) return ""; // no timeline -> no stepper
    const byType = {};
    rels.forEach((r) => { byType[r.type] = r; });
    // last stage that was actually reached (has a date) = current maturity
    let curType = null;
    rels.forEach((r) => { if (r.date != null) curType = r.type; });
    if (!curType) return ""; // only announced stages, nothing reached yet
    const bars = RELEASE_ORDER.map((type) => {
      const r = byType[type];
      const short = RELEASE_SHORT[type];
      const reached = r && r.date != null;
      const announced = r && r.date == null && r.is_announced === true;
      let segCls, tip;
      if (reached) {
        segCls = "is-on";
        tip = `${RELEASE_LABELS[type]} ${fmtDate(r.date)}`;
      } else if (announced) {
        segCls = "is-soon";
        tip = `${RELEASE_LABELS[type]} (announced)`;
      } else {
        segCls = "is-skip";
        tip = `${RELEASE_LABELS[type]} - not reached`;
      }
      // ramp color rides an inline custom prop; `type` is a trusted constant from RELEASE_ORDER
      const style = segCls === "is-skip" ? "" : ` style="--seg:var(--rel-${type})"`;
      const isNow = type === curType;
      return {
        seg: `<span class="rel-step-seg ${segCls}"${style} title="${escapeAttr(tip)}"></span>`,
        lab: `<span class="rel-step-lab${isNow ? " is-now" : ""}">${escapeHtml(isNow ? `${short} · now` : short)}</span>`,
      };
    });
    return `<div class="rel-stepper" role="img" aria-label="Release maturity: reached ${escapeAttr(RELEASE_LABELS[curType] || curType)}">` +
      `<div class="rel-step-bars">${bars.map((b) => b.seg).join("")}</div>` +
      `<div class="rel-step-labs">${bars.map((b) => b.lab).join("")}</div>` +
      `</div>`;
  }

  // Cross-card links. A card points forward via `successorId` (the name it became,
  // or the product that replaced it); predecessors are whatever points back here.
  // Both walk the full chain so a card shows its entire history in either direction.
  function successorsOf(d) {
    const out = [];
    const seen = new Set([d.id]);
    let cur = d;
    while (cur && cur.successorId && !seen.has(cur.successorId)) {
      const s = DATA.find((x) => x.id === cur.successorId);
      if (!s) break;
      seen.add(s.id);
      out.push(s);
      cur = s;
    }
    return out;
  }
  function predecessorsOf(d) {
    const out = [];
    const seen = new Set([d.id]);
    let frontier = DATA.filter((x) => x.successorId === d.id);
    while (frontier.length) {
      const next = [];
      for (const p of frontier) {
        if (seen.has(p.id)) continue;
        seen.add(p.id);
        out.push(p);
        next.push(...DATA.filter((x) => x.successorId === p.id));
      }
      frontier = next;
    }
    return out;
  }

  // The lineage as one scannable line: predecessors → this card → successors, oldest to
  // newest. Every name but this one links to its own card, so the row still navigates
  // the full history - without the mini-cards that repeated this card's description.
  function lineageChain(d) {
    const preds = predecessorsOf(d).slice().reverse(); // oldest-first
    const succs = successorsOf(d);
    // The "guess the sequel" gag rides the trailing slot of the chain - the made-up *next*
    // name after the live tip. It belongs to the family's tip (its newest name), not to the
    // member in focus, so it shows on every card in the lineage - not only when the current
    // name is the one being viewed. A tip that is deprecated / superseded gets no forecast.
    const tip = succs.length ? succs[succs.length - 1] : d;
    const guess = (kindOf(tip) !== "deprecation" && (statusValue(tip) || "current") !== "renamed")
      ? oddsBadge(tip) : "";
    // The chain always renders: the card's title now lives here as the "now" node
    // (styled as an inverted chip), so even a card with no predecessors, successors,
    // or forecast still shows its name.
    // A node is "former" - struck through - when its own record is a superseded rename
    // or a deprecation, whether it's the card's own name or a predecessor in the chain.
    const isFormer = (x) =>
      kindOf(x) === "deprecation" ||
      (kindOf(x) === "rename" && (statusValue(x) || "current") === "renamed");
    // Compact start-date token for a node: its `from` (or a feature's introducedAt), as
    // "2026-07" -> "07’26", a bare year -> "’26". Shows when each name began.
    const nodeDate = (x) => {
      const s = String(dateOf(x.from) || dateOf(x.introducedAt) || "");
      const yr = shortYear(s);
      if (!yr) return "";
      const mm = /^\d{4}-(\d{2})/.exec(s);
      return mm ? `${mm[1]}’${yr.slice(2)}` : `’${yr.slice(2)}`;
    };
    const node = (x, isNow) => {
      const nm = x.name || currentNameOf(x);
      const former = isFormer(x) ? " former" : "";
      const date = nodeDate(x);
      const dateHTML = date ? `<span class="chain-yr">${escapeHtml(date)}</span>` : "";
      if (isNow) {
        return `<span class="chain-node now${former}">${escapeHtml(nm)}${dateHTML}</span>`;
      }
      return `<a class="chain-node${former}" href="#${escapeAttr(encodeURIComponent(x.id))}" ` +
        `title="Open “${escapeAttr(nm)}”">${escapeHtml(nm)}${dateHTML}</a>`;
    };
    // Each arrow is colored by the change it represents, not the card being viewed:
    // the left-hand node is the thing that changed, so the arrow takes its status color
    // (amber for a deprecation hop, orange for a rename hop, green at the live tip).
    const flowClass = (x) => {
      if (!x) return "flow-active"; // forecast tail: colored by the live tip before it
      if (kindOf(x) === "deprecation") return (statusValue(x) === "legacy") ? "flow-legacy" : "flow-deprecated";
      if (kindOf(x) === "rename" && (statusValue(x) || "current") === "renamed") return "flow-renamed";
      return "flow-active";
    };
    const seq = [
      ...preds.map((p) => ({ el: node(p, false), src: p })),
      { el: node(d, true), src: d },
      ...succs.map((s) => ({ el: node(s, false), src: s })),
    ];
    if (guess) seq.push({ el: guess, src: null }); // forecast rides the last, future-name slot
    // Chronological order: the oldest name leads on the left and the flow runs
    // past -> present -> (forecast) rightward. Arrows point right - toward the newer
    // name - each colored by the older (left) node, the thing that changed.
    const inner = seq.map((item, i) =>
      (i ? `<span class="chain-flow ${flowClass(seq[i - 1].src)}" aria-hidden="true">→</span>` : "") + item.el
    ).join("");
    return `<div class="lineage-chain">${inner}</div>`;
  }

  // A relationship section: label + one linked mini-card per related entry, each
  // pulling its name, status, date, and description from that other record and
  // linking to it (click jumps to the card via the #id route). Retained for reference;
  // the card now shows lineage inline via lineageChain().
  function relSection(label, items) {
    if (!items.length) return "";
    const plural = items.length > 1 ? "s" : "";
    const rows = items.map((x) => {
      const nm = x.name || currentNameOf(x);
      const when = changedAt(x);
      return `<a class="rel-item" href="#${escapeAttr(encodeURIComponent(x.id))}" title="Open “${escapeAttr(nm)}”">` +
        `<span class="rel-head">` +
          `<span class="rel-name">${escapeHtml(nm)}</span>` +
          statusBadge(x) +
          (when ? `<span class="rel-when">${escapeHtml(shortYear(when))}</span>` : "") +
          `<span class="rel-arrow" aria-hidden="true">↗</span>` +
        `</span>` +
        (whatNote(x) ? `<span class="rel-what">${escapeHtml(whatNote(x))}</span>` : "") +
      `</a>`;
    }).join("");
    return `<div class="rel-group"><span class="rel-label">${escapeHtml(label)}${plural}</span><div class="rel-items">${rows}</div></div>`;
  }

  // The AI-guess button. No fake odds - just an invitation to have the "AI" make up
  // the next name. The button carries the whole made-up shortlist; the first click
  // reveals the seeded guess and each later click rolls a new one. Seed is
  // deterministic per entry so the first guess doesn't flicker between renders.
  function oddsBadge(d) {
    const preds = Array.isArray(d.prediction) ? d.prediction.filter(Boolean) : [];
    if (!preds.length) return "";
    const start = hashStr(d.id + "p") % preds.length;
    return `<button class="odds-btn" data-preds="${escapeAttr(JSON.stringify(preds))}" data-i="${start}" title="Our AI's best guess at the next rebrand" aria-label="${EGG ? "Executive Order" : "Ask Genie"}">✨ ${EGG ? "Executive Order" : "Ask Genie"}</button>`;
  }

  // The AI-guess button reveals a made-up next name: a beat of "thinking", then the
  // button's own label becomes ✨ <the guess>, keeping the same styling and position.
  // Click it again to roll a new one - it cycles through the entry's shortlist.
  function revealPrediction(btn) {
    if (btn.classList.contains("thinking")) return; // ignore clicks mid-"thinking"
    let preds;
    try { preds = JSON.parse(btn.dataset.preds || "[]"); } catch (e) { preds = []; }
    if (!preds.length) return;
    let i = parseInt(btn.dataset.i, 10) || 0;
    // First reveal shows the seeded index; every click after that advances to a new one.
    if (btn.dataset.revealed === "1") i = (i + 1) % preds.length;
    btn.dataset.i = String(i);
    btn.classList.add("thinking");
    btn.textContent = "✨ thinking…";
    const finish = () => {
      btn.classList.remove("thinking");
      btn.classList.add("odds-guessed");
      btn.dataset.revealed = "1";
      btn.title = "Not a real forecast. We made this up. Click for another.";
      btn.textContent = `✨ ${preds[i]}`;
    };
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) finish();
    else setTimeout(finish, 650);
  }

  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  // A feature renders just its current name, clickable to copy a "yes, that's real" line.
  function featureTrail(d, q) {
    const when = dateOf(d.introducedAt) ? escapeAttr(dateOf(d.introducedAt)) : "";
    return `<span class="current feature-name" data-name="${escapeAttr(d.name)}" data-feature="1" data-when="${when}" title="click to copy">${highlight(d.name, q)}</span>`;
  }

  // Each name in a product's history is its own card; the title is just this card's
  // name. Predecessors/successors are shown as their own linked cards below.
  // A former name carries its current name too, so clicking it copies a correction
  // that points forward - not one that mislabels the old name as the current one.
  function renameTrail(d, q) {
    const name = d.name || d.id;
    const renamed = (statusValue(d) || "current") === "renamed";
    const current = renamed ? currentNameOf(d) : "";
    // Only treat it as "former" for copy purposes when we actually know the name
    // it became; otherwise fall back to the plain current-name correction.
    const isFormer = renamed && current && current !== name && !current.startsWith("(");
    // The title reads the same across every card type - plain, not struck. The
    // "former" signal lives in the status pill and the struck node in the lineage
    // chain, so the title stays consistent (data-former still drives the copy text).
    const cls = "current";
    const abbr = d.abbr ? ` (${highlight(d.abbr, q)})` : "";
    const attrs = isFormer ? ` data-former="1" data-current="${escapeAttr(current)}"` : "";
    const tip = isFormer ? "click to copy the current name" : "click to copy a correction";
    return `<span class="${cls}" data-name="${escapeAttr(name)}"${attrs} title="${tip}">${highlight(name, q)}${abbr}</span>`;
  }

  // A deprecation's title is just the deprecated name; the successor (if any) is its
  // own linked card in the Successor section below. Clicking it copies a correction
  // that names the replacement rather than presenting the dead name as current.
  function depTrail(d, q) {
    const current = currentNameOf(d);
    const hasSuccessor = current && !current.startsWith("(");
    const attrs = ` data-dep="1" data-old="${escapeAttr(d.name)}"` +
      (hasSuccessor ? ` data-current="${escapeAttr(current)}"` : "");
    // Same plain title as every other card type; the removal year now lives in the
    // date strip, and the DEPRECATED pill carries the state.
    return `<span class="current dep-name" data-name="${escapeAttr(d.name)}"${attrs} title="click to copy a correction">${highlight(d.name, q)}</span>`;
  }

  function renderError() {
    resultsEl.innerHTML = `
      <div class="error">
        <p><strong>Couldn't load <code>databricks.features.json</code>.</strong></p>
        <p>If you opened this file directly, your browser blocked the fetch.<br>
        Serve it over http instead - from this folder run:</p>
        <p><code>python -m http.server</code></p>
        <p>then open <code>http://localhost:8000</code>. It's a static site; that's all it needs.</p>
      </div>`;
  }

  function renderChips() {
    // Category chips are hidden - the chips row renders empty.
    chipsEl.innerHTML = "";
    chipsEl.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeSection = null; // category chips override a rail-section filter
        focusId = null;
        activeYear = null;
        setActiveNav(null);
        const cat = chip.dataset.cat;
        activeCategory = activeCategory === cat ? null : cat;
        chipsEl.querySelectorAll(".chip").forEach((c) =>
          c.classList.toggle("active", c.dataset.cat === activeCategory)
        );
        writeURL();
        render();
      });
    });
  }

  function renderCounter() {
    const el = $("#counter-text");
    if (!el) return;
    if (EGG) {
      el.innerHTML = "<b>0</b> days since<br>the last rename";
      return;
    }
    // days since the most recent change (rename or deprecation) anywhere in the dataset
    const latest = DATA
      .map(changedAt)
      .filter(Boolean)
      .sort((a, b) => dateKey(a).localeCompare(dateKey(b)))
      .pop();
    const days = daysSince(latest);
    if (days == null) {
      el.textContent = "change date unknown";
      return;
    }
    el.innerHTML = `<b>${days}</b> day${days === 1 ? "" : "s"} since<br>the last change`;
  }

  // The footer's freshness line comes from the data itself: the newest `verified` date.
  function renderFooterLine() {
    const el = $("#footer-line");
    if (!el) return;
    const latest = DATA.map((d) => d.verified).filter(Boolean).sort().pop();
    if (latest) {
      el.textContent = `Accurate as of ${latest}. Given the subject, it may already be wrong.`;
    }
  }

  // ---- interactions ----
  function wireStaticControls() {
    let searchTrackTimer = null;
    let searchWasEmpty = searchEl.value.trim() === "";
    searchEl.addEventListener("input", () => {
      activeSection = null; // manual typing clears any rail-section filter
      focusId = null;
      activeYear = null;
      setActiveNav(null);
      writeURL();
      render();
      // On mobile you often type while scrolled deep into the list; the filtered
      // results then sit above the viewport, off-screen. When a search *begins*
      // (empty -> non-empty), bring the filters/results back into view. Only
      // upward - never yank the page down on someone already looking at the top.
      const isEmpty = searchEl.value.trim() === "";
      if (searchWasEmpty && !isEmpty) revealFiltersIfBelow();
      searchWasEmpty = isEmpty;
      // Track the settled query, not every keystroke. Terms are product names, not PII.
      clearTimeout(searchTrackTimer);
      searchTrackTimer = setTimeout(() => {
        const q = searchEl.value.trim().toLowerCase();
        if (q.length >= 2) track("search", { term: q });
      }, 800);
    });

    // The "/" badge in the search box: click it to clear the current query and
    // refocus, ready to type again. Dispatching a real input event reuses the
    // handler above (reset + re-render) so clearing behaves like typing to empty.
    const slashKey = $(".topsearch .slash");
    if (slashKey) {
      slashKey.addEventListener("click", () => {
        searchEl.value = "";
        searchEl.dispatchEvent(new Event("input", { bubbles: true }));
        searchEl.focus();
      });
    }

    // Back/forward and pasted-in-place links.
    window.addEventListener("hashchange", () => { applyRoute(); render(); });

    // Quiz overlay controls.
    const quizBanner = $("#quiz-banner");
    if (quizBanner) quizBanner.addEventListener("click", () => { track("quiz-open", { source: "rail" }); setSidebarOpen(false); openQuiz(); });
    const quizClose = $("#quiz-close");
    if (quizClose) quizClose.addEventListener("click", closeQuiz);
    const quizEl = $("#quiz");
    if (quizEl) quizEl.addEventListener("click", (e) => { if (e.target === quizEl) closeQuiz(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && quizEl && !quizEl.hidden) closeQuiz();
    });
    // Keep Tab inside open dialogs (they're aria-modal).
    wireModalTrap(quizEl);

    // "New" overlay: no, you may not create a product. Pick one to rename.
    const newModal = $("#new-modal");
    wireModalTrap(newModal);
    const newClose = $("#new-close");
    if (newClose) newClose.addEventListener("click", closeNewModal);
    if (newModal) newModal.addEventListener("click", (e) => { if (e.target === newModal) closeNewModal(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && newModal && !newModal.hidden) closeNewModal();
    });

    const rouletteBtn = $("#roulette");
    if (rouletteBtn) rouletteBtn.addEventListener("click", () => { track("roulette"); roulette(); });

    // The brand logo is the other way home.
    const brand = $("#side-brand");
    if (brand) brand.addEventListener("click", () => {
      setActiveNav(document.querySelector(".nav-item[data-home]"));
      setSidebarOpen(false);
      goHome();
    });

    const sideNew = $("#side-new");
    if (sideNew) sideNew.addEventListener("click", () => { track("new-modal-open"); openNewModal(); });

    const themeToggle = $("#theme-toggle");
    if (themeToggle) themeToggle.addEventListener("click", () => {
      const root = document.documentElement;
      const cur = root.dataset.theme || "light";
      const next = cur === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("rebricked-theme", next); } catch (e) {}
      track("theme-toggle", { theme: next });
    });

    // Mobile: the hamburger opens the rail; the scrim, a nav pick, or Escape closes it.
    const menuBtn = $("#menu-toggle");
    if (menuBtn) menuBtn.addEventListener("click", () => {
      const sb = document.querySelector(".sidebar");
      setSidebarOpen(!(sb && sb.classList.contains("open")));
    });
    const scrim = $("#scrim");
    if (scrim) scrim.addEventListener("click", () => setSidebarOpen(false));
    document.addEventListener("keydown", (e) => {
      const sb = document.querySelector(".sidebar");
      if (e.key === "Escape" && sb && sb.classList.contains("open")) setSidebarOpen(false);
    });

    // Dark by default; an explicit choice (saved) always wins. Mirrors the head script.
    try {
      const saved = localStorage.getItem("rebricked-theme");
      document.documentElement.dataset.theme = saved || "dark";
    } catch (e) {
      document.documentElement.dataset.theme = "dark";
    }

    // ESC leaves the easter egg (unless a modal/quiz owns the key right now).
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && EGG && !document.querySelector(".quiz-backdrop:not([hidden])")) revokeEgg();
    });

    // "/" focuses search, like every tool this audience already lives in.
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== searchEl) {
        e.preventDefault();
        searchEl.focus();
      }
    });
  }

  // Keep Tab cycling inside a modal while it's open.
  function wireModalTrap(modalEl) {
    if (!modalEl) return;
    modalEl.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const focusables = Array.from(modalEl.querySelectorAll("button:not(:disabled)"))
        .filter((b) => !b.hidden && b.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  // ---- "New" gag: nothing here is ever new, it's renamed ----
  let newReturnFocus = null;

  function predictionPool() {
    // Living products only - you can't rename what's already retired.
    return DATA.filter((d) => kindOf(d) !== "deprecation" && Array.isArray(d.prediction) && d.prediction.length);
  }

  function openNewModal() {
    const el = $("#new-modal");
    if (!el) return;
    el.hidden = false;
    document.body.classList.add("modal-open");
    newReturnFocus = document.activeElement;
    const closeBtn = $("#new-close");
    if (closeBtn) closeBtn.focus();
    renderNewNameForm();
  }

  function closeNewModal() {
    const el = $("#new-modal");
    if (!el) return;
    el.hidden = true;
    document.body.classList.remove("modal-open");
    if (newReturnFocus && document.body.contains(newReturnFocus)) newReturnFocus.focus();
    newReturnFocus = null;
  }

  function renderNewSuggestion() {
    const body = $("#new-body");
    if (!body) return;
    const pool = predictionPool();
    if (pool.length === 0) {
      body.innerHTML = `<p class="quiz-msg">No products left to rename. Someone check on the roadmap.</p>`;
      return;
    }
    const pick = pool[Math.floor(Math.random() * pool.length)];
    body.innerHTML =
      `<p class="new-copy">Why would you need a <b>new</b> product? Around here we don't create products - we <b>rename</b> the ones we already have. It's cheaper, it ships faster, and it comes with a keynote slide.</p>` +
      `<p class="new-suggest">May we suggest: <b>${escapeHtml(currentNameOf(pick))}</b> <span class="arrow">→</span> <b>${escapeHtml(pick.prediction[Math.floor(Math.random() * pick.prediction.length)])}</b></p>` +
      `<p class="new-fine">Not a real roadmap. We made this up - but give it a year.</p>` +
      `<div class="quiz-actions">` +
      `<div class="new-links">` +
      `<button class="quiz-see" id="new-entry" data-id="${escapeAttr(pick.id)}">see the entry ↗</button>` +
      `<button class="quiz-see" id="new-yours">suggest yours</button>` +
      `</div>` +
      `<button class="quiz-next" id="new-again">Suggest another</button>` +
      `</div>`;
    const again = $("#new-again");
    if (again) again.addEventListener("click", renderNewSuggestion);
    const yours = $("#new-yours");
    if (yours) yours.addEventListener("click", renderNewNameForm);
    const see = $("#new-entry");
    if (see) see.addEventListener("click", () => { closeNewModal(); focusEntry(see.dataset.id); });
  }

  // The "truth" - deadpan realities about naming things at Databricks. Naming is
  // done to you, not by you.
  const TRUTHS = [
    "Here's the truth: you don't get to name it. Around here we don't create products - we rename the ones we already have. It's cheaper, ships faster, and comes with a keynote slide.",
    "The truth: whatever you call it, the Naming Committee renamed it before you finished typing. Every product name must legally contain “Lakeflow”, “Genie”, or “Unity”.",
    "The truth: it'll ship under that name for about a year, marinate through two summits and a leadership offsite, and come back with a “Mosaic AI” prefix nobody asked for.",
    "The truth: naming rights require a keynote slot, a rebrand budget, and at least one acquisition - none of which a new product currently has.",
    "The truth: your name is far too clear and memorable. It would never survive next year's rebrand.",
  ];
  let truthIdx = 0;

  // Step one: ask the user to name their new brand / product / feature.
  function renderNewNameForm() {
    const body = $("#new-body");
    if (!body) return;
    body.innerHTML =
      `<p class="new-copy">So you want to launch something new. What's the <b>brand, product, or feature</b> called?</p>` +
      `<input type="text" id="new-name-input" class="new-input" maxlength="60" autocomplete="off" ` +
      `placeholder="e.g. Lakeflow Genie Unity One" aria-label="Your new brand, product, or feature name" />` +
      `<div class="quiz-actions end">` +
      `<button class="quiz-next" id="new-submit">Tell me the truth</button>` +
      `</div>`;
    const input = $("#new-name-input");
    if (input) input.focus();
    const go = () => renderNewTruth(input ? input.value.trim() : "");
    const submit = $("#new-submit");
    if (submit) submit.addEventListener("click", go);
    if (input) input.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
  }

  // Step two: the deadpan truth - now that they've committed to a name. Where we can,
  // we tell them what it'll *actually* get renamed to (a made-up next name from the pool).
  function renderNewTruth(name) {
    const body = $("#new-body");
    if (!body) return;
    const line = TRUTHS[truthIdx++ % TRUTHS.length];
    const lead = name
      ? `<p class="new-suggest">“${escapeHtml(name)}”? Bold choice.</p>`
      : `<p class="new-suggest">A nameless product. Even bolder.</p>`;
    // A plausible fake "next name" for their product, borrowed from the prediction pool.
    const pool = predictionPool();
    let renamed = "";
    if (name && pool.length) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const to = pick.prediction[Math.floor(Math.random() * pick.prediction.length)];
      renamed = `<p class="new-suggest">Give it a year and “${escapeHtml(name)}” ships as <b>${escapeHtml(to)}</b>.</p>`;
    }
    body.innerHTML =
      lead +
      `<p class="new-copy">${escapeHtml(line)}</p>` +
      renamed +
      `<p class="new-fine">Naming is done to you, not by you.</p>` +
      `<div class="quiz-actions">` +
      `<div class="new-links">` +
      `<button class="quiz-see" id="new-retry">try another name</button>` +
      `</div>` +
      `<button class="quiz-next" id="new-back">Fine, you pick</button>` +
      `</div>`;
    const retry = $("#new-retry");
    if (retry) retry.addEventListener("click", renderNewNameForm);
    const back = $("#new-back");
    if (back) back.addEventListener("click", renderNewSuggestion);
  }

  // Play the one-shot highlight, then drop the class so it never lingers on the element.
  // A lingering `flash` would keep the card in its animated state and (before this) pin
  // its spine to the accent color, so a swapped-back card never returned to its own hue.
  function flashOnce(el) {
    if (!el) return;
    void el.offsetWidth; // restart the animation even on a repeat trigger
    el.classList.add("flash");
    el.addEventListener("animationend", () => el.classList.remove("flash"), { once: true });
  }

  // Wire one result card's controls. Scoped per-card so an in-place chain swap can re-wire
  // just the replaced card, without doubling listeners on every other card on the page.
  function wireCard(card) {
    // per-card actions: deep link + shareable blurb, targeting the active member.
    card.querySelectorAll(".row-act").forEach((btn) => {
      btn.addEventListener("click", () => {
        const body = btn.closest(".fam-body");
        const d = DATA.find((x) => x.id === (body ? body.dataset.mid : card.dataset.id));
        if (!d) return;
        if (btn.dataset.act === "link") {
          const url = entryURL(d.id);
          track("copy-link", { id: d.id });
          copy(url).then((ok) =>
            toast(ok ? `Link copied - ${url}` : "Copy failed - select it manually.")
          );
        } else if (btn.dataset.act === "share") {
          track("share", { id: d.id });
          shareEntryLinkedIn(d);
        }
      });
    });

    // Lineage chain: clicking a name swaps THIS card to that member in place - its body,
    // chain, status cluster and spine all repaint while every other card on the page stays
    // put (no list filtering, no navigation). A modifier-click still falls through to the
    // #id link, so a name can be opened in a new tab or deep-linked.
    card.querySelectorAll("a.chain-node").forEach((a) => {
      a.addEventListener("click", (e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const id = decodeURIComponent((a.getAttribute("href") || "").replace(/^#/, ""));
        const member = DATA.find((x) => x.id === id);
        if (!member) return; // unknown - let the browser follow the link
        e.preventDefault();
        const tmp = document.createElement("template");
        tmp.innerHTML = rowHTML(member).trim();
        const fresh = tmp.content.firstElementChild;
        if (!fresh) return;
        card.replaceWith(fresh);
        wireCard(fresh);
        flashOnce(fresh);
        track("lineage-open", { id });
      });
    });

    // the AI-prediction reveal
    card.querySelectorAll(".odds-btn").forEach((btn) => {
      btn.addEventListener("click", () => { track("guess-name"); revealPrediction(btn); });
    });

    // copy-as-you-were-wrong: clicking any card title copies a snappy correction.
    // A former/deprecated name copies the name it became - never itself as "current".
    card.querySelectorAll(".current, .dep-name").forEach((el) => {
      el.addEventListener("click", () => {
        const name = el.dataset.name;
        let text;
        if (el.dataset.feature) {
          const when = el.dataset.when ? ` (since ${el.dataset.when})` : "";
          text = `Yes, "${name}" is a real Databricks feature${when}.`;
        } else if (el.dataset.dep) {
          text = el.dataset.current
            ? `Actually, "${el.dataset.old}" is deprecated - use "${el.dataset.current}" now.`
            : `Actually, "${el.dataset.old}" is deprecated.`;
        } else if (el.dataset.former) {
          text = `Actually, "${name}" is the old name - it's "${el.dataset.current}" now.`;
        } else {
          text = `Actually, it's called "${name}" now.`;
        }
        copy(text).then((ok) =>
          toast(ok ? `Copied: ${text}` : "Copy failed - select it manually.")
        );
      });
    });
  }

  function wireRows() {
    resultsEl.querySelectorAll(".family-card").forEach(wireCard);
  }

  function roulette() {
    if (DATA.length === 0) return;
    // clear filters so the pick is always visible
    setActiveNav(null);
    activeSection = null;
    focusId = null;
    activeYear = null;
    searchEl.value = "";
    activeCategory = null;
    resetKinds();
    chipsEl.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    syncFilterButtons();
    render();

    const rows = resultsEl.querySelectorAll(".row");
    if (rows.length === 0) return;

    // Pick the winner up front, at random, avoiding an immediate repeat.
    let target = Math.floor(Math.random() * rows.length);
    if (rows.length > 1) {
      while (rows[target].dataset.id === lastRouletteId) {
        target = Math.floor(Math.random() * rows.length);
      }
    }
    lastRouletteId = rows[target].dataset.id;

    // A short beat of fake suspense, then land on the pre-chosen target. The beat is a fixed
    // number of ticks (about half a second in all): it used to scale with the row count, which
    // was fine at 30 entries and meant a wait of several seconds at 300.
    const TICKS = 8;
    let ticks = Math.min(TICKS, rows.length);
    let i = 0;
    let lit = null;
    const spin = () => {
      if (lit) lit.classList.remove("flash");
      lit = rows[i % rows.length];
      lit.classList.add("flash");
      i++;
      if (ticks-- > 0) {
        // 40ms at the start, easing out to about 95ms on the last tick.
        setTimeout(spin, 40 + (1 - ticks / TICKS) * 55);
      } else {
        lit.classList.remove("flash");
        const winner = rows[target];
        winner.classList.add("flash");
        winner.scrollIntoView({ behavior: "smooth", block: "center" });
        // The roulette shows the full list, so the URL must reflect that state -
        // writing the entry hash here would reload into a different (focused) view.
        writeURL();
        brickConfetti();
      }
    };
    spin();
  }

  // ---- quiz: "guess the current name" ----
  const QUIZ_LENGTHS = { easy: 5, medium: 10 };
  const QUIZ_KEYS = ["A", "B", "C", "D"]; // Millionaire-style answer labels
  // marks[] holds one true/false per answered question, driving the money-tree ladder.
  const quizState = { difficulty: null, score: 0, total: 0, streak: 0, answered: false, asked: [], lastId: null, marks: [], recipient: null };
  let quizReturnFocus = null; // element to restore focus to when the dialog closes

  function quizLength() {
    return QUIZ_LENGTHS[quizState.difficulty] || QUIZ_LENGTHS.easy;
  }

  // Entries that pose a fair "what's it called now?" question: renames (old → current)
  // and deprecations with a named replacement.
  function quizPool() {
    if (quizState.difficulty === "medium") {
      // One current card per capability keeps both the definition and its answer unambiguous.
      return DATA.filter((d) => statusValue(d) === "active" && whatNote(d));
    }
    return DATA.filter((d) => {
      const k = kindOf(d);
      // a former name whose current name is knowable, or a deprecation with a successor
      if (k === "rename") return (statusValue(d) === "renamed") && !currentNameOf(d).startsWith("(");
      if (k === "deprecation") return !currentNameOf(d).startsWith("(");
      return false;
    });
  }

  // The prompt is the old/deprecated name; the answer is its current name.
  function quizPrompt(d) {
    return d.name;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function openQuiz() {
    const el = $("#quiz");
    if (!el) return;
    quizState.score = 0;
    quizState.total = 0;
    quizState.streak = 0;
    quizState.asked = [];
    quizState.lastId = null;
    quizState.marks = [];
    quizState.recipient = null;
    quizState.difficulty = null;
    el.hidden = false;
    document.body.classList.add("modal-open");
    quizReturnFocus = document.activeElement;
    const closeBtn = $("#quiz-close");
    if (closeBtn) closeBtn.focus();
    renderDifficultyPicker();
  }

  function renderDifficultyPicker() {
    const body = $("#quiz-body");
    const title = $("#quiz-title");
    const tag = $(".quiz-tag");
    const scorebar = $(".quiz-scorebar");
    const ladder = $("#quiz-ladder");
    if (!body) return;
    if (title) title.textContent = "Choose your challenge";
    if (tag) tag.textContent = "How well do you know the Databricks name game?";
    if (scorebar) scorebar.hidden = true;
    if (ladder) ladder.innerHTML = "";
    body.innerHTML =
      `<div class="quiz-difficulties">` +
      `<button class="quiz-difficulty" data-difficulty="easy">` +
      `<span class="quiz-difficulty-level">Associate</span>` +
      `<span class="quiz-difficulty-title">Guess the current name</span>` +
      `<span class="quiz-difficulty-copy">5 questions · old name → current name</span></button>` +
      `<button class="quiz-difficulty" data-difficulty="medium">` +
      `<span class="quiz-difficulty-level">Professional</span>` +
      `<span class="quiz-difficulty-title">Name that feature</span>` +
      `<span class="quiz-difficulty-copy">10 questions · definition → feature name</span></button>` +
      `</div>`;
    body.querySelectorAll(".quiz-difficulty").forEach((btn) => {
      btn.addEventListener("click", () => startQuiz(btn.dataset.difficulty));
    });
  }

  function startQuiz(difficulty) {
    if (!QUIZ_LENGTHS[difficulty]) return;
    quizState.difficulty = difficulty;
    const title = $("#quiz-title");
    const tag = $(".quiz-tag");
    const scorebar = $(".quiz-scorebar");
    if (title) title.textContent = difficulty === "medium" ? "Name that feature" : "Guess the current name";
    if (tag) tag.textContent = difficulty === "medium"
      ? "Match the definition to the Databricks feature."
      : "It kept getting renamed. Did you keep up?";
    if (scorebar) scorebar.hidden = false;
    track("quiz-start", { difficulty });
    renderLadder();
    nextQuestion();
  }

  // Directory of the current page, so links resolve at "/" and at "/rebricked/".
  function pageDir() {
    return location.pathname.replace(/[^/]*$/, "");
  }

  // The shared link is the badge page for this score (badges/<n>-of-5/) - a real page
  // with Open Graph tags, so the badge shows in the preview. Only reachable once the
  // round is complete, which is also the only time the share button is shown.
  function quizResultURL() {
    // Both certifications use the existing five-tier badge set. Professional has
    // ten questions, so convert its score proportionally onto the 0..5 badge scale.
    const badgeScore = Math.round((quizState.score / quizLength()) * 5);
    const suffix = quizState.difficulty === "medium" ? "-professional" : "";
    const url = new URL(location.origin + pageDir() + "badges/" + badgeScore + "-of-5" + suffix + "/");
    if (quizState.recipient) {
      url.searchParams.set("name", quizState.recipient);
    }
    return url.toString();
  }

  function shareQuizLinkedIn() {
    const pct = quizState.total
      ? Math.round((quizState.score / quizState.total) * 100)
      : 0;
    const link = withUTM(quizResultURL(), {
      source: "linkedin", medium: "social", campaign: "quiz-share",
    });
    const text =
      `I scored ${quizState.score}/${quizState.total} (${pct}%) on REbricked - the quiz for ` +
      `how well you know Databricks features and their ever-changing names. Think you can beat me? ${link}`;
    const shareUrl =
      "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(link);
    copy(text).then((ok) => {
      toast(ok ? "Score copied - paste it into your LinkedIn post." : "Opening LinkedIn…");
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    });
  }

  // If the page was opened from a shared ?quiz=score-total link, show the challenge.
  function renderChallenge() {
    const el = $("#challenge");
    if (!el) return;
    const raw = new URLSearchParams(location.search).get("quiz");
    const m = raw && /^(\d+)-(\d+)$/.exec(raw);
    if (!m) { el.hidden = true; return; }
    const score = Number(m[1]);
    const total = Number(m[2]);
    if (!total || total > 999 || score > total) { el.hidden = true; return; }
    const pct = Math.round((score / total) * 100);
    el.innerHTML =
      `<span class="ch-badge">Challenge</span>` +
      `<span class="ch-text">Someone scored <b>${score}/${total}</b> (${pct}%) on the quiz - think you can beat them?</span>` +
      `<button class="ch-btn" id="ch-take">Take the quiz</button>`;
    el.hidden = false;
    const btn = $("#ch-take");
    if (btn) btn.addEventListener("click", openQuiz);
  }

  function closeQuiz() {
    const el = $("#quiz");
    if (!el) return;
    el.hidden = true;
    document.body.classList.remove("modal-open");
    if (quizReturnFocus && document.body.contains(quizReturnFocus)) quizReturnFocus.focus();
    quizReturnFocus = null;
  }

  function updateQuizScore() {
    const s = $("#quiz-score");
    if (s) s.textContent = `Score ${quizState.score} / ${quizState.total}`;
    const st = $("#quiz-streak");
    if (st) st.textContent = quizState.streak >= 2 ? `🔥 ${quizState.streak} in a row` : "";
    // Sharing sends the named badge page, so only offer it once a name was entered.
    const share = $("#quiz-share");
    if (share) share.hidden = quizState.total < quizLength();
  }

  // The money-tree ladder: one segment per question - answered ones show
  // correct/miss, the current (or next) one is lit in accent red.
  function renderLadder() {
    const el = $("#quiz-ladder");
    if (!el) return;
    let html = "";
    for (let n = 0; n < quizLength(); n++) {
      let cls = "quiz-rung";
      if (n < quizState.marks.length) cls += quizState.marks[n] ? " done" : " miss";
      else if (n === quizState.marks.length) cls += " now";
      html += `<div class="${cls}"></div>`;
    }
    el.innerHTML = html;
  }

  function nextQuestion() {
    const body = $("#quiz-body");
    const pool = quizPool();
    if (!body || pool.length < 4) {
      if (body) body.innerHTML = `<p class="quiz-msg">Not enough data to build a quiz yet.</p>`;
      return;
    }
    // End the round after the question count configured for this difficulty.
    if (quizState.total >= quizLength()) {
      finishQuiz();
      return;
    }
    quizState.answered = false;
    updateQuizScore();

    // Cycle through the pool without repeats; once every entry has been asked,
    // start a fresh pass but never repeat the question we just showed.
    let candidates = pool.filter((d) => !quizState.asked.includes(d.id));
    if (candidates.length === 0) {
      quizState.asked = [];
      candidates = pool.filter((d) => d.id !== quizState.lastId);
      if (candidates.length === 0) candidates = pool;
    }
    const fixedFirst = quizState.difficulty === "medium" && quizState.total === 0
      ? candidates.find((d) => d.id === "genie-one")
      : null;
    const correct = fixedFirst || candidates[Math.floor(Math.random() * candidates.length)];
    quizState.asked.push(correct.id);
    quizState.lastId = correct.id;
    const isMedium = quizState.difficulty === "medium";
    const answer = isMedium ? correct.name : currentNameOf(correct);
    let distractors;
    if (isMedium) {
      // Professional first uses every real former name from this feature's rename
      // chain. Any empty slots come only from this same card's fictional predictions,
      // so the decoys stay specific to the feature being asked about.
      const formerNames = predecessorsOf(correct)
        .filter((d) => statusValue(d) === "renamed")
        .slice()
        .reverse()
        .map((d) => d.name);
      const sameCardPredictions = shuffle(
        (correct.prediction || []).filter((n) => n && n !== answer)
      );
      distractors = [...formerNames, ...sameCardPredictions];
    } else {
      // Associate starts with this product's own fictional future names, then fills
      // from other current and predicted names across the catalogue.
      const ownPreds = Array.isArray(correct.prediction) ? correct.prediction : [];
      const repl = correct.successorId && DATA.find((d) => d.id === correct.successorId);
      const seedPreds = repl ? [...ownPreds, ...(repl.prediction || [])] : ownPreds;
      const own = shuffle(seedPreds.filter((n) => n && n !== answer));
      const others = shuffle(
        DATA.flatMap((d) => [currentNameOf(d), ...(d.prediction || [])])
          .filter((n) => n && n !== answer && !n.startsWith("("))
      );
      distractors = [...own.slice(0, 3), ...others];
    }
    const seen = new Set([answer]);
    const options = [answer];
    for (const n of distractors) {
      if (options.length >= 4) break;
      if (!seen.has(n)) { seen.add(n); options.push(n); }
    }
    const choices = shuffle(options);

    renderLadder();
    body.innerHTML =
      `<p class="quiz-progress">Question ${quizState.total + 1} of ${quizLength()} · ${isMedium ? "Professional" : "Associate"}</p>` +
      (isMedium
        ? `<p class="quiz-q">Which feature matches this definition?</p><p class="quiz-definition">${escapeHtml(whatNote(correct))}</p>`
        : `<p class="quiz-q">What is <span class="quiz-name">${escapeHtml(quizPrompt(correct))}</span> called now?</p>`) +
      `<div class="quiz-opts">` +
      choices
        .map(
          (c, idx) =>
            `<button class="quiz-opt" data-name="${escapeAttr(c)}">` +
            `<span class="quiz-opt-in"><span class="quiz-key">${QUIZ_KEYS[idx]}</span>` +
            `<span class="quiz-val">${escapeHtml(c)}</span></span></button>`
        )
        .join("") +
      `</div>` +
      `<div class="quiz-foot" id="quiz-foot"></div>`;

    body.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => answerQuestion(btn, answer, correct));
    });
  }

  function answerQuestion(btn, answer, entry) {
    if (quizState.answered) return;
    quizState.answered = true;
    const opts = $("#quiz-body").querySelectorAll(".quiz-opt");
    const right = btn.dataset.name === answer;

    // Lock in the pick and hold - the "is that your final answer?" beat - then reveal.
    opts.forEach((o) => { o.disabled = true; });
    btn.classList.add("locked");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setTimeout(() => {
      btn.classList.remove("locked");
      quizState.total++;
      quizState.marks.push(right);
      if (right) { quizState.score++; quizState.streak++; }
      else { quizState.streak = 0; }

      opts.forEach((o) => {
        if (o.dataset.name === answer) o.classList.add("correct");
        else if (o === btn) o.classList.add("wrong");
      });
      updateQuizScore();
      renderLadder();

      const foot = $("#quiz-foot");
      if (foot) {
        const verdict = right
          ? `<span class="quiz-ok">Correct - you kept up.</span>`
          : `<span class="quiz-no">Nope - it moved on without you.</span>`;
        const done = quizState.total >= quizLength();
        // The entry opens in a new tab so the quiz stays open behind it.
        foot.innerHTML =
          (quizState.difficulty === "medium"
            ? `<p class="quiz-chain"><span class="new">${escapeHtml(answer)}</span></p>`
            : `<p class="quiz-chain"><span class="old">${escapeHtml(quizPrompt(entry))}</span>` +
              `<span class="arw">→</span><span class="new">${escapeHtml(answer)}</span></p>`) +
          `<p class="quiz-expl">${verdict} ${escapeHtml(whatNote(entry))}</p>` +
          `<div class="quiz-actions">` +
          `<a class="quiz-see" href="${escapeAttr(entryURL(entry.id))}" target="_blank" rel="noopener">see the entry ↗</a>` +
          `<button class="quiz-next">${done ? "See results" : "Next →"}</button>` +
          `</div>`;
        const next = foot.querySelector(".quiz-next");
        if (next) next.addEventListener("click", nextQuestion);
      }
    }, reduceMotion ? 0 : 1000);
  }

  function finishQuiz() {
    const body = $("#quiz-body");
    if (!body) return;
    const pct = Math.round((quizState.score / quizLength()) * 100);
    let verdict;
    if (pct === 100) verdict = "Flawless. You've been reading the release notes.";
    else if (pct >= 60) verdict = "Not bad - you mostly kept up with the renaming.";
    else if (pct >= 20) verdict = "Rough. In fairness, so is keeping track of this.";
    else verdict = "It's fine. Everything got renamed since you last looked anyway.";

    body.innerHTML =
      `<div class="quiz-result">` +
      `<p class="quiz-final">You scored <b>${quizState.score} / ${quizLength()}</b> <span class="quiz-pct">(${pct}%)</span></p>` +
      `<p class="quiz-verdict">${escapeHtml(verdict)}</p>` +
      `<form class="quiz-recipient" id="quiz-recipient">` +
      `<p class="quiz-recipient-title">Put your name on the badge <span class="quiz-recipient-optional">(optional)</span></p>` +
      `<div class="quiz-recipient-fields">` +
      `<label>Name<input class="new-input" id="quiz-name" name="name" autocomplete="name" maxlength="60"></label>` +
      `</div>` +
      `<p class="quiz-recipient-note">Leave it blank for an unnamed badge. Your name is encoded in the badge link; no account is needed.</p>` +
      `<div class="quiz-recipient-actions">` +
      `<button class="quiz-next" type="submit">Show my badge ↗</button>` +
      `<button class="quiz-share" id="quiz-share" type="button" title="Share your badge on LinkedIn">` +
      `<svg viewBox="0 0 24 24" width="14" height="14" class="li-ic" aria-hidden="true">` +
      `<path d="M4.98 3.5A2.5 2.5 0 1 1 2.5 6 2.5 2.5 0 0 1 4.98 3.5zM3 8.98h4V21H3zM9.5 8.98h3.83v1.64h.05a4.2 4.2 0 0 1 3.78-2.08c4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.34c0-1.27-.02-2.9-1.77-2.9s-2.04 1.38-2.04 2.81V21h-4z" />` +
      `</svg><span>Share on LinkedIn</span></button>` +
      `</div>` +
      `</form>` +
      `</div>`;
    // A perfect round gets the same celebratory brick shower as a roulette landing.
    if (quizState.score === quizLength()) brickConfetti();
    const recipientForm = $("#quiz-recipient");
    // The name is optional: an empty field just yields an unnamed badge.
    function saveQuizRecipient() {
      if (!recipientForm || !recipientForm.reportValidity()) return false;
      const nameInput = $("#quiz-name");
      const name = nameInput ? nameInput.value.trim().replace(/\s+/g, " ") : "";
      quizState.recipient = name || null;
      updateQuizScore();
      return true;
    }
    if (recipientForm) recipientForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!saveQuizRecipient()) return;
      track("quiz-badge-created", { score: quizState.score, difficulty: quizState.difficulty });
      window.open(quizResultURL(), "_blank", "noopener");
    });
    const share = $("#quiz-share");
    if (share) share.addEventListener("click", () => {
      if (!saveQuizRecipient()) return;
      shareQuizLinkedIn();
    });
  }

  // ---- deep links / routing ----
  // #<id> opens one entry on its own; the query string carries everything else:
  // ?q=<search>, ?s=<rail section>, ?cat=<category>, ?kind=<filter>, ?year=<year>.
  function applyRoute() {
    const hash = decodeURIComponent((location.hash || "").replace(/^#/, "")).trim();
    if (hash && DATA.some((d) => d.id === hash)) {
      focusEntry(hash, { push: false });
      return;
    }
    // No (valid) hash - make sure we're not stuck focused on a stale entry.
    focusId = null;
    const params = new URLSearchParams(location.search);
    // ?id=<id> is the crawler-safe deep link: LinkedIn (and most link previews) drop
    // the #fragment, so shared entry links carry the id in the query string instead.
    const idParam = (params.get("id") || "").trim();
    if (idParam && DATA.some((d) => d.id === idParam)) {
      focusEntry(idParam, { push: false });
      return;
    }
    const q = (params.get("q") || "").trim();
    if (q) {
      searchEl.value = q;
      activeSection = null;
      setActiveNav(null);
    }
    const s = params.get("s");
    if (s) {
      const item = NAV.flatMap((g) => g.items).find((it) => it.label === s && it.ids);
      if (item) {
        activeSection = { label: item.label, ids: item.ids };
        document.querySelectorAll(".nav-item").forEach((n) => {
          const lbl = n.querySelector(".label");
          n.classList.toggle("active", !!lbl && lbl.textContent === s);
        });
      }
    }
    const cat = params.get("cat");
    if (cat && DATA.some((d) => d.category === cat)) {
      activeCategory = cat;
      chipsEl.querySelectorAll(".chip").forEach((c) =>
        c.classList.toggle("active", c.dataset.cat === cat)
      );
    }
    const kind = params.get("kind");
    if (kind !== null) {
      // Comma-separated list of selected kinds; an empty value means none selected.
      activeKinds = new Set(kind.split(",").filter((k) => KIND_KEYS.includes(k)));
      syncFilterButtons();
    }
    const year = params.get("year");
    if (year && /^\d{4}$/.test(year)) activeYear = year;
  }

  function focusEntry(id, { push = true } = {}) {
    focusId = id;
    activeSection = null;
    activeCategory = null;
    activeYear = null;
    resetKinds();
    searchEl.value = "";
    setActiveNav(null);
    chipsEl.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    syncFilterButtons();
    if (push) writeURL();
    render();
    // Land on the entry inside the full list: scroll to its card and flash it, instead
    // of collapsing the page to that single card. Deferred a frame so the freshly
    // rendered cards exist before we measure and scroll.
    requestAnimationFrame(() => revealEntry(id));
  }

  // Bring an entry's card into view within the full list. Its lineage family renders as
  // one card keyed on the first-sorted member, so the target may currently show a
  // sibling: find that family card, swap it in place to the requested member (the same
  // in-place swap a lineage-node click performs), then scroll to it and flash.
  function revealEntry(id) {
    const target = DATA.find((d) => d.id === id);
    if (!target) { scrollToFilters(); return; }
    let card = rowEl(id);
    if (!card) {
      const familyIds = new Set(lineageFamily(target).map((x) => x.id));
      card = [...resultsEl.querySelectorAll(".family-card")].find((c) =>
        familyIds.has(c.dataset.id)
      );
    }
    if (!card) { scrollToFilters(); return; }
    if (card.dataset.id !== id) {
      const tmp = document.createElement("template");
      tmp.innerHTML = rowHTML(target).trim();
      const fresh = tmp.content.firstElementChild;
      if (fresh) {
        card.replaceWith(fresh);
        wireCard(fresh);
        card = fresh;
      }
    }
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    flashOnce(card);
  }

  // Resolve a card element by its entry id, quoting the value so ids with odd
  // characters still select cleanly.
  function rowEl(id) {
    return resultsEl.querySelector(`.row[data-id="${cssAttr(id)}"]`);
  }

  function cssAttr(v) {
    return String(v).replace(/["\\]/g, "\\$&");
  }

  // Scroll a card into view. By default it lands just below the sticky top bar
  // (matching scrollToFilters' offset), so it isn't tucked under the header. Pass
  // anchorViewportY to instead place the card's top at that viewport height - used by
  // lineage hops to keep the card near where the user clicked - clamped so it never
  // hides under the top bar.
  function scrollRowIntoView(el, anchorViewportY) {
    const topbar = $(".topbar");
    const offset = (topbar ? topbar.offsetHeight : 0) + 12;
    const desiredViewportY =
      anchorViewportY == null ? offset : Math.max(offset, anchorViewportY);
    const y = el.getBoundingClientRect().top + window.scrollY - desiredViewportY;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  // Drilling into a section or a single entry should reveal the filters + results, not
  // the page title and quiz banner above them. Land on the filters block, just below the
  // sticky top bar, instead of scrolling to the very top (which on mobile leaves the
  // matches off-screen).
  function scrollToFilters() {
    const anchor = $("#filters");
    if (!anchor) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const topbar = $(".topbar");
    const offset = (topbar ? topbar.offsetHeight : 0) + 12;
    const y = anchor.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  // Like scrollToFilters, but only scrolls *up* - a no-op when the filters are
  // already at or above the sticky top bar. Used when a search begins so results
  // aren't stranded off-screen, without tugging the page for someone at the top.
  function revealFiltersIfBelow() {
    const anchor = $("#filters");
    if (!anchor) return;
    const topbar = $(".topbar");
    const offset = (topbar ? topbar.offsetHeight : 0) + 12;
    const y = anchor.getBoundingClientRect().top + window.scrollY - offset;
    if (window.scrollY > y) window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  // Reflect current state into the address bar without spamming history.
  // Everything applyRoute() can read must be written here, or views stop being shareable.
  function writeURL() {
    let url = location.pathname;
    if (focusId) {
      url += "#" + encodeURIComponent(focusId);
    } else {
      const params = new URLSearchParams();
      const q = searchEl.value.trim();
      if (q) params.set("q", q);
      if (activeSection) params.set("s", activeSection.label);
      if (activeCategory) params.set("cat", activeCategory);
      if (!allKindsSelected()) params.set("kind", [...activeKinds].join(","));
      if (activeYear) params.set("year", activeYear);
      const qs = params.toString();
      if (qs) url += "?" + qs;
    }
    try { history.replaceState(null, "", url); } catch (e) {}
  }

  function entryURL(id) {
    return location.origin + location.pathname + "#" + encodeURIComponent(id);
  }

  // Crawler-safe deep link for sharing. Link previews (LinkedIn, Slack, etc.) strip the
  // #fragment, so the entry id rides in the query string; applyRoute() honors ?id=.
  function entryShareURL(id) {
    return "https://rebricked.org/?id=" + encodeURIComponent(id);
  }

  // Append UTM params to a URL's query string - kept before any #fragment so analytics
  // can read them (a fragment query is invisible to the server/tracker). Falsy values
  // are dropped. GoatCounter records utm_source/utm_campaign as the referrer campaign.
  function withUTM(url, params) {
    const hashAt = url.indexOf("#");
    const base = hashAt === -1 ? url : url.slice(0, hashAt);
    const hash = hashAt === -1 ? "" : url.slice(hashAt);
    const qs = Object.keys(params)
      .filter((k) => params[k])
      .map((k) => "utm_" + k + "=" + encodeURIComponent(params[k]))
      .join("&");
    if (!qs) return url;
    return base + (base.indexOf("?") === -1 ? "?" : "&") + qs + hash;
  }

  // Walk the successor chain to the end - the card that nothing supersedes.
  function headOf(d) {
    const seen = new Set([d.id]);
    let cur = d;
    while (cur && cur.successorId && !seen.has(cur.successorId)) {
      const s = DATA.find((x) => x.id === cur.successorId);
      if (!s) break;
      seen.add(s.id);
      cur = s;
    }
    return cur;
  }

  function currentNameOf(d) {
    const head = headOf(d);
    if (head && head !== d) return head.name;
    if (kindOf(d) === "deprecation") return d.replacement || "(retired - no successor)";
    return d.name || d.id;
  }

  // The name a rename left behind. A superseded record (status "renamed") already
  // carries the old name as its own `name`; a surviving record keeps prior names in
  // `aliases`, newest-first, so aliases[0] is the immediately-previous name.
  function formerNameOf(d) {
    if (kindOf(d) !== "rename") return "";
    if ((statusValue(d) || "current") === "renamed") return d.name || "";
    return (d.aliases && d.aliases[0]) || "";
  }

  // Lead with the latest change, even when the reader selected an older name.
  function cardBlurb(chain, link) {
    const tip = chain[chain.length - 1];
    const previous = chain[chain.length - 2];
    const state = statusValue(tip);
    const paragraphs = [];
    const when = field => dateOf(field) ? " in " + fmtDate(dateOf(field)) : "";

    if (previous) {
      paragraphs.push(`Databricks renamed “${previous.name}” to “${tip.name}”${when(previous.to)}.`);
    }
    if (state === "retired") {
      paragraphs.push(`Databricks retired “${tip.name}”${when(tip.removedAt)}.`);
    } else if (state === "deprecated") {
      paragraphs.push(`Databricks deprecated “${tip.name}”${when(tip.deprecatedAt)}.`);
    } else if (state === "legacy") {
      paragraphs.push(`Databricks lists “${tip.name}” as a legacy feature.`);
    } else if (!previous) {
      paragraphs.push(`Databricks introduced “${tip.name}”${when(tip.introducedAt)}.`);
    }

    const replacement = tip.replacement || DATA.find(entry => entry.id === tip.successorId)?.name;
    if (replacement) paragraphs.push(`Replacement: ${replacement}`);
    paragraphs.push(whatNote(tip));
    if (chain.length > 2) {
      paragraphs.push(`Name history (oldest first):\n${chain.map(entry => entry.name).join(" → ")}`);
    }
    paragraphs.push(`Details and sources: ${link}`);
    paragraphs.push("#Databricks #DataEngineering #Rebricked");
    return "@" + paragraphs.filter(Boolean).join("\n\n");
  }

  // Follow rename edges only: replacements of deprecated products are not renames.
  function shareRenameChain(d) {
    const chain = [d];
    const seen = new Set([d.id]);
    let cur = d;
    while (true) {
      const previous = DATA.find((x) => statusValue(x) === "renamed" && x.successorId === cur.id && !seen.has(x.id));
      if (!previous) break;
      chain.unshift(previous); seen.add(previous.id); cur = previous;
    }
    cur = d;
    while (statusValue(cur) === "renamed" && cur.successorId && !seen.has(cur.successorId)) {
      const next = DATA.find((x) => x.id === cur.successorId);
      if (!next) break;
      chain.push(next); seen.add(next.id); cur = next;
    }
    return chain;
  }

  // Prepare an image and editable post text without opening a link-only share dialog.
  function shareEntryLinkedIn(d) {
    const link = withUTM(entryShareURL(d.id), {
      source: "linkedin", medium: "social", campaign: "card-share", content: d.id,
    });
    const dialog = document.createElement("dialog");
    dialog.className = "share-dialog";
    dialog.setAttribute("aria-labelledby", "share-title");
    dialog.innerHTML = `<div class="share-head"><div><h2 id="share-title">Create a LinkedIn post</h2><p>Download the image and copy the text for your post.</p></div><button type="button" class="share-close" aria-label="Close">×</button></div>
      <canvas class="share-preview" width="1200" height="630" aria-label="Preview of the image to download"></canvas>
      <label class="share-label" for="share-text">Post text</label><textarea id="share-text" rows="5"></textarea>
      <div class="share-buttons"><button type="button" class="share-download">Download image</button><button type="button" class="share-copy">Copy text</button></div>`;
    document.body.appendChild(dialog);
    const canvas = dialog.querySelector("canvas");
    const text = dialog.querySelector("textarea");
    const chain = shareRenameChain(d);
    text.value = cardBlurb(chain, link);
    const download = dialog.querySelector(".share-download");
    download.disabled = true;
    drawShareImage(canvas, d, chain, () => { download.disabled = false; });
    dialog.querySelector(".share-close").onclick = () => dialog.close();
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => dialog.remove());
    dialog.querySelector(".share-copy").onclick = async () => {
      const ok = await copy(text.value);
      toast(ok ? "Post text copied." : "Select and copy the post text.");
      if (!ok) { text.focus(); text.select(); }
    };
    download.onclick = () => {
      const a = document.createElement("a");
      a.download = `rebricked-${d.id}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    dialog.showModal();
    dialog.querySelector(".share-close").focus();
  }

  function drawShareImage(canvas, d, chain, ready) {
    const c = canvas.getContext("2d");
    const count = chain.length;
    const rename = count > 1;
    const ink = "#10161e", muted = "#596573", orange = "#eb5929";
    const margin = 60, right = canvas.width - margin;
    const nameX = rename ? 276 : margin;
    const rowHeight = count > 2 ? 110 : rename ? 126 : 200;
    const end = 112 + count * rowHeight;
    const status = statusValue(d);
    const heading = rename ? "Name history" : {
      active: "Feature", retired: "Retired", legacy: "Legacy", deprecated: "Deprecated"
    }[status] || status;
    const caption = rename
      ? (count === 2 ? "1 rename" : `${count - 1} renames`)
      : fmtDate(dateOf(d.introducedAt || d.from || d.deprecatedAt));

    function font(size, weight = 400) {
      c.font = `${weight} ${size}px "Helvetica Neue", Arial, sans-serif`;
    }
    function text(value, x, y, color, align = "left") {
      c.fillStyle = color;
      c.textAlign = align;
      c.fillText(value, x, y);
    }
    function rule(x, y, width, height, color) {
      c.fillStyle = color;
      c.fillRect(x, y, width, height);
    }

    // Measure before resizing the canvas so even long descriptions fit above the footer.
    font(25);
    const description = [];
    let line = "";
    for (const word of whatNote(d).split(/\s+/)) {
      const candidate = line ? line + " " + word : word;
      if (line && c.measureText(candidate).width > right - margin) {
        description.push(line);
        line = word;
      } else line = candidate;
    }
    if (line) description.push(line);
    canvas.height = Math.max(630, end + 155 + description.length * 34);
    canvas.setAttribute("aria-label", chain.map(entry => entry.name).join(" → "));
    rule(0, 0, canvas.width, canvas.height, "#fafaf8");
    font(32, 700);
    text("Databricks", margin, 70, ink);
    const divider = margin + c.measureText("Databricks").width + 24;
    rule(divider, 46, 3, 25, orange);
    font(30);
    text(heading, divider + 24, 70, muted);
    font(23, 500);
    text(caption, right, 68, muted, "right");
    rule(margin, 108, right - margin, 2, "#cfd4d8");

    // Keep the entire name on one line, with the same type scale across the timeline.
    let size = count > 2 ? 46 : 60;
    font(size, 700);
    while (size > 24 && chain.some(entry => c.measureText(entry.name).width > right - nameX)) {
      font(--size, 700);
    }
    chain.forEach((entry, i) => {
      const top = 112 + i * rowHeight;
      const mid = top + rowHeight / 2;
      const former = i < count - 1;
      if (!former) rule(0, top, canvas.width, rowHeight, ink);
      if (rename) {
        const start = dateOf(entry.from) || (i && dateOf(chain[i - 1].to));
        const when = fmtDate(start || dateOf(entry.to)).replace(/^([A-Za-z]{3})[a-z]+ /, "$1 ");
        if (!start) {
          font(17);
          text("Until", margin, mid - 10, muted);
        }
        font(21, 500);
        text(when, margin, mid + (start ? 7 : 17), former ? muted : "#fff");
        if (former) {
          if (i) rule(194, top, right - 194, 1, "#d4d9dd");
          // Draw the arrow as a path so its weight does not depend on font support.
          c.beginPath();
          c.moveTo(222, mid - 21);
          c.lineTo(222, mid + 20);
          c.moveTo(207, mid + 5);
          c.lineTo(222, mid + 20);
          c.lineTo(237, mid + 5);
          c.strokeStyle = orange;
          c.lineWidth = 5;
          c.lineJoin = c.lineCap = "round";
          c.stroke();
        } else {
          rule(212, mid - 10, 20, 20, orange);
        }
      }
      font(size, 700);
      text(entry.name, nameX, mid + size * 0.34, former ? muted : "#fff");
      if (former) rule(nameX, mid, c.measureText(entry.name).width, 3, muted);
    });

    font(25);
    description.forEach((part, i) => text(part, margin, end + 52 + i * 34, "#37424d"));
    const footer = canvas.height - 98;
    rule(margin, footer, right - margin, 2, "#d4d9dd");
    font(25, 700);
    text("rebricked.org", right, footer + 57, ink, "right");
    const logo = new Image();
    logo.onload = () => { c.drawImage(logo, margin, footer + 17, 170, 65); ready(); };
    logo.onerror = () => { text("REbricked", margin, footer + 57, ink); ready(); };
    logo.src = "assets/logo.svg";
  }

  // ---- year timeline (Home) ----
  // Filter buckets in stacking order (top → bottom of each bar); the class suffix
  // colors the segment and its legend swatch, mirroring the status badges.
  const TL_BUCKETS = [
    { key: "current", label: "Latest" },
    { key: "renamed", label: "Renamed" },
    { key: "deprecation", label: "Legacy" },
  ];
  // Per-year counts split by bucket. Computed once - the data is fixed after load;
  // only which buckets are shown changes as the filter toggles.
  let TL_DATA = null;
  let tlRenderedKey = null; // buckets last drawn, so an unrelated re-render doesn't re-animate
  function timelineData() {
    if (TL_DATA) return TL_DATA;
    const byYear = {};
    DATA.forEach((d) => {
      const y = shortYear(changedAt(d));
      if (!y) return;
      const slot = byYear[y] || (byYear[y] = { current: 0, renamed: 0, deprecation: 0 });
      slot[bucketOf(d)]++;
    });
    TL_DATA = { years: Object.keys(byYear).sort(), byYear };
    return TL_DATA;
  }

  // Current release stage, tallied per stage - but only for entries that are LIVE now
  // (the same `current` bucket the "Latest" filter uses). Maturity is meaningless for the
  // other two lifecycles and would lie if counted: a superseded former name freezes at
  // whatever stage it last recorded (e.g. Databricks Delta reads "Private Preview" from
  // 2018), and a deprecated/legacy thing is being retired, not sitting "at GA". The
  // "current" stage of a live entry is the last one actually reached (has a date); entries
  // with no `releases` - or only announced-but-unreached stages - are skipped too, so
  // `total` is the count of live features that carry a real maturity. Computed once.
  let STAGE_DATA = null;
  function stageData() {
    if (STAGE_DATA) return STAGE_DATA;
    const counts = {};
    RELEASE_ORDER.forEach((t) => (counts[t] = 0));
    let total = 0;
    DATA.forEach((d) => {
      if (bucketOf(d) !== "current") return; // renamed + deprecated: maturity is moot
      const rels = d.releases;
      if (!Array.isArray(rels) || !rels.length) return;
      let cur = null;
      rels.forEach((r) => { if (r.date != null) cur = r.type; });
      if (cur && counts[cur] != null) { counts[cur]++; total++; }
    });
    STAGE_DATA = { counts, total };
    return STAGE_DATA;
  }

  // The chart's view switch, shared by both lenses. Selecting a tab only reskins the
  // chart - it never touches the active filter, year, or search.
  function tlTabsHTML() {
    const tab = (v, label) =>
      `<button class="tl-tab" type="button" data-view="${v}" role="tab" aria-selected="${tlView === v}">${escapeHtml(label)}</button>`;
    return `<span class="tl-tabs" role="tablist" aria-label="Chart view">${tab("year", "By year")}${tab("stage", "By stage")}</span>`;
  }
  function wireTlTabs(el) {
    el.querySelectorAll(".tl-tab").forEach((t) => {
      t.addEventListener("click", () => {
        const v = t.dataset.view;
        if (v === tlView) return;
        tlView = v;
        tlRenderedKey = null; // force a rebuild (+ re-animate) on the next render
        track("timeline-view", { view: v });
        renderTimeline();
      });
    });
  }

  function renderTimeline() {
    const el = $("#timeline");
    if (!el) return;
    const { years, byYear } = timelineData();
    if (years.length === 0) { el.hidden = true; return; }

    if (tlView === "stage") { renderStageTimeline(el); return; }

    // Only the buckets the filter currently shows - this is what makes the plot react.
    // Heights rescale to the tallest *visible* year, so hiding a bucket redraws rather
    // than blanks the graph.
    const active = TL_BUCKETS.filter((b) => activeKinds.has(b.key));
    const key = active.map((b) => b.key).join(",") || "none";
    // Same buckets already on screen? Skip the rebuild (and its animation); the
    // selected-year highlight is refreshed separately in updateHomeExtras.
    if (key === tlRenderedKey && el.querySelector(".tl-bar")) return;
    tlRenderedKey = key;

    const totals = years.map((y) => active.reduce((s, b) => s + byYear[y][b.key], 0));
    const max = Math.max(1, ...totals);
    const filtered = active.length < TL_BUCKETS.length;

    const bars = years.map((y, i) => {
      const total = totals[i];
      const h = Math.round((total / max) * 100);
      // One stacked slice per active bucket; flex-grow carries its share of the bar.
      const segs = active.map((b) => {
        const n = byYear[y][b.key];
        if (!n) return "";
        return `<span class="tl-seg tl-seg-${b.key}" style="flex-grow:${n}" title="${n} ${escapeHtml(b.label)}"></span>`;
      }).join("");
      const label = `${total} change${total === 1 ? "" : "s"} in ${escapeHtml(y)}${filtered ? " (filtered)" : ""}`;
      return `<button class="tl-bar" data-year="${escapeAttr(y)}" style="--h:${h}%;--i:${i}" title="${label}" aria-label="${label}"><span class="tl-n">${total}</span><span class="tl-h">${segs}</span></button>`;
    }).join("");

    const axis = years
      .map((y) => `<span class="tl-y" data-year="${escapeAttr(y)}">'${escapeHtml(y.slice(2))}</span>`)
      .join("");
    const legend = active
      .map((b) => `<span class="tl-key"><i class="tl-dot tl-seg-${b.key}"></i>${escapeHtml(b.label)}</span>`)
      .join("");

    el.setAttribute("aria-label", "Changes per year");
    el.innerHTML =
      `<div class="tl-title">${tlTabsHTML()}<span class="tl-hint">- click a bar to filter</span>` +
      `<span class="tl-legend">${legend}</span></div>` +
      `<div class="tl-plot">${bars}</div>` +
      `<div class="tl-axis">${axis}</div>`;
    wireTlTabs(el);

    el.querySelectorAll(".tl-bar").forEach((b) => {
      b.addEventListener("click", () => {
        const y = b.dataset.year;
        // toggle off if the same year is clicked again
        activeYear = activeYear === y ? null : y;
        if (activeYear) track("timeline-year", { year: activeYear });
        focusId = null;
        activeSection = null;
        activeCategory = null;
        searchEl.value = "";
        setActiveNav(null);
        chipsEl.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        writeURL();
        render();
      });
    });
    // Re-apply the selected-year highlight after a rebuild.
    el.querySelectorAll(".tl-bar").forEach((b) =>
      b.classList.toggle("active", b.dataset.year === activeYear)
    );
  }

  // "By stage" lens: the current release maturity of every staged entry, as ordered
  // horizontal bars (Private Preview -> Beta -> Public Preview -> GA). The ramp is an
  // ordered journey and the split is heavily GA-weighted, so bars - not a pie - keep the
  // order legible and the small stages readable. Each bar is directly labeled, so identity
  // never rests on the cool-hue ramp alone (the previews are close in hue). Display-only:
  // it reads the whole dataset and doesn't react to the status filter or feed the list.
  function renderStageTimeline(el) {
    // Already on screen? Skip the rebuild (and its grow animation). A tab switch resets
    // tlRenderedKey to null, so the deliberate switch into this lens still re-animates.
    if (tlRenderedKey === "stage" && el.querySelector(".tl-stage")) return;
    const { counts, total } = stageData();
    // Only the stages actually populated - an empty ramp rung (e.g. nothing in Private
    // Preview right now) would read as a broken bar, so drop it; it returns the moment
    // something lands there.
    const stages = RELEASE_ORDER.filter((t) => counts[t] > 0);
    const max = Math.max(1, ...stages.map((t) => counts[t]));
    const rows = stages.map((t, i) => {
      const n = counts[t];
      const w = Math.round((n / max) * 100);
      const share = total ? Math.round((n / total) * 100) : 0;
      const label = RELEASE_LABELS[t] || t;        // full name - tooltip + aria
      const short = RELEASE_SHORT[t] || label;      // compact axis label (Private / Public / …)
      const tip = `${label} - ${n} of ${total} (${share}%)`;
      // `t` is a trusted constant from RELEASE_ORDER, safe to interpolate into the var name.
      return `<div class="tl-srow" style="--i:${i}" title="${escapeAttr(tip)}">` +
        `<span class="tl-slabel"><i class="tl-dot" style="background:var(--rel-${t})"></i>${escapeHtml(short)}</span>` +
        `<span class="tl-strack"><span class="tl-sfill" style="width:${w}%;background:var(--rel-${t});--i:${i}"></span></span>` +
        `<span class="tl-sval">${n}</span></div>`;
    }).join("");
    const summary = stages.map((t) => `${RELEASE_LABELS[t] || t} ${counts[t]}`).join(", ");
    el.setAttribute("aria-label", `Live features by current release stage: ${summary}`);
    el.innerHTML =
      `<div class="tl-title">${tlTabsHTML()}<span class="tl-hint">- current release stage</span></div>` +
      `<div class="tl-stage" role="img" aria-label="${escapeAttr(summary)}">${rows}</div>` +
      `<div class="tl-stage-foot">${total} live features by their current stage. Renamed and deprecated names are excluded - maturity is moot for them.</div>`;
    wireTlTabs(el);
    tlRenderedKey = "stage";
  }

  // ---- sponsor banner (Home) ----
  // Fills the #spotlight slot at the top of Home (it used to hold "On this month").
  // updateHomeExtras() still owns when the slot shows. The logo is the white wordmark on
  // its own dark chip, so it reads the same in both themes (the ink variant of the file has
  // no visible "S" on a light panel).
  function renderSpotlight() {
    const el = $("#spotlight");
    if (!el) return;
    const href = "https://finopsway.com/?utm_source=rebricked&utm_medium=sponsor&utm_campaign=home-banner";
    el.innerHTML =
      `<a class="sp-sponsor" href="${escapeAttr(href)}" target="_blank" rel="noopener sponsored">` +
      `<span class="sp-tag">Sponsored by</span>` +
      `<span class="sp-logo"><img src="assets/finopsway.png" width="72" height="15" alt="FinOpsWay" /></span>` +
      `<span class="sp-text">A free browser extension that shows Databricks costs right in your workspace.</span>` +
      `<span class="sp-link">Get it →</span></a>`;
    el.querySelector("a").addEventListener("click", () => track("sponsor-click", { surface: "app", to: "finopsway" }));
  }

  // ---- brick confetti (roulette landing) ----
  function brickConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.createElement("div");
    layer.className = "confetti";
    for (let i = 0; i < 18; i++) {
      const b = document.createElement("span");
      b.className = "brick";
      b.textContent = "🧱";
      b.style.left = Math.random() * 100 + "vw";
      b.style.animationDelay = (Math.random() * 0.35).toFixed(2) + "s";
      b.style.animationDuration = (1.1 + Math.random() * 0.9).toFixed(2) + "s";
      b.style.fontSize = (14 + Math.random() * 16).toFixed(0) + "px";
      layer.appendChild(b);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 2400);
  }

  // ---- helpers ----
  function haystack(d) {
    return [
      d.name,           // every card's own name
      d.abbr,           // rename cards
      d.replacement,    // deprecations without a successor card
      d.category,
      whatNote(d),
      ...(d.aliases || []),
    ]
      .filter(Boolean)
      .join(" | ")
      .toLowerCase();
  }

  // A card's "when": a rename card's is when that name took effect (`from`); a
  // deprecation's is when it was removed, else deprecated; a feature's is introduced.
  // When the change this entry represents actually happened - so the timeline files
  // each event under the year it occurred, not when the name first existed.
  //   feature     -> introduced
  //   deprecation -> deprecated (fall back to removed if that's all we have)
  //   rename      -> a superseded name's change is when the new name took over (to);
  //                  the surviving current name's change is when it took effect (from).
  function changedAt(d) {
    const k = kindOf(d);
    if (k === "feature") return dateOf(d.introducedAt) || "";
    if (k === "deprecation") return dateOf(d.deprecatedAt) || dateOf(d.removedAt) || "";
    return (statusValue(d) || "current") === "renamed"
      ? (dateOf(d.to) || dateOf(d.from) || "")
      : (dateOf(d.from) || dateOf(d.to) || "");
  }

  // The logical family an entry belongs to. `status` is the sole stored discriminator, but
  // it does NOT distinguish a standalone feature from the current tip of a rename chain -
  // both are "active". That split is calculated, not stored: a feature carries its own
  // `introducedAt`; a rename tip carries `from`. deprecated/legacy/retired => deprecation;
  // renamed => rename; active => feature if it has introducedAt, else a rename (current tip).
  function kindOf(d) {
    const s = statusValue(d);
    if (s === "deprecated" || s === "legacy" || s === "retired") return "deprecation";
    if (s === "renamed") return "rename";
    return d.introducedAt ? "feature" : "rename";
  }

  // Which status filter bucket an entry falls in - aligned with the badge the card
  // shows, NOT with kindOf. A newly shipped feature and the current-name side of a
  // rename both read as "current"; only a superseded former name is "renamed". This is
  // what the top-of-results filter toggles, so unchecking "Current" hides everything
  // currently in use, whether it got here by launch or by rename.
  function bucketOf(d) {
    const k = kindOf(d);
    if (k === "deprecation") return "deprecation";
    if (k === "feature") return "current";
    return (statusValue(d) || "current") === "renamed" ? "renamed" : "current";
  }

  // Mixed-precision dates ("2025" vs "2025-06") don't compare lexicographically -
  // "2025" < "2025-01" would make year-only entries the oldest in their year.
  // Treat a bare year as mid-year for comparison purposes only (display stays raw).
  function dateKey(s) {
    return s && s.length === 4 ? s + "-06" : (s || "");
  }

  function daysSince(dateStr) {
    if (!dateStr) return null;
    // accept YYYY or YYYY-MM; default missing parts to the start of the period
    const [y, m] = dateStr.split("-");
    const then = new Date(Number(y), (Number(m) || 1) - 1, 1);
    if (isNaN(then)) return null;
    const now = new Date();
    const diff = Math.floor((now - then) / 86400000);
    return diff < 0 ? 0 : diff;
  }

  function shortYear(dateStr) {
    return (dateStr || "").split("-")[0];
  }

  const MONTHS = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  // Display a raw date token: "2026-07" -> "July 2026", "2021" -> "2021".
  // Anything that isn't YYYY or YYYY-MM (incl. "?") is returned unchanged.
  function fmtDate(dateStr) {
    const s = String(dateStr ?? "").trim();
    const m = /^(\d{4})-(\d{1,2})$/.exec(s);
    if (!m) return s;
    const month = MONTHS[Number(m[2]) - 1];
    return month ? `${month} ${m[1]}` : s;
  }

  // `from` and `to` are now { date, link } objects - the date plus a URL confirming it
  // (link may be null, and a bare string is still accepted for resilience). `dateOf`
  // pulls the raw date token; `linkOf` pulls the confirmation URL.
  function dateOf(v) {
    return v && typeof v === "object" ? String(v.date ?? "") : String(v ?? "");
  }
  // Is a `YYYY` or `YYYY-MM` token still in the future? Compared at month granularity, so a
  // token for the current month counts as reached. Used to keep a scheduled sunset from
  // being announced in the past tense.
  function isFutureToken(token) {
    const t = String(token || "").trim();
    if (!/^\d{4}(-\d{2})?$/.test(t)) return false;
    const now = new Date();
    const nowKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    return (t.length === 4 ? `${t}-12` : t) > nowKey;
  }
  function linkOf(v) {
    return v && typeof v === "object" && v.link ? String(v.link) : "";
  }

  // Render `text` as plain escaped text, followed by a bare 🔗 that is the ONLY link when
  // a URL is given - the date/text itself is never wrapped in the anchor. Shared by the
  // date chips and the occasion note. With no URL, just the plain escaped text.
  function srcLink(text, url, title) {
    const label = escapeHtml(text);
    if (!url) return label;
    const aria = title || `Source for ${text}`;
    const tip = title ? ` title="${escapeAttr(title)}"` : "";
    return `${label}<a class="date-src" href="${escapeAttr(url)}" target="_blank" rel="noopener"${tip} ` +
      `aria-label="${escapeAttr(aria)}"><span class="date-src-mark" aria-hidden="true">🔗</span></a>`;
  }

  // A date token rendered with its confirmation link, when one exists: the formatted
  // date becomes a source-linked chip carrying a small 🔗 mark; otherwise it's plain
  // escaped text. Returns HTML (the date line is inserted unescaped).
  function dateLinkHTML(v) {
    const txt = fmtDate(dateOf(v)) || "?";
    return srcLink(txt, linkOf(v), `Source confirming ${txt}`);
  }

  // Takes RAW text, matches on it, and escapes each piece separately - matching on
  // escaped text would let a search for "amp" land inside an "&amp;" entity.
  function highlight(text, q) {
    const s = String(text ?? "");
    if (!q) return escapeHtml(s);
    const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let re;
    try {
      re = new RegExp(safe, "gi");
    } catch (e) {
      return escapeHtml(s);
    }
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(s)) !== null) {
      if (m[0] === "") { re.lastIndex++; continue; }
      out += escapeHtml(s.slice(last, m.index)) + `<mark>${escapeHtml(m[0])}</mark>`;
      last = m.index + m[0].length;
    }
    return out + escapeHtml(s.slice(last));
  }

  async function copy(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    // fallback for file:// and http (non-secure) contexts
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Build the contact mailto link at runtime from split data attributes, so the full
  // address never appears in the served HTML (basic protection against email scrapers).
  (function setupContactEmail() {
    const host = $("#contact-email");
    if (!host) return;
    const user = host.dataset.user;
    const domain = host.dataset.domain;
    if (!user || !domain) return;
    const addr = user + "@" + domain;
    const a = document.createElement("a");
    a.href = "mailto:" + addr;
    a.textContent = addr;
    a.rel = "nofollow";
    host.replaceChildren(a);
  })();

  function escapeHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function escapeAttr(s) {
    return escapeHtml(s);
  }
})();
