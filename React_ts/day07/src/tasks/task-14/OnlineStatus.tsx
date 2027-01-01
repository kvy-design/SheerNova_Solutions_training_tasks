import useOnlineStatus from "./UseOnlineStatus";

export default function OnlineStatus() {
  const isOnline = useOnlineStatus();

  return (
    <div className={`p-3 rounded ${
      isOnline ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
    }`}>
      {isOnline ? "You are online" : "You are offline"}
    </div>
  );
}