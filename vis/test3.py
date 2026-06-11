import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import joblib
import os
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score, ConfusionMatrixDisplay
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier

# Load dataset
data = pd.read_csv('PS_20174392719_1491204439457_log.csv')

# Exploratory Data Analysis
plt.figure(figsize=(10,5))
sns.countplot(x='type', data=data)
plt.savefig('type_distribution.png')

plt.figure(figsize=(10,5))
sns.barplot(x='type', y='amount', data=data)
plt.savefig('amount_by_type.png')

plt.figure(figsize=(12,6))
sns.heatmap(data.apply(lambda x: pd.factorize(x)[0]).corr(), cmap='BrBG', annot=True)
plt.savefig('correlation_heatmap.png')

# Preprocessing
type_encoded = pd.get_dummies(data['type'], drop_first=True)
data_new = pd.concat([data, type_encoded], axis=1)
X = data_new.drop(['isFraud', 'type', 'nameOrig', 'nameDest'], axis=1)
y = data_new['isFraud']

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

# Define models
models = {
    "LogisticRegression": LogisticRegression(),
    "RandomForest": RandomForestClassifier(n_estimators=7, criterion='entropy', random_state=7)
}

# Train, save models, and evaluate
for name, model in models.items():
    history = model.fit(X_train, y_train)
    joblib.dump(model, f"{name}.pkl")
    
    train_preds = model.predict_proba(X_train)[:, 1]
    test_preds = model.predict_proba(X_test)[:, 1]
    
    accuracy = roc_auc_score(y_test, test_preds)
    with open(f"{name}_accuracy.txt", "w") as f:
        f.write(str(accuracy))
    
    cm_display = ConfusionMatrixDisplay.from_estimator(model, X_test, y_test)
    plt.figure()
    cm_display.plot(cmap='Blues')
    plt.savefig(f"{name}_confusion_matrix.png")

    # Save accuracy plot
    plt.figure()
    plt.plot([accuracy], marker='o', label='Accuracy')
    plt.title(f'{name} Accuracy')
    plt.legend()
    plt.savefig(f"{name}_accuracy_plot.png")
    
    # Save loss plot (placeholder as sklearn models don't have loss tracking)
    plt.figure()
    plt.plot([], marker='o', label='Loss')  # No loss tracking in sklearn models
    plt.title(f'{name} Loss (N/A)')
    plt.legend()
    plt.savefig(f"{name}_loss_plot.png")
