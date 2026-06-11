import os
import random
import json
import uuid
import time
import psycopg2

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:password@db:5432/frauddb")

def generate_dataset():
    print("Connecting to DB...")
    conn = psycopg2.connect(DATABASE_URL)
    cur = conn.cursor()

    print("Clearing old transactions...")
    cur.execute("DELETE FROM ai_risk_logs")
    cur.execute("DELETE FROM transactions")
    conn.commit()

    print("Generating 1,000 transactions...")
    transactions = []
    ai_logs = []

    locations = ["New York, USA", "London, UK", "Tokyo, JPN", "Lagos, NGA", "Paris, FRA", "Sydney, AUS"]
    devices = ["IPHONE-14", "MACBOOK-PRO", "ANDROID-S23", "WINDOWS-PC", "UNKNOWN-LINUX"]

    for _ in range(1000):
        is_fraud = random.random() > 0.85 # 15% fraud
        txn_id = f"TXN-{uuid.uuid4().hex[:8].upper()}"
        
        amount = random.uniform(5000, 25000) if is_fraud else random.uniform(10, 1500)
        dist = random.uniform(1000, 8000) if is_fraud else random.uniform(1, 100)
        
        pin = not is_fraud
        loc = random.choice(locations)
        dev = "UNKNOWN-LINUX" if is_fraud else random.choice(devices)
        ip = f"{random.randint(1,255)}.{random.randint(1,255)}.{random.randint(1,255)}.{random.randint(1,255)}"
        
        # Determine score
        score = random.uniform(0.85, 0.99) if is_fraud else random.uniform(0.01, 0.20)
        risk = "CRITICAL" if score > 0.8 else "MEDIUM" if score > 0.4 else "LOW"
        status = "BLOCKED" if is_fraud else "COMPLETED"

        features = json.dumps({"v1": random.uniform(-5, 5), "v2": random.uniform(-5, 5)})
        
        transactions.append(
            (txn_id, random.randint(1,3), random.randint(1,3), amount, int(time.time()),
             dev, ip, loc, dist, pin, features, status, is_fraud, risk, score)
        )

        ai_logs.append((txn_id, "XGBoost-Ensemble", score, random.randint(5, 45), json.dumps([])))

    # Bulk Insert Transactions
    cur.executemany("""
        INSERT INTO transactions (txn_id, sender_account_id, receiver_account_id, amount, timestamp, device_id, ip_address, location, distance_from_home, pin_entered, features, status, is_fraud, risk_level, fraud_score)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
    """, transactions)

    # Bulk Insert Logs
    cur.executemany("""
        INSERT INTO ai_risk_logs (txn_id, model_version, ai_confidence, execution_time_ms, flagged_features)
        VALUES (%s, %s, %s, %s, %s)
    """, ai_logs)

    conn.commit()
    cur.close()
    conn.close()
    print("Successfully seeded database with massive dataset!")

if __name__ == "__main__":
    generate_dataset()
