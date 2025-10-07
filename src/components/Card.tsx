import "./sottopagine/CSS/Card.css";
import { Link } from "react-router-dom";

type CardProps = {
  title: string;
  image: string;
  route: string;
};


export default function Card({ title, image, route }: CardProps) {
  return (
    <Link to={route} className="card">
      <img src={image} alt={title} className="card-image" />
      <div className="card-title">{title}</div>
    </Link>
  );
}