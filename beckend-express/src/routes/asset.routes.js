const express = require("express");
const router = express.Router();
const assetController = require("../controllers/asset.controller");

router.get("/assets", assetController.getAllAssets);
router.get("/assets/:id", assetController.getAssetById);
router.post("/assets", assetController.createAsset);
router.patch("/assets/:id", assetController.patchAsset);
router.delete("/assets/:id", assetController.deleteAsset);

module.exports = router;