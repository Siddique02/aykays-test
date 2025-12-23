import "./comment-card.css";

function ComponentCard(content, dp, name) {
  return (
    <div className="comment-card">
        <span className="stars">★★★★★</span>
        <p className="para">{content}</p>
        <div className="user-info">
            <img src={dp} alt="" className="dp" />
            <h3 className="name">{name}</h3>
        </div>
    </div>
  );
}

export default ComponentCard;