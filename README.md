# FocusFlow - Advanced Pomodoro & Tasks 🍅✅

FocusFlow is a beautiful, modern productivity application built with React and Vite. It seamlessly combines a Pomodoro timer with a to-do list, helping you stay focused and manage your tasks efficiently. 

Designed with a premium glassmorphism aesthetic, it operates entirely in the browser without needing a backend.

![FocusFlow Demo](https://via.placeholder.com/800x450.png?text=FocusFlow+Dashboard) *(You can replace this with an actual screenshot of the app!)*

## ✨ Features

- **Advanced Timer**: Customizable Pomodoro, Short Break, and Long Break modes.
- **Task Management**: Add, delete, and toggle tasks with an intuitive interface.
- **Focus Mode**: Click on any task to mark it as your current focus, displaying it directly beneath your active timer.
- **Data Persistence**: All your tasks and progress are automatically saved to your browser's `localStorage` — never lose your list!
- **Browser Notifications**: Get alerted when a timer finishes (requires granting notification permissions).
- **Premium UI/UX**: Features a sleek dark mode with glassmorphism, dynamic gradients, and smooth animations.

## 🚀 Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: Vanilla CSS with CSS Variables, Flexbox/Grid, and custom animations.
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: [Google Fonts](https://fonts.google.com/) (Outfit & Inter)

## 🛠️ Installation & Setup

1. **Clone the repository** (or download the files):
   ```bash
   git clone <your-repo-url>
   cd Frontend_Project_2
   ```

2. **Install the dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## 🌐 Deployment to Vercel

FocusFlow is a pure frontend application, making it incredibly easy to deploy on Vercel.

1. Create a GitHub repository and push your local code.
2. Log in to [Vercel](https://vercel.com/) and click **Add New... > Project**.
3. Import your newly created GitHub repository.
4. Vercel will automatically detect that it's a Vite project. Leave the default build settings as they are:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**. Your app will be live in less than a minute!

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
