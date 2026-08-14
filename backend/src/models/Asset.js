const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema(
    {
        assetTag: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        assetName: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true,
            enum: [
                "Laptop",
                "Desktop",
                "Monitor",
                "Mobile",
                "Tablet",
                "Printer",
                "Networking",
                "Other"
            ]
        },

        serialNumber: {
            type: String,
            trim: true
        },

        manufacturer: {
            type: String,
            trim: true
        },

        model: {
            type: String,
            trim: true
        },

        purchaseDate: {
            type: Date
        },

        purchaseCost: {
            type: Number,
            min: 0
        },

        status: {
            type: String,
            required: true,
            enum: [
                "Available",
                "Assigned",
                "Maintenance",
                "Retired",
                "Lost"
            ],
            default: "Available"
        },

        location: {
            type: String,
            trim: true
        },

        description: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Asset = mongoose.model("Asset", assetSchema);

module.exports = Asset;