import type { PortfolioData, AboutData, ProjectCard, SkillCategory, ExperienceItem, GamingHighlight, CertificationItem } from '@/lib/types';

export const portfolioData: PortfolioData = {
  name: 'SAUMYA SOPAN BARI',
  title: 'Integrated M.Tech in Artificial Intelligence | Cybersecurity & Networking Enthusiast',
  subtitle: 'Building intelligent systems and securing the networks that power them.',
  description: 'I’m an Integrated M.Tech AI student at VIT Bhopal with hands-on experience in cybersecurity labs, networking, and front-end development. Passionate about combining AI, security, and practical problem-solving.',
  socialLinks: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/saumya-bari-b97b51243' },
    { name: 'GitHub', url: 'https://github.com/saumya-bari' },
  ],
  navLinks: [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Gaming', href: '#gaming' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Featured Links', href: '#featured-links' },
    { name: 'Contact', href: '#contact' },
  ],
};

export const aboutData: AboutData = {
    title: "About Me",
    bio: "Hi, I’m SAUMYA SOPAN BARI, an Integrated M.Tech Artificial Intelligence student at VIT Bhopal University, originally from Jalgaon, Maharashtra. I’m deeply interested in how Artificial Intelligence and Machine Learning can enhance system intelligence while cybersecurity ensures safety, reliability, and trust.",
    story: "I actively strengthen my cybersecurity skills through TryHackMe, working on hands-on labs involving network security, ethical hacking, red teaming, and defensive strategies. Alongside security, I enjoy front-end web development, where I combine creativity with logic to design clean, responsive, and user-focused interfaces. I’m always eager to learn, collaborate, and take on challenges that push my technical boundaries."
};

export const projectsData: ProjectCard[] = [
    {
        id: 'p1',
        title: "SAUMYA SOPAN BARI",
        description: "Integrated M.Tech in Artificial Intelligence | Cybersecurity & Networking Enthusiast. Building intelligent systems and securing the networks that power them.",
        image: { id: "cyber-ops-sequence", width: 600, height: 400 },
        tags: ["AI", "Cybersecurity", "Networking", "Developer"],
        liveUrl: '#projects',
        sourceUrl: '#contact',
    },
    {
        id: 'p2',
        title: "Network Security Lab Simulations",
        description: "Platform: TryHackMe. Worked on real-world attack & defense scenarios.",
        image: { id: "project-cover-1", width: 600, height: 400 },
        tags: ["Networking", "Security Analysis"],
        sourceUrl: '#',
    },
    {
        id: 'p3',
        title: "Front-End Web Projects",
        description: "Built responsive web pages using HTML, CSS, and JavaScript. Focus on clean UI and usability.",
        image: { id: "project-cover-2", width: 600, height: 400 },
        tags: ["HTML", "CSS", "JavaScript", "UI"],
        sourceUrl: '#',
    },
    {
        id: 'p4',
        title: "AI / Python Mini Projects",
        description: "Data analysis using Python, NumPy, Pandas. Simple ML-based experiments.",
        image: { id: "project-cover-3", width: 600, height: 400 },
        tags: ["Python", "NumPy", "Pandas", "AI"],
        sourceUrl: '#',
    }
];

export const skillsData: SkillCategory[] = [
    {
        title: "Artificial Intelligence & Data",
        skills: ["Machine Learning (Basics)", "Python for AI", "NumPy", "Pandas", "Data Analysis Fundamentals"]
    },
    {
        title: "Cybersecurity",
        skills: ["Network Security", "Ethical Hacking (Beginner–Intermediate)", "Red Teaming & Blue Teaming", "TryHackMe Labs", "Vulnerability Analysis (Basics)"]
    },
    {
        title: "Networking",
        skills: ["Computer Networking Fundamentals", "TCP/IP, DNS, HTTP", "Network Troubleshooting"]
    },
    {
        title: "Web Development",
        skills: ["HTML", "CSS", "JavaScript", "Responsive UI Design", "Front-End Basics", "React (Basics)"]
    },
    {
        title: "Tools & Technologies",
        skills: ["Python", "SQL / MS SQL Server", "Git & GitHub", "MS Office"]
    },
    {
        title: "Soft Skills",
        skills: ["Problem Solving", "Collaboration", "Continuous Learning", "Technical Exploration"]
    }
];

export const experienceData: ExperienceItem[] = [
    {
        role: "Core Technical Team Member",
        entity: "Blockchain Club VITB",
        period: "Dec 2025 – Present",
        description: "Contributing to technical initiatives and learning-based activities in blockchain and security. Collaborating with team members on technical problem-solving and exploration. Actively involved in learning secure systems and emerging technologies."
    },
    {
        role: "Cybersecurity Trainee",
        entity: "TryHackMe",
        period: "Aug 2025 – Present",
        description: "Completed hands-on labs focused on network security, ethical hacking, and defensive strategies. Gained practical exposure to real-world cybersecurity scenarios. Strengthened understanding of system vulnerabilities and mitigation techniques."
    }
];

