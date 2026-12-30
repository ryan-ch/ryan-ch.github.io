/**
 * Portfolio case studies & interactive experiences.
 */
const NODE_DETAILS = {
  erp: {
    name: 'ERP / CRM',
    layer: 'External Sources',
    desc: 'Inbound webhooks and scheduled API syncs from billing, inventory, CRM, and ticketing platforms with strict signature verification.',
  },
  ai: {
    name: 'LLM / AI APIs',
    layer: 'Intelligence Layer',
    desc: 'Structured document extraction, semantic retrieval (RAG), and tool-calling endpoints wrapped in deterministic validation and guardrails.',
  },
  sso: {
    name: 'Identity (SSO)',
    layer: 'Security & Access',
    desc: 'Centralized OIDC/SAML authentication and fine-grained RBAC powered by Keycloak or enterprise identity providers across every tenant.',
  },
  gateway: {
    name: 'API Gateway',
    layer: 'Edge & Routing',
    desc: 'Unified ingress enforcing JWT validation, rate limiting, request correlation IDs, TLS termination, and clean versioned API contracts.',
  },
  workflow: {
    name: 'Workflow Engine',
    layer: 'Orchestration Core',
    desc: 'Coordinates multi-step API syncs with idempotency keys, exponential backoff retries, and dead-letter queues so transient failures never lose business events.',
  },
  connectors: {
    name: 'AI Connectors',
    layer: 'Guardrails & Sync',
    desc: 'Translates business payloads into schema-validated prompts, enforces tenant-scoped context retrieval, and routes low-confidence outputs for review.',
  },
  dashboards: {
    name: 'Dashboards',
    layer: 'Multi-Company Apps',
    desc: 'Operational admin portals serving multiple companies with real-time status views, audit histories, and isolated tenant permissions.',
  },
  cms: {
    name: 'Headless CMS',
    layer: 'Content Platforms',
    desc: 'Containerized multi-brand CMS instances powering landing pages and portals with draft previews, approval flows, and webhook-driven publishing.',
  },
  alerts: {
    name: 'Alerts & Sync',
    layer: 'Observability & Output',
    desc: 'Outbound notifications, audit logs, and structured telemetry giving teams instant visibility into workflow health and SLA compliance.',
  },
};

const SCENARIOS = {
  invoice: {
    steps: [
      { title: 'Webhook Intake', desc: 'Verify signature & persist raw document metadata', ms: '42 ms' },
      { title: 'AI Extraction', desc: 'Parse invoice fields into strict JSON schema', ms: '680 ms' },
      { title: 'Policy Validation', desc: 'Check totals, tax rules & duplicate invoice IDs', ms: '18 ms' },
      { title: 'ERP & Dashboard Sync', desc: 'Post approved record & log audit trail', ms: '124 ms' },
    ],
    payload: {
      event: 'invoice.ingested',
      tenant: 'company-a',
      confidence: 0.98,
      validation: { duplicates: false, totalsMatch: true },
      destination: ['erp-api', 'ops-dashboard'],
      status: 'completed',
    },
  },
  cms: {
    steps: [
      { title: 'Publish Webhook', desc: 'Receive approved article event from headless CMS', ms: '31 ms' },
      { title: 'Asset & Schema Sync', desc: 'Normalize media URLs & validate brand metadata', ms: '95 ms' },
      { title: 'Search Index Update', desc: 'Refresh embeddings for internal AI knowledge search', ms: '310 ms' },
      { title: 'Edge Cache Purge', desc: 'Invalidate multi-brand CDN & notify editors', ms: '64 ms' },
    ],
    payload: {
      event: 'cms.entry.published',
      brands: ['brand-north', 'brand-east'],
      ragIndex: 'updated',
      cachePurge: '200 OK',
      status: 'completed',
    },
  },
  incident: {
    steps: [
      { title: 'Cluster Health Alert', desc: 'Detect elevated 5xx rate on payment connector pod', ms: '12 ms' },
      { title: 'Context Enrichment', desc: 'Attach recent rollout SHA, pod logs & metrics', ms: '140 ms' },
      { title: 'Automated Triage', desc: 'Classify root cause & verify retry queue depth', ms: '290 ms' },
      { title: 'Route & Escalate', desc: 'Post summary to ops dashboard & on-call channel', ms: '55 ms' },
    ],
    payload: {
      event: 'k8s.alert.triaged',
      cluster: 'prod-ap-1',
      service: 'billing-connector',
      queueBacklog: 0,
      action: 'rollback_recommended',
      status: 'completed',
    },
  },
};

