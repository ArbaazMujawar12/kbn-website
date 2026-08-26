import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import Icon from "./Icon";

const links = [["मुख्यपृष्ठ","/"],["आमच्याविषयी","/about"],["प्रशासन","/administration"],["परिसर","/campus"],["कागदपत्रे","/documents"],["परिसर दालन","/gallery"]];

export default function Navbar(){
  const [open,setOpen]=useState(false);
  const close=()=>setOpen(false);
  return <header className="site-header">
    <div className="topbar"><div className="container topbar-inner"><span>शिक्षण आणि सेवा</span><div className="topbar-links"><span>इयत्ता १ ली ते १२ वी</span><span>माध्यम : मराठी</span></div></div></div>
    <nav className="navbar container" aria-label="मुख्य नेव्हिगेशन">
      <NavLink to="/" onClick={close} aria-label="मुख्यपृष्ठ"><Logo compact/></NavLink>
      <button className="menu-toggle" aria-label={open?"मेनू बंद करा":"मेनू उघडा"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}><Icon name={open?"close":"menu"} size={24}/></button>
      <div className={`nav-links ${open?"nav-links--open":""}`}>{links.map(([label,path])=><NavLink key={path} to={path} onClick={close} className={({isActive})=>isActive?"active":""}>{label}</NavLink>)}</div>
    </nav>
  </header>;
}
