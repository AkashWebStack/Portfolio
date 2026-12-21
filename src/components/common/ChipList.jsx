import Sep from './Sep';

export default function ChipList({ items, className }) {
  const nodes = [];
  for (let i = 0; i < items.length; i += 1) {
    nodes.push(
      <span key={items[i]} className="chip">
        {i > 0 && <Sep />}
        <span>{items[i]}</span>
      </span>
    );
  }
  return <div className={className}>{nodes}</div>;
}
