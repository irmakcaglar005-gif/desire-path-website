import { Link } from "react-router-dom";
import { Hero } from "../components/Ui.jsx";
export default function NotFound() {
  return <Hero eyebrow="404" line1="This path" line2="isn’t on the map." lede="The page you’re looking for doesn’t exist. Try the home page instead."><div className="btn-row"><Link className="btn btn--primary" to="/">Back to home</Link></div></Hero>;
}
