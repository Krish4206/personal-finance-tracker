# 📌 Personal Finance Tracker

A lightweight full-stack web application to track income and expenses, categorize transactions, and view monthly summaries with dashboard insights.

---

## ✅ Features
- Add, edit, and delete transactions  
- Monthly summary with:  
  - Total income  
  - Total expenses  
  - Net balance  
  - Category breakdown (Food, Salary, Travel, etc.)  
- Dashboard UI built with React + TypeScript  
- In-memory JSON database (no external DB setup required)  
- Unit tests for backend logic and basic frontend tests  

---

## 🛠 Tech Stack
- **Backend:** Node.js, Express, Jest  
- **Frontend:** React, TypeScript, Vite, React Testing Library  
- **Database:** Local JSON file (`db.json`)  

---

## 📂 Project Structure
```
finance-tracker/
├── backend/
│   ├── controllers/      # Business logic
│   ├── routes/           # API routes
│   ├── __tests__/        # Jest backend tests
│   ├── db.json           # In-memory storage
│   ├── index.js          # Express server
│   └── jest.config.js
├── client/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── api.ts        # API service
│   │   ├── App.tsx       # Main app
│   │   ├── setupTests.ts # Frontend test config
│   │   └── Dashboard.test.tsx
│   ├── jest.config.js
│   └── vite.config.ts
└── README.md             # Common project documentation
```

---

## 🔌 Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone <your-repo-url>
cd finance-tracker
```

### 2️⃣ Backend Setup
```bash
cd backend
npm install
npm test     # run backend tests
npm start    # start server at http://localhost:5000
```

### 3️⃣ Frontend Setup
Open a new terminal window:
```bash
cd client
npm install
npm test     # run frontend tests
npm run dev  # start app at http://localhost:5173
```

---

## 📊 API Endpoints

- `POST   /transactions` → create a transaction  
- `PUT    /transactions/:id` → update transaction  
- `DELETE /transactions/:id` → delete transaction  
- `GET    /summary/:month` → monthly summary  

**Example Response for `/summary/2025-08`:**
```json
{
  "month": "2025-08",
  "totalIncome": 8000,
  "totalExpenses": 4500,
  "balance": 3500,
  "categories": {
    "Salary": 8000,
    "Food": 2000,
    "Travel": 1500,
    "Utilities": 1000
  }
}
```

---

## 📦 Sample Data
The app uses **db.json** with example transactions such as:

```json
[
  { "id": 1, "type": "income", "category": "Salary", "amount": 5000, "date": "2025-08-01" },
  { "id": 2, "type": "expense", "category": "Food", "amount": 200, "date": "2025-08-02" }
]
```

---

## 🧪 Testing
- **Backend:** Jest (`__tests__/transactions.test.js`)  
- **Frontend:** React Testing Library (`Dashboard.test.tsx`)  

Run tests:
```bash
npm test
```

---

## 📄 Notes
- No authentication or user management (per assignment).  
- Runs fully locally, no external database required.  
- Keep backend running on **http://localhost:5000** while using frontend on **http://localhost:5173**.  
