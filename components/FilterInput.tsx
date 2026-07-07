type Props = {
  value: number;
  onChange: (value: number) => void;
};

export default function FilterInput({
  value,
  onChange,
}: Props) {
  return (
    <div className="mb-6">
      <label className="font-semibold">
        Minimum Sales
      </label>

      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="border p-2 rounded w-full mt-2"
      />
    </div>
  );
}