var express = require("express");
var router = express.Router();

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// メインページ（一覧）
router.get("/", async (req, res) => {
  const posts = await prisma.post.findMany({
    orderBy: { postedAt: "desc" }
  });

  res.render("index", { posts });
});

// 新規追加
router.post("/add", async (req, res) => {
  const { title, posted_at, body } = req.body;

  await prisma.post.create({
    data: {
      title,
      postedAt: new Date(posted_at),
      body
    },
  });

  res.redirect("/");
});

// 検索結果ページ
router.post("/search", async (req, res) => {
  const keyword = req.body.keyword;

  const posts = await prisma.post.findMany({
    where: {
      OR: [
        { title: { contains: keyword } },
        { body: { contains: keyword } }
      ]
    },
    orderBy: { postedAt: "desc" }
  });

  res.render("search", { keyword, posts });
});

module.exports = router;
