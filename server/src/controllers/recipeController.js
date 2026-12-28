import Recipe from "../models/Recipe.js";

export default new class RecipeController {
    async CreateRecipe(req, res) {
        try {
            const { title, description, ingredients, times, category, asteriskText } = req.body;
            const recipe = await Recipe.create({ title, description, ingredients, times, category, asteriskText });
            res.status(200).json(recipe);
        } catch (err) {
            res.status(500).json({ message: "Ошибка при добавлении рецепта: " + err.message });
        }
    }

    async GetRecipes(req, res) {
        try {
            const recipes = await Recipe.find();
            res.status(200).json(recipes);
        } catch (err) {
            res.status(500).json({ message: "Ошибка при получении рецептов: " + err.message });
        }
    }

    async DeleteRecipe(req, res) {
        try {
            const recipe = await Recipe.findByIdAndDelete(req.params.id);
            if (!recipe) return res.status(404).json({ message: "Рецепт не найден" });
            res.status(200).json(recipe);
        } catch (err) {
            res.status(500).json({ message: "Ошибка при удалении рецепта: " + err.message });
        }
    }
};