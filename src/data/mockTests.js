export const MOCK_TEST_BANK = [
  {
    id: 'mt-1',
    technology: 'Spring Boot',
    level: 'L4',
    question: 'Which annotation tells Spring Boot auto-configuration to register a fallback bean only if the developer has not defined one?',
    options: [
      '@ConditionalOnProperty',
      '@ConditionalOnMissingBean',
      '@ConditionalOnClass',
      '@Primary'
    ],
    correctIndex: 1,
    weakArea: 'Spring Boot Auto-Configuration',
    explanation:
      '@ConditionalOnMissingBean ensures auto-configured beans back off automatically whenever your application declares a custom bean of that type.'
  },
  {
    id: 'mt-2',
    technology: 'Spring Boot',
    level: 'L3',
    question: 'In Spring Security 6, what session policy should be configured for stateless JWT-authenticated REST APIs?',
    options: [
      'SessionCreationPolicy.ALWAYS',
      'SessionCreationPolicy.IF_REQUIRED',
      'SessionCreationPolicy.STATELESS',
      'SessionCreationPolicy.NEVER'
    ],
    correctIndex: 2,
    weakArea: 'API Security & JWT',
    explanation:
      'SessionCreationPolicy.STATELESS guarantees Spring Security will never create or use an HTTP session to store the SecurityContext.'
  },
  {
    id: 'mt-3',
    technology: 'Cloud',
    level: 'L3',
    question: 'In AKS, which Kubernetes probe determines whether a newly started pod is ready to receive Service traffic?',
    options: [
      'livenessProbe',
      'readinessProbe',
      'startupProbe',
      'terminationProbe'
    ],
    correctIndex: 1,
    weakArea: 'Kubernetes & Cloud Orchestration',
    explanation:
      'A failing readinessProbe removes the pod IP from Service endpoints without restarting the container, preventing 502 errors during warm-up.'
  },
  {
    id: 'mt-4',
    technology: 'DevOps',
    level: 'L3',
    question: 'Which mechanism prevents two CI/CD pipelines from corrupting a shared Terraform state file in Azure Blob Storage?',
    options: [
      'Git branch protection',
      'Blob lease state locking',
      'Docker layer caching',
      'Helm chart versioning'
    ],
    correctIndex: 1,
    weakArea: 'Infrastructure as Code (Terraform)',
    explanation:
      'The Terraform azurerm backend acquires an exclusive Azure Blob Storage lease during plan/apply to serialize state mutations.'
  },
  {
    id: 'mt-5',
    technology: 'Fullstack',
    level: 'L3',
    question: 'When a React frontend calls a cross-origin API with an Authorization header, what does the browser send before the actual request?',
    options: [
      'A WebSocket handshake',
      'A CORS preflight OPTIONS request',
      'A DNS TXT lookup',
      'An HTTP TRACE packet'
    ],
    correctIndex: 1,
    weakArea: 'Browser Security & CORS',
    explanation:
      'Custom headers like Authorization trigger a CORS preflight OPTIONS check to verify Access-Control-Allow-Headers and Allow-Origin.'
  },
  {
    id: 'mt-6',
    technology: 'Testing',
    level: 'L2',
    question: 'In the automated Test Pyramid, which test layer validates real database queries and API serialization using ephemeral containers?',
    options: [
      'Unit Tests',
      'Integration Tests (e.g., Testcontainers)',
      'Exploratory Manual Tests',
      'Smoke DNS Checks'
    ],
    correctIndex: 1,
    weakArea: 'Microservice Testing Strategy',
    explanation:
      'Integration tests using Testcontainers validate real SQL/messaging behavior without the flakiness and speed cost of full browser E2E tests.'
  }
];

export const SIMULATED_AI_PROMPTS = [
  'Give me a concise 30-second interview answer',
  'What follow-up questions do client panels ask?',
  'Explain common mistakes to avoid',
  'Compare with an alternative approach'
];

export function generateSimulatedAiResponse({ prompt, contextTitle = '', contextTopic = '', mode = 'general' }) {
  const lower = (prompt || '').toLowerCase();
  const subject = contextTitle || contextTopic || 'this topic';

  if (lower.includes('30-second') || lower.includes('concise') || lower.includes('summary')) {
    return `30-Second Executive Answer for "${subject}":\n\nStart with the core definition in one sentence, explain the primary production benefit (reliability, security, or maintainability), and close with a concrete example from a project—such as tuning readiness probes, isolating state, or applying least-privilege RBAC. (Simulated AI guidance)`;
  }

  if (lower.includes('follow-up') || lower.includes('panel') || lower.includes('ask')) {
    return `Likely Client Panel Follow-Up Questions on "${subject}":\n\n1. How would you troubleshoot this if it fails in production?\n2. What trade-offs did you consider versus alternatives?\n3. How do you monitor or test this automatically in CI/CD?\n\nTip: Anchor each answer in metrics, blast radius, and rollback safety. (Simulated AI guidance)`;
  }

  if (lower.includes('mistake') || lower.includes('avoid') || lower.includes('pitfall')) {
    return `Common Pitfalls to Avoid for "${subject}":\n\n• Giving textbook definitions without real operational context.\n• Skipping security or failure-mode considerations (timeouts, retries, RBAC, secrets).\n• Confusing similar services or scopes (e.g., Liveness vs Readiness, Policy vs RBAC, Hot vs Archive tier). (Simulated AI guidance)`;
  }

  if (mode === 'assessment') {
    return `Study Coaching for "${subject}":\n\nFocus on the core distinction tested here: identify what responsibility belongs to the cloud platform versus the engineering team, and double-check keywords like "without managing infrastructure", "lowest storage cost", or "private connection". Review the topic notes and retry when you feel confident! (Simulated AI tutor)`;
  }

  return `AI Study Assistant Insight on "${subject}":\n\nBreak "${subject}" into three clear parts during explanations:\n1. Purpose — why the pattern or service exists.\n2. Mechanism — how it behaves under the hood.\n3. Production guardrails — security, observability, and cost/performance trade-offs.\n\nWould you like a 30-second pitch, common pitfalls, or likely follow-up questions? (Simulated AI response)`;
}
