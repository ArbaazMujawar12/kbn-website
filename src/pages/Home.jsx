import { Link } from "react-router-dom";
import Button from "../components/Button";
import SectionHeader from "../components/SectionHeader";
import LeadershipCard from "../components/LeadershipCard";
import Icon from "../components/Icon";
import { institution } from "../data/institution";
import { leadership } from "../data/leadership";
import { facilities } from "../data/academics";
import { gallery } from "../data/gallery";

export default function Home() {
  return <>
    <section className="hero">
      <img className="hero-bg" src={institution.heroImage} alt={`${institution.name} इमारत`} fetchPriority="high" />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <p className="eyebrow eyebrow--light">{institution.type} • {institution.location}</p>
        <h1>{institution.name}<em>{institution.tagline}</em></h1>
        <p className="hero-text">मराठी माध्यमातून इयत्ता १ ली ते १२ वीपर्यंत शिक्षण देणारी शैक्षणिक संस्था. उपलब्ध माहितीनुसार संस्थेची स्थापना १९८३ मध्ये झाली आहे.</p>
        <div className="hero-actions">
          <Button to="/about">संस्थेविषयी जाणून घ्या</Button>
          <Button to="/documents" variant="light">कागदपत्रे पहा</Button>
        </div>
      </div>
    </section>

    <section className="stats-strip">
      <div className="container stats-grid">
        <div><strong>{institution.established}</strong><span>स्थापना वर्ष</span></div>
        <div><strong>{institution.programs}</strong><span>वर्ग</span></div>
        <div><strong>{institution.faculty}</strong><span>कर्मचारी</span></div>
        <div><strong>मराठी</strong><span>शैक्षणिक माध्यम</span></div>
        <div><strong>F 999</strong><span>नोंदणी क्र.</span></div>
      </div>
    </section>

    <section className="section">
      <div className="container split">
        <div>
          <SectionHeader eyebrow="आमच्याविषयी" title="संस्थेची उपलब्ध अधिकृत माहिती." text="के. बी. एन. माध्यमिक आश्रमशाळा, नागणहळ्ळी, ता. अक्कलकोट, जि. सोलापूर येथे स्थित आहे. उपलब्ध कागदपत्रांनुसार संस्था १९८३ मध्ये नोंदणीकृत झाली असून माध्यम मराठी आहे." />
          <Button to="/about" variant="outline">अधिक माहिती</Button>
        </div>
        <div className="about-panel">
          <div className="about-number">०१</div><h3>शैक्षणिक माहिती</h3>
          <p>इयत्ता १ ली ते १२ वी • राज्यस्तरीय अभ्यासक्रम • माध्यम : मराठी</p>
          <div className="about-divider" />
          <div className="about-number">०२</div><h3>संस्था नोंदणी</h3>
          <p>{institution.registration}</p>
        </div>
      </div>
    </section>

    <section className="section section--soft">
      <div className="container">
        <SectionHeader eyebrow="नेतृत्व" title="संस्थेचे नेतृत्व आणि प्रशासन." text="संस्थेच्या नेतृत्वाची माहिती आणि दोन स्वतंत्र शैक्षणिक विभागांचे प्राचार्य." />
        <div className="leader-grid">{leadership.map(person => <LeadershipCard key={person.role} person={person} />)}</div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeader eyebrow="परिसरातील सुविधा" title="संस्थेतील प्रत्यक्ष सुविधा." text="संस्थेच्या उपलब्ध अधिकृत कागदपत्रांवर आधारित सुविधा." />
        <div className="facility-grid">
          {facilities.slice(0, 6).map(item => <div className="facility-card" key={item.title}><span>{item.icon}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}
        </div>
        <div style={{marginTop:18}}><Button to="/campus" variant="outline">सर्व सुविधा पहा</Button></div>
      </div>
    </section>

    <section className="section section--soft">
      <div className="container">
        <div className="section-row">
          <SectionHeader eyebrow="परिसर दालन" title="संस्थेच्या परिसराची क्षणचित्रे." />
          <Link className="text-link" to="/gallery">सर्व छायाचित्रे <Icon name="arrow" size={16}/></Link>
        </div>
        <div className="gallery-preview">
          {gallery.slice(0, 3).map(item => <Link to="/gallery" className="gallery-tile" key={item.id}><img src={item.src} alt={item.title} loading="lazy"/><span>{item.title}</span></Link>)}
        </div>
      </div>
    </section>

    <section className="cta-band">
      <div className="container cta-inner">
        <div><p className="eyebrow eyebrow--light">संस्थेची माहिती</p><h2>संस्थेच्या प्रवासाची आणि सुविधांची माहिती जाणून घ्या.</h2><p>आमच्याविषयी, प्रशासन, परिसर आणि अधिकृत कागदपत्रे एका ठिकाणी पाहा.</p></div>
        <Button to="/about" variant="light">आमच्याविषयी</Button>
      </div>
    </section>
  </>;
}
