import os
import json
import time
import joblib
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score

def train_and_evaluate():
    dataset_path = os.path.join("vis", "PS_20174392719_1491204439457_log.csv")
    if not os.path.exists(dataset_path):
        # Fallback to check parent folder or absolute path if needed
        dataset_path = "PS_20174392719_1491204439457_log.csv"
        
    print(f"Loading dataset from: {dataset_path}...")
    # Load only the columns we need to save memory
    df = pd.read_csv(dataset_path, usecols=['type', 'amount', 'oldbalanceOrg', 'newbalanceOrig', 'isFraud'])
    
    # Map types
    type_map = {'PAYMENT': 2, 'TRANSFER': 4, 'CASH_OUT': 1, 'DEBIT': 5, 'CASH_IN': 3}
    df['type'] = df['type'].map(type_map)
    # Fill NaN just in case
    df['type'] = df['type'].fillna(1)
    
    print("Balancing dataset to preserve memory and improve fraud recall...")
    fraud_df = df[df['isFraud'] == 1]
    non_fraud_df = df[df['isFraud'] == 0]
    
    # Sample non-fraud cases (e.g., 200k rows) to match fraud cases with clean proportions
    non_fraud_sample = non_fraud_df.sample(n=min(len(non_fraud_df), 200000), random_state=42)
    balanced_df = pd.concat([fraud_df, non_fraud_sample])
    
    X = balanced_df[['type', 'amount', 'oldbalanceOrg', 'newbalanceOrig']]
    y = balanced_df['isFraud']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    models = {
        "DecisionTree": DecisionTreeClassifier(random_state=42),
        "RandomForest": RandomForestClassifier(n_estimators=10, random_state=42, n_jobs=-1),
        "LogisticRegression": LogisticRegression(max_iter=1000, random_state=42)
    }
    
    metrics = {}
    models_dir = os.path.join("backend", "models")
    os.makedirs(models_dir, exist_ok=True)
    
    for name, clf in models.items():
        print(f"Training {name}...")
        start_time = time.time()
        clf.fit(X_train, y_train)
        training_time = time.time() - start_time
        
        # Save model
        model_path = os.path.join(models_dir, f"{name}.pkl")
        joblib.dump(clf, model_path)
        print(f"Saved model to {model_path} (Training time: {training_time:.2f}s)")
        
        # Predictions & Latency Test
        t_start = time.time()
        # Test latency with a single prediction repeated 100 times to get average
        single_row = X_test.iloc[0:1]
        for _ in range(100):
            _ = clf.predict(single_row)
        latency_ms = ((time.time() - t_start) / 100) * 1000
        
        y_pred = clf.predict(X_test)
        
        # Scores
        acc = accuracy_score(y_test, y_pred) * 100
        prec = precision_score(y_test, y_pred, zero_division=0) * 100
        rec = recall_score(y_test, y_pred, zero_division=0) * 100
        f1 = f1_score(y_test, y_pred, zero_division=0) * 100
        
        try:
            auc = roc_auc_score(y_test, clf.predict_proba(X_test)[:, 1]) * 100
        except:
            auc = roc_auc_score(y_test, y_pred) * 100
            
        metrics[name] = {
            "Accuracy": round(acc, 2),
            "Precision": round(prec, 2),
            "Recall": round(rec, 2),
            "F1-Score": round(f1, 2),
            "ROC-AUC": round(auc, 2),
            "latency": round(latency_ms, 2)
        }
        print(f"{name} -> Accuracy: {acc:.2f}%, Recall: {rec:.2f}%, Latency: {latency_ms:.2f}ms")
        
    metrics_path = os.path.join(models_dir, "metrics.json")
    with open(metrics_path, "w") as f:
        json.dump(metrics, f, indent=4)
    print(f"Saved metrics comparison to {metrics_path}")

if __name__ == "__main__":
    train_and_evaluate()
