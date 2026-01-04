interface Props {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}

export const TextInput = ({
  label,
  name,
  value,
  onChange,
  type = "text",
}: Props) => (
  <div>
    <label className="mb-1 block text-sm font-medium text-gray-700">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-200"
    />
  </div>
);
