import "./Auth.css";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../../features/authSlice";

export default function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error } = useSelector((state) => state.auth);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        const result = await dispatch(loginUser({ email, password }));
        if (loginUser.fulfilled.match(result)) navigate("/");
    };

    return (
        <div className="account-form">
            <h1>Авторизация</h1>
            <label>Email</label>
            <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label>Пароль</label>
            <input type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <p>{error}</p>}
            <button disabled={loading} onClick={handleLogin}>{loading ? "Загрузка..." : "Войти"}</button>
            <p className="account-switch">Нет аккаунта? <Link to="/register">Регистрация</Link></p>
        </div>
    );
}