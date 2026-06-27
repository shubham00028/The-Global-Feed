import mongoose, { mongo } from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  postNumber: Number,
  imageUrl: String,
});

const Post = mongoose.model("Post", postSchema);

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected. Preparing to seed...");

    await Post.deleteMany({});

    const fakePosts = [];
    for (let i = 1; i < 5000; i++) {
      fakePosts.push({
        title: `Globle Feed Post #${i}`,
        content: `this is the auto-generated content for post number ${i}. It simulates a massive social media timeline.`,
        postNumber: i,
        imageUrl: `https://picsum.photos/seed/${i + 100}/600/400`
      });
    }
    await Post.insertMany(fakePosts);
    console.log("Successfully injection 5000 posts into the database!");
    process.exit();
  } catch (error) {
    console.log("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
