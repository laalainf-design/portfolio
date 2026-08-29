import { Project, SkillCategory, ExperienceItem, EducationItem, AchievementItem } from '../types';

export const HERO_DATA = {
  name: "Laalain Fatima",
  role: "AI & Machine Learning Student | Aspiring Machine Learning Engineer",
  tagline: "Building intelligent solutions using Python, Machine Learning, and Data Science.",
  location: "Pakistan",
  email: "laalainf@gmail.com",
  github: "https://github.com/laalainfatima",
  linkedin: "https://linkedin.com/in/laalain-fatima",
  profileImage: "/src/assets/images/laalain_profile_1784977705315.jpg",
  bgImage: "/src/assets/images/ai_hero_bg_1784977721258.jpg",
  stats: [
    { label: "AI Projects Built", value: "4+" },
    { label: "Core ML Stack", value: "Python / Scikit" },
    { label: "Status", value: "Available for Internships" },
    { label: "Location", value: "Pakistan" }
  ]
};

export const ABOUT_DATA = {
  title: "About Me",
  bio: "Hi! I'm Laalain Fatima, an Artificial Intelligence student passionate about Machine Learning, Data Science, Python, and solving real-world problems. I strive to bridge the gap between complex algorithms and practical human-centric software. I enjoy continuous learning, exploring modern AI paradigms, and building end-to-end data pipelines from raw preprocessing to model evaluation.",
  highlights: [
    {
      title: "Machine Learning & AI",
      description: "Focusing on supervised learning algorithms, predictive modeling, model tuning, and accuracy optimization.",
      icon: "Brain"
    },
    {
      title: "Data Science & Preprocessing",
      description: "Proficient in Exploratory Data Analysis (EDA), cleaning messy datasets, feature engineering, and data visual story-telling.",
      icon: "BarChart3"
    },
    {
      title: "Continuous Learning",
      description: "Regularly building hands-on projects, participating in open-source AI communities, and exploring state-of-the-art tools.",
      icon: "Sparkles"
    },
    {
      title: "Software Quality & Testing",
      description: "Applying rigorous testing methodologies to verify web systems, isolate bugs, and write clean maintainable code.",
      icon: "CheckCircle2"
    }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    skills: [
      {
        name: "Python",
        level: 90,
        category: "Programming",
        description: "Primary language for ML, scripting, data preprocessing, and algorithm implementation.",
        popular: true
      },
      {
        name: "C++",
        level: 80,
        category: "Programming",
        description: "Strong understanding of object-oriented programming, data structures, and memory management.",
        popular: true
      }
    ]
  },
  {
    id: "machine-learning",
    title: "Machine Learning & Data Science",
    skills: [
      {
        name: "Scikit-learn",
        level: 88,
        category: "Machine Learning",
        description: "Model building, pipeline creation, classification algorithms, regression, and cross-validation.",
        popular: true
      },
      {
        name: "Pandas",
        level: 92,
        category: "Machine Learning",
        description: "Data manipulation, merging, aggregation, handling missing values, and time-series profiling.",
        popular: true
      },
      {
        name: "NumPy",
        level: 90,
        category: "Machine Learning",
        description: "Multidimensional array operations, matrix linear algebra, vectorization, and mathematical functions.",
        popular: true
      },
      {
        name: "Matplotlib",
        level: 85,
        category: "Machine Learning",
        description: "Custom plot design, distribution plots, heatmaps, and publication-ready static charts.",
        popular: true
      },
      {
        name: "Data Preprocessing",
        level: 88,
        category: "Machine Learning",
        description: "One-hot encoding, feature scaling (StandardScaler, MinMaxScaler), imputation, and outlier detection."
      },
      {
        name: "Exploratory Data Analysis (EDA)",
        level: 90,
        category: "Machine Learning",
        description: "Statistical summary analysis, correlation matrix discovery, trend analysis, and hypothesis validation."
      }
    ]
  },
  {
    id: "tools",
    title: "Developer Tools & Environments",
    skills: [
      {
        name: "Google Colab",
        level: 95,
        category: "Tools",
        description: "Cloud-based GPU/TPU notebook environment for rapid model training and collaborative experimentation."
      },
      {
        name: "Jupyter Notebook",
        level: 92,
        category: "Tools",
        description: "Interactive Python environment for iterative data exploration, inline visualization, and documentation."
      },
      {
        name: "Git",
        level: 85,
        category: "Tools",
        description: "Version control system, branch management, commit histories, and conflict resolution."
      },
      {
        name: "GitHub",
        level: 88,
        category: "Tools",
        description: "Code repository hosting, project documentation, release management, and open-source collaboration."
      },
      {
        name: "VS Code",
        level: 90,
        category: "Tools",
        description: "Integrated development environment with custom Python extensions, debuggers, and terminal workflows."
      }
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "spam-classification",
    title: "Spam Email Classification",
    shortDescription: "An intelligent NLP classification engine that detects spam messages with high precision using machine learning algorithms.",
    fullDescription: "Designed and implemented an end-to-end Spam Email Classifier using Python and Scikit-learn. Performed TF-IDF vectorization and text normalization (lowercasing, punctuation removal, stop-word filtering). Trained Naive Bayes and Support Vector Machine models to achieve high accuracy and precision, minimizing false positives.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "TF-IDF Vectorizer", "Naive Bayes"],
    githubUrl: "https://github.com/laalainfatima/spam-email-classifier",
    demoType: "spam-classifier",
    category: "Machine Learning",
    featured: true,
    highlights: [
      "Text preprocessing with NLTK & TF-IDF feature extraction",
      "Model training comparing Naive Bayes, Logistic Regression, and SVM",
      "Achieved >96% precision on benchmark SMS & Email datasets",
      "Interactive real-time text analysis interface"
    ]
  },
  {
    id: "mnist-digit-recognition",
    title: "MNIST Digit Recognition",
    shortDescription: "Computer vision digit recognition model that predicts hand-written numbers (0-9) from image pixel matrices.",
    fullDescription: "Developed a computer vision classification model trained on the classic MNIST dataset of 70,000 handwritten digits. Utilized matrix preprocessing, normalization, and artificial neural network / multi-class classification principles. Implemented live drawing pixel feed evaluation where users can sketch digits and view confidence scores.",
    technologies: ["Python", "NumPy", "Matplotlib", "Scikit-learn", "Computer Vision", "Neural Networks"],
    githubUrl: "https://github.com/laalainfatima/mnist-digit-recognition",
    demoType: "mnist",
    category: "Computer Vision",
    featured: true,
    highlights: [
      "Pixel array normalization (28x28 grayscale matrices)",
      "Multi-class softmax classification and confusion matrix visualization",
      "Interactive html5 canvas input with real-time model inference simulator",
      "Visual probability breakdown for digits 0 through 9"
    ]
  },
  {
    id: "titanic-eda",
    title: "Titanic Dataset Exploratory Data Analysis",
    shortDescription: "In-depth statistical data analysis and visual story-telling uncovering survival patterns across passenger classes.",
    fullDescription: "Conducted a rigorous Exploratory Data Analysis on the famous Titanic passenger manifest. Addressed missing data in Age and Cabin attributes using median imputations, engineered novel family size features, and generated intuitive distribution plots with Seaborn and Matplotlib to highlight demographic correlations.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA"],
    githubUrl: "https://github.com/laalainfatima/titanic-dataset-eda",
    demoType: "titanic-eda",
    category: "Data Science",
    featured: true,
    highlights: [
      "Cleaned missing values and handled outliers with robust statistics",
      "Discovered key survival metrics: female survival rate 74% vs male 18%",
      "Engineered 'FamilySize' and 'IsAlone' features for predictive models",
      "Interactive filtered view of passenger demographics"
    ]
  },
  {
    id: "website-testing",
    title: "Website Testing & Bug Reporting Project",
    shortDescription: "Comprehensive quality assurance suite featuring test case execution, bug tracking logs, and automated test scripts.",
    fullDescription: "Executed systematic functional, usability, and UI testing across multiple web applications. Formulated detailed bug reports with step-by-step replication instructions, priority matrix, severity scores, and regression test suites. Built a centralized dashboard layout for defect tracking.",
    technologies: ["Quality Assurance", "Test Case Design", "Bug Tracking", "VS Code", "Python Scripting"],
    githubUrl: "https://github.com/laalainfatima/website-testing-bug-reporting",
    demoType: "website-testing",
    category: "Software Testing",
    featured: true,
    highlights: [
      "Structured bug severity & priority classification framework",
      "Executed manual and scripted edge-case validation suites",
      "Documented regression test matrix and user journey scenarios",
      "Interactive live test suite simulator & bug submission log"
    ]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "ml-intern",
    role: "Machine Learning Intern",
    type: "Internship",
    period: "2024 - Present",
    location: "Remote / Pakistan",
    summary: "Hands-on experience working on real-world AI and Data Science projects focusing on data preprocessing pipelines, model selection, and performance evaluation.",
    responsibilities: [
      "Preprocessed and cleaned structured and unstructured datasets, handling missing values, categorical encoding, and feature scaling.",
      "Trained and tuned machine learning algorithms including Logistic Regression, Decision Trees, Naive Bayes, and Random Forests using Scikit-learn.",
      "Evaluated model performance using confusion matrices, accuracy, precision, recall, F1-score, and ROC-AUC curves.",
      "Documented data analysis workflows and presented exploratory data insights using Jupyter Notebooks and Google Colab.",
      "Collaborated with senior team members on model optimization and code quality standards."
    ],
    skills: ["Python", "Scikit-learn", "Pandas", "NumPy", "Data Preprocessing", "Model Evaluation"]
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "Bachelor's in Artificial Intelligence",
    field: "Artificial Intelligence & Computer Science",
    status: "Current Student",
    institution: "University Institute",
    location: "Pakistan",
    highlights: [
      "Specializing in Machine Learning, Algorithms, Data Structures, and Computer Vision.",
      "Active participation in university AI workshops and tech competitions.",
      "Focusing academic research on practical Machine Learning applications and predictive modeling."
    ]
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: "internship-tasks",
    title: "Completed Machine Learning Internship Tasks",
    description: "Successfully executed all assigned data analysis, feature engineering, and predictive modeling tasks during the ML internship.",
    category: "Professional Experience",
    iconName: "Award"
  },
  {
    id: "ai-projects",
    title: "Built Multiple Practical AI Projects",
    description: "Developed and deployed practical AI models covering NLP, Computer Vision, EDA, and Quality Assurance.",
    category: "Projects & Portfolio",
    iconName: "Code2"
  },
  {
    id: "github-learner",
    title: "Active GitHub Learner & Contributor",
    description: "Maintains a structured GitHub presence with clean documentation, reproducible Jupyter Notebooks, and open code samples.",
    category: "Continuous Growth",
    iconName: "GitPullRequest"
  }
];
