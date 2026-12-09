export default function PageHeader({ eyebrow = 'LEVEL-UP GAMER', title, description, action }) {
  return <header className="page-header container"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="page-intro">{description}</p>}</div>{action}</header>
}
