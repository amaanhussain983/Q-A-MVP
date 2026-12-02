export const INTERVIEW_LEVELS = ['L1', 'L2', 'L3', 'L4','Intern','Management Trainee'];

export const TECHNOLOGIES = ['Cloud', 'DevOps', 'Spring Boot', 'Fullstack', 'Testing'];

export const CLIENT_ACCOUNTS = ['Sony', 'MBRDI', 'Caterpillar', 'Unilever'];

export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export const INITIAL_QUESTIONS = [
  {
    id: 'q-1',
    question: 'Explain Spring Boot auto-configuration.',
    technology: 'Spring Boot',
    account: 'MBRDI',
    level: 'L4',
    difficulty: 'Medium',
    tags: ['spring-boot', 'auto-configuration', 'annotations'],
    suggestedAnswer:
      'Spring Boot auto-configuration automatically configures application beans based on dependencies present on the classpath and properties defined in application.yml/properties. Enabled via @EnableAutoConfiguration (included in @SpringBootApplication), it reads META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports and evaluates conditional annotations such as @ConditionalOnClass, @ConditionalOnMissingBean, and @ConditionalOnProperty before registering beans.',
    aiExplanation:
      'Think of auto-configuration as smart defaults: if spring-boot-starter-web and Jackson are on the classpath, Boot creates a DispatcherServlet and Jackson ObjectMapper automatically—unless you define your own bean (@ConditionalOnMissingBean backs off cleanly). In interviews for MBRDI L4, emphasize how you debug it using --debug or the Actuator /conditions endpoint, and how you override or exclude a specific configuration with @SpringBootApplication(exclude = ...).',
    similarIds: ['q-2', 'q-3', 'q-7'],
    askedDate: '2026-10-14'
  },
  {
    id: 'q-2',
    question: 'How do you secure REST endpoints in Spring Boot?',
    technology: 'Spring Boot',
    account: 'MBRDI',
    level: 'L4',
    difficulty: 'Hard',
    tags: ['spring-security', 'jwt', 'oauth2', 'rest'],
    suggestedAnswer:
      'Use Spring Security with a SecurityFilterChain bean. Disable session state (SessionCreationPolicy.STATELESS) for REST APIs, validate JWT or OAuth2 Resource Server bearer tokens via an authentication filter or spring-boot-starter-oauth2-resource-server, enforce role/scope checks using requestMatchers and @PreAuthorize, configure CORS/CSRF appropriately, and validate inputs with Bean Validation (@Valid).',
    aiExplanation:
      'Interviewers look for modern Spring Security 6 patterns: avoid extending the deprecated WebSecurityConfigurerAdapter and instead expose a @Bean SecurityFilterChain. Mention stateless JWT verification with public JWKS keys (e.g., Microsoft Entra ID / Keycloak), method-level security (@EnableMethodSecurity), and returning standardized 401 vs 403 responses.',
    similarIds: ['q-1', 'q-3'],
    askedDate: '2026-10-19'
  },
  {
    id: 'q-3',
    question: 'What is the difference between @Component and @Bean?',
    technology: 'Spring Boot',
    account: 'MBRDI',
    level: 'L3',
    difficulty: 'Easy',
    tags: ['spring', 'ioc', 'annotations'],
    suggestedAnswer:
      '@Component is a class-level stereotype annotation detected automatically during component scanning to instantiate your own classes. @Bean is a method-level annotation inside a @Configuration class used to explicitly instantiate and configure objects—especially third-party library classes (e.g., RestTemplate, ObjectMapper) where you cannot annotate the source class.',
    aiExplanation:
      'A crisp way to frame this: @Component = implicit auto-detection on your classes; @Bean = explicit factory method inside @Configuration. Bonus L3/L4 point: mention CGLIB proxying in @Configuration (proxyBeanMethods = true) ensuring inter-bean method calls return the singleton instance from the Spring container.',
    similarIds: ['q-1', 'q-2'],
    askedDate: '2026-09-28'
  },
  {
    id: 'q-4',
    question: 'How does Azure Kubernetes Service (AKS) handle zero-downtime rolling deployments?',
    technology: 'Cloud',
    account: 'Sony',
    level: 'L3',
    difficulty: 'Medium',
    tags: ['azure', 'aks', 'kubernetes', 'deployments'],
    suggestedAnswer:
      'AKS uses Kubernetes Deployment RollingUpdate strategy with maxSurge and maxUnavailable controls. New pods must pass readinessProbe checks before receiving Service/Ingress traffic, while preStop lifecycle hooks and terminationGracePeriodSeconds allow in-flight requests to drain gracefully before SIGTERM shuts down old pods.',
    aiExplanation:
      'Key nuance for Sony Cloud interviews: readinessProbe protects traffic routing during startup, whereas livenessProbe restarts deadlocked containers. Pair rolling updates with PodDisruptionBudgets (PDB) so node upgrades never drop below minimum healthy replicas.',
    similarIds: ['q-5', 'q-8'],
    askedDate: '2026-10-08'
  },
  {
    id: 'q-5',
    question: 'Compare Azure Service Bus and Azure Event Grid for enterprise microservices.',
    technology: 'Cloud',
    account: 'Caterpillar',
    level: 'L4',
    difficulty: 'Hard',
    tags: ['azure', 'messaging', 'architecture'],
    suggestedAnswer:
      'Azure Service Bus is a brokered enterprise messaging queue/topic service designed for high-value commands, ordered FIFO sessions, dead-letter queues, and transactional processing. Azure Event Grid is a reactive pub-sub event router built for lightweight discrete state-change notifications (e.g., BlobCreated) pushed to webhooks or Azure Functions at massive scale.',
    aiExplanation:
      'Rule of thumb: choose Service Bus when the publisher expects a contract/command execution with guaranteed delivery, locking, and DLQ replay; choose Event Grid for reactive fan-out notifications ("something happened") with low latency and filtering.',
    similarIds: ['q-4', 'q-11'],
    askedDate: '2026-10-22'
  },
  {
    id: 'q-6',
    question: 'How do you design a resilient multi-stage CI/CD pipeline with rollback support?',
    technology: 'DevOps',
    account: 'Unilever',
    level: 'L3',
    difficulty: 'Medium',
    tags: ['cicd', 'github-actions', 'docker', 'rollback'],
    suggestedAnswer:
      'Separate build/test (CI) from promotion (CD). Build an immutable artifact or container image tagged with the Git SHA once, run unit tests, SAST/dependency scans, and push to a container registry. Deploy progressively across Dev -> QA -> Staging -> Prod using approval gates, smoke tests, and blue-green or canary traffic shifting so instant rollback simply re-routes traffic to the previous immutable image tag.',
    aiExplanation:
      'Avoid rebuilding artifacts per environment—promoting the exact tested digest prevents configuration drift. Highlight database backward-compatibility (expand-contract migrations) because code rollbacks fail if a schema migration dropped a column.',
    similarIds: ['q-7', 'q-8'],
    askedDate: '2026-10-11'
  },
  {
    id: 'q-7',
    question: 'Explain Terraform remote state management and how to prevent concurrent state corruption.',
    technology: 'DevOps',
    account: 'Caterpillar',
    level: 'L2',
    difficulty: 'Medium',
    tags: ['terraform', 'iac', 'azure-storage', 'state'],
    suggestedAnswer:
      'Store terraform.tfstate in a shared remote backend such as Azure Blob Storage (with versioning and soft delete) or AWS S3 instead of local files. Remote backends acquire an automatic lease/lock (Blob Lease in Azure, DynamoDB lock table in AWS) during plan/apply so two engineers or pipelines cannot mutate state simultaneously.',
    aiExplanation:
      'Never commit terraform.tfstate to Git because it stores sensitive outputs and secrets in plaintext. Mention state isolation per environment (separate backend keys or workspaces) to minimize blast radius.',
    similarIds: ['q-6', 'q-4'],
    askedDate: '2026-10-03'
  },
  {
    id: 'q-8',
    question: 'How do you optimize React rendering performance in data-heavy enterprise dashboards?',
    technology: 'Fullstack',
    account: 'Sony',
    level: 'L3',
    difficulty: 'Medium',
    tags: ['react', 'performance', 'memoization', 'virtualization'],
    suggestedAnswer:
      'Profile first with React DevTools Profiler to identify wasted renders. Co-locate state closer to leaf components, virtualize long lists/tables (e.g., react-window), split large bundles with React.lazy/Suspense, stabilize callback/object references with useCallback/useMemo only where child components are wrapped in React.memo, and debounce rapid search inputs.',
    aiExplanation:
      'Senior interviewers appreciate hearing "measure before memoizing." Overusing useMemo adds memory/comparison overhead; structural fixes like state colocation and list virtualization usually deliver 10x larger gains.',
    similarIds: ['q-9', 'q-10'],
    askedDate: '2026-10-25'
  },
  {
    id: 'q-9',
    question: 'What is the difference between optimistic and pessimistic UI updates in fullstack apps?',
    technology: 'Fullstack',
    account: 'Unilever',
    level: 'L2',
    difficulty: 'Easy',
    tags: ['react', 'ux', 'state-management', 'api'],
    suggestedAnswer:
      'Optimistic updates immediately reflect the expected change in the UI before the API responds (rolling back cleanly if the request fails), ideal for likes, toggles, or status chips. Pessimistic updates wait for server confirmation before mutating UI state, preferred for financial transactions, destructive deletes, or approval workflows.',
    aiExplanation:
      'Always mention rollback handling and idempotency keys when discussing optimistic UI, plus disabling duplicate submissions during in-flight requests.',
    similarIds: ['q-8', 'q-10'],
    askedDate: '2026-09-19'
  },
  {
    id: 'q-10',
    question: 'Explain how CORS works and how to debug a preflight OPTIONS failure.',
    technology: 'Fullstack',
    account: 'Caterpillar',
    level: 'L1',
    difficulty: 'Easy',
    tags: ['http', 'cors', 'browser', 'security'],
    suggestedAnswer:
      'Cross-Origin Resource Sharing (CORS) is a browser security mechanism enforcing the Same-Origin Policy. When a frontend calls an API on a different origin with custom headers (like Authorization) or non-simple methods (PUT/DELETE), the browser sends a preflight OPTIONS request first. The server must respond with 200/204 and matching Access-Control-Allow-Origin, Access-Control-Allow-Methods, and Access-Control-Allow-Headers.',
    aiExplanation:
      'A classic gotcha: Spring Security or an API Gateway might reject the unauthenticated OPTIONS preflight with 401 before the CORS filter runs—make sure OPTIONS requests or cors() configuration run before auth checks.',
    similarIds: ['q-2', 'q-8'],
    askedDate: '2026-09-12'
  },
  {
    id: 'q-11',
    question: 'How do you structure a balanced Test Pyramid for microservices?',
    technology: 'Testing',
    account: 'Sony',
    level: 'L3',
    difficulty: 'Medium',
    tags: ['testing', 'unit-tests', 'contract-testing', 'e2e'],
    suggestedAnswer:
      'Follow the Test Pyramid: a wide base of fast, deterministic unit tests (70%) mocking external I/O; a middle layer of integration and consumer-driven contract tests (20%, e.g., Testcontainers + Pact) verifying DB queries and API schemas; and a thin top layer of critical-path end-to-end UI tests (10%, e.g., Playwright/Cypress).',
    aiExplanation:
      'Sony interviewers often ask how you prevent flaky E2E suites. Emphasize deterministic test data seeding, API-level state setup instead of UI setup, and contract testing between microservices to avoid brittle full-stack staging environments.',
    similarIds: ['q-12', 'q-6'],
    askedDate: '2026-10-16'
  },
  {
    id: 'q-12',
    question: 'What is the difference between mocks, stubs, and spies in automated testing?',
    technology: 'Testing',
    account: 'Unilever',
    level: 'L1',
    difficulty: 'Easy',
    tags: ['testing', 'mocking', 'unit-testing'],
    suggestedAnswer:
      'A Stub returns canned/predefined data to drive a test path without verifying how it was called. A Spy wraps a real object or function to record call counts and arguments while optionally delegating to the real implementation. A Mock combines canned responses with strict behavioral expectations (asserting specific methods were called with expected arguments).',
    aiExplanation:
      'Keep tests resilient by preferring state-based assertions over brittle interaction assertions whenever possible—over-mocking ties tests to private implementation details.',
    similarIds: ['q-11'],
    askedDate: '2026-09-24'
  },
  {
    id: 'q-13',
    question: 'How do you implement circuit breakers and retries in distributed Spring Boot microservices?',
    technology: 'Spring Boot',
    account: 'Caterpillar',
    level: 'L4',
    difficulty: 'Hard',
    tags: ['resilience4j', 'microservices', 'fault-tolerance'],
    suggestedAnswer:
      'Use Resilience4j with @CircuitBreaker and @Retry annotations. Configure sliding window failure thresholds to open the circuit when downstream latency or error rates spike, return graceful fallback responses, and pair retries with exponential backoff + jitter only on idempotent operations to avoid retry storms.',
    aiExplanation:
      'Crucial ordering tip: in Resilience4j, Retry wraps CircuitBreaker by default or vice versa—understand the aspect order so failed retries don’t prematurely trip or bypass circuit metrics, and never retry non-idempotent POST payments without an idempotency key.',
    similarIds: ['q-1', 'q-2'],
    askedDate: '2026-10-27'
  },
  {
    id: 'q-14',
    question: 'How would you troubleshoot high memory usage and OOMKilled pods in Kubernetes?',
    technology: 'DevOps',
    account: 'MBRDI',
    level: 'L2',
    difficulty: 'Medium',
    tags: ['kubernetes', 'troubleshooting', 'oom', 'observability'],
    suggestedAnswer:
      'Run kubectl describe pod to confirm Exit Code 137 (OOMKilled). Compare container memory limits against actual working set metrics in Prometheus/Azure Monitor, inspect heap dumps or JVM/Node flags (e.g., -XX:MaxRAMPercentage for containers), check for unbounded caches or memory leaks, and tune requests/limits or Horizontal Pod Autoscaler thresholds.',
    aiExplanation:
      'A common container pitfall is setting a JVM heap larger than the Kubernetes cgroup memory limit, or forgetting off-heap native memory (Metaspace, thread stacks). Mention configuring container-aware JVM flags and proactive memory alerts at 80% utilization.',
    similarIds: ['q-4', 'q-7'],
    askedDate: '2026-10-09'
  }
];

