export default function Button({ text, icon, style, onClick }) {
  return (
    <button className="btn" style={style} onClick={onClick}>
      {text}
      {icon && <span className="btn-icon">{icon}</span>}
    </button>
  );
}
