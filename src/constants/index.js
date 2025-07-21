import { meta, shopify, starbucks, tesla } from "../assets/images";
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
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
];

export const experiences = [
    {
        title: "Intern",
        company_name: "Teachnook",
        icon: meta,
        iconBg: "#a2d2ff",
        points: [
            "Studying and learning Data Analytics and doing some projects on them and maintaining their system.",,
        ],
    },
    {
        title: "GBU",
        company_name: "Robo Path Follower",
        icon: meta,
        iconBg: "#a2d2ff",
        points: [
            "Awarded by the IEEE Student Branch & Institution’s Innovation Council at Gautam Buddha University for participating in the 'Robo Path Follower' robotics competition held on Engineer’s Day, 15th September 2024. Recognized for technical engagement and innovation under the Department of Electrical Engineering, SoE",,
      ],
     },
     {
        title: "AWS",
        company_name: "Generative AI with AWS",
        icon: meta,
        iconBg: "#a2d2ff",
        points: [
            "Explored and implemented GenAI solutions using AWS services such as Amazon Bedrock, SageMaker, and Lambda. Built and deployed intelligent models for text, image, and chatbot generation. Focused on scalable architecture, ethical AI deployment, and real-time API integration for production-ready GenAI applications.",,
      ],
     },
     {
        title: "Golgotias University",
        company_name: "SynapHack",
        icon: meta,
        iconBg: "#a2d2ff",
        points: [
            " A National-level hackathon organized by Galgotias University, Greater Noida. Gained hands-on experience in collaborative problem-solving, rapid prototyping, and tech-driven innovation under real-world constraints.",,
      ],
     },
     {
        title: "Internshala",
        company_name: "Student Partner Team",
        icon: meta,
        iconBg: "#a2d2ff",
        points: [
            "Participated in the ISP 47 First Trainings Contest Webinar organized by the Internshala Student Partner Team. The session provided valuable insights into digital skill-building, professional development, and leveraging Internshala for career growth.",,
      ],
     },
     {
        title: "Sharda University",
        company_name: "Technovation Hackathon",
        icon: meta,
        iconBg: "#a2d2ff",
        points: [
            "Participated in the 6th Technovation Hackathon on the theme Data-Driven Urban Planning and Analytics (DUPA), held from 21st–26th January 2025, organized by Sharda School of Engineering and Technology, Sharda University in collaboration with IEEE, Invincible, and other partners.",,
      ],
     },
     {
        title: "Unstop",
        company_name: "Weekly Coding Challenge",
        icon: meta,
        iconBg: "#a2d2ff",
        points: [
            "Demonstrated coding consistency and problem-solving skills in a national-level programming contest.",,
      ],
     },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/TonyBhardwaj24',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/tonybhardwaj24/',
    }
];

export const projects = [
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'Spam Email Detection',
        description: 'Developed a machine learning model that detects spam emails with 99% accuracy, helping users filter out unwanted emails upto 99.7% accuracy.',
        link: 'https://colab.research.google.com/drive/1eqSBTaM-JCS6_XQnyg3-LbM-MbbudRIm?usp=sharing',
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Mahine failure prediction',
        description: 'Created a machine learning model that predicts machine failures in real-time, helping businesses reduce downtime and maintenance costs.',
        link: 'https://colab.research.google.com/drive/1-LDRioEYREl6_6c97BqnNN06oCK5UHn-?usp=sharing'       
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-yellow',
        name: '3D Portfolio',
        description: 'Developed a 3D portfolio website to showcase projects and skills in a visually engaging and interactive format.',
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-red',
        name: 'ResQNet',
        description: 'ResQNet – Emergency Response Platform UI. Designed a crisis relief interface to connect victims, volunteers, and relief centers instantly during disasters. Prioritized urgency, accessibility, and clarity in UX.',
        link: 'https://tonybhardwaj24.github.io/ResQNet/'
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-pink',
        name: 'Ni-Swarth',
        description: 'Designed and developed a responsive web interface to connect donors with verified NGOs, ensuring transparent, need-based aid distribution. Features include personalized sign-up, community growth insights, and impactful cause exploration with a focus on trust and transformation.',
        link: 'https://tonybhardwaj24.github.io/Ni-Swarth/'
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-purple',
        name: 'CollCom',
        description: 'Designed and contributed to a community-facing awareness initiative under CollCom.org, focused on sustainable practices like composting. This project combined digital presentation with grassroots outreach to promote environmental responsibility and youth engagement.',
        link: 'https://collcom.org/ '
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-blue',
        name: 'BioPay Connect',
        description: 'Designed a futuristic and secure web interface for BioPay Connect, a next-gen biometric payment platform. The project highlights user-friendly onboarding, modern UI/UX principles, and a secure gateway for seamless digital transactions through biometric authentication.',
        link: 'https://bio-pay-connect.vercel.app/ '
    },
];