import streamlit as st
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

# Load Data Function
def load_data():
    df = pd.read_csv("PS_20174392719_1491204439457_log.csv")
    return df

df = load_data()

# Title of the Dashboard
st.title("UPI Fraud Detection Dashboard")

# Display Dataset
if st.checkbox('Show raw data'):
    st.subheader('Raw Dataset')
    st.write(df.head())

# Create layout with two columns
col1, col2 = st.columns(2)

# Fraudulent Transactions by Type (Bar Chart)
with col1:
    st.subheader("Fraud Transactions by Type")
    fraud_by_type = df.groupby('type')['isFraud'].sum().reset_index()
    fig1, ax1 = plt.subplots()
    sns.barplot(x='type', y='isFraud', data=fraud_by_type, palette='Blues_d', ax=ax1)
    ax1.set_xlabel('Transaction Type')
    ax1.set_ylabel('Number of Fraud Transactions')
    st.pyplot(fig1)

# Fraud Percentage by Transaction Type
with col2:
    st.subheader("Percentage of Fraud Transactions by Type")
    fraud_percentage = df.groupby('type')['isFraud'].mean() * 100
    fig2, ax2 = plt.subplots()
    sns.barplot(x=fraud_percentage.index, y=fraud_percentage.values, palette='coolwarm', ax=ax2)
    ax2.set_xlabel('Transaction Type')
    ax2.set_ylabel('Percentage of Fraud Transactions (%)')
    st.pyplot(fig2)

# Transaction Amount Distribution (Histogram)
with col1:
    st.subheader("Transaction Amount Distribution")
    fig3, ax3 = plt.subplots()
    sns.histplot(df['amount'], bins=100, kde=True, color='green', ax=ax3)
    ax3.set_xscale('log')
    ax3.set_xlabel('Transaction Amount (Log Scale)')
    ax3.set_ylabel('Frequency')
    st.pyplot(fig3)

# Fraud Over Time (Line Plot)
with col2:
    st.subheader("Fraud Transactions Over Time")
    fraud_by_step = df.groupby('step')['isFraud'].sum().reset_index()
    fig4, ax4 = plt.subplots()
    sns.lineplot(x='step', y='isFraud', data=fraud_by_step, color='red', ax=ax4)
    ax4.set_xlabel('Step (Time)')
    ax4.set_ylabel('Number of Fraud Transactions')
    st.pyplot(fig4)

# Correlation Heatmap (for all numeric features)
numeric_df = df.select_dtypes(include=['float64', 'int64'])
if not numeric_df.empty:
    with col1:
        st.subheader("Correlation Heatmap")
        fig5, ax5 = plt.subplots(figsize=(10,6))
        sns.heatmap(numeric_df.corr(), annot=True, cmap='coolwarm', ax=ax5)
        ax5.set_title('Correlation Matrix')
        st.pyplot(fig5)
else:
    st.write("No numeric columns found for correlation heatmap.")

# Sidebar Filter
st.sidebar.subheader("Filter Data by Transaction Type")
transaction_types = df['type'].dropna().unique()
selected_type = st.sidebar.selectbox("Select a Transaction Type", transaction_types)
filtered_df = df[df['type'] == selected_type]

# Filtered Data Display
st.subheader(f"Filtered Data for {selected_type}")
st.write(filtered_df.head())

# Fraud Distribution for Selected Type
with col2:
    st.subheader(f"Fraud Distribution for {selected_type}")
    fraud_dist = filtered_df['isFraud'].value_counts(normalize=True) * 100
    fig6, ax6 = plt.subplots()
    sns.barplot(x=fraud_dist.index, y=fraud_dist.values, palette='Set1', ax=ax6)
    ax6.set_xticklabels(['Non-Fraud', 'Fraud'])
    ax6.set_ylabel('Percentage (%)')
    st.pyplot(fig6)
