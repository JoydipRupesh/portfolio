import { EducationItem, SkillGroup, ProjectItem, AchievementItem, GoalItem } from './types';

export const PERSONAL_INFO = {
  name: "Joydip Dey Rupesh",
  tagline: "AI Researcher & Data Science Specialist",
  taglines: ["AI Researcher", "Data Science Specialist", "ML Engineer", "NLP Enthusiast"],
  about: "A passionate Computer Science graduate with a strong focus on Artificial Intelligence, Machine Learning, and Data Analytics. I bridge the gap between complex data and actionable insights through rigorous analysis and cutting-edge modeling.",
  summary: "Equipped with a BSc in Computer Science and Engineering, I specialize in transforming raw data into strategic intelligence. My core expertise lies in developing predictive models, sentiment analysis, and interactive data visualization tools.",
  location: "Chittagong, Bangladesh",
  email: "rupeshpuc@gmail.com",
  github: "https://github.com/JoydipRupesh",
  linkedin: "https://www.linkedin.com/in/joydip-dey-rupesh-088169281/",
  resumeUrl: "https://drive.google.com/file/d/1t818C1cNNVhSji0KM2_ptUUm9h8rJlLT/view?usp=drive_link",
  // Using the most reliable direct link format for Google Drive images
  photoUrl: "https://lh3.googleusercontent.com/d/1Jt2-Gi9uLyFYlqNhgQJHpMxwrxqpqxlC" 
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "BSc in Computer Science and Engineering",
    institution: "Premier University",
    year: "2020 - 2024",
    description: "Major in Intelligent Systems. Completed research-driven thesis on NLP and Airline Sentiment Analysis."
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Govt. City College",
    year: "2017 - 2019",
    description: "Science Group. Excelled in ICT, Mathematics, and Physics."
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Haji Muhammad Mohsin Govt. High School",
    year: "2017",
    description: "Science Group."
  }
];

export const SKILLS: SkillGroup[] = [
  {
    category: "Programming & Data",
    skills: ["Python", "SQL", "Pandas", "NumPy", "C++", "Java"] 
  },
  {
    category: "Machine Learning",
    skills: ["Scikit-learn", "TensorFlow", "Keras", "PyTorch", "NLP", "LLMs"]
  },
  {
    category: "Data Visualization",
    skills: ["Power BI", "Tableau", "Plotly", "Matplotlib", "Seaborn"]
  },
  {
    category: "Tools & DevOps",
    skills: ["Git", "GitHub", "Docker", "Jira", "Notion", "VS Code"]
  },
  {
    category: "Soft Skills",
    skills: ["Analytical Thinking", "Technical Writing", "Project Management", "Agile"]
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Airline Sentiment Analysis",
    description: "Developed a deep learning model to classify airline reviews. Leveraged BERT and LSTM architectures to achieve state-of-the-art performance in customer sentiment detection.",
    tech: ["Python", "Transformers", "BERT", "NLTK", "PyTorch"],
    githubUrl: "https://github.com/JoydipRupesh",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f3?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Intelligent Data Cleaner",
    description: "An automated tool that identifies outliers, handles missing values using KNN imputer, and generates a visual report of data quality automatically.",
    tech: ["Python", "Pandas", "Scikit-learn", "Plotly"],
    githubUrl: "https://github.com/JoydipRupesh",
    image: "https://images.unsplash.com/photo-1551288049-bbbda5366392?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Market Sales Forecasting",
    description: "Time-series forecasting for retail sales using Prophet and ARIMA models to predict future demand and optimize inventory levels.",
    tech: ["R", "Prophet", "Time Series", "Power BI"],
    githubUrl: "https://github.com/JoydipRupesh",
    image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&q=80&w=800"
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "Data Analytics Expert",
    issuer: "Ostad",
    year: "2024"
  },
  {
    title: "Business Data Analytics Certification",
    issuer: "Brit College of Engineering UK",
    year: "2024"
  }
];

export const GOALS: GoalItem[] = [
  {
    title: "Ph.D. in AI & Machine Learning",
    description: "Aiming to pursue advanced research in Neural Architectures to make AI more interpretable and efficient."
  },
  {
    title: "Data-Driven Innovation",
    description: "Leading enterprise-scale digital transformation projects using predictive analytics and machine learning."
  }
];

export const PUBLICATION_PLACEHOLDER = "Optimizing Sentiment Classifiers for Diverse Airline Datasets: A Comparative Study of Transformer Models (Expected 2026).";