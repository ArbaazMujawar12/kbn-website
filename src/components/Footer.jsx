import { Link } from "react-router-dom";
import Logo from "./Logo";
import { institution } from "../data/institution";

export default function Footer(){
  return <footer className="footer"><div className="container footer-grid">
    <div><Logo/><p className="footer-copy">{institution.name} • {institution.tagline}</p></div>
    <div><h3>मुख्य दुवे</h3><Link to="/about">आमच्याविषयी</Link><Link to="/administration">प्रशासन</Link><Link to="/campus">परिसर</Link><Link to="/gallery">परिसर दालन</Link></div>
    <div><h3>संसाधने</h3><Link to="/documents">कागदपत्रे</Link><Link to="/gallery">छायाचित्रे</Link></div>
    <div><h3>संस्थेची माहिती</h3><p>{institution.address}</p><p>शैक्षणिक माध्यम : मराठी</p><p>शिक्षण : {institution.educationRange}</p></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {institution.name}. सर्व हक्क राखीव.</span><span>सुलभ • प्रतिसादक्षम • वेगवान</span></div></footer>
}
