import streamlit as st
import numpy as np
import joblib
import pandas as pd
from PIL import Image

# Load trained model
model = joblib.load("fraud_detection_model.pkl")

# Streamlit UI
st.title("🚀 Fraud Detection System")
st.write("Enter transaction details below to check if it's fraudulent.")

st.subheader("📊 Feature Correlation")
# st.image("correlation_heatmap.png")

# User Input Fields
type_map = {"UPI": 2, "TRANSFER": 4, "CASH_OUT": 1, "DEBIT": 5, "CASH_IN": 3}
transaction_type = st.selectbox("Transaction Type", list(type_map.keys()))
amount = st.number_input("Transaction Amount", min_value=0.0, format="%.2f")
old_balance = st.number_input("Old Account Balance", min_value=0.0, format="%.2f")
new_balance = st.number_input("New Account Balance", min_value=0.0, format="%.2f")

if st.button("Predict Fraud"):
    input_data = np.array([[type_map[transaction_type], amount, old_balance, new_balance]])
    
    prediction = model.predict(input_data)[0]
    
    if prediction == 1:
        st.error("🚨 Fraudulent Transaction Detected!")
    else:
        st.success("✅ This transaction is safe.")

st.subheader("📉 Model Performance - Confusion Matrix")
st.image("confusion_matrix.png")
