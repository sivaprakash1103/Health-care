import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { day: 'Mon', value: 3 },
  { day: 'Tue', value: 5 },
  { day: 'Wed', value: 4 },
  { day: 'Thu', value: 6 },
  { day: 'Fri', value: 7 },
  { day: 'Sat', value: 4 },
  { day: 'Sun', value: 5 },
];

export default function ActivityGraph() {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl mt-4 shadow-md w-full max-w-full">
      <h2 className="text-base sm:text-lg font-semibold mb-3 text-gray-800">Activity</h2>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#3b82f6" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}