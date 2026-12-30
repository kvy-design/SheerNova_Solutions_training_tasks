interface SearchResultProps {
  title: string;
  description: string;
  onClick?: () => void;
}

export default function SearchResult({
  title,
  description,
  onClick,
}: SearchResultProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="search-result w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-slate-700"
    >
      <p className="text-sm font-medium text-slate-700 dark:text-white">
        {title}
      </p>

      <p className="text-xs text-gray-500 dark:text-gray-300">
        {description}
      </p>
    </button>
  );
}