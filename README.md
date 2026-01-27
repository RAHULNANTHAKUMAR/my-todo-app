# ✨ Todo Pro

A powerful, feature-rich Todo Application built with React and Vite. This application helps you organize tasks, track deadlines, and visualize your productivity through detailed reports.

## 🏁 Getting Started

To run this project locally:

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
3.  **Build for Production**:
    ```bash
    npm run build
    ```

## 🚀 How the App Works

Todo Pro is designed to be a comprehensive task management tool that runs entirely in your browser.

### Core Features

*   **Task Management**:
    *   **Add Tasks**: Create tasks with a specific name and due date/time.
    *   **Edit/Delete**: Modify task details or remove them locally.
    *   **Status Tracking**: Tasks are automatically categorized:
        *   🟢 **Completed**: Finished tasks.
        *   🟡 **Pending**: Tasks that are due in the future.
        *   🔴 **Missed**: Tasks that have passed their due date without being completed.
*   **Smart Filtering & Sorting**:
    *   Filter tasks by All, Completed, Pending, or Missed.
    *   Sort tasks by Due Date (Ascending/Descending).
*   **Real-time Updates**: The app updates the "Missed" status in real-time as time passes.
*   **Notifications**: Browser notifications remind you of your tasks.

### 📊 Reporting System

The app includes a dedicated Report Mode (`📊 Reports` button) provides deep insights into your productivity:

1.  **Visual Analytics**:
    *   Interactive **Pie Charts** visualize the distribution of your tasks (Completed vs. Pending vs. Missed).
    *   Breakdown charts show performance over specific time ranges (Today, Week, Month, Year).
2.  **Detailed Tables**:
    *   View a tabular list of tasks included in the report with their specific statuses and timestamps.
3.  **PDF Export**:
    *   Download comprehensive PDF reports for offline viewing or sharing.
    *   Reports include the statistical charts and task lists.

---

## 🧠 Logic & Architecture

### State Management
The application uses React's `useState` and `useReducer` (implied or direct state manipulation) to manage the application state locally.
*   **Todos**: Stored as an array of objects containing `id`, `text`, `dueAt`, and `completed` status.
*   **Time Tracking**: A background timer runs every minute to update the current time state (`now`). This ensures that if a task's due time passes while the app is open, it instantly switches from "Pending" to "Missed".

### Custom Hooks
The logic is modularized into custom hooks for cleaner code:
*   `useTodos`: Handles the logic for filtering and sorting the todo list based on user selection.
*   `useReport`: Aggregates data for the reporting dashboard. It filters tasks based on the selected time range (e.g., "This Week") and calculates statistics for the charts.
*   `useNotifications`: Manages browser permission requests and triggers system notifications when tasks are due.

### 💾 Data Storage

Your data is safe and persists across reloads!
*   **Local Storage**: The app uses the browser's `localStorage` API.
    *   **`todos`**: Your list of tasks is saved as a JSON string. This means your tasks will be there even if you close and reopen the browser.
    *   **`notificationEnabled`**: Your preference for notifications is also saved persistently.

---

## 🛠️ Technical Stack

*   **Frontend Library**: [React](https://reactjs.org/)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **Styling**: Vanilla CSS with CSS Variables for theming.
*   **Charts**: Custom SVG or Library-based Pie Components.
*   **PDF Generation**: Uses `jspdf` (or similar utility) to render the DOM elements/data into a downloadable PDF file.
