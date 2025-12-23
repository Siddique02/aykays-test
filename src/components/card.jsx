import "./card.css";

function Card(title, content) {
  return (
    <div className="card">
      <h3 className="heading">{title}</h3>
      <p className="para">{content}</p>
    </div>
  );
}

export default Card;