const APPROACH_STEPS = [
  {
    kicker: 'Stage 01 · Discovery',
    title: 'System Mapping & Failure Analysis',
    desc: 'Before writing connector code, I map every system boundary, source of truth, authentication flow, and operational bottleneck across your companies and teams.',
    deliverables: [
      'Integration topology & data-flow diagram',
      'API contract, webhook & rate-limit audit',
      'Security, SSO & tenant isolation checklist',
    ],
  },
  {
    kicker: 'Stage 02 · Architecture',
    title: 'Resilient Contract & Workflow Design',
    desc: 'I design typed schemas, idempotent retry policies, and human-in-the-loop checkpoints so automated workflows and AI pipelines remain predictable under real load.',
    deliverables: [
      'Typed event schemas & OpenAPI specifications',
      'Retry, backoff & dead-letter queue strategy',
      'AI guardrail & evaluation criteria',
    ],
  },
  {
    kicker: 'Stage 03 · Build & Deploy',
    title: 'Containerized Delivery on Docker & Kubernetes',
    desc: 'Every service ships as a lean Docker image with repeatable CI/CD pipelines, externalized secrets, health checks, and clean promotion across environments.',
    deliverables: [
      'Production Dockerfiles & K8s/OpenShift manifests',
      'Automated CI/CD & Ansible configuration',
      'Multi-tenant dashboard / CMS rollout',
    ],
  },
  {
    kicker: 'Stage 04 · Operations',
    title: 'Observability, Runbooks & Team Handover',
    desc: 'Great integrations stay easy to maintain. I wrap every engagement with structured logging, alerting dashboards, and clear documentation for your engineers.',
    deliverables: [
      'Structured logs, traces & SLA alerts',
      'Incident & rollback runbooks',
      'Architecture docs & handover walkthrough',
    ],
  },
];

