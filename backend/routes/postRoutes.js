const express = require("express");
const {
  createPost,
  getPosts,
  getSinglePost,
  updatePost,
  deletePost,
  likePost,
  addComment,
  getMyPosts,
} = require("../controllers/postController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getPosts);
router.get("/my-posts", protect, getMyPosts);
router.get("/:id", getSinglePost);

router.post("/", protect, createPost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

router.put("/:id/like", protect, likePost);
router.post("/:id/comment", protect, addComment);

module.exports = router;