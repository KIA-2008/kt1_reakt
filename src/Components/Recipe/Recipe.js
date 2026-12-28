import "../Auth/Auth.css";
import {useState} from "react";
import {useDispatch,useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import {createRecipe} from "../../features/recipeSlice";
import {fetchRecipes} from "../../features/recipesSlice";
export default function Recipe(){
 const dispatch=useDispatch();const navigate=useNavigate();const {loading,error}=useSelector((state)=>state.recipe);
 const [form,setForm]=useState({title:"",description:"",ingredients:"",times:"",category:"",asteriskText:"Easy"});
 const changeField=(e)=>{const {name,value}=e.target;setForm((prev)=>({...prev,[name]:value}));};
 const handleSubmit=async(e)=>{e.preventDefault();const result=await dispatch(createRecipe({...form,times:Number(form.times)}));if(createRecipe.fulfilled.match(result)){await dispatch(fetchRecipes());navigate("/recipes");}};
 return <form className="account-form" onSubmit={handleSubmit}><h1>Добавление рецепта</h1><label>Название</label><input name="title" value={form.title} onChange={changeField} required/><label>Описание</label><textarea name="description" value={form.description} onChange={changeField} required/><label>Ингредиенты</label><textarea name="ingredients" value={form.ingredients} onChange={changeField} required/><label>Время приготовления (минуты)</label><input name="times" type="number" min="1" value={form.times} onChange={changeField} required/><label>Категория</label><input name="category" value={form.category} onChange={changeField} required/><label>Сложность</label><input name="asteriskText" value={form.asteriskText} onChange={changeField}/>{error&&<p>{error}</p>}<button type="submit" disabled={loading}>{loading?"Добавление...":"Добавить рецепт"}</button></form>;
}