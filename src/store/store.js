import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import recipeReducer from "../features/recipeSlice";
import recipesReducer from "../features/recipesSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        recipe: recipeReducer,
        recipes: recipesReducer
    }
});