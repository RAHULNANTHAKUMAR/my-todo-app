# ✨ Todo Pro

A premium, state-of-the-art Task Management application built with **React** and **Vite**.  
Featuring a stunning **Glassmorphism** UI, robust reporting, and a dashboard layout designed for productivity.

## 🚀 Features

### 🎨 User Interface
-   **Premium Glassmorphism Design**: Frosted glass effects, neon accents, and smooth transitions.
-   **Dashboard Layout**: Dedicated sidebar for quick actions and filters.
-   **Responsive Mode**: Optimized for both desktop and mobile screens.
-   **Dark Mode**: Deep slate background for reduced eye strain.

### ✅ Task Management
-   **Smart Inputs**: Stacked controls for Task Name and Due Date.
-   **Organization**: Filter by All, Completed, Pending, or Missed/Overdue.
-   **Sorting**: Sort tasks by Due Date (Ascending/Descending).
-   **Visual Indicators**: Color-coded priority bars (Green = Completed, Amber = Pending, Red = Missed).
-   **Search & Edit**: Inline editing with preserved history.

### 📊 Reports & Analytics
-   **Visual Charts**: Interactive Pie Charts powered by `recharts`.
-   **Detailed Breakdowns**: View tasks by Day, Week, Month, or Year.
-   **Tabular Data**: Clean tables showing Task, Due Date, Status, and Creation time.
-   **PDF Export**: Download professional reports with one click (using `jspdf`).

### 🔔 Productivity Tools
-   **Smart Notifications**: Get reminded of upcoming tasks.
-   **Stats at a Glance**: Instant summary cards for Completed vs Pending vs Missed tasks.
-   **Local Persistence**: Your data is saved automatically to your browser.

## 🛠️ Tech Stack

-   **Frontend**: React.js (v19)
-   **Build Tool**: Vite
-   **Styling**: Plain CSS (Variables, Flex/Grid, Glassmorphism)
-   **Charts**: Recharts
-   **PDF Generation**: jsPDF, html2canvas

## 📦 Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/my-todo-app.git
    cd my-todo-app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

## 🚢 Deployment

This project is configured for easy deployment on **GitHub Pages**.

1.  Update `vite.config.js` with your repository name:
    ```javascript
    export default defineConfig({
      base: '/your-repo-name/',
      plugins: [react()],
    })
    ```

2.  Run the deploy script (after setting up `gh-pages`):
    ```bash
    npm run deploy
    ```

## 📄 License
This project is open-source and available under the MIT License.
