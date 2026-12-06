export default function VisitButton({ href = "#" }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="visit-btn">
      {"Visit".split("").map((c, i) => (
        <span key={i} className="vl" style={{ "--i": i }}>
          {c}
        </span>
      ))}
    </a>
  );
}