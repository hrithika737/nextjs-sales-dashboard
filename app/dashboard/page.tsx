"use client";

import { useState } from "react";
import Header from "@/components/Header";
import KPICards from "@/components/KPICards";
import SalesChart from "@/components/SalesChart";
import YearCard from "@/components/YearCard";
import FilterInput from "@/components/FilterInput";

const salesData = [
  { year: "2022", sales: 120000 },
  { year: "2023", sales: 180000 },
  { year: "2024", sales: 250000 },
];

export default function DashboardPage() {
  const [minimumSales, setMinimumSales] = useState(0);

  const filteredData = salesData.filter(
    (item) => item.sales >= minimumSales
  );

  const totalRevenue = filteredData.reduce(
    (sum, item) => sum + item.sales,
    0
  );

  const highestSale = Math.max(...salesData.map((x) => x.sales));

  const progress =
    filteredData.length > 0
      ? Math.round((totalRevenue / (highestSale * 3)) * 100)
      : 0;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 p-8">

      <Header />

      <div className="mt-6">
        <KPICards revenue={totalRevenue} />
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-md p-6">

        <div className="flex justify-between items-center mb-5">
          <div>
            <h2 className="text-xl font-bold">
              Sales Filter
            </h2>

            <p className="text-gray-500 text-sm">
              Filter yearly sales by minimum amount.
            </p>
          </div>

          <div className="text-right">
            <p className="text-gray-500 text-sm">
              Matching Years
            </p>

            <h2 className="text-3xl font-bold text-blue-600">
              {filteredData.length}
            </h2>
          </div>
        </div>

        <FilterInput
          value={minimumSales}
          onChange={setMinimumSales}
        />

        <div className="mt-6">

          <div className="flex justify-between mb-2">

            <span className="font-semibold">
              Revenue Target
            </span>

            <span className="font-bold text-blue-600">
              {progress}%
            </span>

          </div>

          <div className="w-full bg-gray-200 rounded-full h-4">

            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all duration-700"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

      </div>

      {filteredData.length === 0 ? (

        <div className="bg-red-50 border border-red-300 rounded-xl mt-8 p-10 text-center">

          <h2 className="text-2xl font-bold text-red-600">
            No Sales Found
          </h2>

          <p className="text-gray-600 mt-2">
            Try entering a smaller sales amount.
          </p>

        </div>

      ) : (

        <>
          <div className="grid md:grid-cols-3 gap-6 mt-8">

            {filteredData.map((item) => (

              <YearCard
                key={item.year}
                year={Number(item.year)}
                sales={item.sales}
              />

            ))}

          </div>

          <div className="mt-10">
            <SalesChart data={filteredData} />
          </div>
        </>

      )}

    </main>
  );
}