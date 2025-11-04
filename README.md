# AI Content Dashboard

This project is a React + TypeScript application built with Vite. It provides an AI-powered content dashboard with various modules for analyzing and processing text. The application is styled using Tailwind CSS and includes features like dark mode, user authentication, and dynamic AI modules.

## Features

### 1. **AI Modules**
The application includes several AI modules powered by OpenAI's GPT-3.5-turbo model. Each module provides unique functionality:

- **Text Analyzer**: Analyze and summarize content with tone analysis.
- **Tone Detector**: Detect the emotional tone of any content.
- **Grammar Checker**: Check and correct grammar in your text.
- **Keyword Extractor**: Extract keywords from your content.
- **Sentiment Analyzer**: Analyze the sentiment of your content.
- **Readability Checker**: Check the readability of your content.

### 2. **Dynamic Module Pages**
Each module has its own dedicated page where users can input text and receive AI-generated results. Users can also view the history of their interactions with each module.

### 3. **Authentication**
The application includes user authentication:
- **Login**: Users can log in with their name and optionally as an admin.
- **Logout**: Users can log out from the application.
- **Admin Panel**: Admin users have access to additional features.

### 4. **Dark Mode**
Dark mode is enabled using the `class` strategy in Tailwind CSS. Users can toggle between light and dark themes.

### 5. **History Management**
The application stores analysis history for each module and provides features to:
- View history.
- Clear history for a specific module.
- Clear all history.

### 6. **Profile Management**
Users can view and edit their profile information, including:
- Name
- Contact
- Email
- Description
- Profile photo

### 7. **Settings**
Users can toggle the theme (light/dark) from the settings page.

### 8. **Responsive Design**
The application is fully responsive and works seamlessly on devices of all sizes.

### 9. **Error Handling**
The application gracefully handles errors, such as missing modules or failed API requests.

### 10. **Loading States**
Loading states are displayed using a spinner component to enhance user experience during API calls.

## Technologies Used

### Frontend
- **React**: For building the user interface.
- **React Router**: For managing routes and navigation.
- **Tailwind CSS**: For styling.
- **TypeScript**: For type safety.

### Backend
- **OpenAI API**: For AI-powered text analysis.

### State Management
- **Custom Stores**: For managing authentication, theme, and history.

### Build Tools
- **Vite**: For fast development and build.

### Other Libraries
- **Date-fns**: For formatting dates.
- **UUID**: For generating unique IDs.

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd rct-19-project
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file and add your OpenAI API key:
   ```env
   VITE_OPENAI_API_KEY=your-api-key
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev`: Start the development server.
- `npm run build`: Build the application for production.
- `npm run lint`: Run ESLint.
- `npm run preview`: Preview the production build.

## Folder Structure

- **src/**: Contains the source code.
  - **components/**: Reusable UI components.
  - **contexts/**: Context providers for authentication and theme.
  - **hooks/**: Custom React hooks.
  - **pages/**: Application pages.
  - **routes/**: Route definitions.
  - **store/**: State management stores.
  - **assets/**: Static assets.

- **public/**: Public assets.
- **index.html**: Entry point for the application.
- **tailwind.config.js**: Tailwind CSS configuration.
- **vite.config.ts**: Vite configuration.

## License

This project is licensed under the MIT License.
