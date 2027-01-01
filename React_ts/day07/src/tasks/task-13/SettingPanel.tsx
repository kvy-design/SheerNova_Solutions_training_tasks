import { useUserPreferences, useLayout } from "./SettingContext";

export default function SettingsPanel() {
  const { language, setLanguage } = useUserPreferences();
  const { sidebar, setSidebar } = useLayout();

  return (
    <div className="p-4 border rounded-lg max-w-sm">
      <h2 className="font-bold text-lg mb-3">Settings</h2>

      <p>Language: {language}</p>
      <button
        className="bg-blue-500 text-white px-3 py-1 rounded m-2"
        onClick={() => setLanguage("Gujarati")}
      >
        Change Language
      </button>

      <p>Sidebar: {sidebar ? "Visible" : "Hidden"}</p>
      <button
        className="bg-gray-700 text-white px-3 py-1 rounded m-2"
        onClick={() => setSidebar(!sidebar)}
      >
        Toggle Sidebar
      </button>
    </div>
  );
}