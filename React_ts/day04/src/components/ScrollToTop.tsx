import { useEffect, useRef, useState } from "react";

function ScrollToTop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showButton, setShowButton] = useState(false);

  const handleScroll = () => {
    if (containerRef.current) {
      setShowButton(containerRef.current.scrollTop > 850);
    }
  };

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    container.addEventListener("scroll", handleScroll);

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    containerRef.current?.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div>
      <h1 className="flex justify-center text-xl my-4 ">3. Build a ScrollToTop button</h1>
      <div ref={containerRef} className="h-64 overflow-y-auto p-4">
        {Array.from({ length: 30 }, (_, index) => (
          <p key={index} className="mb-4">
            Content {index + 1}
          </p>
        ))}
      </div>

      {showButton && (
        <button
          onClick={scrollToTop}
          className="mt-4 rounded bg-black px-4 py-2 text-white"
        >
          Scroll to Top
        </button>
      )}
    </div>
  );
}

export default ScrollToTop;
