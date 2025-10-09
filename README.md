# 🏥 MasarAI - Clinical Intelligence Platform for Pediatric Rehabilitation

A comprehensive AI-powered clinical platform designed specifically for pediatric rehabilitation professionals. MasarAI leverages advanced artificial intelligence to analyze patient sessions, track progress, and generate intelligent insights for children with developmental disorders.

## 🎯 Mission

To empower pediatric rehabilitation professionals with AI-driven tools that enhance clinical decision-making, streamline documentation, and improve patient outcomes through intelligent analysis of therapy sessions and progress tracking.

## ✨ Key Features

### 🧠 AI-Powered Clinical Analysis
- **Real-time Session Analysis**: AI analysis of therapy session notes with automatic progress metric extraction
- **Multi-dimensional Assessment**: Tracks willingness to share, mood changes, and clinical progress indicators
- **Intelligent Recommendations**: AI-generated treatment recommendations based on patient progress patterns
- **Predictive Analytics**: Machine learning models for forecasting patient progress and identifying potential intervention points

### 🎤 Advanced Voice & Speech Processing
- **Voice-to-Text Integration**: Real-time speech-to-text conversion during therapy sessions
- **Emotional Intelligence**: AI-powered sentiment analysis to track patient emotional states
- **Speech Pattern Analysis**: Monitoring changes in speech patterns and communication skills

### 📊 Comprehensive Progress Tracking
- **Dynamic Progress Charts**: Visual representation of patient progress across multiple skill areas
- **Session History**: Complete historical record of all therapy sessions with detailed notes
- **Comparative Analysis**: Side-by-side comparison of progress over time
- **Goal Tracking**: Set and monitor individualized therapy goals with progress indicators

### 📄 Smart Document Management
- **PDF Processing**: Advanced AI-powered text extraction from medical reports and assessments
- **Clinical Document Chat**: Interactive chat interface to query uploaded medical documents
- **Automated Categorization**: Intelligent categorization of documents (assessments, reports, medical records)
- **Quick Actions**: Pre-built queries for common clinical questions

### 🏥 Patient Management
- **Patient Profiles**: Comprehensive patient information with demographic and clinical data
- **Enhanced Dashboards**: Real-time dashboards with patient progress, recent sessions, and key metrics
- **Session Tracking**: Live session management with start/end times and activity tracking
- **Multi-patient Support**: Efficient management of multiple patients with easy switching

## 🚀 Technology Stack

### Core Framework
- **⚡ Next.js 15** - React framework with App Router for optimal performance
- **📘 TypeScript 5** - Type-safe development with comprehensive type definitions
- **🎨 Tailwind CSS 4** - Modern utility-first CSS framework

### AI & Machine Learning
- **🤖 Z.AI Web Dev SDK** - Custom AI integration for clinical document analysis
- **🧠 Advanced NLP** - Natural language processing for clinical text analysis
- **📈 Predictive Models** - Machine learning for progress forecasting and recommendations

### UI/UX Components
- **🧩 shadcn/ui** - High-quality, accessible clinical interface components
- **📊 Recharts** - Beautiful medical data visualizations and progress charts
- **🎯 Framer Motion** - Smooth animations and interactive elements
- **🌙 Next Themes** - Dark/light mode for comfortable clinical use

### Data & Backend
- **🗄️ Prisma ORM** - Type-safe database operations with SQLite
- **🔄 TanStack Query** - Efficient data synchronization and caching
- **🐻 Zustand** - Lightweight state management for clinical data
- **🔌 Socket.io** - Real-time communication for live session updates

## 🏥 Clinical Use Cases

### ADHD Assessment & Management
- **Comprehensive Analysis**: Upload and analyze ADHD assessment reports (like PECS evaluations)
- **Progress Tracking**: Monitor attention, hyperactivity, and executive functioning improvements
- **Treatment Planning**: AI-generated recommendations for ADHD intervention strategies
- **Behavioral Monitoring**: Track behavioral changes and treatment effectiveness

