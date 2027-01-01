import { useEffect, useState } from "react";

export default function useMediaQuery(query: string) {
  const media = window.matchMedia(query);
  const [matches, setMatches] = useState(media.matches);
  useEffect(() => {
    const update = () => setMatches(media.matches);

    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}
