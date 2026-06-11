-- Users
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Accounts
CREATE TABLE accounts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    account_number VARCHAR(20) UNIQUE NOT NULL,
    balance DECIMAL(15, 2) DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'USD',
    created_at TIMESTAMP DEFAULT NOW()
);

-- Transactions (Advanced Core Banking + Fraud Context)
CREATE TABLE transactions (
    id SERIAL PRIMARY KEY,
    txn_id VARCHAR(50) UNIQUE NOT NULL,
    sender_account_id INTEGER REFERENCES accounts(id),
    receiver_account_id INTEGER REFERENCES accounts(id),
    amount DECIMAL(15, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    timestamp BIGINT,
    
    -- Context features for fraud detection
    device_id VARCHAR(100),
    ip_address VARCHAR(45),
    location VARCHAR(100),
    distance_from_home DECIMAL(10, 2),
    pin_entered BOOLEAN DEFAULT FALSE,
    
    -- ML Features (PCA/Raw)
    features JSONB,
    
    -- Status
    status VARCHAR(20) DEFAULT 'PENDING', -- PENDING, COMPLETED, BLOCKED, FAILED
    
    -- Fraud Results
    is_fraud BOOLEAN DEFAULT FALSE,
    fraud_score DECIMAL(5, 4),
    risk_level VARCHAR(10), -- LOW, MEDIUM, HIGH, CRITICAL
    
    created_at TIMESTAMP DEFAULT NOW()
);

-- AI Prediction Logs
CREATE TABLE ai_risk_logs (
    id SERIAL PRIMARY KEY,
    txn_id VARCHAR(50) REFERENCES transactions(txn_id),
    model_version VARCHAR(50),
    ai_confidence DECIMAL(5, 4),
    execution_time_ms INTEGER,
    flagged_features JSONB,
    predicted_at TIMESTAMP DEFAULT NOW()
);