### Developmental Disorders
- **Autism Spectrum Support**: Progress tracking for communication and social skills development
- **Speech & Language Therapy**: Monitor speech improvements and language acquisition
- **Motor Skills Development**: Track fine and gross motor skill progress
- **Cognitive Development**: Monitor cognitive functioning and learning progress

### General Pediatric Rehabilitation
- **Multi-disciplinary Support**: Coordinate care across different therapy specialties
- **Family Engagement**: Track family involvement and home program compliance
- **School Integration**: Monitor progress and accommodations in educational settings
- **Long-term Outcomes**: Track developmental progress over extended periods

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager
- Modern web browser

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd masarai-clinical-platform

# Install dependencies
npm install

# Set up the database
npm run db:push

# Start the development server
npm run dev
```

### Accessing the Application

1. Open your browser and navigate to `http://localhost:3000`
2. You'll see the main patient dashboard
3. Add a new patient using the "Add Patient" form
4. Navigate to the patient's enhanced dashboard to access all features

### Key Navigation

- **Main Dashboard** (`/`) - View all patients and platform overview
- **Patient Dashboard** (`/patient/[id]/enhanced-dashboard`) - Comprehensive patient management
- **Patient History Tab** - Upload and analyze medical documents
- **Voice AI Tab** - Real-time speech analysis during sessions
- **AI Analysis Tab** - View AI-generated insights and recommendations

## 📄 Document Management

### Uploading Clinical Documents

1. Go to any patient's enhanced dashboard
2. Click on the "Patient History" tab
3. Use the upload area to add clinical documents (PDFs, Word docs, images)
4. Supported formats: PDF, DOC, DOCX, TXT, JPG, PNG (Max 10MB per file)

### AI Document Analysis

The system provides intelligent analysis of uploaded medical documents:

- **ADHD Assessment Reports**: Comprehensive analysis of PECS and similar ADHD evaluations
- **Progress Reports**: Tracking of developmental and therapeutic progress
- **Medical Records**: Extraction and analysis of clinical information
- **Educational Assessments**: Analysis of educational and cognitive testing

### Quick Actions

The Patient History interface includes pre-built queries for common clinical questions:

- **"Summarize all reports"** - Get comprehensive summaries of all uploaded documents
- **"Show progress timeline"** - View developmental progress over time
- **"Key concerns identified"** - Identify primary clinical concerns
- **"Treatment recommendations"** - Get AI-generated treatment suggestions

## 🔧 Configuration

### Environment Setup

The application is designed to work out-of-the-box with minimal configuration:

- **Database**: SQLite with Prisma ORM (automatically set up)
- **AI Services**: Z-AI Web Dev SDK integration (pre-configured)
- **File Storage**: Local file system with organized patient folders
- **Real-time**: Socket.io for live session updates

### Customization

Key areas for customization:

- **Clinical Templates**: Modify document analysis templates in `/api/documents/`
- **UI Components**: Customize clinical interfaces in `/components/`
- **Data Models**: Extend patient and session models in `/lib/types.ts`
- **AI Prompts**: Adjust analysis prompts in `/api/documents/upload/route.ts`

