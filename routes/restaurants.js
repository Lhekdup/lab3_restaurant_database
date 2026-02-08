const express = require("express");
const router = express.Router();
const Restaurant = require("../models/Restaurant");

// get all the restaurant asc and desc
router.get("/", async (req, res) => {
  try {
    const sortBy = (req.query.sortBy || "").toUpperCase();

    let sortOption = {};
    if (sortBy === "ASC") sortOption = { restaurant_id: 1 };
    if (sortBy === "DESC") sortOption = { restaurant_id: -1 };

    const restaurants = await Restaurant.find({})
      .select("_id cuisine name city restaurant_id")
      .sort(sortOption);

    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// get restaurant by cuisine type
router.get("/cuisine/:type", async (req, res) => {
  try {
    const cuisineType = req.params.type;

    const restaurants = await Restaurant.find({ cuisine: cuisineType });
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//get restaurant by cuisine and city not equal to Brooklyn
router.get("/:cuisine", async (req, res) => {
  try {
    const cuisineType = req.params.cuisine;

    const restaurants = await Restaurant.find({
      cuisine: cuisineType,
      city: { $ne: "Brooklyn" }
    })
      .select("cuisine name city -_id")
      .sort({ name: 1 });

    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;
