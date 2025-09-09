# My React Vite App

This project is a simple FAQ application built with React, Vite, and Tailwind CSS. It demonstrates how to set up a modern front-end development environment and implement dark mode functionality.

## Getting Started

To get started with this project, follow the instructions below.

### Prerequisites

Make sure you have the following installed on your machine:

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository:

   ```
   git clone https://github.com/your-username/my-react-vite-app.git
   ```

2. Navigate to the project directory:

   ```
   cd my-react-vite-app
   ```

3. Install the dependencies:

   ```
   npm install
   ```

### Running the Development Server

To start the development server, run the following command:

```
npm run dev
```

This will start the Vite development server, and you can view the application in your browser at `http://localhost:3000`.

### Building for Production

To build the application for production, run:

```
npm run build
```

This will create an optimized build of your application in the `dist` directory.

### Deploying to GitHub Pages

1. Install the `gh-pages` package:

   ```
   npm install --save-dev gh-pages
   ```

2. Add the following scripts to your `package.json`:

   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Deploy your application:

   ```
   npm run deploy
   ```

Your application will be deployed to GitHub Pages. Make sure to set the correct repository URL in your `package.json` under the `homepage` field.

### Features

- Dark mode toggle
- Responsive design using Tailwind CSS
- FAQ list component

### License

This project is licensed under the MIT License. See the LICENSE file for more details.