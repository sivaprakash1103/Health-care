import { FaHeart, FaLungs, FaTooth, FaBone } from 'react-icons/fa';

const statusData = [
  { label: "Heart", icon: <FaHeart />, color: "bg-red-500", level: 80 },
  { label: "Lungs", icon: <FaLungs />, color: "bg-orange-400", level: 60 },
  { label: "Teeth", icon: <FaTooth />, color: "bg-green-500", level: 90 },
  { label: "Bone", icon: <FaBone />, color: "bg-yellow-400", level: 45 },
];

export default function BodyStatus() {
  return (
    <div className="w-full bg-white rounded-2xl p-6 shadow-md">
      <h2 className="text-xl font-semibold text-gray-700 mb-6">Body Health Status</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {statusData.map(({ label, icon, color, level }) => (
          <div
            key={label}
            className="flex items-center p-4 rounded-xl border border-gray-100 hover:shadow-md transition"
          >
            <div className={`text-white text-xl w-12 h-12 flex items-center justify-center rounded-full ${color}`}>
              {icon}
            </div>
            <div className="ml-4 w-full">
              <div className="flex justify-between items-center">
                <p className="font-medium text-gray-700">{label}</p>
                <span className="text-sm text-gray-500">{level}%</span>
              </div>
              <div className="w-full h-2 mt-2 bg-gray-200 rounded-full">
                <div
                  className={`h-2 rounded-full ${color}`}
                  style={{ width: `${level}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
