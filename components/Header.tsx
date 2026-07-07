import { BarChart3, Bell, UserCircle2 } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 rounded-2xl shadow-xl p-6 flex justify-between items-center text-white">

      <div className="flex items-center gap-4">

        <div className="bg-white/20 p-3 rounded-xl">
          <BarChart3 size={35} />
        </div>

        <div>
          <h1 className="text-4xl font-bold">
            Sales Dashboard
          </h1>

          <p className="text-blue-100 mt-1">
            Business Analytics Dashboard (2022 - 2024)
          </p>
        </div>

      </div>

      <div className="flex items-center gap-6">

        <Bell
          className="cursor-pointer hover:scale-110 duration-300"
          size={24}
        />

        <div className="flex items-center gap-2">

          <UserCircle2 size={42} />

          <div>

            <h2 className="font-bold">
              Hrithika
            </h2>

            <p className="text-sm text-blue-100">
              Frontend Intern
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}