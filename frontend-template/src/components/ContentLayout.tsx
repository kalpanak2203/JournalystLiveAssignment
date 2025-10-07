import { Bell, Calendar, Moon } from "lucide-react";

const ContentLayout = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const heights = [120, 80, 60, 130, 110, 140, 100]; 
  const baseLine = 100;
  return (
    <main className="p-12 w-full text-white">
      <section className="flex justify-between items-center w-full">
        <div>
          <h1 className="text-4xl font-bold font-montserrat mb-4">Dashboard</h1>
          <p>Good Morning, Alex</p>
        </div>

        <div className="flex items-center gap-4">
          <Bell className="w-6 h-6 cursor-pointer" />
          <Calendar className="w-6 h-6 cursor-pointer" />
          <Moon className="w-6 h-6 cursor-pointer" />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-[#1a1d29] p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <span className="text-green-400 text-sm font-medium">Today's Net P&L</span>
            <span className="text-green-400 text-sm font-medium">+8.45%</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">$8450.0</h3>
          <p className="text-gray-400 text-sm">Total increment in profit</p>
        </div>

        <div className="bg-[#1a1d29] p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <span className="text-green-400 text-sm font-medium">Win Rate</span>
            <span className="text-green-400 text-sm font-medium">65%</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">+12%</h3>
          <p className="text-gray-400 text-sm">From Last Session</p>
        </div>

        <div className="bg-[#1a1d29] p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <span className="text-green-400 text-sm font-medium">Profit Factor</span>
            <span className="text-red-400 text-sm font-medium">1.8</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">0.2 ^</h3>
          <p className="text-gray-400 text-sm">from last session</p>
        </div>

        <div className="bg-[#1a1d29] p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <span className="text-green-400 text-sm font-medium">Risk Reward</span>
            <span className="text-red-400 text-sm font-medium">2.5</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">0.5 ^</h3>
          <p className="text-gray-400 text-sm">Growth last week</p>
        </div>

        <div className="bg-[#1a1d29] p-6 rounded-xl border border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <span className="text-green-400 text-sm font-medium">Avg Win/Loss</span>
            <span className="text-red-400 text-sm font-medium">2.1</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-1">0.4</h3>
          <p className="text-gray-400 text-sm">from last session</p>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#1a1d29] p-6 rounded-xl border border-gray-800">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-white">Daily Net P&L</h3>
            <select className="bg-[#0f1419] text-white border border-gray-700 rounded-lg px-3 py-1 text-sm">
              <option>Day</option>
            </select>
          </div>

          <div className="relative h-72 flex items-end justify-between gap-2 border-l border-b border-gray-700 pl-8 pb-6">
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-gray-400 text-sm -translate-x-8">
              {[160, 140, 120, 100, 80, 0].map((val) => (
                <span key={val}>{val}k</span>
              ))}
            </div>

            {heights.map((height, i) => {
              const isNegative = i === 1 || i === 2; 
              const barHeight = isNegative ? baseLine - height : height - baseLine;

              return (
                <div
                  key={i}
                  className={`flex-1 rounded-t ${
                    isNegative ? "bg-red-500" : "bg-blue-500"
                  }`}
                  style={{
                    height: `${Math.abs(barHeight)}%`,
                    alignSelf: isNegative ? "flex-end" : "flex-start",
                    marginTop: isNegative ? "auto" : "0",
                  }}
                ></div>
              );
            })}

            <div className="absolute bottom-0 left-6 right-0 flex justify-between text-gray-400 text-sm translate-y-6">
              {days.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>

            <div className="absolute left-0 right-0 border-t border-gray-600" style={{ bottom: "50%" }}></div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContentLayout;
