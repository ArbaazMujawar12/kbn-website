import { useEffect } from "react";
import Icon from "./Icon";
export default function PdfModal({doc,onClose}){
 useEffect(()=>{if(!doc)return;const h=e=>e.key==='Escape'&&onClose();document.addEventListener('keydown',h);return()=>document.removeEventListener('keydown',h)},[doc,onClose]);
 if(!doc)return null;
 return <div className="modal-backdrop" role="presentation" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><section className="pdf-modal" role="dialog" aria-modal="true" aria-labelledby="pdf-title"><div className="pdf-modal-head"><div><span className="document-category">{doc.category}</span><h2 id="pdf-title">{doc.title}</h2></div><button className="icon-button" onClick={onClose} aria-label="प्रीव्ह्यू बंद करा"><Icon name="close" size={22}/></button></div><iframe title={`${doc.title} PDF प्रीव्ह्यू`} src={doc.url} className="pdf-frame"/></section></div>;
}
