import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
import { institution } from "../data/institution";

export default function About() {
  return <div className="page">
    <section className="page-hero"><div className="container"><p className="eyebrow">आमच्याविषयी</p><h1>संस्थेची ओळख, इतिहास आणि उपलब्ध माहिती.</h1><p>उपलब्ध अधिकृत कागदपत्रांवर आधारित संस्थेची प्राथमिक माहिती.</p></div></section>
    <section className="section"><div className="container split"><div>
      <SectionHeader eyebrow="संस्थेचा परिचय" title={institution.name} text="नागणहळ्ळी, ता. अक्कलकोट, जि. सोलापूर येथे स्थित माध्यमिक आश्रमशाळा. उपलब्ध माहितीनुसार शाळेचे शैक्षणिक माध्यम मराठी असून इयत्ता १ ली ते १२ वीपर्यंत शिक्षण दिले जाते."/>
      <p>संस्थेची स्थापना १९८३ मध्ये झाल्याची माहिती उपलब्ध आहे. नोंदणीची उपलब्ध नोंद: {institution.registration}.</p>
    </div><div className="quote-panel"><span>१९८३</span><blockquote>शिक्षण आणि सेवा</blockquote><small>{institution.type} • {institution.location}</small></div></div></section>
    <section className="section section--soft"><div className="container three-col">
      <article className="info-card"><span>०१</span><h3>मूलभूत माहिती</h3><p>माध्यम : मराठी<br/>शिक्षण : इयत्ता १ ली ते १२ वी<br/>अभ्यासक्रम : राज्यस्तरीय</p></article>
      <article className="info-card"><span>०२</span><h3>नोंदणी</h3><p>श्री साईबाबा तरुण मंडळ, अक्कलकोट<br/>नोंदणी क्र. F 999<br/>दिनांक १३/०१/१९८३</p></article>
      <article className="info-card"><span>०३</span><h3>स्थान</h3><p>{institution.address}<br/>{institution.coordinates}</p></article>
    </div></section>
    <section className="section"><div className="container narrow"><SectionHeader eyebrow="पुढील माहिती" title="संस्थेचा सविस्तर इतिहास आणि उपलब्धी." text="इतिहास, ध्येय, दृष्टी, उपलब्धी आणि इतर अधिकृत मजकूर मिळाल्यानंतर हा विभाग त्यानुसार पूर्ण केला जाईल."/><Button to="/administration" variant="outline">प्रशासनाची माहिती</Button></div></section>
  </div>;
}
