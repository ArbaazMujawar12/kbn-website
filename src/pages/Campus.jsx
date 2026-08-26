import SectionHeader from "../components/SectionHeader";
import { facilities } from "../data/academics";
import { gallery } from "../data/gallery";

const hostelImage = "/images/gallery/hostel-building-clean.webp";

export default function Campus() {
  const regularFacilities = facilities.filter(x => !x.hostel);
  return <div className="page">
    <section className="page-hero page-hero--campus">
      <div className="container page-hero-grid">
        <div>
          <p className="eyebrow">परिसर</p>
          <h1>शिक्षण, निवास आणि विद्यार्थ्यांच्या विकासासाठी सक्षम सुविधा.</h1>
          <p>संस्थेच्या उपलब्ध अधिकृत कागदपत्रे आणि छायाचित्रांवर आधारित परिसराची माहिती.</p>
        </div>
        <div className="page-hero-stat"><strong>१ ली–१२ वी</strong><span>शैक्षणिक स्तर</span><small>माध्यम : मराठी</small></div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeader eyebrow="परिसरातील सुविधा" title="विद्यार्थ्यांसाठी उपलब्ध सुविधा." text="संस्थेच्या प्रत्यक्ष परिसराशी संबंधित सुविधा एकाच ठिकाणी."/>
        <div className="facility-grid">
          {regularFacilities.map(x => <article className="facility-card facility-card--large" key={x.title}>
            <span>{x.icon}</span><div><h3>{x.title}</h3><p>{x.text}</p></div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section section--soft">
      <div className="container">
        <div className="hostel-showcase">
          <div className="hostel-image"><img src={hostelImage} alt="वसतिगृह परिसर" loading="lazy" decoding="async"/></div>
          <div className="hostel-content">
            <p className="eyebrow">वसतिगृह सुविधा</p>
            <h2>विद्यार्थ्यांच्या निवासासाठी स्वतंत्र व्यवस्था.</h2>
            <p>उपलब्ध कागदपत्रांनुसार संस्थेच्या वसतिगृहाशी संबंधित निवास सुविधा स्वतंत्रपणे मांडल्या आहेत.</p>
            <div className="hostel-options">
              <article><span>०१</span><div><h3>मुलांचे वसतिगृह</h3><p>मुलांच्या निवासासाठी स्वतंत्र सुविधा.</p></div></article>
              <article><span>०२</span><div><h3>मुलींचे वसतिगृह</h3><p>मुलींच्या निवासासाठी स्वतंत्र सुविधा.</p></div></article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeader eyebrow="परिसर दालन" title="सुविधांची प्रत्यक्ष क्षणचित्रे." text="संस्थेच्या परिसरातील विविध सुविधा आणि उपक्रमांची छायाचित्रे."/>
        <div className="gallery-grid">{gallery.filter(x => x.category !== "उपक्रम" && x.category !== "प्रशासन").slice(0, 12).map(x => <div className="gallery-item" key={x.id}><img src={x.src} alt={x.title} loading="lazy" decoding="async"/><span><small>{x.category}</small><strong>{x.title}</strong></span></div>)}</div>
      </div>
    </section>
  </div>;
}
