import { institution } from "../data/institution";

export default function Logo({ compact = false }) {
  return <div className={`brand ${compact ? "brand--compact" : ""}`}>
    <img className="brand-logo" src={institution.logo} alt={`${institution.name} लोगो`} />
    <div className="brand-text">
      <strong>{institution.name}</strong>
      <span className="brand-location">{institution.location}</span>
    </div>
  </div>;
}
