import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordInput({ name, placeholder, onChange }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <input
        name={name}
        type={show ? "text" : "password"}
        placeholder={placeholder}
        onChange={onChange}
        required
        className="h-11 w-full rounded-md border border-gray-300 px-3 pr-10 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-brand"
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
      >
        {show ? <Eye size={18} /> : <EyeOff size={18} />}
      </button>
    </div>
  );
}