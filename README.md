# qnaTracker Backend

qnaTracker is a Spring Boot backend for employee certification preparation and interview question practice. PostgreSQL
stores users, certification progress, and test results. MongoDB stores certification content and interview questions.

This guide covers local setup and all currently implemented HTTP endpoints, including test bodies and expected response
shapes. It is written for a developer running the service locally and testing through Swagger UI or Postman.

## Contents

- [Prerequisites and local setup](#prerequisites-and-local-setup)
- [Configure local `.env`](#configure-local-env)
- [Start the application](#start-the-application)
- [Swagger UI and Postman](#swagger-ui-and-postman)
- [Authentication and CSRF](#authentication-and-csrf)
- [Response format and status codes](#response-format-and-status-codes)
- [API reference](#api-reference)
- [Suggested end-to-end test sequence](#suggested-end-to-end-test-sequence)
- [Automated tests](#automated-tests)
- [Troubleshooting](#troubleshooting)

## Prerequisites and local setup

Install:

- Java 17
- PostgreSQL 17 (or a compatible PostgreSQL release)
- A MongoDB deployment, such as a local MongoDB server or MongoDB Atlas
- Git (to clone the project)

### PostgreSQL

Create a database and a dedicated development account. For example, from `psql` connected as a PostgreSQL administrator:

```sql
CREATE ROLE qna_app WITH LOGIN PASSWORD 'choose-a-local-password';
CREATE DATABASE qna_tracker OWNER qna_app;
```

Alternatively, create the database and user in pgAdmin. Make sure PostgreSQL is running and accessible from the machine
running the application.

The application runs the Flyway migration in `src/main/resources/db/migration/V1__init_schema.sql` at startup. Do not
manually create the application tables for a fresh database.

### Configure local `.env`

The application imports an optional root-level `.env` file through Spring Boot config data. Create it from the
committed template:

```powershell
Copy-Item .env.example .env
```

Edit `.env` locally and replace the placeholders. `.env` is ignored by Git; commit changes to `.env.example` only when
the list of configuration fields changes. Do not put real credentials into `.env.example`, `application.properties`,
or this README.

| `.env` field | What to set |
|---|---|
| `DB_URL` | Your PostgreSQL JDBC URL, for example `jdbc:postgresql://localhost:5432/qna_tracker`. |
| `DB_USERNAME` | The PostgreSQL user created for this application. |
| `DB_PASSWORD` | That user's local password. |
| `MONGODB_URI` | Your local MongoDB or Atlas connection URI. |
| `APP_JWT_SECRET` | Replace `SET_ME` with a private signing secret of at least 32 bytes. Generate it privately; changing it invalidates issued tokens. |
| `APP_JWT_EXPIRATION_MS` | JWT lifetime in milliseconds; the template uses one day. |
| `APP_AI_ENABLED` | `false` for offline deterministic responses; set `true` to enable the configured provider. |
| `APP_AI_BASE_URL` | Chat-completions endpoint URL when AI is enabled. |
| `APP_AI_API_KEY` | Private AI provider API key when AI is enabled. |
| `APP_AI_MODEL` | Model name expected by the configured provider. |
| `APP_RATE_LIMIT_DEFAULT_CAPACITY` | Request token capacity for standard endpoints. |
| `APP_RATE_LIMIT_DEFAULT_WINDOW_SECONDS` | Refill window for standard endpoints. |
| `APP_RATE_LIMIT_AUTH_CAPACITY` | Request token capacity for authentication endpoints. |
| `APP_RATE_LIMIT_AI_CAPACITY` | Request token capacity for AI endpoints. |
| `APP_RATE_LIMIT_SPECIAL_WINDOW_SECONDS` | Refill window for authentication and AI endpoints. |
| `APP_BOOTSTRAP_ADMIN_EMAIL` | Optional initial administrator email. Set together with the password below. |
| `APP_BOOTSTRAP_ADMIN_PASSWORD` | Optional initial administrator password, minimum 12 characters. |
| `APP_BOOTSTRAP_ADMIN_EMPLOYEE_ID` | Optional administrator employee ID; defaults to `ADMIN-INITIAL`. |
| `APP_BOOTSTRAP_ADMIN_NAME` | Optional administrator display name. |

The `.env` template's `CHANGE_ME` and `SET_ME` values are placeholders, not usable credentials; `APP_JWT_SECRET=SET_ME`
intentionally fails the minimum-secret-length check. Replace all placeholders before starting the application. Keep
the `.env` file in the project root (next to `pom.xml`). Spring Boot reads it when launched from that project
directory. Environment variables supplied by the operating system can also override values from `.env`.

### MongoDB

Use your own MongoDB server or create a MongoDB Atlas deployment. Create a database user with only the permissions
needed for the development database and allow the application machine to connect. Set the complete MongoDB connection URI in `MONGODB_URI` in your local `.env`. The URI includes your own
username/password and database name; keep it private.

Example format (replace every placeholder locally):

```text
mongodb+srv://<username>:<password>@<your-cluster-host>/<database>?retryWrites=true&w=majority
```

If a password contains reserved URI characters, URL-encode those characters in the connection URI. Follow your MongoDB
provider's guidance for IP access lists and TLS.

### JWT and optional administrator bootstrap

The application requires a private JWT signing secret of at least 32 bytes. Generate a value privately and put it in
`APP_JWT_SECRET` in `.env`. For example, PowerShell can generate a random Base64 value without printing it:

```powershell
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$bytes = New-Object byte[] 32
$rng.GetBytes($bytes)
$secret = [Convert]::ToBase64String($bytes)
Set-Clipboard -Value $secret
$rng.Dispose()
notepad .env
Set-Clipboard -Value ""
```

Paste the clipboard value into the `APP_JWT_SECRET` field in Notepad, save, and close the editor. The command then
clears the clipboard. Changing the JWT secret invalidates tokens signed with the previous secret.

If the database has no administrator, the application can create one at startup when both of these are set:

Set `APP_BOOTSTRAP_ADMIN_EMAIL` and `APP_BOOTSTRAP_ADMIN_PASSWORD` in `.env`.

The bootstrap password must be at least 12 characters. Optional variables are `APP_BOOTSTRAP_ADMIN_EMPLOYEE_ID` and
`APP_BOOTSTRAP_ADMIN_NAME`. Bootstrap does nothing if an administrator already exists. If bootstrap is not used, create
an administrator using your approved local database provisioning process.

### Optional AI tutor provider

With AI disabled (the default), the tutor returns a deterministic offline response. To use a compatible
chat-completions API, set `APP_AI_ENABLED=true`, `APP_AI_BASE_URL`, `APP_AI_API_KEY`, and `APP_AI_MODEL` in `.env`:

Keep the provider key private. The request body sent to the configured endpoint uses a `model` and `messages` structure.

## Start the application

In the project directory, after creating and editing `.env`:

```powershell
.\mvnw.cmd clean test
.\mvnw.cmd spring-boot:run
```

The default server port is `8080`. Startup requires reachable PostgreSQL and MongoDB services and a configured
`APP_JWT_SECRET`.

## Swagger UI and Postman

When the application is running:

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

Use Swagger UI to inspect schemas and try individual requests. For reusable test flows, import the OpenAPI JSON into
Postman (`Import` → `Link` or `File`) and create a Postman environment with:

| Variable | Initial value |
|---|---|
| `baseUrl` | `http://localhost:8080` |
| `employeeToken` | Empty; populate from employee login |
| `adminToken` | Empty; populate from administrator login |
| `xsrfToken` | Empty; populate from the CSRF endpoint |

Postman should retain the `XSRF-TOKEN` cookie for `localhost`. If you use Postman’s cookie manager, keep it enabled and
send the matching value in the `X-XSRF-TOKEN` header on state-changing authenticated requests.

## Authentication and CSRF

1. Call `GET {{baseUrl}}/api/v1/auth/csrf-token`. Save the response `data` value as `xsrfToken`; retain the cookie set
   by the response.
2. Register an employee with `POST /api/v1/auth/register`.
3. Log in using `POST /api/v1/auth/login`; save `data.accessToken` as `employeeToken`. Log in with your provisioned
   administrator to obtain `adminToken`.
4. For protected endpoints, set `Authorization: Bearer {{employeeToken}}` or `Authorization: Bearer {{adminToken}}`.
5. For `POST`, `PUT`, and `PATCH` operations, set `X-XSRF-TOKEN: {{xsrfToken}}` and send the matching `XSRF-TOKEN`
   cookie. Login and registration are CSRF-exempt. `GET` requests do not need a CSRF header.

Some operations have additional role requirements noted below. In particular, administrators must use admin-only
authoring/review endpoints; enrollment, assessment submissions, and employee interview actions require an employee
account.

## Response format and status codes

Most successful responses use this envelope:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {},
  "timestamp": "2026-12-03T01:00:00Z",
  "traceId": "..."
}
```

The trace ID is also returned in the `X-Trace-Id` response header. The CSV export endpoint returns a CSV file rather
than a JSON envelope.

The API tables include a `Test / notes` column. Mark each request `[x]` after testing it and record observed issues,
response IDs, or follow-up changes there. For shared team records, copy the checklist into your approved test tracker
rather than committing credentials or personal test data.

| Status | Meaning |
|---|---|
| `200` | Request succeeded. |
| `201` | Resource created or employee enrolled. |
| `400` | Request validation or input error. |
| `401` | Missing/invalid JWT or invalid login credentials. |
| `403` | Role denied, CSRF check failed, or module/full mock is locked. |
| `404` | Requested resource was not found. |
| `409` | Duplicate signup/enrollment or resource conflict. |
| `429` | Rate limit exceeded. Check the `Retry-After` header. |

Typical JSON error body:

```json
{
  "success": false,
  "message": "Access denied",
  "data": null,
  "timestamp": "2026-12-03T01:00:00Z",
  "traceId": "..."
}
```

## API reference

All paths below are relative to `{{baseUrl}}`. UUID path parameters and UUID keys in answer maps must be replaced with
IDs returned by earlier requests.

### Authentication — `/api/v1/auth`

| Method and path | Access | Request body | Expected response | Test / notes |
|---|---|---|---|---|
| `GET /api/v1/auth/csrf-token` | Public | None | `200`; `data` is a CSRF-token string. Also sets the `XSRF-TOKEN` cookie. | [ ] |
| `POST /api/v1/auth/register` | Public; CSRF-exempt | `{"employeeId":"E1001","name":"Test Employee","email":"employee@example.test","password":"Strong-password-123!","designation":"Analyst","domain":"Cloud","account":"Account A"}` | `201`; `data` is a user profile (`userId`, `employeeId`, `name`, `email`, `role`, `designation`, `domain`, `account`). Role is always `EMPLOYEE`. Password must be 12–72 characters. | [ ] |
| `POST /api/v1/auth/login` | Public; CSRF-exempt | `{"email":"employee@example.test","password":"Strong-password-123!"}` | `200`; `data` contains `accessToken`, `tokenType` (`Bearer`), `userId`, `email`, and `role`. | [ ] |
| `GET /api/v1/auth/me` | Authenticated | None | `200`; current user's profile, without password data. | [ ] |
| `POST /api/v1/auth/reset-password` | Authenticated + CSRF | `{"currentPassword":"Strong-password-123!","newPassword":"Another-strong-456!"}` | `200`; `data: null`. | [ ] |

### Administrator user management — `/api/v1/admin/users`

All endpoints require an admin JWT. The `PUT` also requires CSRF.

| Method and path | Request body | Expected response | Test / notes |
|---|---|---|---|
| `GET /api/v1/admin/users?page=0&size=20` | None | `200`; paged profile data: `content`, `page`, `size`, `totalElements`, `totalPages`, `last`. Page size is capped at 100. | [ ] |
| `GET /api/v1/admin/users/{userId}` | None | `200`; profile for that user. | [ ] |
| `GET /api/v1/admin/users/{userId}/metrics` | None | `200`; `enrolledCount`, `completedCount`, `completedModules`, `totalModules`, and `consistencyStreak`. | [ ] |
| `PUT /api/v1/admin/users/{userId}` | `{"employeeId":"E1001","name":"Updated Name","email":"employee@example.test","designation":"Consultant","domain":"Cloud","account":"Account A","role":"EMPLOYEE"}` | `200`; updated profile. `role` is `ADMIN` or `EMPLOYEE`. | [ ] |

### Certifications — `/api/v1/certifications`

Create certification content with an admin account. Enrollment, assessment submissions, and full mocks are employee
actions. The module list order is the unlock order.

| Method and path | Access | Request body | Expected response | Test / notes |
|---|---|---|---|---|
| `POST /api/v1/certifications` | Admin + CSRF | `{"name":"Cloud Certification","description":"Cloud fundamentals","domain":"Cloud"}` | `201`; created certification with `certificationId` and initially empty `moduleIds`. | [ ] |
| `POST /api/v1/certifications/{certificationId}/modules` | Admin + CSRF | `{"title":"Module 1","description":"Introduction","materials":[{"title":"Overview","type":"ARTICLE","url":"https://example.test/overview","content":"Optional text"}]}` | `201`; created module and its `moduleId`. Module is appended to the ordered certification. Material type is `VIDEO`, `PDF`, `ARTICLE`, or `CODE_LAB`; `materials` may be omitted. | [ ] |
| `POST /api/v1/certifications/modules/{moduleId}/assessment` | Admin + CSRF | `{"title":"Module 1 test","passingScore":70,"questions":[{"text":"Which answer is correct?","options":["A","B"],"correctAnswer":"A","hint":"Review the fundamentals","explanation":"A is correct"}]}` | `201`; created assessment, including generated question IDs and (in the admin response) answers. At least five questions are required. The correct answer must be one of the options. | [ ] |
| `POST /api/v1/certifications/{certificationId}/enroll` | Employee + CSRF | None | `201`; progress record with `completionStatus: "NOT_STARTED"`, `progressId`, `userId`, `certificationId`, and dates. | [ ] |
| `GET /api/v1/certifications` | Authenticated | None | `200`; array of summaries with `certificationId`, `name`, `domain`, ordered `moduleIds`, `moduleCount`, `completedModuleCount`, and `status`. | [ ] |
| `GET /api/v1/certifications/{certificationId}` | Authenticated | None | `200`; the certification summary and ordered module IDs. | [ ] |
| `GET /api/v1/certifications/{certificationId}/modules/{moduleId}` | Enrolled employee; module unlocked | None | `200`; `moduleId`, `title`, `description`, and `materials`. Index 0 is unlocked after enrollment; later modules require the previous module completed. | [ ] |
| `GET /api/v1/certifications/{certificationId}/modules/{moduleId}/questions` | Enrolled employee; module unlocked | None | `200`; array of question objects containing `questionId`, `text`, and `options`. Correct answers and explanations are omitted. | [ ] |
| `POST /api/v1/certifications/{certificationId}/modules/{moduleId}/assessment/submit` | Employee + CSRF; module unlocked | `{"assessmentId":"ASSESSMENT_UUID","answers":{"QUESTION_UUID":"A"}}` | `200`; result with `resultId`, `score`, `passed`, `attemptNo`, and feedback. On a correct answer feedback returns `explanation`; on a wrong answer it returns `hint`. Passing records the module as complete. | [ ] |
| `GET /api/v1/certifications/{certificationId}/full-mock` | Employee; all modules complete | None | `200`; array of full-mock questions with no answers/explanations. Before all modules are complete, expect `403`. | [ ] |
| `POST /api/v1/certifications/{certificationId}/full-mock/submit` | Employee + CSRF; all modules complete | `{"answers":{"QUESTION_UUID":"A"}}` | `200`; result with score, pass status, attempt number, and per-question feedback. | [ ] |
| `GET /api/v1/certifications/{certificationId}/results` | Authenticated | None | `200`; current user's assessment result records for the certification. | [ ] |
| `GET /api/v1/certifications/me/metrics` | Authenticated | None | `200`; dashboard metrics: enrolled/completed certifications, completed/total modules, and consistency streak. | [ ] |

Example module assessment submission result:

```json
{
  "success": true,
  "message": "Assessment submitted",
  "data": {
    "resultId": "RESULT_UUID",
    "certificationId": "CERTIFICATION_UUID",
    "moduleId": "MODULE_UUID",
    "score": 100.00,
    "passed": true,
    "attemptNo": 1,
    "feedback": [
      {
        "questionId": "QUESTION_UUID",
        "correct": true,
        "hint": null,
        "explanation": "A is correct"
      }
    ]
  },
  "timestamp": "2026-12-03T01:00:00Z",
  "traceId": "..."
}
```

In `answers`, use each question's UUID as an object key and the chosen option string as its value. Submit every question
to get an accurate score.

### Interview question bank — `/api/v1/interview`

| Method and path | Access | Request body | Expected response | Test / notes |
|---|---|---|---|---|
| `GET /api/v1/interview/questions?designation=Analyst&domain=Cloud&account=Account%20A&page=0&size=20` | Authenticated | None | `200`; paginated approved questions matching supplied filters. Filters are optional; page defaults to 0 and size to 20 (maximum 100). | [ ] |
| `GET /api/v1/interview/questions/export?designation=Analyst&domain=Cloud&account=Account%20A` | Authenticated | None | `200`; CSV download with `Content-Disposition: attachment; filename="interview-questions.csv"`. Omit filters to export every approved question. | [ ] |
| `GET /api/v1/interview/questions/pending` | Admin | None | `200`; array of pending questions. | [ ] |
| `POST /api/v1/interview/questions` | Employee + CSRF | `{"question":"How would you approach a cloud migration?","answer":"I would assess workload and risk first.","designation":"Analyst","domain":"Cloud","account":"Account A"}` | `201`; question with `approvalStatus: "PENDING"`. | [ ] |
| `POST /api/v1/interview/questions/{questionId}/complete` | Employee + CSRF | None | `200`; `data: null`; marks an approved question complete for the current employee. | [ ] |
| `PATCH /api/v1/interview/questions/{questionId}/review` | Admin + CSRF | `{"approvalStatus":"APPROVED","feedback":"Approved"}` | `200`; reviewed question with status and feedback. Use `REJECTED` to reject; `PENDING` is not a review decision. | [ ] |
| `POST /api/v1/interview/mock-test/submit` | Employee + CSRF | `{"designation":"Analyst","domain":"Cloud","account":"Account A","answers":{"QUESTION_UUID":"I would assess workload and risk first."}}` | `200`; `mockResultId`, `score`, `weakAreas`, `aiReviewSummary`, and `takenAt`. Retakes are supported. Answers are compared with the approved question's stored answer. | [ ] |
| `GET /api/v1/interview/mock-test/results` | Authenticated | None | `200`; array of current user's mock interview results. | [ ] |

To test the interview mock, first query the approved question list with the filters you plan to submit, then use those
question IDs as keys in `answers`.

### AI tutor — `/api/v1/ai`

Both require an authenticated JWT and CSRF header/cookie.

| Method and path | Request body | Expected response | Test / notes |
|---|---|---|---|
| `POST /api/v1/ai/explain` | `{"question":"Explain cloud elasticity","context":"Cloud fundamentals"}` | `200`; `data` contains `explanation` and `generatedByAi`. | [ ] |
| `POST /api/v1/ai/follow-up` | `{"question":"Can you give an example?","context":"Cloud elasticity","previousExplanation":"Earlier explanation text"}` | `200`; `data` contains the follow-up explanation and `generatedByAi`. | [ ] |

In offline mode, `generatedByAi` is `false`; with a configured external provider, it is `true`.

## Suggested end-to-end test sequence

Use two Postman identities: an admin for content setup/review and an employee for learning and question-bank actions.

1. Fetch the CSRF token and keep its cookie.
2. Log in as admin. Create a certification, then create at least two modules in order.
3. Create an assessment for each module with at least five questions. Keep the assessment and question IDs and correct
   answer values from the admin authoring response for test setup.
4. Register and log in as an employee. Enroll in the certification.
5. Fetch module 1 and its questions. Confirm employee question responses do not contain `correctAnswer` or
   `explanation`.
6. Try module 2 before passing module 1; expect `403`.
7. Submit correct answers for module 1. Confirm a passing score, `passed: true`, and an explanation for each correct
   response. Module 2 should now be available.
8. Pass each remaining module in order. The progress status should move from `NOT_STARTED` to `IN_PROGRESS` to
   `COMPLETED`.
9. Fetch and submit the full certification mock.
10. As the employee, contribute an interview question. Confirm it is `PENDING`.
11. As admin, list pending questions and approve or reject the contribution with feedback.
12. As employee, query approved questions with filters, mark a question completed, submit a filtered mock test, and
    download the matching CSV.
13. Try an employee-only action using the admin token; expect `403`. Try protected endpoints without a token; expect
    `401`. Try a state-changing request without CSRF; expect `403`.

## Automated tests

Run the clean compilation and default unit tests:

```powershell
.\mvnw.cmd clean test-compile
.\mvnw.cmd test
```

The default suite covers sequential unlocking, interview contribution/review/export filtering, and rate-limit behavior.
The Spring integration tests require reachable PostgreSQL and MongoDB services and are opt-in with:

```powershell
.\mvnw.cmd test -Dqna.integration=true
```

The Playwright end-to-end API test is also opt-in, requires the databases and an existing administrator, and does not
require a browser binary:

```powershell
$env:QNA_TEST_ADMIN_EMAIL = "admin@example.test"
$env:QNA_TEST_ADMIN_PASSWORD = Read-Host "Test admin password"
.\mvnw.cmd test -Dqna.e2e=true
```

The test creates data in the configured databases; use a disposable test database/cluster.

## Troubleshooting

- **`APP_JWT_SECRET` missing or too short:** set a fresh secret (minimum 32 bytes) in the same terminal before starting.
- **PostgreSQL connection refused:** start PostgreSQL and verify `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, and database
  grants.
- **MongoDB connection failure:** verify `MONGODB_URI`, network access, user permissions, and Atlas IP access list.
- **`401 Unauthorized`:** use a fresh login token and send it as `Authorization: Bearer <token>`.
- **`403 Forbidden` on a mutation:** confirm the JWT role, send `X-XSRF-TOKEN`, and ensure the matching
  `XSRF-TOKEN` cookie is present.
- **`403` for a later certification module/full mock:** pass modules in sequence; full mock access is available only
  after all modules are complete.
- **`429 Too Many Requests`:** slow requests and follow the `Retry-After` response header.

## Configuration and secret handling

Connection details are read from the root `.env` file by `src/main/resources/application.properties`. Each developer
must create their own `.env` from `.env.example` and provide their own database server and credentials. `.env` is
gitignored; never commit JWT signing secrets, database passwords, MongoDB URIs, or AI provider keys. The `target/`
build output is also ignored by Git.
