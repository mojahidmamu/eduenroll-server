const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Course = require("../models/Course");

const coursesData = [
  {
    title: "React Basics",
    description:
      "Learn React from scratch. Understand components, JSX, state, props, and hooks with hands-on projects.",
    category: "Web Development",
    level: "beginner",
    price: 49.99,
    thumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
    lessons: [
      { title: "Introduction to React", duration: 15 },
      { title: "Components and JSX", duration: 25 },
      { title: "State and Props", duration: 30 },
      { title: "Hooks Deep Dive", duration: 45 },
    ],
    isPublished: true,
  },
  {
    title: "Node.js & Express API Development",
    description:
      "Build REST APIs with Node.js, Express, and MongoDB. Authentication, validation, and deployment included.",
    category: "Backend Development",
    level: "intermediate",
    price: 59.99,
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
    lessons: [
      { title: "Node.js Fundamentals", duration: 20 },
      { title: "Express Routing", duration: 30 },
      { title: "MongoDB with Mongoose", duration: 40 },
      { title: "JWT Authentication", duration: 35 },
    ],
    isPublished: true,
  },
  {
    title: "Python for Data Science",
    description:
      "Analyze data using Python, Pandas, NumPy, and Matplotlib. Real datasets included.",
    category: "Data Science",
    level: "beginner",
    price: 69.99,
    thumbnail:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800",
    lessons: [
      { title: "Python Basics", duration: 25 },
      { title: "Pandas Fundamentals", duration: 40 },
      { title: "Data Visualization", duration: 30 },
    ],
    isPublished: true,
  },
  {
    title: "MongoDB Mastery",
    description:
      "Design schemas, write efficient queries, and build indexes. Learn aggregation pipelines in detail.",
    category: "Database",
    level: "intermediate",
    price: 39.99,
    thumbnail:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800",
    lessons: [
      { title: "Documents and Collections", duration: 20 },
      { title: "Indexing Strategies", duration: 35 },
      { title: "Aggregation Pipelines", duration: 45 },
    ],
    isPublished: true,
  },
  {
    title: "CSS & Tailwind for Modern UI",
    description:
      "Build beautiful, responsive interfaces with Tailwind CSS. From basics to component libraries.",
    category: "Web Development",
    level: "beginner",
    price: 29.99,
    thumbnail:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800",
    lessons: [
      { title: "CSS Grid & Flexbox", duration: 30 },
      { title: "Tailwind Utility Classes", duration: 25 },
      { title: "Building Components", duration: 40 },
    ],
    isPublished: true,
  },
  {
    title: "TypeScript for JavaScript Developers",
    description:
      "Master TypeScript. Types, generics, decorators, and migrating existing JavaScript projects.",
    category: "Web Development",
    level: "advanced",
    price: 54.99,
    thumbnail:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800",
    lessons: [
      { title: "Basic Types", duration: 20 },
      { title: "Interfaces & Generics", duration: 35 },
      { title: "Real-World Patterns", duration: 40 },
    ],
    isPublished: true,
  },
  {
    title: "Machine Learning with Python",
    description:
      "Introduction to ML algorithms. Regression, classification, and clustering with scikit-learn.",
    category: "Data Science",
    level: "advanced",
    price: 89.99,
    thumbnail:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800",
    lessons: [
      { title: "ML Fundamentals", duration: 30 },
      { title: "Supervised Learning", duration: 45 },
      { title: "Unsupervised Learning", duration: 35 },
    ],
    isPublished: true,
  },
  {
    title: "Git & GitHub Essentials",
    description:
      "Learn version control. Branching, merging, pull requests, and collaboration workflows.",
    category: "DevOps",
    level: "beginner",
    price: 19.99,
    thumbnail:
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800",
    lessons: [
      { title: "Git Basics", duration: 15 },
      { title: "Branching & Merging", duration: 25 },
      { title: "Collaboration with GitHub", duration: 30 },
    ],
    isPublished: true,
  },
];

const createSlug = (title) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const seedCourses = async () => {
  try {
    await connectDB();

    let inserted = 0;
    let updated = 0;

    for (const item of coursesData) {
      const slug = createSlug(item.title);

      const courseData = {
        title: item.title,
        slug,
        description: item.description,
        category: item.category,
        level: item.level,
        price: item.price,
        thumbnail: item.thumbnail,
        lessons: item.lessons,
        status: item.isPublished ? "published" : "draft",
      };

      const existingCourse = await Course.findOne({ slug });

      await Course.findOneAndUpdate(
        { slug },
        { $set: courseData },
        {
          upsert: true,
          new: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        },
      );

      if (existingCourse) {
        updated++;
      } else {
        inserted++;
      }

      console.log(`Processed: ${item.title}`);
    }

    console.log("\nCourse seeding completed!");
    console.log(`Inserted: ${inserted}`);
    console.log(`Updated: ${updated}`);
    console.log(`Total sample courses: ${coursesData.length}`);
  } catch (error) {
    console.error("Course seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedCourses();