const PROJECTS = [
  {
    id: 'workflow-orchestration-hub',
    category: 'automation',
    categoryLabel: 'Workflow Automation',
    image: 'assets/case-workflow-orchestration.svg',
    imageAlt: 'Bright white and emerald isometric illustration of workflow orchestration nodes linked by glowing green data pipelines',
    title: 'Enterprise Workflow Orchestration & Sync Hub',
    summary:
      'Event-driven integration backbone unifying CRM, ERP, ticketing, and notification services with durable retries and full audit visibility.',
    clientType: 'Multi-Unit Enterprise',
    role: 'Lead Integrations Engineer',
    deployment: 'Kubernetes · Docker',
    challenge:
      'Teams relied on brittle point-to-point scripts and manual CSV exports to move order and customer updates between SaaS tools. Silent webhook failures caused billing discrepancies and hours of weekly reconciliation.',
    approach: [
      'Replaced fragile cron scripts with an idempotent, event-driven workflow engine handling webhook ingestion, schema validation, and dead-letter queues.',
      'Standardized outbound connectors with exponential backoff, circuit breakers, and correlation IDs across every external API hop.',
      'Containerized workers on Kubernetes with horizontal autoscaling and structured observability dashboards for operations teams.',
    ],
    outcomes: [
      'Eliminated manual CSV handoffs between core business systems.',
      'Made failed syncs self-healing and traceable down to the exact payload and retry history.',
      'Shortened onboarding time for adding new downstream SaaS integrations using reusable connector templates.',
    ],
    tags: ['Webhooks', 'Event-Driven', 'Workflow Engine', 'Docker', 'Kubernetes', 'Observability'],
  },
  {
    id: 'ai-knowledge-copilot',
    category: 'ai',
    categoryLabel: 'AI Integrations',
    image: 'assets/case-ai-copilot.svg',
    imageAlt: 'Bright white frosted glass document cards feeding into an emerald vector network illustration',
    title: 'AI Knowledge & Support Integration Copilot',
    summary:
      'Production RAG pipeline connecting internal docs, CMS articles, and ticket history to an assistant with citation links and access-control guardrails.',
    clientType: 'B2B Services Organization',
    role: 'Integrations & AI Systems Engineer',
    deployment: 'Docker · Cloud-Native APIs',
    challenge:
      'Support and delivery engineers searched across multiple internal wikis, CMS portals, and ticket archives to answer recurring client questions, slowing response times and creating inconsistent guidance.',
    approach: [
      'Built scheduled and webhook-triggered ingestion pipelines syncing content from headless CMS instances and internal repositories into a searchable vector index.',
      'Enforced tenant- and role-level permissions at retrieval time so users only receive answers grounded in documents they are authorized to access.',
      'Added structured prompt guardrails, source citations, fallback routing to human agents, and evaluation checks before model or prompt changes.',
    ],
    outcomes: [
      'Grounded AI responses in verified internal documentation with click-through citations.',
      'Prevented cross-tenant data leakage through strict RBAC filtering ahead of LLM generation.',
      'Enabled safe iteration with logging, latency tracking, and human feedback loops.',
    ],
    tags: ['LLM Integration', 'RAG', 'Headless CMS', 'RBAC', 'Webhooks', 'Evaluation'],
  },
  {
    id: 'multi-tenant-dashboard',
    category: 'platforms',
    categoryLabel: 'Dashboards & CMS',
    image: 'assets/case-multi-tenant-dashboard.svg',
    imageAlt: 'Three floating white glass isometric dashboard panels with emerald charts and analytics',
    title: 'Multi-Company Operations Dashboard Suite',
    summary:
      'Centralized reporting and administration portals serving multiple subsidiary companies with shared SSO, role-based access, and configurable branding.',
    clientType: 'Multi-Brand Group',
    role: 'Senior Software & Platform Engineer',
    deployment: 'Kubernetes · OIDC / SSO',
    challenge:
      'Each operating company maintained separate spreadsheets and disconnected internal portals, duplicating engineering work while making executive reporting and user access management slow and error-prone.',
    approach: [
      'Consolidated common authentication, audit logging, and API aggregation into a shared platform secured with centralized OIDC/SSO and fine-grained RBAC.',
      'Delivered responsive admin dashboards allowing each company to manage its own workflows, data views, and white-label configuration independently.',
      'Automated tenant provisioning and environment deployments via containerized releases and CI/CD pipelines.',
    ],
    outcomes: [
      'Unified identity and access control across multiple company dashboards.',
      'Reduced duplicated maintenance by sharing core UI components and backend integration services.',
      'Accelerated onboarding of new company teams from custom builds to configuration-driven rollouts.',
    ],
    tags: ['Multi-Tenant', 'Dashboards', 'SSO / OIDC', 'Keycloak', 'REST APIs', '.NET / TypeScript'],
  },
  {
    id: 'headless-cms-platform',
    category: 'platforms',
    categoryLabel: 'Dashboards & CMS',
    image: 'assets/case-headless-cms.svg',
    imageAlt: 'White and emerald modular headless CMS blocks connected to floating webpage layout frames',
    title: 'Containerized Headless CMS & Publishing Platform',
    summary:
      'Multi-brand content platform powering marketing sites, landing pages, and regional portals with approval workflows and automated asset delivery.',
    clientType: 'Multiple Client Companies',
    role: 'Platform & Integrations Engineer',
    deployment: 'Docker · Kubernetes · CDN',
    challenge:
      'Marketing and product teams across several companies needed to publish landing pages and regional updates quickly without waiting on developer deployments or risking unreviewed production changes.',
    approach: [
      'Deployed isolated headless CMS instances paired with webhook-driven build and cache-invalidation pipelines for fast public delivery.',
      'Implemented editorial roles, draft/preview environments, and scheduled publishing integrated with analytics and lead-capture webhooks.',
      'Standardized backup, upgrade, and monitoring playbooks so multiple company sites stayed reliable under a lean ops footprint.',
    ],
    outcomes: [
      'Empowered non-technical editors across multiple brands to ship updates safely without code deploys.',
      'Consistent uptime and repeatable upgrade paths across all hosted CMS instances.',
      'Clean separation between content storage, integration APIs, and public presentation layers.',
    ],
    tags: ['Headless CMS', 'Multi-Brand', 'Docker', 'CI/CD', 'Webhooks', 'API Aggregation'],
  },
  {
    id: 'k8s-platform-modernization',
    category: 'infra',
    categoryLabel: 'Docker & Kubernetes',
    image: 'assets/case-kubernetes-platform.svg',
    imageAlt: 'Bright hexagonal container orchestration mesh holding white and emerald Kubernetes pods',
    title: 'Kubernetes Platform Consolidation & CI/CD Modernization',
    summary:
      'Migration of disparate VM-hosted dashboards, CMS services, and API connectors into automated Docker & Kubernetes clusters with zero-downtime rollouts.',
    clientType: 'Multi-Company Operations',
    role: 'DevOps & Integrations Engineer',
    deployment: 'Kubernetes · OpenShift · Ansible',
    challenge:
      'Dozens of dashboards, CMS apps, and integration workers ran on manually configured servers with inconsistent runtime versions, making deployments risky and troubleshooting time-consuming.',
    approach: [
      'Containerized backend APIs, frontends, and background workers with pinned Docker builds, health checks, and externalized secrets.',
      'Automated cluster provisioning, ingress routing, TLS management, and repeatable deployments using Ansible and declarative Kubernetes/OpenShift manifests.',
      'Established CI/CD pipelines with staging promotion, automated smoke tests, and fast rollback capabilities.',
    ],
    outcomes: [
      'Eliminated environment drift between staging and production deployments.',
      'Turned risky manual server updates into repeatable, observable pipeline rollouts.',
      'Simplified scaling and resource utilization across shared multi-company workloads.',
    ],
    tags: ['Docker', 'Kubernetes', 'OpenShift', 'Ansible', 'CI/CD', 'AWS / GCP'],
  },
  {
    id: 'ai-document-reconciliation',
    category: 'ai',
    categoryLabel: 'AI Integrations',
    image: 'assets/case-document-ai.svg',
    imageAlt: 'Translucent document sheets passing through an emerald extraction plane into structured tiles',
    title: 'AI-Assisted Document Intake & Billing Automation',
    summary:
      'Automated ingestion pipeline extracting structured fields from PDFs and invoices, validating business rules, and routing exceptions for approval.',
    clientType: 'Operations & Finance Teams',
    role: 'Integrations & Automation Engineer',
    deployment: 'Docker · Event Queues · APIs',
    challenge:
      'Operations staff spent substantial time manually keying supplier invoices, purchase orders, and intake forms into accounting and ERP systems, leading to delays and occasional data-entry errors.',
    approach: [
      'Connected email/upload intake webhooks to an AI extraction stage outputting strictly validated JSON schemas with per-field confidence scores.',
      'Added deterministic business-rule checks (totals, tax codes, duplicate detection) before pushing approved records into downstream billing APIs.',
      'Built a lightweight human-in-the-loop review queue inside the operations dashboard for low-confidence or exception cases.',
    ],
    outcomes: [
      'Shifted staff time from repetitive data entry to reviewing only flagged exceptions.',
      'Preserved financial accuracy by combining probabilistic AI extraction with deterministic validation.',
      'Created a complete audit trail linking source files, extracted values, approvals, and ERP posts.',
    ],
    tags: ['Document AI', 'Schema Validation', 'Workflow Automation', 'ERP Integration', 'Audit Trail'],
  },
];

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

