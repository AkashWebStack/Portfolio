import data from 'data';

export default function Footer() {
  const links = [];
  for (let i = 0; i < data.footer.links.length; i += 1) {
    const l = data.footer.links[i];
    links.push(
      <a key={l.id} href={`#${l.id}`}>
        {l.label}
      </a>
    );
  }
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>
          {data.profile.name} · {data.profile.role}
        </span>
        <div className="footer-links">{links}</div>
      </div>
    </footer>
  );
}
