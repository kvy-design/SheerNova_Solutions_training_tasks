
import { Link, useLocation } from "react-router-dom";

export default function Breadcrumb() {
  const location = useLocation();

  const paths = location.pathname.split("/").filter(Boolean);

  return (
    <div className="flex gap-2">
      <Link to="/">Home</Link>

      {paths.map((path, index) => {
        const url = "/" + paths.slice(0, index + 1).join("/");

        return (
          <span key={url}>
            / <Link to={url}>{path}</Link>
          </span>
        );
      })}
    </div>
  );
}