/* ==========================================================================
   Scroll progress bar
   ========================================================================== */
const progressBar = document.getElementById('scroll-progress');
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
  progressBar.style.width = `${pct}%`;
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
updateScrollProgress();

/* ==========================================================================
   Interactive Hero Architecture Explorer
   ========================================================================== */
const nodeButtons = document.querySelectorAll('.svg-node-btn');
const edgePaths = document.querySelectorAll('.svg-line');
const inspectorBadge = document.getElementById('inspector-badge');
const inspectorLayer = document.getElementById('inspector-layer');
const inspectorDesc = document.getElementById('inspector-desc');

function selectArchNode(nodeKey) {
  const detail = NODE_DETAILS[nodeKey];
  if (!detail) return;

  nodeButtons.forEach((btn) => {
    btn.classList.toggle('is-selected', btn.dataset.node === nodeKey);
  });

  edgePaths.forEach((path) => {
    const endpoints = (path.dataset.edge || '').split(' ');
    const connected = endpoints.includes(nodeKey);
    path.classList.toggle('is-highlighted', connected);
    path.classList.toggle('is-dimmed', !connected);
  });

  inspectorBadge.textContent = detail.name;
  inspectorLayer.textContent = detail.layer;
  inspectorDesc.textContent = detail.desc;
}

