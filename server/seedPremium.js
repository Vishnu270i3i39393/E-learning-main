import mongoose from "mongoose";
import dotenv from "dotenv";
import { Courses } from "./models/Courses.js";

dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB);
    console.log("Database Connected");
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

// Premium courses data
const premiumCourses = [
  {
    title: "Python Notes Pack",
    description: "Deep dive into Python notes, cheat sheets, and example-driven reference material for fast learning.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    resourceLink: "https://www.geeksforgeeks.org/python-programming-language/",
    price: 1,
    duration: 18,
    category: "Python Notes",
    createdBy: "Python Mentor",
    premium: true,
  },
  {
    title: "Java Programming Notes",
    description: "Ready-to-use Java notes for syntax, object orientation, and interview prep with clear examples.",
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de01eb3?auto=format&fit=crop&w=800&q=80",
    resourceLink: "https://www.w3schools.com/java/",
    price: 1,
    duration: 28,
    category: "Java Notes",
    createdBy: "Java Mentor",
    premium: true,
  },
  {
    title: "Full Stack Web Development Notes",
    description: "A curated premium bundle of HTML, CSS, JavaScript, React, Node.js, and backend architecture notes.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    resourceLink: "https://developer.mozilla.org/en-US/docs/Learn",
    price: 1,
    duration: 36,
    category: "Full Stack",
    createdBy: "Full Stack Guru",
    premium: true,
  },
  {
    title: "Data Science & ML Notes",
    description: "Premium data science notes covering Python, statistics, machine learning, and practical Kaggle workflows.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    resourceLink: "https://www.kaggle.com/learn",
    price: 1,
    duration: 42,
    category: "Data Science",
    createdBy: "Data Scientist",
    premium: true,
  },
  {
    title: "Cybersecurity Learning Bundle",
    description: "A premium cybersecurity resource pack with web security notes, attack case studies, and ethical hacking essentials.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    resourceLink: "https://portswigger.net/web-security",
    price: 1,
    duration: 39,
    category: "Cybersecurity",
    createdBy: "Security Expert",
    premium: true,
  },
  {
    title: "AI & Machine Learning Resources",
    description: "Premium machine learning notes with Google developers guides, project templates, and AI reference notebooks.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    resourceLink: "https://developers.google.com/machine-learning",
    price: 1,
    duration: 40,
    category: "AI",
    createdBy: "AI Researcher",
    premium: true,
  },
  {
    title: "React.js Complete Guide",
    description: "A premium React.js resource pack with component patterns, hooks, state management, and production practices.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    resourceLink: "https://react.dev/learn",
    price: 1,
    duration: 30,
    category: "React",
    createdBy: "Frontend Expert",
    premium: true,
  },
  {
    title: "DSA Interview Preparation",
    description: "A premium interview bundle with DSA notes, problem-solving patterns, and company-specific question strategies.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    resourceLink: "https://takeuforward.org/",
    price: 1,
    duration: 32,
    category: "Interview Prep",
    createdBy: "DSA Coach",
    premium: true,
  },
  {
    title: "SQL & Database Notes",
    description: "Structured SQL notes, query patterns, performance tips, and database design guidance for premium learners.",
    image: "https://images.unsplash.com/photo-1523475496153-3d6cc0c369b6?auto=format&fit=crop&w=800&q=80",
    resourceLink: "https://www.w3schools.com/sql/",
    price: 1,
    duration: 34,
    category: "Database",
    createdBy: "Database Guru",
    premium: true,
  },
  {
    title: "Git & GitHub Complete Guide",
    description: "Premium version control notes and GitHub workflows for teams, branches, pull requests, and developer collaboration.",
    image: "https://images.unsplash.com/photo-1517430672506-4dc263b8ac19?auto=format&fit=crop&w=800&q=80",
    resourceLink: "https://www.atlassian.com/git/tutorials",
    price: 1,
    duration: 26,
    category: "Git",
    createdBy: "DevOps Mentor",
    premium: true,
  },
];

// Seed function
const seedPremiumCourses = async () => {
  try {
    // Clear existing premium courses
    await Courses.deleteMany({ premium: true });

    // Insert new premium courses
    const insertedCourses = await Courses.insertMany(premiumCourses);

    console.log(`Successfully seeded ${insertedCourses.length} premium courses`);
    console.log("Premium courses created:");
    insertedCourses.forEach(course => {
      console.log(`- ${course.title}: ₹${course.price}`);
    });

  } catch (error) {
    console.error("Error seeding premium courses:", error);
  } finally {
    mongoose.connection.close();
    process.exit(0);
  }
};

// Run the seeder
connectDB().then(() => {
  seedPremiumCourses();
});