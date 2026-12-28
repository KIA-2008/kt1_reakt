import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    ingredients: { type: String, required: true },
    times: { type: Number, required: true, min: 1 },
    category: { type: String, required: true, trim: true },
    asteriskText: { type: String, default: "Easy" }
}, { timestamps: true });

export default mongoose.model("Recipe", recipeSchema);