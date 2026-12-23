import mongoose from "mongoose";

const saleSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        category: {
            type: String,
            required: false
        },

        price: {
            type: Number,
            default: 0
        },

        address: {
            type: String,
            required: true
        },

        latitude: {
            type: Number,
            default: null
        },

        longitude: {
            type: Number,
            default: null
        },

        imageUrl: {
  type: String,
  default: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500"

        },

        sellerName: {
            type: String,
            required: false
        },

        status: {
            type: String,
            enum: ["Active", "Sold"],
            default: "Active"
        }
    },
    { timestamps: true }
);

const Sale = mongoose.model("Sale", saleSchema);

export default Sale;