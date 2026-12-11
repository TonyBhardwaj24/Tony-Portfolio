
import { meta } from "../assets/images";

import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    nextjs,
    nodejs,
    pricewise,
    react,
    tailwindcss,
    threads,
    summiz,
} from "../assets/icons";

// Skills
export const skills = [
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", name: "Python", type: "Programming" },
    { imageUrl: javascript, name: "JavaScript", type: "Programming" },
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg", name: "C", type: "Programming" },
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg", name: "Java", type: "Programming" },
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg", name: "Go (Golang)", type: "Programming" },

    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg", name: "Pandas", type: "AI & ML" },
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg", name: "Scikit-Learn", type: "AI & ML" },
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg", name: "OpenCV", type: "AI & ML" },
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg", name: "NumPy", type: "AI & ML" },
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg", name: "Matplotlib", type: "AI & ML" },
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg", name: "TensorFlow", type: "AI & ML" },

    { imageUrl: html, name: "HTML", type: "Frontend" },
    { imageUrl: css, name: "CSS", type: "Frontend" },
    { imageUrl: react, name: "React.js", type: "Frontend" },
    { imageUrl: nextjs, name: "Next.js", type: "Frontend" },
    { imageUrl: tailwindcss, name: "Tailwind CSS", type: "Frontend" },

    { imageUrl: nodejs, name: "Node.js", type: "Backend" },
    { imageUrl: express, name: "Express.js", type: "Backend" },
    { imageUrl: mongodb, name: "MongoDB", type: "Database" },
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", name: "MySQL", type: "Database" },

    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg", name: "Android Studio", type: "Mobile Development" },
    { imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg", name: "Retrofit / REST API", type: "Mobile Development" },

    { imageUrl: "https://cdn.simpleicons.org/amazonaws/232F3E", name: "AWS", type: "Cloud & Tools" },
    { imageUrl: git, name: "Git", type: "Cloud & Tools" },
    { imageUrl: github, name: "GitHub", type: "Cloud & Tools" },
];

// Experience
export const experiences = [
    {
        title: "AI/ML Intern",
        company_name: "IIT (BHU), Varanasi",
        icon: meta,
        iconBg: "#a2d2ff",
        points: [],
    },
    {
        title: "Trainee",
        company_name: "Astrea IT Service Pvt. Ltd.",
        icon: meta,
        iconBg: "#a2d2ff",
        points: [],
    },
    {
        title: "Intern",
        company_name: "CollCom (collcom.org)",
        icon: meta,
        iconBg: "#a2d2ff",
        points: [],
    },
];

// Achievements
export const achievements = [
    "5 Hackathon Wins",
    "7 Finalist Positions",
    "15+ Hackathon Participations",
    "Internshala Campus Ambassador",
];

// Certifications
export const certifications = [
    { name: "AWS for Beginners", provider: "Great Learning" },
    { name: "Generative AI with AWS", provider: "AWS" },
    { name: "Data Analytics", provider: "TEACHNOOK" },
    { name: "Microsoft Azure", provider: "Microsoft" },
    { name: "Smart India Hackathon", provider: "" },
    { name: "Tata Crucible", provider: "" },
    { name: "Algo University", provider: "" },
];

// Social Links
export const socialLinks = [
    { name: "Contact", iconUrl: contact, link: "/contact" },
    { name: "GitHub", iconUrl: github, link: "https://github.com/TonyBhardwaj24" },
    { name: "LinkedIn", iconUrl: linkedin, link: "https://www.linkedin.com/in/tonybhardwaj24/" },
];

// Projects
export const projects = [
    {
        iconUrl: pricewise,
        theme: "btn-back-red",
        name: "Spam Email Detection",
        description: "Developed a machine learning model that detects spam emails with high accuracy.",
        link: "https://colab.research.google.com/drive/1eqSBTaM-JCS6_XQnyg3-LbM-MbbudRIm?usp=sharing",
    },
    {
        iconUrl: threads,
        theme: "btn-back-green",
        name: "Machine Failure Prediction",
        description: "Created a machine learning model that predicts machine failures in real time.",
        link: "https://colab.research.google.com/drive/1-LDRioEYREl6_6c97BqnNN06oCK5UHn-?usp=sharing",
    },
    {
        iconUrl: summiz,
        theme: "btn-back-yellow",
        name: "3D Portfolio",
        description: "Developed a 3D portfolio website to showcase projects and skills.",
    },
    {
        iconUrl: summiz,
        theme: "btn-back-red",
        name: "ResQNet",
        description: "Emergency Response Platform UI connecting victims, volunteers, and relief centers.",
        link: "https://tonybhardwaj24.github.io/ResQNet/",
    },
    {
        iconUrl: summiz,
        theme: "btn-back-pink",
        name: "Ni-Swarth",
        description: "Designed a responsive web interface connecting donors with verified NGOs.",
        link: "https://tonybhardwaj24.github.io/Ni-Swarth/",
    },
    {
        iconUrl: summiz,
        theme: "btn-back-purple",
        name: "CollCom",
        description: "Contributed to a community-facing awareness initiative under CollCom.",
        link: "https://collcom.org/",
    },
    {
        iconUrl: summiz,
        theme: "btn-back-blue",
        name: "BioPay Connect",
        description: "Designed a secure web interface for a biometric payment platform.",
        link: "https://bio-pay-connect.vercel.app/",
    },

    {
        iconUrl: summiz,
        theme: "btn-back-pink",
        name: "Stress-Free – Mental Wellness Platform",
        description:
            "Developed a web platform focused on mental health awareness and stress relief, providing resources and interactive features for users. Tech Stack: HTML, CSS, JavaScript.",
        link: "https://tonybhardwaj24.github.io/Stress-free/",
    },
    {
        iconUrl: summiz,
        theme: "btn-back-blue",
        name: "Smart College Attendance & Academic Management System",
        description:
            "Developed an Android-based application for managing college attendance and academic activities. Implemented face recognition and GPS-based geofencing for secure attendance tracking, with Spring Boot REST APIs for authentication and role-based access management. Tech Stack: Java, Android Studio, Spring Boot, MySQL, Retrofit, JWT, OpenCV.",
    },

];
