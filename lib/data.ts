// ─────────────────────────────────────────────
//  Portfolio data — all content in one place
// ─────────────────────────────────────────────

export const siteConfig = {
  name: "Shubham Machindra Jadhav",
  initials: "SJ",
  email: "shubhsjadhav01@gmail.com",
  phone: "+91-9307685962",
  linkedin: "https://www.linkedin.com/in/shubham-jadhav-2aa1a0321/",
  github: "https://github.com/shubhsJadhav95",
  portfolio: "https://shubhjadhav01.devcloudzone.store/",
  resumeJava:
    "https://drive.google.com/file/d/1vhH4_f0CoBYkCsznhyxzYbuarbpFdJME/view?usp=sharing",
  resumeDevOps:
    "https://drive.google.com/file/d/1vhH4_f0CoBYkCsznhyxzYbuarbpFdJME/view?usp=sharing",
  status: "Open to new opportunities",
};

// ─── SUMMARY ────────────────────────────────
export const summaries = {
  java: "Java Developer with hands-on experience building scalable microservices using Spring Boot, Spring Security, and Spring Cloud. Skilled in designing RESTful APIs, implementing JWT-based authentication, and integrating message-driven communication via RabbitMQ. Experienced in containerizing and deploying workloads on AWS EKS using Docker, Kubernetes, and Helm, with CI/CD pipelines built on Jenkins, ArgoCD, and GitHub Actions.",
  devops:
    "DevOps and Cloud Engineer with hands-on experience in application deployment, environment setup, and CI/CD pipeline maintenance using Docker, Kubernetes, and Terraform on AWS and Linux systems. Skilled in building pipelines with Jenkins, GitHub Actions, and ArgoCD, integrating DevSecOps practices with SonarQube and Trivy, and monitoring infrastructure with Prometheus and Grafana.",
};

// ─── METRICS ────────────────────────────────
export const metrics = [
  {
    value: "70%",
    label: "Faster infra deployment via modular Terraform",
    source: "One8Pulse · IaC",
  },
  {
    value: "99.9%",
    label: "Deployment success rate at 5-min avg deploy time",
    source: "Neocare · GitHub Actions → EKS",
  },
  {
    value: "50+",
    label: "AWS resources managed across environments",
    source: "One8Pulse · Terraform",
  },
  {
    value: "15+",
    label: "REST API endpoints with zero critical defects",
    source: "RailMate · Spring Boot",
  },
];

// ─── SKILLS ─────────────────────────────────
export type SkillCategory = {
  key: string;
  label: string;
  chips: string[];
  track: "java" | "devops" | "both";
};

export const skillCategories: SkillCategory[] = [
  {
    key: "languages_frameworks",
    label: "Languages & Frameworks",
    chips: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Cloud",
      "Hibernate",
      "React.js",
    ],
    track: "java",
  },
  {
    key: "databases",
    label: "Databases",
    chips: ["PostgreSQL", "MongoDB", "AWS RDS"],
    track: "java",
  },
  {
    key: "messaging_auth",
    label: "Messaging & Auth",
    chips: ["RabbitMQ", "JWT", "Spring Cloud Config Server"],
    track: "java",
  },
  {
    key: "containers_orchestration",
    label: "Containerization & Orchestration",
    chips: ["Docker", "Kubernetes", "Helm"],
    track: "both",
  },
  {
    key: "cloud_iac",
    label: "Cloud Platform & IaC",
    chips: ["AWS (EKS, ECR, S3, Secrets Manager)", "Azure", "Terraform", "Ansible"],
    track: "devops",
  },
  {
    key: "cicd_devsecops",
    label: "CI/CD & DevSecOps",
    chips: ["Jenkins", "GitHub Actions", "ArgoCD", "SonarQube", "Trivy"],
    track: "both",
  },
  {
    key: "observability",
    label: "Observability & Monitoring",
    chips: ["Prometheus", "Grafana", "ELK Stack"],
    track: "devops",
  },
  {
    key: "scripting",
    label: "Scripting & Version Control",
    chips: ["Python", "Bash", "Git", "GitHub"],
    track: "devops",
  },
];

// ─── EXPERIENCE ─────────────────────────────
export type Experience = {
  company: string;
  period: string;
  role: string;
  location: string;
  project: string;
  badge: string;
  bullets: string[];
  github?: string;
};

export const experiences: Experience[] = [
  {
    company: "Cognifyz Technologies",
    period: "Oct 2025 – Nov 2025",
    role: "Software Development Intern",
    location: "Remote",
    project: "RailMate",
    badge: "zero critical defects",
    bullets: [
      "Built a RESTful CRUD application for trains, routes, and bookings using a layered Controller → Service → Repository architecture across 4+ core modules.",
      "Implemented 15+ REST API endpoints with Spring Data JPA/Hibernate, centralized exception handling, and full Postman-verified CRUD workflows with zero critical defects.",
    ],
    github: "https://github.com/shubhsJadhav95",
  },
];

// ─── PROJECTS ───────────────────────────────
export type Project = {
  title: string;
  subtitle: string;
  stack: string[];
  bullets: string[];
  github?: string;
  track: ("java" | "devops")[];
  badge: string;
};

