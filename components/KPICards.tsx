"use client";

import { DollarSign, TrendingUp, ShoppingCart, Users } from "lucide-react";

type Props = {
  revenue: number;
};

export default function KPICards({ revenue }: Props) {
  return (
    <div className="grid md:grid-cols-4 gap-6">

      <div className="bg-white rounded-xl shadow-lg p-5 hover:scale-105 transition">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-500">Revenue</p>
            <h2 className="text-3xl font-bold text-blue-600">
              ${revenue.toLocaleString()}
            </h2>
          </div>
          <DollarSign className="text-blue-600" size={40} />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-5 hover:scale-105 transition">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-500">Growth</p>
            <h2 className="text-3xl font-bold text-green-600">18%</h2>
          </div>
          <TrendingUp className="text-green-600" size={40} />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-5 hover:scale-105 transition">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-500">Orders</p>
            <h2 className="text-3xl font-bold">3250</h2>
          </div>
          <ShoppingCart className="text-purple-600" size={40} />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-5 hover:scale-105 transition">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-500">Customers</p>
            <h2 className="text-3xl font-bold">1250</h2>
          </div>
          <Users className="text-orange-600" size={40} />
        </div>
      </div>

    </div>
  );
}