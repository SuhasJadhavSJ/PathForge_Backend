import "dotenv/config";
import mongoose from "mongoose";

import Roadmap from "./src/models/Roadmap.js";

const templates = [
  {
    subject: "Cybersecurity",
    title: "Cybersecurity & SOC Analyst Roadmap",
    duration: "3 Months",
    modules: [
      {
        name: "Networking Fundamentals",
        duration: "2 Weeks",
        topics: [
          "OSI and TCP/IP Models",
          "DNS and DHCP",
          "HTTP and HTTPS",
          "Network Traffic Analysis",
        ],
        resources: [
          {
            type: "text",
            title: "Cisco Skills for All",
            url: "https://skillsforall.com/",
          },
        ],
      },
      {
        name: "Security Fundamentals",
        duration: "2 Weeks",
        topics: [
          "CIA Triad",
          "Threats and Vulnerabilities",
          "Authentication and Authorization",
          "Cryptography Fundamentals",
        ],
        resources: [
          {
            type: "text",
            title: "OWASP",
            url: "https://owasp.org/",
          },
        ],
      },
      {
        name: "SOC Operations",
        duration: "4 Weeks",
        topics: [
          "SIEM Fundamentals",
          "Windows Event Logs",
          "Alert Investigation",
          "Incident Response",
          "MITRE ATT&CK Framework",
        ],
        resources: [
          {
            type: "text",
            title: "MITRE ATT&CK",
            url: "https://attack.mitre.org/",
          },
        ],
      },
      {
        name: "Practical Security Projects",
        duration: "4 Weeks",
        topics: [
          "Build a Home Security Lab",
          "Analyze Sample Security Logs",
          "Create Detection Rules",
          "Write an Incident Report",
        ],
        resources: [
          {
            type: "text",
            title: "Wazuh Documentation",
            url: "https://documentation.wazuh.com/",
          },
        ],
      },
    ],
  },
  {
    subject: "Web Development",
    title: "Full Stack Web Development Roadmap",
    duration: "6 Months",
    modules: [
      {
        name: "Frontend Foundations",
        duration: "4 Weeks",
        topics: [
          "HTML",
          "CSS",
          "Responsive Design",
          "JavaScript Fundamentals",
        ],
        resources: [
          {
            type: "text",
            title: "MDN Web Docs",
            url: "https://developer.mozilla.org/",
          },
        ],
      },
      {
        name: "React Development",
        duration: "6 Weeks",
        topics: [
          "Components and Props",
          "State and Hooks",
          "React Router",
          "API Integration",
          "State Management",
        ],
        resources: [
          {
            type: "text",
            title: "React Documentation",
            url: "https://react.dev/",
          },
        ],
      },
      {
        name: "Backend Development",
        duration: "6 Weeks",
        topics: [
          "Node.js",
          "Express.js",
          "REST APIs",
          "Authentication",
          "Input Validation",
        ],
        resources: [
          {
            type: "text",
            title: "Express Documentation",
            url: "https://expressjs.com/",
          },
        ],
      },
      {
        name: "Database and Deployment",
        duration: "8 Weeks",
        topics: [
          "MongoDB",
          "Mongoose",
          "Database Indexing",
          "Git and GitHub",
          "Application Testing",
          "Production Deployment",
        ],
        resources: [
          {
            type: "text",
            title: "MongoDB Documentation",
            url: "https://www.mongodb.com/docs/",
          },
        ],
      },
    ],
  },
  {
    subject: "AI / Machine Learning",
    title: "Machine Learning Engineer Roadmap",
    duration: "6 Months",
    modules: [
      {
        name: "Python and Mathematics",
        duration: "6 Weeks",
        topics: [
          "Python Programming",
          "Linear Algebra",
          "Probability",
          "Statistics",
          "NumPy and Pandas",
        ],
        resources: [
          {
            type: "text",
            title: "Python Documentation",
            url: "https://docs.python.org/3/",
          },
        ],
      },
      {
        name: "Machine Learning Fundamentals",
        duration: "6 Weeks",
        topics: [
          "Supervised Learning",
          "Unsupervised Learning",
          "Regression",
          "Classification",
          "Model Evaluation",
        ],
        resources: [
          {
            type: "text",
            title: "Scikit-learn Documentation",
            url: "https://scikit-learn.org/",
          },
        ],
      },
      {
        name: "Deep Learning",
        duration: "6 Weeks",
        topics: [
          "Neural Networks",
          "Backpropagation",
          "CNNs",
          "Transformers",
          "PyTorch",
        ],
        resources: [
          {
            type: "text",
            title: "PyTorch Documentation",
            url: "https://pytorch.org/docs/",
          },
        ],
      },
      {
        name: "Applied Machine Learning",
        duration: "6 Weeks",
        topics: [
          "Feature Engineering",
          "Model Optimization",
          "Model Deployment",
          "Build an End-to-End ML Project",
        ],
        resources: [
          {
            type: "text",
            title: "Hugging Face Learn",
            url: "https://huggingface.co/learn",
          },
        ],
      },
    ],
  },
  {
    subject: "Cloud Computing",
    title: "Cloud and DevOps Engineer Roadmap",
    duration: "3 Months",
    modules: [
      {
        name: "Linux and Networking",
        duration: "3 Weeks",
        topics: [
          "Linux Commands",
          "File Permissions",
          "Shell Scripting",
          "Networking Fundamentals",
        ],
        resources: [
          {
            type: "text",
            title: "Ubuntu Documentation",
            url: "https://documentation.ubuntu.com/",
          },
        ],
      },
      {
        name: "Cloud Fundamentals",
        duration: "3 Weeks",
        topics: [
          "Cloud Service Models",
          "Virtual Machines",
          "Cloud Storage",
          "Identity and Access Management",
        ],
        resources: [
          {
            type: "text",
            title: "AWS Documentation",
            url: "https://docs.aws.amazon.com/",
          },
        ],
      },
      {
        name: "Containers and CI/CD",
        duration: "3 Weeks",
        topics: [
          "Docker",
          "Docker Compose",
          "GitHub Actions",
          "Continuous Integration",
          "Continuous Deployment",
        ],
        resources: [
          {
            type: "text",
            title: "Docker Documentation",
            url: "https://docs.docker.com/",
          },
        ],
      },
      {
        name: "Infrastructure and Monitoring",
        duration: "3 Weeks",
        topics: [
          "Kubernetes Fundamentals",
          "Infrastructure as Code",
          "Application Monitoring",
          "Cloud Security",
        ],
        resources: [
          {
            type: "text",
            title: "Kubernetes Documentation",
            url: "https://kubernetes.io/docs/",
          },
        ],
      },
    ],
  },
];

async function seedPublicRoadmaps() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected.");

    for (let i = 0; i < templates.length; i++) {
      const template = templates[i];

      await Roadmap.updateOne(
        {
          userId: null,
          visibility: "public",
          "roadmapJSON.title": template.title,
        },
        {
          $set: {
            userId: null,
            subject: template.subject,
            visibility: "public",

            formInput: {
              subject: template.subject,
              duration: template.duration,
              level: "Beginner",
              goals: [],
              resources: [],
              constraints: [],
            },

            roadmapJSON: {
              title: template.title,
              duration: template.duration,
              modules: template.modules,
            },

            completedTopics: [],
          },

          $setOnInsert: {
            popularity: 0,
            likes: 0,
          },
        },
        {
          upsert: true,
          runValidators: true,
        }
      );

      console.log(`Seeded: ${template.title}`);
    }

    console.log("Public roadmaps seeded successfully.");

  } catch (error) {
    console.error("Seeding failed:", error.message);

    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
}

seedPublicRoadmaps();