nodeButtons.forEach((btn) => {
  btn.addEventListener('click', () => selectArchNode(btn.dataset.node));
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectArchNode(btn.dataset.node);
    }
  });
});
selectArchNode('workflow');

/* ==========================================================================
   Interactive Workflow Playground
   ========================================================================== */
const scenarioBtns = document.querySelectorAll('.scenario-btn');
const pipelineStepsEl = document.getElementById('pipeline-steps');
const payloadCodeEl = document.getElementById('payload-code');
const simStatusEl = document.getElementById('sim-status');
const runSimBtn = document.getElementById('run-sim-btn');

let currentScenarioKey = 'invoice';
let simTimers = [];

function clearSimTimers() {
  simTimers.forEach((id) => window.clearTimeout(id));
  simTimers = [];
}

function renderScenario(key) {
  clearSimTimers();
  currentScenarioKey = key;
  const scenario = SCENARIOS[key];

  pipelineStepsEl.innerHTML = '';
  scenario.steps.forEach((step, idx) => {
    const li = createEl('li', 'pipeline-step');
    const num = createEl('span', 'pipe-num', `0${idx + 1}`);
    const info = createEl('div', 'pipe-info');
    info.append(createEl('strong', '', step.title), createEl('span', '', step.desc));
    const meta = createEl('span', 'pipe-meta', 'Pending');
    li.append(num, info, meta);
    pipelineStepsEl.appendChild(li);
  });

  payloadCodeEl.textContent = JSON.stringify(
    { event: scenario.payload.event, status: 'awaiting_trigger' },
    null,
    2,
  );
  simStatusEl.textContent = 'Ready';
}

function runSimulation() {
  renderScenario(currentScenarioKey);
  const scenario = SCENARIOS[currentScenarioKey];
  const stepEls = Array.from(pipelineStepsEl.querySelectorAll('.pipeline-step'));
  simStatusEl.textContent = 'Running...';

  stepEls.forEach((el, idx) => {
    const startTimer = window.setTimeout(() => {
      el.classList.add('is-running');
      el.querySelector('.pipe-meta').textContent = 'Processing';
    }, idx * 460);

    const doneTimer = window.setTimeout(() => {
      el.classList.remove('is-running');
      el.classList.add('is-done');
      el.querySelector('.pipe-meta').textContent = scenario.steps[idx].ms;
      el.querySelector('.pipe-num').textContent = '✓';

      if (idx === stepEls.length - 1) {
        simStatusEl.textContent = '200 OK';
        payloadCodeEl.textContent = JSON.stringify(scenario.payload, null, 2);
      }
    }, idx * 460 + 360);

    simTimers.push(startTimer, doneTimer);
  });
}

scenarioBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    scenarioBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderScenario(btn.dataset.scenario);
  });
});
runSimBtn.addEventListener('click', runSimulation);
renderScenario('invoice');

