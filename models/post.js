import mongoose from "mongoose";

const PostSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: String
});

// Text Index for Search
PostSchema.index({ title: "text", content: "text" });

const Post = mongoose.model("Post", PostSchema);

export default Post;
