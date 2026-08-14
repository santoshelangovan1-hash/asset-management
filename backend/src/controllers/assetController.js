const mongoose = require("mongoose");
const Asset = require("../models/Asset");

const createAsset = async (req, res) => {
    try {
        const asset = await Asset.create(req.body);

        res.status(201).json(asset);
    } catch (error) {

        // Duplicate asset tag
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Asset tag already exists"
            });
        }

        // Mongoose validation error
        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Validation failed",
                errors: Object.values(error.errors).map(err => err.message)
            });
        }

        res.status(500).json({
            message: "Failed to create asset"
        });
    }
};

const getAssets = async (req, res) => {
    try {
        const { search, category, status } = req.query;

        const filter = {};

        // Search Asset Name, Asset Tag, or Serial Number
        if (search) {
            filter.$or = [
                { assetName: { $regex: search, $options: "i" } },
                { assetTag: { $regex: search, $options: "i" } },
                { serialNumber: { $regex: search, $options: "i" } }
            ];
        }

        // Category filter
        if (category) {
            filter.category = category;
        }

        // Status filter
        if (status) {
            filter.status = status;
        }

        const assets = await Asset.find(filter);

        res.status(200).json(assets);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch assets"
        });
    }
};

const getAssetById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid asset ID"
            });
        }

        const asset = await Asset.findById(id);

        if (!asset) {
            return res.status(404).json({
                message: "Asset not found"
            });
        }

        res.status(200).json(asset);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch asset",
            error: error.message
        });
    }
};

const updateAsset = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid asset ID"
            });
        }

        const asset = await Asset.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!asset) {
            return res.status(404).json({
                message: "Asset not found"
            });
        }

        res.status(200).json(asset);

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Asset tag already exists"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: "Validation failed",
                errors: Object.values(error.errors).map(err => err.message)
            });
        }

        res.status(500).json({
            message: "Failed to update asset"
        });
    }
};

const deleteAsset = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid asset ID"
            });
        }

        const asset = await Asset.findByIdAndDelete(id);

        if (!asset) {
            return res.status(404).json({
                message: "Asset not found"
            });
        }

        res.status(200).json({
            message: "Asset deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete asset"
        });
    }
};

module.exports = {
    createAsset,
    getAssets,
    getAssetById,
    updateAsset,
    deleteAsset
};