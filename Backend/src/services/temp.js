const resume = `
Alex Morgan
Senior Full-Stack Software Engineer
✉ alex.morgan@email.com
✆ +1 (555) 234-8901
📍 San Francisco, CA
🔗 linkedin.com/in/alexmorgan
🐙 github.com/alexmorgan-dev
PROFESSIONAL SUMMARY

Results-driven Full-Stack Engineer with 7+ years of experience building scalable distributed systems, microservices, and reactive web applications. Proven track record of improving cloud system throughput by 42% and mentoring agile squads of 8+ engineers to deliver mission-critical software ahead of deadline.

WORK EXPERIENCE

Lead Software Engineer
2023 – Present
Vanguard Cloud Technologies • San Francisco, CA
Architected and migrated legacy monolith into 14 Go and Node.js microservices, reducing API response latency by 38% under high load.
Engineered zero-downtime CI/CD deployment pipelines using Docker, Kubernetes, and GitHub Actions, cutting release cycles from bi-weekly to daily.
Spearheaded integration of Redis distributed caching layer, reducing primary PostgreSQL database load by 55%.
Mentored 5 junior engineers through code reviews, architectural workshops, and pair-programming sessions.
Senior Full-Stack Engineer
2020 – 2023
Nexus Financial Systems • Austin, TX
Designed real-time transaction processing dashboards in React and TypeScript supporting over 120,000 daily active institutional users.
Implemented secure OAuth2 / OpenID Connect authorization services and RBAC systems compliant with SOC-2 and PCI-DSS standards.
Optimized complex SQL queries and partitioned tables, achieving 4× faster report generation on analytical datasets exceeding 25M records.
Software Developer
2018 – 2020
Elevate Digital Labs • Boulder, CO
Developed and maintained RESTful APIs and modern responsive UIs for high-growth e-commerce client platforms.
Integrated Stripe and PayPal checkout flows, processing $4.2M+ in quarterly transaction volume with 99.98% reliability.
Authored comprehensive automated unit and end-to-end integration test suites with Jest and Cypress, elevating code coverage to 91%.
CORE COMPETENCIES

Languages
TypeScript, JavaScript (ES6+), Go, Python, SQL, HTML5/CSS3
Frameworks & Libraries
React, Next.js, Node.js, Express, NestJS, TailwindCSS
Databases & Caching
PostgreSQL, MongoDB, Redis, Elasticsearch
DevOps & Cloud
AWS (EC2, S3, RDS, Lambda), Docker, Kubernetes, Terraform, CI/CD
EDUCATION

B.S. in Computer Science
University of Colorado Boulder • 2014 – 2018
Dean's Honor List, Magna Cum Laude. Focus on Distributed Systems & Algorithms.
CERTIFICATIONS

AWS Certified Solutions Architect
Amazon Web Services • Associate Level
Certified Kubernetes Administrator
Cloud Native Computing Foundation (CNCF)
KEY ACHIEVEMENTS

Hackathon 1st Place Winner
FinTech Innovation Summit (2022)
Built decentralized fraud scoring tool within 48 hours.
Alex Morgan • Full-Stack Engineer Resume
Page 1 of 1 `

const selDescription = `
One-Liner: Full-stack engineer passionate about cloud architecture and building intuitive, resilient web apps.
Bio: "I am a solution-oriented engineer with over 5 years of experience turning complex backend systems into simple, elegant user interfaces. Thriving at the intersection of performance and UX, I enjoy mentoring junior developers, digging into distributed systems, and refining automated CI/CD workflows."
Core Strengths: Distributed systems, Node.js/TypeScript, clean architecture, cross-functional leadership.
Personal Values: Curiosity, ownership, continuous improvement. `

const jobDescription = `
Company: Apex Ledger Technologies
reason : Remote (India / APAC time zones)
Employment Type: Full-time
Overview: We are looking for a Senior Full-Stack Engineer to architect, build, and maintain high-throughput transaction pipelines and modern client-facing dashboards. You will work closely with product managers and security teams to build resilient financial services.
Key Responsibilities:
Design, develop, and deploy scalable APIs and microservices using Node.js and TypeScript.
Build responsive, performant user interfaces using React and Tailwind CSS.
Optimize PostgreSQL queries and cache layers using Redis to maintain sub-second response times.
Participate in architecture reviews, code reviews, and mentorship of junior engineers.

Requirements:
4+ years of professional full-stack web application development experience.
Strong proficiency with modern JavaScript/TypeScript, React, and Node.js.
Practical experience designing RESTful/GraphQL APIs and relational database schemas.
Familiarity with Docker, CI/CD pipelines, and cloud platforms (AWS or GCP). `


module.exports = {
    resume, selDescription, jobDescription
}