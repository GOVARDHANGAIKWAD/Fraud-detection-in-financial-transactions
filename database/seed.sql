-- Seed Users
INSERT INTO users (username, email) VALUES
('alice_smith', 'alice@example.com'),
('bob_jones', 'bob@example.com'),
('hacker_joe', 'hacker@darkweb.xyz');

-- Seed Accounts
INSERT INTO accounts (user_id, account_number, balance) VALUES
(1, 'ACCT-1001', 5000.00),
(2, 'ACCT-1002', 250.00),
(3, 'ACCT-9999', 0.00);

-- Seed Transactions (Advanced)
INSERT INTO transactions (txn_id, sender_account_id, receiver_account_id, amount, timestamp, device_id, ip_address, location, distance_from_home, pin_entered, features, status, is_fraud, risk_level, fraud_score) VALUES
('TXN-ADV-001', 1, 2, 150.00, 1718055000, 'DEV-IPHONE-12', '192.168.1.10', 'New York, USA', 2.5, TRUE, '{"v1": -1.35, "v2": -0.07}', 'COMPLETED', FALSE, 'LOW', 0.02),
('TXN-ADV-002', 2, 1, 10.99, 1718055500, 'DEV-MACBOOK-M1', '192.168.1.15', 'New York, USA', 5.0, TRUE, '{"v1": 1.19, "v2": 0.26}', 'COMPLETED', FALSE, 'LOW', 0.01),
('TXN-ADV-003', 1, 3, 4900.00, 1718056000, 'DEV-UNKNOWN-ANDROID', '103.45.22.10', 'St. Petersburg, RUS', 4500.0, FALSE, '{"v1": -5.96, "v2": 4.18}', 'BLOCKED', TRUE, 'CRITICAL', 0.98);

-- Seed AI Logs
INSERT INTO ai_risk_logs (txn_id, model_version, ai_confidence, execution_time_ms, flagged_features) VALUES
('TXN-ADV-001', 'XGBoost-v1.2', 0.02, 12, '[]'),
('TXN-ADV-002', 'XGBoost-v1.2', 0.01, 10, '[]'),
('TXN-ADV-003', 'Ensemble-v2.0', 0.98, 45, '["distance_from_home", "device_id", "v1"]');
