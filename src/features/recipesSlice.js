import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000/api/recipe";

export const fetchRecipes = createAsyncThunk("recipes/fetchAll", async (_, { rejectWithValue }) => {
    try {
        const response = await fetch(`${API_URL}/getrecipes`);
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Не удалось загрузить рецепты");
        return data;
    } catch (err) {
        return rejectWithValue(err.message);
    }
});

export const deleteRecipe = createAsyncThunk("recipes/delete", async (id, { rejectWithValue }) => {
    try {
        const response = await fetch(`${API_URL}/deleterecipe/${id}`, { method: "DELETE" });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Не удалось удалить рецепт");
        return data;
    } catch (err) {
        return rejectWithValue(err.message);
    }
});

const recipesSlice = createSlice({
    name: "recipes",
    initialState: { recipes: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchRecipes.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchRecipes.fulfilled, (state, action) => { state.loading = false; state.recipes = action.payload; })
            .addCase(fetchRecipes.rejected, (state, action) => { state.loading = false; state.error = action.payload || action.error.message; })
            .addCase(deleteRecipe.fulfilled, (state, action) => {
                state.recipes = state.recipes.filter((item) => item._id !== action.payload?._id);
            })
            .addCase(deleteRecipe.rejected, (state, action) => { state.error = action.payload || action.error.message; });
    }
});

export default recipesSlice.reducer;