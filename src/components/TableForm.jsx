import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addRow } from "../features/table/tableSlice";

export default function TableForm() {
  const dispatch = useDispatch();
  const { register, handleSubmit, reset, formState:{errors} } = useForm();

  const onSubmit = (data) => {
    dispatch(addRow(data));
    reset();
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-lg font-semibold mb-4">Add Account</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid md:grid-cols-4 gap-4"
      >

        <Field label="Name" error={errors.name}>
          <input className="input"
            {...register("name",{required:"Name is required"})}/>
        </Field>

        <Field label="Email" error={errors.email}>
          <input className="input"
            {...register("email",{
              required:"Email required",
              pattern:{value:/^\S+@\S+$/, message:"Invalid email"}
            })}/>
        </Field>

        <Field label="Phone" error={errors.phone}>
          <input className="input"
            {...register("phone",{required:"Phone required"})}/>
        </Field>

        <Field label="City" error={errors.city}>
          <input className="input"
            {...register("city",{required:"City required"})}/>
        </Field>

        <button className="col-span-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition">
          Add Row
        </button>

      </form>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      {children}
      {error && <p className="text-red-500 text-sm">{error.message}</p>}
    </div>
  );
}
