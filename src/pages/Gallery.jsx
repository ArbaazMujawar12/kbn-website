import { useState } from "react";
import SectionHeader from "../components/SectionHeader";
import GalleryLightbox from "../components/GalleryLightbox";
import { gallery } from "../data/gallery";

export default function Gallery() {
  const [active, setActive] = useState("सर्व");
  const [selected, setSelected] = useState(null);
  const categories = ["सर्व", ...new Set(gallery.map(x=>x.category))];
  const items = active === "सर्व" ? gallery : gallery.filter(x=>x.category === active);
  return <div className="page">
    <section className="page-hero"><div className="container"><p className="eyebrow">परिसर दालन</p><h1>संस्थेची क्षणचित्रे.</h1><p>परिसर, सुविधा आणि विविध उपक्रमांची छायाचित्रे एका ठिकाणी.</p></div></section>
    <section className="section"><div className="container"><div className="section-heading-row"><SectionHeader eyebrow="छायाचित्र दालन" title="परिसर, सुविधा आणि उपक्रम."/><span className="count-badge">{gallery.length} छायाचित्रे</span></div><div className="filter-pills">{categories.map(x=><button key={x} className={active===x?"active":""} onClick={()=>setActive(x)}>{x}</button>)}</div><div className="gallery-grid">{items.map(item=><button className="gallery-item" key={item.id} onClick={()=>setSelected(item)}><img src={item.src} alt={item.title} loading="lazy" decoding="async"/><span><small>{item.category}</small><strong>{item.title}</strong></span></button>)}</div></div></section>
    <GalleryLightbox item={selected} onClose={()=>setSelected(null)}/>
  </div>;
}