## 🏗️ Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── api/                     # API routes
│   │   ├── documents/           # Document upload and chat
│   │   ├── patients/            # Patient management
│   │   ├── analyze/             # AI session analysis
│   │   └── recommendations/      # Treatment recommendations
│   ├── patient/                 # Patient-specific pages
│   │   └── [id]/
│   │       ├── enhanced-dashboard/  # Main patient interface
│   │       └── page.tsx           # Basic patient view
│   ├── status/                  # System status page
│   └── layout.tsx               # Root layout
├── components/                   # React components
│   ├── ui/                      # shadcn/ui base components
│   ├── PatientCard.tsx          # Patient display cards
│   ├── PatientHistory.tsx        # Document management
│   ├── VoiceAnalysis.tsx         # Speech processing
│   ├── EmotionalIntelligence.tsx # Sentiment analysis
│   ├── ProgressChart.tsx         # Progress visualization
│   └── [other clinical components...]
├── lib/                         # Utilities and configurations
│   ├── db.ts                    # Database client
│   ├── types.ts                 # TypeScript definitions
│   ├── document-store.ts        # Document management
│   ├── socket.ts                # Real-time communication
│   └── utils.ts                 # Helper functions
└── hooks/                       # Custom React hooks
```

## 🧪 Clinical Scenarios

### Scenario 1: ADHD Assessment Upload
1. **Upload PECS ADHD Report**: Drag and drop the PDF into the Patient History tab
2. **AI Analysis**: System automatically extracts and analyzes clinical content
3. **Quick Summary**: Click "Summarize all reports" for comprehensive overview
4. **Treatment Planning**: Use "Treatment recommendations" for intervention strategies

### Scenario 2: Live Therapy Session
1. **Start Session**: Begin a new therapy session from the patient dashboard
2. **Voice Analysis**: Use the Voice AI tab for real-time speech-to-text
3. **Session Notes**: Add detailed observations and interventions
4. **AI Analysis**: System automatically generates progress metrics and insights

### Scenario 3: Progress Monitoring
1. **Historical Data**: View all previous sessions and progress charts
2. **Trend Analysis**: Use AI Analysis tab to identify progress patterns
3. **Comparative Reports**: Compare current performance with baseline assessments
4. **Forecasting**: Use predictive analytics to anticipate future progress

## 🔮 Future Enhancements

### Planned Features
- **Multi-provider Support**: Collaboration tools for clinical teams
- **Telehealth Integration**: Remote session monitoring and documentation
- **Advanced Analytics**: Deeper machine learning insights and pattern recognition
- **Mobile Applications**: Native mobile apps for on-the-go access
- **Integration Hub**: Connections with electronic health record (EHR) systems
- **Expanded Assessment Support**: More specialized clinical assessment types

### AI Improvements
- **Enhanced Document Understanding**: Better extraction of complex medical documents
- **Voice Pattern Recognition**: Advanced analysis of speech and communication patterns
- **Emotion Detection**: More sophisticated emotional state monitoring
- **Personalized Recommendations**: Tailored treatment suggestions based on patient history

## 🤝 Contributing

This project is designed to evolve with the needs of pediatric rehabilitation professionals. We welcome:

- **Clinical Feedback**: Real-world usage insights from healthcare professionals
- **Feature Requests**: Suggestions for new clinical capabilities
- **Bug Reports**: Technical issues and usability improvements
- **Documentation**: Enhanced clinical documentation and usage guides

## 📞 Support & Community

### Getting Help
- **Documentation**: Check this README and inline code comments
- **Clinical Guidance**: Consult with healthcare professionals for clinical use cases
- **Technical Support**: Review the codebase and configuration options

### Community
- **Healthcare Professionals**: Share experiences and best practices
- **Developers**: Contribute to technical improvements and new features
- **Researchers**: Collaborate on clinical validation and outcome studies

## ⚠️ Important Considerations

### Clinical Use
- **Professional Supervision**: This tool is designed to support, not replace, clinical judgment
- **Data Privacy**: All patient data is stored locally and securely
- **Validation**: Clinical features should be validated in your specific practice setting
- **Compliance**: Ensure use complies with local healthcare regulations and standards

### Technical Requirements
- **Modern Browser**: Chrome, Firefox, Safari, or Edge (latest versions)
- **Stable Internet**: Required for AI processing and real-time features
- **Adequate Storage**: Local storage for document uploads and patient data
- **Regular Updates**: Keep the application updated for latest features and security

## 📄 License

This project is provided for educational and clinical research purposes. Please ensure compliance with your institutional policies and healthcare regulations before clinical implementation.

## 🙏 Acknowledgments

Built with ❤️ for the pediatric rehabilitation community. Special thanks to:

- **Clinical Professionals**: Who provided insights and requirements for real-world clinical workflows
- **AI Research Community**: For the advances in natural language processing and machine learning
- **Open Source Contributors**: For the excellent libraries and tools that make this project possible
- **Patients and Families**: Who inspire the development of better clinical tools and outcomes

---

**MasarAI** - Empowering pediatric rehabilitation professionals with intelligent clinical tools.
