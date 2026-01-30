import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { updateRow } from "../features/table/tableSlice";

export default function EditModal({ row, onClose }) {
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm({ defaultValues: row });

  const onSubmit = data => {
    dispatch(updateRow({ ...data, id: row.id }));
    onClose();
  };

  if (!row) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-96 shadow-xl">

        <h2 className="text-lg font-semibold mb-4">Edit Row</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">

          <input className="input" {...register("name")} />
          <input className="input" {...register("email")} />
          <input className="input" {...register("phone")} />
          <input className="input" {...register("city")} />

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1 border rounded"
            >
              Cancel
            </button>

            <button
              className="px-3 py-1 bg-indigo-600 text-white rounded"
            >
              Save
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
