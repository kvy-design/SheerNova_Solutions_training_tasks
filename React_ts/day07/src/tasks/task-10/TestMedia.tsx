import useMediaQuery from "./useMediaQuery";

export default function TestMedia() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold">Media Query Example</h2>

      <p className="mt-2">Screen: {isMobile ? "Mobile" : "Desktop"}</p>

      <p className="text-gray-500 text-sm">Resize your browser to test it.</p>
    </div>
  );
}
