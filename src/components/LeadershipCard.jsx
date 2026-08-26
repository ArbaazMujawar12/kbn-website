export default function LeadershipCard({ person }) {
  return <article className="leader-card">
    <div className="leader-image-wrap"><img src={person.image} alt={`${person.nameMr || person.name} — ${person.role}`} loading="lazy" /></div>
    <div className="leader-body">
      <p className="leader-role">{person.role}</p>
      <h3>{person.nameMr || person.name}</h3>
      <p className="leader-scope">{person.scope}</p>
      <p>{person.message}</p>
    </div>
  </article>;
}
