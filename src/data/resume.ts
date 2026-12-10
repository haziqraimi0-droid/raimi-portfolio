type Experience = {
  role: string
  company: string
  dates: string
  location: string
  highlights: string[]
}

type Project = {
  name: string
  description: string
  tags: string[]
  liveUrl?: string
  repositoryUrl?: string
}

type Education = {
  institution: string
  program: string
  dates: string
  location: string
  detail: string
}

type Resume = {
  name: string
  nameLines: [string, string]
  headline: string
  location: string
  bio: string
  email: string
  phone: string
  linkedin: string
  github?: string
  experience: Experience[]
  projects: Project[]
  education: Education[]
  certifications: string[]
  achievements: string[]
  leadership: { role: string; organization: string; description: string }[]
  skills: { category: string; items: string[] }[]
  reference: { name: string; role: string; institution: string; email: string }
}

export const resume: Resume = {
  name: 'Muhammad Haziq Raimi Bin Md Khairul Azahar',
  nameLines: ['Muhammad Haziq Raimi Bin', 'Md Khairul Azahar'],
  headline: 'Information Technology · Data Management · Digitalisation & Business Operations',
  location: 'Malaysia',
  bio: 'I’m a JPA scholar and final-semester Bachelor of Information Technology (Honours) student at Universiti Tun Hussein Onn Malaysia with a CGPA of 3.61. My industrial experience at PETRONAS Chemicals MTBE includes system development, workflow automation, data management, data quality assessment, and digitalisation. I’m interested in using technology and data to improve business operations and operational efficiency.',
  email: 'haziqraimi0@gmail.com',
  phone: '+60142977031',
  linkedin: 'https://www.linkedin.com/in/haziq-raimi-1bb1a135a',
  github: 'https://github.com/haziqraimi0-droid',
  experience: [
    {
      role: 'Industrial Trainee',
      company: 'PETRONAS Chemicals MTBE Sdn. Bhd.',
      dates: 'August 2026 – Present',
      location: 'Kuantan, Pahang',
      highlights: [
        'Developed Power Automate workflows for Feedback Into Action (FIA) and independently built a Python-based Personal Knowledge Assistant for internal document processing.',
        'Validated and cleaned data and contributed to an annual remediation initiative covering 17,780 records, including 11,697 deleted and 6,083 moved to restricted-access folders.',
        'Supported confidential data governance and AI Centralised Corrective Action Tracker (AI C-CAT) monitoring, applying Scrum in development and digitalisation.',
      ],
    },
    {
      role: 'Industrial Trainee',
      company: 'UTHM Administrative Office, Pagoh Campus',
      dates: 'Jul 2023 – Jan 2024',
      location: 'Pagoh, Johor',
      highlights: [
        'Built an Excel dashboard to help the research department manage assets.',
        'Supported daily IT operations through computer maintenance, hardware troubleshooting, and staff issue resolution.',
        'Used Arduino for basic hardware implementation and technical tasks.',
      ],
    },
  ],
  projects: [
    {
      name: 'Feedback Into Action (FIA)',
      description: 'Contributed to workflow automation and system development at PETRONAS Chemicals MTBE to streamline business processes. Used Scrum throughout development.',
      tags: ['Power Automate', 'Scrum'],
    },
    {
      name: 'Personal Knowledge Assistant (PKA)',
      description: 'Designed and built an internal document intelligence app with scanning, text extraction, and OCR across multiple file formats. Added keyword extraction, topic suggestions, and summary highlights.',
      tags: ['Python', 'Streamlit', 'OCR'],
    },
    {
      name: 'MediSense AI: Real-Time Facial Emotion Detection System in Physiotherapy Sessions',
      description: 'Developed a web-based facial emotion detection system for physiotherapy and integrated a trained machine learning model for real-time analysis. The system classifies expressions such as happiness, sadness, anger, and pain.',
      tags: ['Web application', 'Facial emotion detection'],
    },
  ],
  education: [
    {
      institution: 'Faculty of Computer Science and Information Technology, Universiti Tun Hussein Onn Malaysia',
      program: 'Bachelor of Information Technology (Honours)',
      dates: 'Mar 2024 – Jan 2027',
      location: 'Batu Pahat, Johor',
      detail: 'CGPA 3.61/4.00 · JPA Scholar',
    },
    {
      institution: 'Centre for Diploma Studies, Universiti Tun Hussein Onn Malaysia',
      program: 'Diploma of Information Technology',
      dates: 'Aug 2021 – Jan 2024',
      location: 'Pagoh, Johor',
      detail: 'CGPA 3.37/4.00',
    },
    {
      institution: 'Sekolah Menengah Agama Al-Ihsan Kuantan',
      program: 'Sijil Pelajaran Malaysia (SPM)',
      dates: '2016 – 2021',
      location: 'Kuantan, Pahang',
      detail: '5 As · 100% in Literature coursework',
    },
  ],
  certifications: [
    'SAS Viya Overview',
    'SAS Viya using Machine Learning',
    'Microsoft Power Platform Training',
    'Power BI for Beginners',
    'Top Coders Malaysia MDEC',
  ],
  achievements: [
    'Public Service Department (JPA) Scholarship',
    'IPT Football League champion with the university football team (2023)',
    'Represented the school football team in Majlis Sekolah Sukan Daerah (2020)',
    'Represented Pahang in national Pre-SEA Games Muay Thai (2015)',
  ],
  leadership: [
    {
      role: 'Committee Member',
      organization: 'Sports Week · PETRONAS Chemicals MTBE',
      description: 'Helped organise and coordinate activities, working with committee members on preparation and programme execution.',
    },
    {
      role: 'Prayer Recitation Leader',
      organization: 'Corporate Meetings & Programmes · PETRONAS Chemicals MTBE',
      description: 'Regularly led opening prayers at corporate meetings and programmes during industrial training.',
    },
    {
      role: 'Football Player & Match Captain',
      organization: 'University Football Team · UTHM',
      description: 'Led the team in selected competitive matches and supported teamwork, communication, discipline, and coordination.',
    },
  ],
  skills: [
    { category: 'Programming & Web', items: ['Java', 'Dart', 'Python', 'HTML', 'PHP', 'JavaScript', 'C', 'C++', 'C#'] },
    { category: 'Frameworks & Tools', items: ['Flutter', '.NET', 'Android Studio', 'Visual Studio Code'] },
    { category: 'Databases', items: ['MySQL', 'Supabase'] },
    { category: 'Data Management & Analytics', items: ['Data Cleaning', 'Data Validation', 'Data Quality Assessment', 'Data Organisation', 'Microsoft Excel'] },
    { category: 'Digitalisation & Automation', items: ['Microsoft Power Platform', 'Power Automate', 'Power BI', 'Copilot Studio', 'Power Apps', 'SharePoint'] },
    { category: 'IT Technical Support', items: ['Hardware Troubleshooting', 'Computer Maintenance', 'Technical Issue Resolution'] },
  ],
  reference: {
    name: 'Dr. Mohd Zanes Bin Sahid',
    role: 'Academic and Career Advisor',
    institution: 'Faculty of Computer Science and Information Technology, Universiti Tun Hussein Onn Malaysia',
    email: 'zanes@uthm.edu.my',
  },
}
