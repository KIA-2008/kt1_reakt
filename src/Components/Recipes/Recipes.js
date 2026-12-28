import "./Recipes.css";
import {useEffect} from "react";
import {useDispatch,useSelector} from "react-redux";
import {deleteRecipe,fetchRecipes} from "../../features/recipesSlice";
export default function Recipes(){
 const dispatch=useDispatch();const {recipes,loading,error}=useSelector((state)=>state.recipes);
 useEffect(()=>{dispatch(fetchRecipes());},[dispatch]);
 const removeRecipe=async(id)=>{if(!window.confirm("Удалить этот рецепт?"))return;const result=await dispatch(deleteRecipe(id));if(deleteRecipe.rejected.match(result))window.alert(result.payload||"Не удалось удалить рецепт");};
 if(loading)return <p className="recipes-message">Загрузка рецептов...</p>;
 if(error)return <p className="recipes-message">Ошибка: {error}</p>;
 return <section className="recipes-page"><h1>Добавленные рецепты</h1>{recipes.length===0?<p>Пока рецептов нет</p>:<div className="recipes-list">{recipes.map((item)=><article className="recipe-item" key={item._id}><h2>{item.title}</h2><p>{item.category} · {item.times} минут · {item.asteriskText}</p><p>{item.description}</p><p><b>Ингредиенты:</b> {item.ingredients}</p><button onClick={()=>removeRecipe(item._id)}>Удалить</button></article>)}</div>}</section>;
}