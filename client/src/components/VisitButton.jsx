import { FaArrowRight } from "react-icons/fa";

export default function VisitButton({ href = "#" }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="visit-btn">
      <i className="visit-shine" />
      <span>
        {"Visit".split("").map((c, i) => (
          <span key={i} className="vl" style={{ "--i": i }}>
            {c}
          </span>
        ))}
      </span>
      <FaArrowRight className="visit-arrow" />
    </a>
  );
}