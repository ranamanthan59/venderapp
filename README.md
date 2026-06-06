# VendorBridge – AI-Powered Procurement & Vendor Management ERP 🚀

**VendorBridge** is an enterprise-grade, end-to-end Procurement ERP designed to eliminate manual paperwork and provide smart, data-driven insights into the supply chain. Built for a high-stakes Odoo Hackathon, this solution features AI assistance, multi-vendor selection workflows, and real-time MongoDB persistence.

---

## 🌟 Key Features (The Winning Moves)

### 1. 🤖 AI Procurement Assistant
A built-in dashboard chatbot that analyzes your MongoDB data. Ask it about total spend, vendor recommendations, or pending approvals in plain English.

### 2. 🛡️ AI Vendor Risk Profiling
Dynamic risk assessment of every vendor. The system calculates a **Risk Score** (Low/High) based on historical delivery performance and category metrics, helping procurement officers avoid supply chain bottlenecks.

### 3. ⚖️ Smart Quotation Comparison (Multi-Vendor)
Automated **Smart Scoring Engine** (Weighted: 40% Price, 30% Delivery, 30% Reliability). Supports **Bulk Selection**, allowing procurement teams to select multiple winners for a single RFQ.

### 4. 📄 Automated Document Engine
Generates professional, branded **Purchase Orders (PO)** and **Invoices** automatically upon manager approval. Features a built-in PDF generator for high-quality document exports.

### 5. 📊 Live Analytics & Audit Trail
Real-time spending charts (Recharts) and a comprehensive system audit trail tracking every user action with a timestamp for 100% transparency.

---

## 🛠️ Technology Stack

- **Frontend:** React.js (Vite), React Router, Lucide Icons, Recharts (Analytics), jsPDF.
- **Backend:** Python (FastAPI), Pydantic (Data Validation), Passlib (Bcrypt Security).
- **Database:** MongoDB (Motor Async Driver).
- **Styling:** Premium Custom CSS with Responsive Sidebar Layout.

---

## 🏗️ Project Architecture

```text
vendorbridge/
├── frontend/               # React + Vite Application
│   ├── src/
│   │   ├── pages/          # 10 Functional ERP Modules
│   │   └── App.jsx         # Routing & Session Logic
├── backend/                # FastAPI Application
│   ├── main.py             # REST API & AI Logic
│   └── requirements.txt    # Python Dependencies
└── README.md               # Project Documentation
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Python (3.10+)
- MongoDB Community Server (Running on localhost:27017)

### Step 1: Clone and Backend Setup
```bash
cd C:\venderapp\backend
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

### Step 2: Frontend Setup
```bash
cd C:\venderapp\frontend
npm install
npm run dev
```

---

## 🔄 Procurement Workflow

1. **Auth:** Secure Role-based Signup/Login.
2. **Onboarding:** Register vendors and view their **AI Risk Profile**.
3. **Initiation:** Create an **RFQ** and assign multiple vendors.
4. **Bidding:** Vendors submit **Quotations** via their portal.
5. **Analysis:** Compare quotes using the **Smart Score** and perform **Bulk Selection**.
6. **Governance:** Managers review and **Approve** the selections.
7. **Execution:** System triggers **Email Notifications** and generates **PO/Invoices**.
8. **Intelligence:** Monitor progress via the **AI Assistant** and **Analytics Charts**.

---

## 👤 Author
Developed for the **Odoo Hackathon 2026**.
"Building the bridges of modern procurement with AI."
