interface Props {
  name: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ConfirmDelete({ name, onCancel, onConfirm }: Props) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg w-96">
        <h2 className="text-xl font-bold dark:text-white">Delete {name}?</h2>
        <p className="text-gray-500 dark:text-gray-300 mt-3">
          Are you sure you want to delete this {name}? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3 mt-6">
          <button type="button" onClick={onCancel} className="px-4 py-2 border rounded-md dark:text-white">
            Cancel
          </button>
          <button type="button" onClick={onConfirm} className="px-4 py-2 bg-red-600 text-white rounded-md">
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}