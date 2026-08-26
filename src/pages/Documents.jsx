import { useMemo, useState } from "react";
import SectionHeader from "../components/SectionHeader";
import DocumentCard from "../components/DocumentCard";
import PdfModal from "../components/PdfModal";
import Icon from "../components/Icon";
import { documents } from "../data/documents";

export default function Documents() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("सर्व");
  const [sort, setSort] = useState("source");
  const [preview, setPreview] = useState(null);
  const categories = ["सर्व", ...new Set(documents.map(d => d.category))];
  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    const list = documents.filter(d => (!q || `${d.title} ${d.category}`.toLowerCase().includes(q)) && (category === "सर्व" || d.category === category));
    if (sort === "alpha") return [...list].sort((a,b) => a.title.localeCompare(b.title,'mr'));
    if (sort === "category") return [...list].sort((a,b) => a.category.localeCompare(b.category,'mr'));
    return list;
  }, [query, category, sort]);

  return <div className="page">
    <section className="page-hero"><div className="container"><p className="eyebrow">कागदपत्रे</p><h1>अधिकृत कागदपत्रे.</h1><p>संस्थेची अधिकृत कागदपत्रे पाहा आणि आवश्यक असल्यास डाउनलोड करा.</p></div></section>
    <section className="section"><div className="container"><div className="section-heading-row"><SectionHeader eyebrow="सर्व कागदपत्रे" title="कागदपत्र सहज शोधा." text="शीर्षक, प्रकार आणि उपलब्ध कागदपत्रांनुसार आवश्यक माहिती सहज शोधा."/><span className="count-badge">{documents.length} कागदपत्रे</span></div>
      <div className="document-toolbar">
        <label className="search-box"><Icon name="search" size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="कागदपत्र शोधा..." aria-label="कागदपत्र शोधा"/></label>
        <select value={category} onChange={e=>setCategory(e.target.value)} aria-label="प्रकारानुसार फिल्टर">{categories.map(x=><option key={x}>{x}</option>)}</select>
        <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="क्रमवारी"><option value="source">मूळ क्रम</option><option value="category">प्रकारानुसार</option><option value="alpha">अ–ज्ञ</option></select>
      </div>
      <div className="document-list">{filtered.map(doc=><DocumentCard key={doc.id} doc={doc} onPreview={setPreview}/>)}</div>
      {!filtered.length && <div className="empty-state"><Icon name="file" size={32}/><h3>कागदपत्र सापडले नाही</h3><p>आपल्या शोधाशी जुळणारे कोणतेही कागदपत्र उपलब्ध नाही.</p></div>}
    </div></section>
    <PdfModal doc={preview} onClose={()=>setPreview(null)}/>
  </div>;
}
