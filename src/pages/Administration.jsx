import SectionHeader from "../components/SectionHeader";
import LeadershipCard from "../components/LeadershipCard";
import { leadership } from "../data/leadership";

export default function Administration() {
  return <div className="page">
    <section className="page-hero page-hero--administration"><div className="container"><p className="eyebrow">प्रशासन</p><h1>संस्थेचे नेतृत्व.</h1><p>अध्यक्ष आणि दोन स्वतंत्र शैक्षणिक विभागांचे प्राचार्य — संस्थेच्या नेतृत्वाची माहिती.</p></div></section>
    <section className="section leadership-section"><div className="container">
      <SectionHeader eyebrow="अधिकार व नेतृत्व" title="संस्थेचे प्रमुख पदाधिकारी." text="संस्थेच्या प्रमुख पदाधिकाऱ्यांची माहिती आणि संबंधित शैक्षणिक जबाबदाऱ्या."/>
      <div className="leadership-feature">
        <div className="leadership-feature-label">संस्थेचे नेतृत्व</div>
        <div className="leadership-feature-line"/>
        <p>अध्यक्ष</p><span>जावेद पटेल</span>
      </div>
      <div className="leader-grid">{leadership.map(p=><LeadershipCard key={p.id} person={p}/>)}</div>
    </div></section>
  </div>;
}