export const educationData: ExperienceItem[] = [
    {
        role: "Integrated M.Tech in Artificial Intelligence",
        entity: "VIT Bhopal University",
        period: "Aug 2025 – Aug 2030",
        description: "Pursuing an Integrated M.Tech at Vellore Institute of Technology, focusing on AI and Cybersecurity."
    },
    {
        role: "Professional Certification in AI & Data Science (DRISHTI CPS)",
        entity: "Indian Institute of Technology, Indore",
        period: "Completed",
        description: "Gained skills in Python, MS SQL Server, NumPy, and Pandas."
    }
];


export const gamingData: GamingHighlight[] = [
    {
        id: 'g1',
        game: 'FAU-G Domination',
        description: `FAU-G Domination – FBL 2.0 LAN Tournament Finalist

Qualified for the FAU-G Domination FBL 2.0 LAN Tournament, one of India’s prominent competitive esports events, showcasing high-level strategic gameplay, teamwork, and consistency. Successfully progressed through multiple competitive stages, beginning with the quarter-finals, advancing to the semi-finals, and ultimately securing a position in the Final LAN Tournament among the top-performing players.

This prestigious tournament features a total prize pool of ₹1,00,00,000 (1 Crore INR), distributed among the top 150 finalists selected nationwide. My qualification for the LAN finals reflects strong gaming skills, strategic decision-making, adaptability under pressure, and the ability to compete at a national competitive level in a fast-paced esports environment.

Key Highlights:

Qualified for FBL 2.0 FAU-G Domination LAN Tournament Finals

Advanced through Quarter-Finals → Semi-Finals → Finals

Selected among Top 150 players nationwide

Competing for a ₹1 Crore prize pool

Demonstrated excellence in competitive gaming, teamwork, and strategic gameplay

This achievement highlights my dedication, competitive spirit, and ability to perform at an elite level in India’s growing esports ecosystem.

Player Details:
In-Game Name: SAUMYA BARI
Fau-G ID: 8564E421DDBEE95F`,
        image: { id: 'fau-g-highlight', width: 600, height: 400 }
    },
    {
        id: 'g2',
        game: 'FREE FIRE',
        description: `Free Fire – National Weapon Glory Achievements

Demonstrated exceptional performance and consistency in Garena Free Fire, achieving multiple India Top Rank positions in the highly competitive Weapon Glory leaderboard. Recognized for precision gameplay, strategic combat skills, and consistent high-level performance across multiple seasons.

Notably became the first player in India to secure India Top 1 rank with the VSK94 in the Weapon Glory category immediately after the weapon’s official launch in the game, setting a national benchmark for early mastery and competitive excellence. In addition to this milestone, also achieved India Top 1 rankings with M1917 and VSS, showcasing versatility across different weapon classes and playstyles.

Accumulated India rankings across 9 different weapons, reflecting sustained performance, adaptability, and deep understanding of in-game mechanics across multiple seasons and competitive environments.

Key Highlights:

First player to achieve India Top 1 (VSK94) in Weapon Glory after weapon launch

Achieved India Top 1 rankings with M1917 and VSS

Secured India rankings in 9 different weapons overall

Demonstrated high-level precision, game sense, and consistency across all seasons

Recognized for elite performance in national-level Free Fire leaderboards

Player Details:

In-Game Name: SAUMYA BARI

Free Fire UID: 2652677172`,
        image: { id: 'gaming-achievement-2', width: 600, height: 400 }
    }
];


export const certificationsData: CertificationItem[] = [
    {
        title: "Introduction to Microsoft 365 Copilot",
        issuer: "Microsoft",
        year: "Completed",
        url: "https://learn.microsoft.com/en-us/users/saumyasopanbari-3492/achievements/pgtdbn64?ref=https%3A%2F%2Fwww.linkedin.com%2F"
    },
    {
        title: "Deloitte Australia - Cyber Job Simulation",
        issuer: "The Forage",
        year: "Completed",
        url: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_rz69Pj9istfg8JpWZ_1767081086895_completion_certificate.pdf"
    },
    {
        title: "Tata Group - Data Visualisation: Empowering Business with Effective Insights Job Simulation",
        issuer: "The Forage",
        year: "Completed",
        url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Tata/MyXvBcppsW2FkNYCX_Tata_rz69Pj9istfg8JpWZ_1660451631984_completion_certificate.pdf"
    },
    {
        title: "PwC Switzerland - Cybersecurity Job Simulation",
        issuer: "The Forage",
        year: "Completed",
        url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/PwC%20Switzerland/f9H4CHchzrKQbnbmK_PwC%20Switzerland_rz69Pj9istfg8JpWZ_1660488877681_completion_certificate.pdf"
    },
    {
        title: "Hewlett Packard Enterprise - Software Engineering Job Simulation",
        issuer: "The Forage",
        year: "Completed",
        url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Hewlett%20Packard%20Enterprise%20/da2T3WZCbMAJD7bNB_Hewlett%20Packard%20Enterprise_rz69Pj9istfg8JpWZ_1667465620780_completion_certificate.pdf"
    },
    {
        title: "ANZ Australia - Cyber Security Management Job Simulation",
        issuer: "The Forage",
        year: "Completed",
        url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ANZ/Hf4QMESoFeQwXPsiH_ANZ%20Australia_rz69Pj9istfg8JpWZ_1667466010946_completion_certificate.pdf"
    }
];
