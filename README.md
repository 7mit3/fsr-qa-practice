# FSR Services Q&A Practice Tool

An interactive web application designed to help FSR Services sales and customer success teams practice answering questions from property management firms and REIT decision makers about the Preventative Roof Maintenance Program.

## 🎯 Features

- **100 Strategic Questions** organized into 10 categories
- **Professional Answers** from FSR Services vendor perspective
- **Category Selection** - Choose specific topics or practice randomly
- **Smart Navigation** - Next, Previous, and Random Question options
- **Practice Mode** - Show/Hide answers to test your knowledge
- **FSR Branding** - Official logo and blue/yellow color scheme
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Progress Tracking** - See your current position in each category

## 📋 Question Categories

1. **Financial ROI and Cost Justification** (20 questions)
2. **Service Delivery and Operations** (15 questions)
3. **Risk Management and Insurance** (12 questions)
4. **Portfolio Scalability and Multi-Property Management** (10 questions)
5. **Vendor Management and Contracts** (13 questions)
6. **Performance Metrics and Accountability** (10 questions)
7. **Competitive Analysis and Market Positioning** (4 questions)
8. **Implementation and Transition** (4 questions)
9. **Technology and Innovation** (4 questions)
10. **Compliance, Standards, and Sustainability** (8 questions)

## 🚀 Netlify Deployment Instructions

### Option 1: Deploy via Netlify UI (Recommended)

1. **Create a Netlify Account**
   - Go to [netlify.com](https://www.netlify.com/)
   - Sign up or log in with your GitHub account

2. **Import from GitHub**
   - Click "Add new site" → "Import an existing project"
   - Choose "Deploy with GitHub"
   - Authorize Netlify to access your GitHub repositories
   - Select the `fsr-qa-practice` repository

3. **Configure Build Settings**
   
   Netlify should automatically detect the settings from `netlify.toml`, but verify:
   
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** 18 or higher (optional, but recommended)

4. **Deploy**
   - Click "Deploy site"
   - Wait 2-3 minutes for the build to complete
   - Your site will be live at a Netlify URL (e.g., `https://random-name-123456.netlify.app`)

5. **Custom Domain (Optional)**
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Follow instructions to configure DNS

### Option 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy from project directory
cd fsr-qa-practice
netlify deploy --prod
```

## ⚙️ Build Settings Reference

If you need to manually configure build settings in Netlify:

| Setting | Value |
|---------|-------|
| **Base directory** | (leave empty) |
| **Build command** | `npm run build` |
| **Publish directory** | `dist` |
| **Node version** | 18.x or higher |

## 🔧 Environment Variables

This application does not require any environment variables.

## 📦 Technology Stack

- **React** 18.x - UI framework
- **Vite** 6.x - Build tool and dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library
- **Lucide React** - Icons

## 🛠️ Local Development

### Prerequisites

- Node.js 18.x or higher
- npm or pnpm package manager

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd fsr-qa-practice

# Install dependencies
npm install
# or
pnpm install

# Start development server
npm run dev
# or
pnpm dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
fsr-qa-practice/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images and static files
│   │   └── fsr_logo.png   # FSR Services logo
│   ├── components/        # React components
│   │   └── ui/            # shadcn/ui components
│   ├── data/
│   │   └── qaData.js      # Questions and answers data
│   ├── App.jsx            # Main application component
│   ├── App.css            # Application styles
│   ├── index.css          # Global styles
│   └── main.jsx           # Application entry point
├── netlify.toml           # Netlify configuration
├── package.json           # Project dependencies
├── vite.config.js         # Vite configuration
└── README.md              # This file
```

## 🎨 Customization

### Updating Questions and Answers

Edit the file `src/data/qaData.js` to modify questions, answers, or categories.

### Changing Branding

- **Logo:** Replace `src/assets/fsr_logo.png` with your logo
- **Colors:** Update the color scheme in `src/App.css` (search for FSR Blue and FSR Yellow comments)
- **Company Info:** Update footer information in `src/App.jsx`

## 📝 License

© 2025 FSR Services - All Rights Reserved

## 📞 Support

For questions or issues with the application:

**FSR Services**  
Phone: 281-852-9555  
Email: info@fsrservices.com

---

**Built with ❤️ for FSR Services Sales Team**

