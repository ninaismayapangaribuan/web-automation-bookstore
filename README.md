# 🌐 Playwright Web Automation - Bookstore

This project contains end-to-end web automation tests for the Bookstore application using Playwright.

## 📌 Prerequisites

Make sure you have the following installed:
- Node.js (v16 or higher)
- npm

---

## 🚀 How to Run Tests

### 1. Clone Repository

```bash
git clone <https://github.com/ninaismayapangaribuan/web-automation-bookstore>
cd web-automation-bookstore
```
2. Install Dependencies
npm install

3. Install Playwright Browsers
npx playwright install

4. Run All Tests
npx playwright test

5. Run Specific Test File
   npx playwright test tests/book_list.spec.js

📂 Project Structure
.
├── tests/
│   ├── book_list.spec.js
│   └── book_detail.spec.js
├── pages/
│   └── bookPage.js
├── playwright.config.js
├── package.json
└── test-results/
