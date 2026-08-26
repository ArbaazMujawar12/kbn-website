import { useEffect } from "react";
import Icon from "./Icon";
export default function GalleryLightbox({item,onClose}){
 useEffect(()=>{if(!item)return;const h=e=>e.key==='Escape'&&onClose();document.addEventListener('keydown',h);return()=>document.removeEventListener('keydown',h)},[item,onClose]);
 if(!item)return null;
 return <div className="modal-backdrop" role="presentation" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="lightbox" role="dialog" aria-modal="true" aria-label={item.title}><button className="lightbox-close icon-button" onClick={onClose} aria-label="छायाचित्र बंद करा"><Icon name="close" size={24}/></button><img src={item.src} alt={item.title}/><div className="lightbox-caption"><span>{item.category}</span><strong>{item.title}</strong></div></section></div>;
}
