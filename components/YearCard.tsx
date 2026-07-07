type Props = {
  year: number;
  sales: number;
};

export default function YearCard({ year, sales }: Props) {
  return (
    <div className="bg-white shadow rounded-xl p-5 border">
      <h2 className="text-xl font-bold">{year}</h2>

      <p className="text-gray-500 mt-2">
        Total Sales
      </p>

      <p className="text-3xl font-bold text-blue-600">
        ${sales.toLocaleString()}
      </p>
    </div>
  );
}