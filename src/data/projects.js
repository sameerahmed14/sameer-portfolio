export const projects = [
  {
    title: "AI Interviewer System",
    category: "AI + Full-Stack Project",
    description:
      "An AI-powered interview preparation platform designed to simulate interview conversations, analyse user responses, and generate structured feedback reports.",

    tech: [
      "Python",
      "Flask",
      "SQLite",
      "Azure OpenAI",
      "REST APIs",
      "PDF Reports",
    ],

    problem:
      "Many students and job seekers practise interviews without structured feedback, making it difficult to identify weak answers, improve confidence, and track progress.",

    role:
      "I designed and developed the full system, including the interview chatbot flow, Flask backend, SQLite database, AI response analysis, dashboard interface, and PDF report generation.",

    features: [
      "AI-powered interview chatbot simulation",
      "Response analysis using Azure OpenAI",
      "Performance dashboard for reviewing feedback",
      "Downloadable PDF feedback report",
      "Flask backend with REST API structure",
      "SQLite database for storing interview data",
    ],

    challenges: [
      "Connected the frontend interface with Flask backend routes",
      "Structured interview answers so they could be analysed clearly",
      "Integrated Azure OpenAI to generate useful feedback",
      "Stored user responses and analysis results using SQLite",
      "Generated downloadable PDF reports from interview feedback",
    ],

    outcome:
      "This project demonstrates practical skills in AI integration, backend development, REST API design, database handling, testing, and automated report generation.",

    screenshots: [
      {
        title: "Interview Chatbot",
        image: "/projects/ai-interviewer/chatbot.png",
      },
      {
        title: "Performance Dashboard",
        image: "/projects/ai-interviewer/dashboard.png",
      },
      {
        title: "PDF Report",
        image: "/projects/ai-interviewer/report.png",
      },
    ],

    github: "#",
    demo: "#",
  },

  {
    title: "ColMusic Android App",
    category: "Android + Firebase Project",
    description:
      "A collaborative Android application that helps musicians connect, manage music projects, upload files, and generate AI-assisted lyrics through a secure backend.",

    tech: [
      "Java",
      "Android Studio",
      "Firebase Auth",
      "Firestore",
      "Firebase Storage",
      "Cloud Functions",
    ],

    problem:
      "Musicians and creators often need a simple digital space to collaborate, organise projects, share files, and generate creative ideas efficiently.",

    role:
      "I developed the Android application using Java, implemented Firebase Authentication, managed Firestore data, added project workspaces, enabled file uploads, and connected AI lyrics generation through Firebase Cloud Functions.",

    features: [
      "User login and signup with Firebase Authentication",
      "Profile creation and editing",
      "Collaborator search using Firestore",
      "Create and manage music projects",
      "Dedicated project workspace screen",
      "File uploads using Firebase Storage",
      "AI lyrics generator through secure cloud functions",
    ],

    challenges: [
      "Managed Firebase authentication state across multiple screens",
      "Connected multiple Android activities smoothly",
      "Stored user, project, and file metadata in Firestore",
      "Implemented Firebase Storage for project file uploads",
      "Protected AI API keys by moving requests to Firebase Cloud Functions",
    ],

    outcome:
      "This project demonstrates Android development, Firebase integration, authentication, cloud storage, database design, secure API handling, and mobile UI flow.",

    screenshots: [
      {
        title: "Login Screen",
        image: "/projects/colmusic/login.png",
      },
      {
        title: "Project Workspace",
        image: "/projects/colmusic/workspace.png",
      },
      {
        title: "AI Lyrics Generator",
        image: "/projects/colmusic/lyrics.png",
      },
    ],

    github: "#",
    demo: "#",
  },

  {
    title: "AWS Cloud Infrastructure",
    category: "Cloud + Team Project",
    description:
      "A group cloud computing project where web servers were deployed on AWS EC2 and connected through an Application Load Balancer for traffic distribution.",

    tech: [
      "AWS EC2",
      "Load Balancer",
      "Target Groups",
      "Security Groups",
      "Apache",
      "CloudWatch",
    ],

    problem:
      "A single web server can create availability and performance risks, so cloud infrastructure needs scalable deployment, traffic distribution, and secure network configuration.",

    role:
      "As part of a group project, I contributed to setting up EC2 instances, configuring Apache web servers, creating security group rules, testing load balancer routing, and managing AWS resources safely.",

    features: [
      "EC2 web server deployment",
      "Apache server configuration",
      "Application Load Balancer setup",
      "Target group health check testing",
      "Security group rule configuration",
      "HTTP access testing",
      "Cloud cost awareness and resource cleanup",
    ],

    challenges: [
      "Configured HTTP access correctly for web server testing",
      "Resolved target group health check issues",
      "Tested load balancer routing between EC2 instances",
      "Managed AWS resources carefully to avoid unnecessary costs",
      "Worked as part of a team to complete the cloud deployment",
    ],

    outcome:
      "This project demonstrates cloud deployment, networking fundamentals, security group configuration, load balancing, troubleshooting, scalability awareness, and teamwork.",

    screenshots: [
      {
        title: "EC2 Instances",
        image: "/projects/aws/ec2.png",
      },
      {
        title: "Load Balancer",
        image: "/projects/aws/load-balancer.png",
      },
      {
        title: "Target Groups",
        image: "/projects/aws/target-groups.png",
      },
    ],

    github: "#",
    demo: "#",
  },
];