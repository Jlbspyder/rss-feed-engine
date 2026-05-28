import express from "express";
import { aggregateFeeds } from "../core/index.js";
import { defaultFeeds } from "../sources/defaultFeeds.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 50;
    const category = req.query.category;

    const data = await aggregateFeeds({
      feeds: defaultFeeds,
      limit,
      category,
    });

    res.json({
      success: true,
      ...data,
    });
  } catch (error) {
    next(error);
  }
});

router.get("/sources", (req, res) => {
  res.json({
    success: true,
    count: defaultFeeds.length,
    sources: defaultFeeds,
  });
});

router.post("/preview", async (req, res, next) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: "Feed URL is required",
      });
    }

    const data = await aggregateFeeds({
      feeds: [
        {
          name: "Preview Feed",
          url,
          category: "preview",
        },
      ],
      limit: 10,
    });

    res.json({
      success: true,
      ...data,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