/* ==========================================================================
   Case Studies Grid + Filter + Modal with Prev/Next
   ========================================================================== */
const gridEl = document.getElementById('projects-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modalBackdrop = document.getElementById('project-modal');
const modalCloseBtn = document.getElementById('modal-close');
const modalPrevBtn = document.getElementById('modal-prev');
const modalNextBtn = document.getElementById('modal-next');
const modalContactLink = document.getElementById('modal-contact');

let activeFilter = 'all';
let currentVisibleProjects = PROJECTS.slice();
let activeModalIndex = 0;
let lastFocusedElement = null;

function bindSpotlight(el) {
  el.addEventListener('pointermove', (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
}

document.querySelectorAll('.spotlight-card').forEach(bindSpotlight);

function renderProjects(filter) {
  currentVisibleProjects =
    filter === 'all' ? PROJECTS.slice() : PROJECTS.filter((p) => p.category === filter);
  gridEl.innerHTML = '';

  currentVisibleProjects.forEach((project, idx) => {
    const card = createEl('button', 'card spotlight-card project-card');
    card.type = 'button';
    card.setAttribute('aria-label', `Open details for ${project.title}`);

    const thumb = createEl('div', 'project-thumb');
    const img = createEl('img');
    img.src = project.image;
    img.alt = project.imageAlt;
    img.loading = 'lazy';
    thumb.appendChild(img);

    const body = createEl('div', 'project-body');

    const top = createEl('div', 'project-top');
    top.append(
      createEl('span', 'project-category', project.categoryLabel),
      createEl('span', 'badge-nda', 'Private · NDA'),
    );

    const title = createEl('h3', '', project.title);
    const summary = createEl('p', '', project.summary);

    const footer = createEl('div', 'project-footer');
    const tags = createEl('ul', 'tag-list');
    project.tags.slice(0, 4).forEach((t) => tags.appendChild(createEl('li', '', t)));

    const cta = createEl('span', 'project-cta', 'View architecture details');
    cta.insertAdjacentHTML(
      'beforeend',
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>',
    );

    footer.append(tags, cta);
    body.append(top, title, summary, footer);
    card.append(thumb, body);
    bindSpotlight(card);
    card.addEventListener('click', () => openModal(idx, card));

    gridEl.appendChild(card);
  });
}

function populateModal(project) {
  const modalImg = document.getElementById('modal-image');
  modalImg.src = project.image;
  modalImg.alt = project.imageAlt;

  document.getElementById('modal-badge').textContent = project.categoryLabel;
  document.getElementById('modal-title').textContent = project.title;
  document.getElementById('modal-summary').textContent = project.summary;
  document.getElementById('modal-challenge').textContent = project.challenge;

  const metaEl = document.getElementById('modal-meta');
  metaEl.innerHTML = '';
  [
    ['Client Profile', project.clientType],
    ['Role', project.role],
    ['Environment', project.deployment],
  ].forEach(([label, value]) => {
    const box = createEl('div', 'modal-meta-box');
    box.append(createEl('span', '', label), createEl('strong', '', value));
    metaEl.appendChild(box);
  });

  const approachEl = document.getElementById('modal-approach');
  approachEl.innerHTML = '';
  project.approach.forEach((step) => approachEl.appendChild(createEl('li', '', step)));

  const outcomesEl = document.getElementById('modal-outcomes');
  outcomesEl.innerHTML = '';
  project.outcomes.forEach((item) => outcomesEl.appendChild(createEl('li', '', item)));

  const tagsEl = document.getElementById('modal-tags');
  tagsEl.innerHTML = '';
  project.tags.forEach((tag) => tagsEl.appendChild(createEl('li', '', tag)));
}

function openModal(index, triggerEl) {
  activeModalIndex = index;
  lastFocusedElement = triggerEl || document.activeElement;
  populateModal(currentVisibleProjects[activeModalIndex]);
  modalBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  modalCloseBtn.focus();
}

function stepModal(delta) {
  const len = currentVisibleProjects.length;
  if (!len) return;
  activeModalIndex = (activeModalIndex + delta + len) % len;
  populateModal(currentVisibleProjects[activeModalIndex]);
}

function closeModal() {
  if (modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextFilter = btn.dataset.filter;
    if (nextFilter === activeFilter) return;
    activeFilter = nextFilter;
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });
    renderProjects(activeFilter);
  });
});

