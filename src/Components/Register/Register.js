import "../Auth/Auth.css";
import {useState} from "react";
import {useDispatch,useSelector} from "react-redux";
import {registerUser} from "../../features/authSlice";
import {useNavigate,Link} from "react-router-dom";
export default function Register(){
 const dispatch=useDispatch();const navigate=useNavigate();const {loading,error}=useSelector((state)=>state.auth);
 const [firstName,setFirstName]=useState("");const [lastName,setLastName]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");
 const handleRegister=async()=>{const result=await dispatch(registerUser({firstName,lastName,email,password}));if(registerUser.fulfilled.match(result))navigate("/");};
 return <div className="account-form"><h1>Регистрация</h1><label>Имя</label><input placeholder="Имя" value={firstName} onChange={(e)=>setFirstName(e.target.value)}/><label>Фамилия</label><input placeholder="Фамилия" value={lastName} onChange={(e)=>setLastName(e.target.value)}/><label>Email</label><input placeholder="Почта" value={email} onChange={(e)=>setEmail(e.target.value)}/><label>Пароль</label><input type="password" placeholder="Пароль" value={password} onChange={(e)=>setPassword(e.target.value)}/>{error&&<p>{error}</p>}<button disabled={loading} onClick={handleRegister}>{loading?"Загрузка...":"Зарегистрироваться"}</button><p className="account-switch">Уже есть аккаунт? <Link to="/auth">Войти</Link></p></div>;
}