import './App.css';
import { Routes, Route, Link, Outlet } from "react-router-dom";
import Header from './components/Header/Header';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';
import Login from "./Components/Auth/Auth";
import Register from "./Components/Register/Register";
import Recipe from "./Components/Recipe/Recipe";
import Recipes from "./Components/Recipes/Recipes";

function PageLayout() {
  return (
    <>
      <Header />
      <nav className="account-navigation">
        <Link to="/">Главная</Link>
        <Link to="/recipes">Рецепты</Link>
        <Link to="/recipe">Добавить рецепт</Link>
        <Link to="/auth">Вход</Link>
        <Link to="/register">Регистрация</Link>
      </nav>
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<><Header /><nav className="account-navigation"><Link to="/">Главная</Link><Link to="/recipes">Рецепты</Link><Link to="/recipe">Добавить рецепт</Link><Link to="/auth">Вход</Link><Link to="/register">Регистрация</Link></nav><Main /><Footer /></>} />
      <Route element={<PageLayout />}>
        <Route path="/register" element={<Register />} />
        <Route path="/auth" element={<Login />} />
        <Route path="/recipe" element={<Recipe />} />
        <Route path="/recipes" element={<Recipes />} />
      </Route>
      <Route path="*" element={<Main />} />
    </Routes>
  );
}

export default App;