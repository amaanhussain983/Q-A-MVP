CREATE TABLE users (
    user_id UUID PRIMARY KEY,
    employee_id VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('ADMIN', 'EMPLOYEE')),
    designation VARCHAR(50) NOT NULL,
    domain VARCHAR(100),
    account VARCHAR(100),
    completed_module_ids UUID[] NOT NULL DEFAULT '{}',
    completed_question_ids UUID[] NOT NULL DEFAULT '{}',
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE TABLE user_progress (
    progress_id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    certification_id UUID NOT NULL,
    completion_status VARCHAR(20) NOT NULL CHECK (completion_status IN ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED')),
    start_date TIMESTAMP,
    completion_date TIMESTAMP,
    CONSTRAINT uq_user_progress_user_certification UNIQUE (user_id, certification_id)
);

CREATE TABLE assessment_results (
    result_id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    certification_id UUID NOT NULL,
    module_id UUID,
    assessment_id UUID,
    is_full_cert_mock BOOLEAN NOT NULL DEFAULT FALSE,
    score DECIMAL(5,2),
    passed BOOLEAN,
    weak_areas JSONB,
    attempt_no INT,
    taken_at TIMESTAMP
);

CREATE TABLE mock_interview_results (
    mock_result_id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    designation VARCHAR(50),
    domain VARCHAR(100),
    account VARCHAR(100),
    score DECIMAL(5,2),
    weak_areas JSONB,
    ai_review_summary TEXT,
    taken_at TIMESTAMP
);

CREATE INDEX idx_assessment_results_user_taken ON assessment_results(user_id, taken_at DESC);
CREATE INDEX idx_mock_interview_results_user_taken ON mock_interview_results(user_id, taken_at DESC);