export const INITIAL_SUBMISSIONS = [
  {
    id: 'sub-101',
    question: 'Explain Spring Boot starters and how you build a custom starter.',
    technology: 'Spring Boot',
    account: 'MBRDI',
    level: 'L4',
    difficulty: 'Medium',
    suggestedAnswer:
      'Spring Boot starters are curated dependency descriptors (like spring-boot-starter-web) that bundle compatible libraries and trigger auto-configuration. A custom starter splits into an autoconfigure module (AutoConfiguration class + @ConfigurationProperties) and an empty starter POM aggregating dependencies.',
    tags: ['spring-boot', 'starters', 'architecture'],
    submittedBy: 'Ananya Sharma',
    submittedAt: '2026-11-28',
    status: 'Pending'
  },
  {
    id: 'sub-102',
    question: 'Walk through the Kubernetes pod lifecycle from Pending to Terminating.',
    technology: 'DevOps',
    account: 'Sony',
    level: 'L3',
    difficulty: 'Medium',
    suggestedAnswer:
      'API Server persists Pod -> kube-scheduler binds to a Node -> kubelet pulls images and runs Init Containers sequentially -> main container starts and executes postStart hook -> startup/readiness/liveness probes run -> on delete, Pod enters Terminating, Endpoints remove IP while preStop runs, SIGTERM is sent, then SIGKILL after grace period.',
    tags: ['kubernetes', 'pods', 'lifecycle'],
    submittedBy: 'Rahul Verma',
    submittedAt: '2026-11-28',
    status: 'Pending'
  },
  {
    id: 'sub-103',
    question: 'How does Terraform state locking work across parallel Azure DevOps pipelines?',
    technology: 'Cloud',
    account: 'Caterpillar',
    level: 'L3',
    difficulty: 'Hard',
    suggestedAnswer:
      'When configured with the azurerm backend, Terraform acquires an exclusive blob lease on the remote .tfstate blob during plan/apply. Concurrent pipeline runs fail fast with a State Lock error until the active lease releases or is manually broken via force-unlock after verification.',
    tags: ['terraform', 'azure', 'devops'],
    submittedBy: 'Priya Nair',
    submittedAt: '2026-11-29',
    status: 'Pending'
  },
  {
    id: 'sub-104',
    question: 'Explain the Rules of Hooks in React and why conditional hook calls break state.',
    technology: 'Fullstack',
    account: 'Unilever',
    level: 'L2',
    difficulty: 'Easy',
    suggestedAnswer:
      'Only call Hooks at the top level of React function components or custom hooks—never inside loops, conditions, or nested functions. React tracks hook state internally as an ordered linked list per fiber node; conditional calls shift indices between renders and corrupt hook state.',
    tags: ['react', 'hooks', 'frontend'],
    submittedBy: 'Karthik Rao',
    submittedAt: '2026-11-29',
    status: 'Pending'
  },
  {
    id: 'sub-105',
    question: 'Design a zero-downtime blue/green deployment strategy on Azure App Service.',
    technology: 'Cloud',
    account: 'Unilever',
    level: 'L3',
    difficulty: 'Medium',
    suggestedAnswer:
      'Use App Service Deployment Slots (staging vs production). Deploy to the staging slot, warm up the application and verify health checks, then execute an atomic VIP swap with preview so traffic shifts seamlessly with instant swap-back rollback.',
    tags: ['azure', 'deployment-slots', 'blue-green'],
    submittedBy: 'John Doe',
    submittedAt: '2026-11-20',
    status: 'Approved'
  },
  {
    id: 'sub-106',
    question: 'Duplicate: Difference between REST and SOAP web services.',
    technology: 'Spring Boot',
    account: 'Sony',
    level: 'L1',
    difficulty: 'Easy',
    suggestedAnswer: 'REST uses lightweight HTTP/JSON resources; SOAP uses XML envelopes with WSDL contracts.',
    tags: ['rest', 'soap'],
    submittedBy: 'John Doe',
    submittedAt: '2026-11-18',
    status: 'Rejected',
    reviewNote: 'Already covered in L1 Foundation repository.'
  }
];
