const express = require("express");
const { createAsset, getAssets, getAssetById, updateAsset, deleteAsset } = require("../controllers/assetController");

const router = express.Router();

router.post("/", createAsset);
router.get("/", getAssets);
router.get("/:id", getAssetById);
router.put("/:id", updateAsset);
router.delete("/:id", deleteAsset);
module.exports = router;