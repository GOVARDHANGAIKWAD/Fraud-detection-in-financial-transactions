# 🏦 Advanced AI Banking & Real-Time Fraud Prevention System

![Python](https://img.shields.io/badge/Python-3.10+-blue?logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-High%20Performance-green)
![React](https://img.shields.io/badge/React-Live%20Streaming-blue)
![Redis](https://img.shields.io/badge/Redis-Pub%2FSub-red)
![XGBoost](https://img.shields.io/badge/XGBoost-AI%20Engine-orange)

An **enterprise-grade banking core and real-time fraud detection engine**. This advanced system not only simulates banking operations (accounts, transfers, ledgers) but uses an event-driven AI pipeline (Redis Pub/Sub, WebSockets) to intercept and evaluate transactions with high precision machine learning models (XGBoost, Isolation Forests) in milliseconds.

---

## 🌟 Advanced Features

- **Event-Driven Architecture**: Redis Pub/Sub for asynchronous transaction processing and AI evaluation.
- **Live WebSocket Dashboard**: Watch transactions stream in real-time. The dashboard instantly flashes red when fraud is blocked.
- **Deep Fraud Context**: Evaluates IP location, device ID, distance from home, and behavioral heuristics alongside PCA features.
- **Multi-Model Pipeline**: Ensembles Random Forest, XGBoost, and Autoencoders to calculate an aggregated `fraud_score` and `risk_level` (LOW, MEDIUM, HIGH, CRITICAL).
- **Core Banking Ledger**: Fully normalized PostgreSQL schema handling Users, Accounts, Balances, and ACID-compliant transactional states (PENDING, COMPLETED, BLOCKED).

---

## 📁 Project Structure

```
fraud-detection/
│
├── backend/                        # High-Performance FastAPI + Redis + WebSockets
│   ├── main.py                     # App entry point & WebSockets
│   ├── core/                       # Auth, config, database sessions
│   ├── routes/                     # API routers (Banking, Fraud, Admin)
│   ├── services/                   # Business logic (Transfers, Redis Pub/Sub)
│   ├── ai_engine/                  # ML prediction pipeline & model loading
│   └── requirements.txt
│
├── ml/                             # Advanced ML Workflows
│   ├── notebooks/                  # Deep EDA & Model Training
│   ├── models/                     # Pickled/ONNX models (XGBoost, RF, Isolation Forest)
│   └── data/                       # Datasets
│
├── frontend/                       # Premium Glassmorphism React Dashboard
│   ├── src/
│   │   ├── components/
│   │   │   ├── LiveTransactionFeed.jsx  # WebSocket streaming component
│   │   │   ├── RiskMetrics.jsx          # Live AI risk charts
│   │   │   └── NetworkGraph.jsx         # Visualizing account links
│   │   └── store/                       # Zustand / Redux state
│   ├── tailwind.config.js          # Premium UI tokens
│   └── package.json
│
├── database/
│   ├── schema.sql                  # Advanced Relational Schema
│   └── seed.sql                    # Realistic seeded banking data
│
└── docker-compose.yml              # Multi-container orchestration (PG, Redis, API, UI)
```

---

## 🗺️ Roadmap to Production

### 1. Database & Infrastructure [WIP]
- [x] Advanced Relational Schema (Users, Accounts, Transactions with Fraud context)
- [x] Dockerization with PostgreSQL and Redis
- [ ] Initialize Celery / Background Workers

### 2. The AI Engine (ML)
- [ ] Train XGBoost & Isolation Forest for Anomaly Detection
- [ ] Feature Engineering Pipeline (Device velocity, location rules)
- [ ] Model Registry & API serving logic

### 3. Core Banking API (FastAPI)
- [ ] REST Endpoints for creating accounts and initiating transfers
- [ ] Redis Pub/Sub integration: API publishes to `transactions_stream`
- [ ] Background worker consumes stream, runs AI, updates DB state
- [ ] WebSocket endpoint `/ws/live` pushes status updates to clients

### 4. Premium Frontend (React)
- [ ] Set up TailwindCSS + Framer Motion
- [ ] Build Dark-Mode Glassmorphism UI
- [ ] Hook up WebSocket for real-time `LiveTransactionFeed`
- [ ] Interactive charting with Recharts (Fraud rate, Volume, AI Confidence)

---

## ⚙️ Tech Stack

- **Backend**: FastAPI, SQLAlchemy 2.0, Redis, WebSockets, Celery, Uvicorn
- **AI/ML**: XGBoost, Scikit-Learn, Pandas, ONNX
- **Frontend**: React (Vite), TailwindCSS, Framer Motion, Recharts, Zustand
- **Database**: PostgreSQL
- **Orchestration**: Docker, Docker Compose

---

## 🚀 Quick Start (Docker)

```bash
# 1. Clone the repo
git clone https://github.com/your-username/fraud-detection.git
cd fraud-detection

# 2. Fire up the entire advanced stack (PostgreSQL, Redis, Backend, Frontend)
docker-compose up --build
```