modalCloseBtn.addEventListener('click', closeModal);
modalPrevBtn.addEventListener('click', () => stepModal(-1));
modalNextBtn.addEventListener('click', () => stepModal(1));
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
modalContactLink.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (modalBackdrop.hidden) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowRight') stepModal(1);
  if (e.key === 'ArrowLeft') stepModal(-1);
});

/* ==========================================================================
   Interactive Approach Stepper
   ========================================================================== */
const stepperBtns = document.querySelectorAll('.stepper-btn');
const stepperFill = document.getElementById('stepper-fill');
const stepperDetail = document.getElementById('stepper-detail');

function renderApproachStep(index) {
  const step = APPROACH_STEPS[index];
  if (!step) return;

  stepperBtns.forEach((btn, i) => {
    const active = i === index;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  stepperFill.style.width = `${((index + 1) / APPROACH_STEPS.length) * 100}%`;

  stepperDetail.innerHTML = '';
  stepperDetail.append(
    createEl('div', 'step-kicker', step.kicker),
    createEl('h3', '', step.title),
    createEl('p', '', step.desc),
  );
  const list = createEl('ul', 'deliverables-list');
  step.deliverables.forEach((d) => list.appendChild(createEl('li', '', d)));
  stepperDetail.appendChild(list);
}

stepperBtns.forEach((btn) => {
  btn.addEventListener('click', () => renderApproachStep(Number(btn.dataset.step)));
});
renderApproachStep(0);

/* ==========================================================================
   Contact Topic Chips + Copy Email Toast
   ========================================================================== */
const scopeChips = document.querySelectorAll('.scope-chip');
const whatsappLink = document.getElementById('whatsapp-link');
const mailtoLink = document.getElementById('mailto-link');
const copyBtn = document.getElementById('copy-email');
const copyLabel = document.getElementById('copy-email-label');
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

scopeChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    scopeChips.forEach((c) => c.classList.toggle('active', c === chip));
    const topic = chip.dataset.topic;
    const subject = encodeURIComponent(`Inquiry: ${topic}`);
    const body = encodeURIComponent(
      `Hi Ryan,\n\nI'd love to discuss a ${topic} project. Here's a quick overview:\n`,
    );
    mailtoLink.href = `mailto:hongchinchoong@gmail.com?subject=${subject}&body=${body}`;
    if (whatsappLink) {
      const waText = encodeURIComponent(`Hi Ryan, I'd love to discuss a ${topic} project.`);
      whatsappLink.href = `https://wa.me/60162090087?text=${waText}`;
    }
  });
});

copyBtn.addEventListener('click', async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyLabel.textContent = 'Copied!';
    showToast(`Copied ${email} to clipboard`);
  } catch (e) {
    copyLabel.textContent = email;
  }
  window.setTimeout(() => {
    copyLabel.textContent = 'Copy email';
  }, 2200);
});

/* ==========================================================================
   Mobile Menu, Scroll Reveal, Counters & Nav Spy
   ========================================================================== */
const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');
menuToggle.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealEls = document.querySelectorAll('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Animated counter for 10+ years
document.querySelectorAll('.counter').forEach((counter) => {
  const target = Number(counter.dataset.target || 0);
  if (!target || reducedMotion || !('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    obs.disconnect();
    const start = performance.now();
    const duration = 900;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      counter.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, { threshold: 0.5 });
  obs.observe(counter);
});

// Active nav spy
const navLinks = Array.from(siteNav.querySelectorAll('a[href^="#"]')).filter(
  (a) => !a.classList.contains('nav-cta'),
);
const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window && sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' },
  );
  sections.forEach((sec) => spy.observe(sec));
}

document.getElementById('year').textContent = String(new Date().getFullYear());
renderProjects(activeFilter);
