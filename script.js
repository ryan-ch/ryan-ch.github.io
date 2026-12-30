/**
 * Portfolio case studies & interactive behaviors.
 *
 * Edit, reorder, or expand objects in `PROJECTS` to keep the portfolio current.
 */
const PROJECTS = [
  {
    id: 'workflow-orchestration-hub',
    category: 'automation',
    categoryLabel: 'Workflow Automation',
    image: 'assets/case-workflow-orchestration.jpg',
    imageAlt: 'Isometric illustration of event-driven workflow orchestration nodes linked by glowing data pipelines',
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
    image: 'assets/case-ai-copilot.jpg',
    imageAlt: 'Illustration of translucent documents converging into an illuminated AI vector network',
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
    image: 'assets/case-multi-tenant-dashboard.jpg',
    imageAlt: 'Isometric glass dashboard panels displaying minimal charts and multi-company monitoring views',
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
    image: 'assets/case-headless-cms.jpg',
    imageAlt: 'Layered modular headless CMS blocks connected to floating multi-brand web layout frames',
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
    image: 'assets/case-kubernetes-platform.jpg',
    imageAlt: 'Hexagonal container orchestration mesh holding translucent Kubernetes pods on dark slate',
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
    image: 'assets/case-document-ai.jpg',
    imageAlt: 'Document sheets flowing through a glowing extraction plane into structured data tiles',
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

const gridEl = document.getElementById('projects-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modalBackdrop = document.getElementById('project-modal');
const modalCloseBtn = document.getElementById('modal-close');
const modalContactLink = document.getElementById('modal-contact');

let activeFilter = 'all';
let lastFocusedElement = null;

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderProjects(filter) {
  const items = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  gridEl.innerHTML = '';

  items.forEach((project) => {
    const card = createEl('button', 'card project-card');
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
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>',
    );

    footer.append(tags, cta);
    body.append(top, title, summary, footer);
    card.append(thumb, body);
    card.addEventListener('click', () => openModal(project, card));

    gridEl.appendChild(card);
  });
}

function openModal(project, triggerEl) {
  lastFocusedElement = triggerEl || document.activeElement;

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

  modalBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  modalCloseBtn.focus();
}

function closeModal() {
  if (modalBackdrop.hidden) return;
  modalBackdrop.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

// Filter tabs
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

// Modal events
modalCloseBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (event) => {
  if (event.target === modalBackdrop) closeModal();
});
modalContactLink.addEventListener('click', closeModal);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem('theme', next);
  } catch (e) {}
});

// Mobile menu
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

// Copy email button
const copyBtn = document.getElementById('copy-email');
const copyLabel = document.getElementById('copy-email-label');
copyBtn.addEventListener('click', async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyLabel.textContent = 'Copied!';
  } catch (e) {
    copyLabel.textContent = email;
  }
  window.setTimeout(() => {
    copyLabel.textContent = 'Copy email';
  }, 2200);
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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

// Active section nav highlight
const navLinks = Array.from(siteNav.querySelectorAll('a[href^="#"]')).filter(
  (a) => !a.classList.contains('nav-cta'),
);
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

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

// Footer year & initial render
document.getElementById('year').textContent = String(new Date().getFullYear());
renderProjects(activeFilter);