export const projects: Project[] = [
  {
    title: "One8Pulse",
    subtitle: "Fitness Platform",
    stack: [
      "Spring Boot",
      "React.js",
      "RabbitMQ",
      "AWS",
      "Terraform",
      "Docker",
      "Kubernetes",
      "Helm",
      "Jenkins",
      "ArgoCD",
      "SonarQube",
      "Trivy",
    ],
    bullets: [
      "Built a microservices-based fitness platform (user-service, api-gateway, ai-service) with Spring Cloud Config Server for centralized configuration, RabbitMQ for async inter-service communication, and JWT-based authentication with OTP email notifications.",
      "Containerized all services with Docker and deployed to AWS EKS via Helm charts, with a parameterized Jenkins CI/CD pipeline integrating ECR versioning, SonarQube, and Trivy security scans.",
      "Engineered AWS infrastructure via Terraform IaC (50+ resources), cutting deployment time by 70%.",
      "Optimized ArgoCD GitOps with parallel sync across 10 microservices, reducing sync time by 50%.",
    ],
    github: "https://github.com/shubhsJadhav95/One8Pulse/tree/devops",
    track: ["java", "devops"],
    badge: "build: passing",
  },
  {
    title: "Neocare",
    subtitle: "Cloud Native Healthcare Platform",
    stack: [
      "Node.js",
      "Express",
      "React.js",
      "AWS",
      "GitHub Actions",
      "Docker",
      "Helm",
      "Kubernetes",
      "Prometheus",
      "Grafana",
      "ELK",
      "RDS",
      "SonarQube",
      "Trivy",
    ],
    bullets: [
      "Architected a full-stack healthcare/pharmacy platform (Node.js/Express, React.js, PostgreSQL/RDS) on AWS EKS with 30+ Nginx rate-limited REST APIs, AWS S3 for secure pre-signed image storage, and role-based access for admin vs. customer operations.",
      "Engineered a complete CI/CD lifecycle via GitHub Actions → AWS ECR → EKS with secrets management using AWS Secrets Manager and Secrets Store CSI Driver, achieving a 99.9% deployment success rate.",
      "Implemented observability stack with Prometheus, Grafana, and ELK for full-stack monitoring and log aggregation.",
    ],
    github: "https://github.com/shubhsJadhav95/NEOCARE_HEALTH_APP.git",
    track: ["devops"],
    badge: "build: passing",
  },
  {
    title: "Pipeline Studio",
    subtitle: "DevOps Auth Service",
    stack: ["Spring Boot", "Spring Security", "Python", "Docker", "Kubernetes", "JWT"],
    bullets: [
      "Designed and implemented a Java-based authentication microservice (Spring Boot + Spring Security) handling user login, role-based access control, and JWT issuance/validation for a DevOps Pipeline Studio platform.",
      "Built secure inter-service communication between the Java auth service and downstream Python microservices, ensuring every script-generation request was authorized via token validation before processing.",
    ],
    github: undefined,
    track: ["java"],
    badge: "microservice",
  },
  {
    title: "AWS Cost Alert System",
    subtitle: "Serverless Cost Monitoring",
    stack: [
      "AWS Lambda",
      "Spring Boot",
      "Jenkins",
      "Terraform",
      "SonarQube",
      "Trivy",
      "OWASP",
    ],
    bullets: [
      "Designed an event-driven architecture (S3 → Lambda → SNS) to trigger cost analysis automatically on each billing data upload.",
      "Engineered an automated Jenkins pipeline for a Spring Boot and React.js application with DevSecOps checks for high-severity misconfigurations.",
    ],
    github: "https://github.com/shubhsJadhav95/AWS_COST_ALERT/tree/devops",
    track: ["devops"],
    badge: "serverless",
  },
];

// ─── EDUCATION ──────────────────────────────
export type Education = {
  institution: string;
  location: string;
  degree: string;
  score: string;
  year: string;
};

export const education: Education[] = [
  {
    institution: "ACPCE, University of Mumbai",
    location: "Kharghar, Navi Mumbai",
    degree: "B.E. in Computer Engineering",
    score: "CGPA: 8.95",
    year: "2026",
  },
  {
    institution: "A. Garware College of Arts, Science & Commerce",
    location: "Deccan, Pune",
    degree: "HSC",
    score: "66.33%",
    year: "2022",
  },
  {
    institution: "Shri Wagdev Vidyalaya and Jr. College",
    location: "Satara",
    degree: "SSC",
    score: "91.40%",
    year: "2020",
  },
];

// ─── CERTIFICATIONS ─────────────────────────
export type Cert = {
  name: string;
  issuer: string;
  url: string;
};

export const certifications: Cert[] = [
  {
    name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/ShubhamJadhav-9140/1001ED216D9CDBCF?sharingId=BDF4143D18F9FA8D",
  },
  {
    name: "Master Microservices with SpringBoot, Docker, Kubernetes",
    issuer: "Udemy",
    url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-794b2a5d-a4f0-4282-8bf3-cd253091fd1c.pdf",
  },
  {
    name: "Supercourse — Ultimate Advanced Kubernetes Bootcamp",
    issuer: "Udemy",
    url: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-663eaf58-03b6-40cb-a13e-c0ee456261ab.pdf",
  },
];
