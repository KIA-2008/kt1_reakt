import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000/api/recipe";

export const createRecipe = createAsyncThunk("recipe/create", async (recipe, { getState, rejectWithValue }) => {
    try {
        const token = getState().auth.token;
        if (!token) return rejectWithValue("Сначала войдите в аккаунт");

        const response = await fetch(`${API_URL}/addrecipe`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify(recipe)
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Не удалось добавить рецепт");
        return data;
    } catch (err) {
        return rejectWithValue(err.message);
    }
});

const recipeSlice = createSlice({
    name: "recipe",
    initialState: { loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createRecipe.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(createRecipe.fulfilled, (state) => { state.loading = false; })
            .addCase(createRecipe.rejected, (state, action) => { state.loading = false; state.error = action.payload || action.error.message; });
    }
});

export default recipeSlice.reducer;