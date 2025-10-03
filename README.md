    # Portfolio Microfrontends

    A modern, responsive portfolio website built with React microfrontend architecture using Module Federation. Features smooth scrolling, interactive animations, and a sleek dark theme.

    ## 🚀 Features

    - **Microfrontend Architecture** - Independent deployable components
    - **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
    - **Interactive Animations** - Smooth transitions and hover effects
    - **Modern UI/UX** - Dark theme with glassmorphism design
    - **Progressive Loading** - Sections load as you scroll
    - **Swiper Integration** - Interactive project carousel
    - **Contact Form** - Functional contact form with validation

    ## 🏗️ Architecture

    The project is structured as a microfrontend application with:

    - **Host App** (`port 3000`) - Main shell application with navigation
    - **Home** (`port 3001`) - Landing page with hero section
    - **About** (`port 3002`) - About me, skills, and experience
    - **Projects** (`port 3003`) - Featured projects showcase
    - **Contact** (`port 3004`) - Contact form and social links

    ## 📋 Prerequisites

    Before you begin, ensure you have the following installed:

    - **Node.js** (v16 or higher)
    - **npm** (v8 or higher)
    - **Git**

    ## 🔧 Installation & Setup

    ### 1. Clone the Repository

    ```bash
    git clone https://github.com/yourusername/portfolio-microfrontends.git
    cd portfolio-microfrontends
    ```

    ### 2. Install Dependencies

    Install dependencies for all microfrontends:

    ```bash
    # Install root dependencies
    npm install

    # Install dependencies for each microfrontend
    cd host && npm install && cd ..
    cd home && npm install && cd ..
    cd about && npm install && cd ..
    cd projects && npm install && cd ..
    cd contact && npm install && cd ..
    ```

    Or use the helper script:

    ```bash
    npm run install:all
    ```

    ### 3. Environment Setup

    No additional environment configuration is required. The application uses default ports:

    - Host: `http://localhost:3000`
    - Home: `http://localhost:3001`
    - About: `http://localhost:3002`
    - Projects: `http://localhost:3003`
    - Contact: `http://localhost:3004`

    ## 🚀 Running the Application

    ### Development Mode

    Start all microfrontends simultaneously:

    ```bash
    npm run start:all
    ```

    This will start all microfrontends concurrently. Wait for all services to be ready before accessing the application.

    ### Individual Microfrontend Development

    You can also start individual microfrontends:

    ```bash
    # Start host app
    npm run start:host

    # Start home microfrontend
    npm run start:home

    # Start about microfrontend
    npm run start:about

    # Start projects microfrontend
    npm run start:projects

    # Start contact microfrontend
    npm run start:contact
    ```

    ### Access the Application

    Once all services are running, open your browser and navigate to:

    ```
    http://localhost:3000
    ```

    ## 📁 Project Structure

    ```
    portfolio-microfrontends/
    ├── host/                   # Main shell application
    │   ├── src/
    │   │   ├── App.js         # Main app component
    │   │   ├── index.js       # Entry point
    │   │   └── bootstrap.js   # Bootstrap logic
    │   ├── config/
    │   │   └── webpack.config.js
    │   └── package.json
    ├── home/                   # Home microfrontend
    │   ├── src/
    │   │   ├── Home.js        # Home component
    │   │   ├── index.js       # Entry point
    │   │   └── bootstrap.js   # Bootstrap logic
    │   └── package.json
    ├── about/                  # About microfrontend
    │   ├── src/
    │   │   ├── About.js       # About component
    │   │   └── ...
    │   └── package.json
    ├── projects/               # Projects microfrontend
    │   ├── src/
    │   │   ├── Projects.js    # Projects component
    │   │   └── ...
    │   └── package.json
    ├── contact/                # Contact microfrontend
    │   ├── src/
    │   │   ├── Contact.js     # Contact component
    │   │   └── ...
    │   └── package.json
    ├── package.json           # Root package.json with scripts
    └── README.md
    ```

    ## 🛠️ Available Scripts

    ### Root Level Scripts

    ```bash
    # Install all dependencies
    npm run install:all

    # Start all microfrontends
    npm run start:all

    # Start development with port cleanup
    npm run start:dev

    # Clean all node_modules
    npm run clean

    # Kill all Node processes (Windows)
    npm run kill:ports

    # Reinstall specific microfrontend
    npm run reinstall:projects
    ```

    ### Individual Microfrontend Scripts

    Each microfrontend has its own scripts:

    ```bash
    # Development server
    npm start

    # Production build
    npm run build
    ```

    ## 🎨 Customization

    ### Updating Content

    1. **Personal Information**: Update the content in each component file
    2. **Projects**: Modify the projects array in `projects/src/Projects.js`
    3. **Skills**: Update skills data in `about/src/About.js`
    4. **Contact Links**: Update social media links in `contact/src/Contact.js`

    ### Styling

    The application uses Material-UI with custom themes. Main theme configuration is in `host/src/App.js`.

    ### Colors

    Primary color scheme:
    - Primary: `#4f46e5` (Indigo)
    - Secondary: `#06b6d4` (Cyan)
    - Accent: `#8b5cf6` (Purple)

    ## 🐛 Troubleshooting

    ### Common Issues

    1. **Port conflicts**: Ensure ports 3000-3004 are available
    2. **Module Federation errors**: Restart all services if you encounter federation issues
    3. **Dependencies issues**: Run `npm run clean` followed by `npm run install:all`

    ### Clearing Cache

    ```bash
    # Clean all node_modules and reinstall
    npm run clean
    npm run install:all
    ```

    ### Development Issues

    If you encounter issues during development:

    1. Stop all running processes
    2. Clear node_modules: `npm run clean`
    3. Reinstall dependencies: `npm run install:all`
    4. Restart development server: `npm run start:all`

    ## 🚀 Deployment

    ### Building for Production

    ```bash
    # Build all microfrontends
    cd host && npm run build && cd ..
    cd home && npm run build && cd ..
    cd about && npm run build && cd ..
    cd projects && npm run build && cd ..
    cd contact && npm run build && cd ..
    ```

    ### Deployment Considerations

    - Each microfrontend can be deployed independently
    - Update `publicPath` in webpack configs for production URLs
    - Ensure all remote entry points are accessible
    - Configure CORS if deploying to different domains

    ## 🤝 Contributing

    1. Fork the repository
    2. Create a feature branch (`git checkout -b feature/amazing-feature`)
    3. Commit your changes (`git commit -m 'Add some amazing feature'`)
    4. Push to the branch (`git push origin feature/amazing-feature`)
    5. Open a Pull Request

    ## 📝 License

    This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

    ## 📞 Contact

    Your Name - ranuranjan25@gmail.com

    Project Link: [https://github.com/RanuRanjan/Portfolio_In_MicroFrontend_Using_Vscode_Github_Copilot](https://github.com/RanuRanjan/Portfolio_In_MicroFrontend_Using_Vscode_Github_Copilot)

    ---

    ⭐ Star this repository if you found it helpful!
