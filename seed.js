import mongoose from "mongoose";
import Post from "./models/post.js";

const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://duttaanwesha941_db_user:Project123@cluster0.aiyya4j.mongodb.net/textsearchdb?retryWrites=true&w=majority&appName=Cluster0";

async function seedData() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log("✅ Connected to MongoDB");

  await Post.deleteMany({}); // Clear old data

  const samplePosts = [
    {
      title: "Node.js Text Search",
      content: "This post explains how to perform full text search in Node.js using MongoDB.",
      author: "Anwesha"
    },
    {
      title: "MongoDB Indexing",
      content: "Learn how to make search faster using MongoDB text indexes.",
      author: "Anwesha"
    },
    {
      title: "Full Stack Development",
      content: "Full stack means frontend + backend + database.",
      author: "Anwesha"
    }
  ];

  await Post.insertMany(samplePosts);
  console.log("✅ Sample data inserted with author = Anwesha!");
  process.exit();
}

seedData();
