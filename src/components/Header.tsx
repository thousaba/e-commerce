import "../css/Header.css"
import { FaShoppingBasket } from "react-icons/fa";
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import Badge from '@mui/material/Badge';
import { useAppSelector } from "../hooks/useStore";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

function Header() {

  const [search, setSearch] = useState("");
  const { items } = useAppSelector((state) => state.basket);
  const navigate = useNavigate();

  const [isDark, setIsDark] = useState(()=> {
      return localStorage.getItem("theme") === "dark";
  });

  const changeTheme = () => {
    setIsDark(prev => !prev);
  };

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(isDark ? "dark" : "light");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  },  [isDark]);

  const totalItems = items.reduce((sum: number, item) => sum + item.quantity, 0);

  return (
    <div className="header">
      <div className="flex-row">
        <div className="flex-row" onClick={()=>navigate('/')}>
          <img className="logo" src="/thousaba.png" />
          <p className="logo-text">TÜRKOĞLU</p>
        </div>
      </div>
      <input 
        className="input" 
        type="text" 
        placeholder="Bir şeyler ara..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && search.trim()) {
            navigate(`/?q=${search.trim()}`);
          }
        }}
      />
      <div className="header-icons">
        <Badge badgeContent={totalItems} color="primary">
        <FaShoppingBasket className="icons" onClick={()=> navigate('/basket')} />
        </Badge>

        {isDark 
          ? <CiLight className="icons" onClick={changeTheme} /> 
          : <MdDarkMode className="icons" onClick={changeTheme} />
        }
      </div>
    </div>
  );
}

export default Header