import express from "express";
import Sale from "../models/Sale.js";

const router = express.Router();

// Create Sale
router.post("/", async (req, res) => {
    try {
        const newSale = new Sale(req.body);
        const savedSale = await newSale.save();

        res.status(201).json(savedSale);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get All Sales
router.get("/", async (req, res) => {
    try {
        const sales = await Sale.find();

        res.status(200).json(sales);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get Single Sale
router.get("/:id", async (req, res) => {
    try {
        const sale = await Sale.findById(req.params.id);

        if (!sale) {
            return res.status(404).json({
                message: "Sale not found"
            });
        }

        res.status(200).json(sale);
    } catch (error) {
        res.status(400).json({ message: "Invalid sale ID" });
    }
});

// Update Sale
router.put("/:id", async (req, res) => {
    try {
        const updatedSale = await Sale.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedSale) {
            return res.status(404).json({
                message: "Sale not found"
            });
        }

        res.status(200).json(updatedSale);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete Sale
router.delete("/:id", async (req, res) => {
    try {
        const deletedSale = await Sale.findByIdAndDelete(req.params.id);

        if (!deletedSale) {
            return res.status(404).json({
                message: "Sale not found"
            });
        }

        res.status(200).json({
            message: "Sale deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: "Invalid sale ID" });
    }
});

export default router;