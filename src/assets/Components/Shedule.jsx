import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

import {
  FaUserMd,
  FaHeartbeat,
  FaTooth,
  FaWalking,
  FaXRay,
  FaSkiingNordic,
  FaEye,
} from 'react-icons/fa';

const appointments = [
  {
    title: 'Dentist',
    doctor: 'Dr. Tamil Selvan',
    time: '09:00 - 11:00',
    color: 'bg-blue-100',
    textColor: 'text-blue-800',
    icon: <FaTooth />,
  },
  {
    title: 'Physiotherapy',
    doctor: 'Dr. Kumar',
    time: '11:00 - 12:00',
    color: 'bg-purple-100',
    textColor: 'text-purple-800',
    icon: <FaWalking />,
  },
  {
    title: 'Radiologist',
    doctor: 'Dr. Varun',
    time: '13:00 - 14:00',
    color: 'bg-pink-100',
    textColor: 'text-pink-800',
    icon: <FaXRay />,
  },
];

const upcoming = [
  {
    title: 'Cardiologist',
    doctor: 'Dr. Prakash',
    time: '11:00 - 12:00',
    color: 'bg-red-100',
    textColor: 'text-red-700',
    icon: <FaHeartbeat />,
  },
  {
    title: 'Dermatologist',
    doctor: 'Dr. Atchaya',
    time: '13:00 - 14:00',
    color: 'bg-green-100',
    textColor: 'text-green-800',
    icon: <FaSkiingNordic />,
  },
  {
    title: 'Ophthalmologist',
    doctor: 'Dr. Gokul',
    time: '13:00 - 14:00',
    color: 'bg-orange-100',
    textColor: 'text-orange-700',
    icon: <FaEye />,
  },
];

export default function Schedule() {
  const [date, setDate] = useState(new Date());

  return (
    <div className="w-full bg-white rounded-2xl p-4 sm:p-6 shadow-md">
      {/* Calendar Section */}
      <div className="bg-gray-100 rounded-2xl p-4 sm:p-6 shadow-md mb-6">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">📅 Calendar</h2>
          <p className="text-sm text-gray-500">{date.toDateString()}</p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-inner bg-gray-50 p-2 sm:p-4 hover:shadow-lg transition duration-300 ease-in-out">
          <Calendar onChange={setDate} value={date} className="calendar-custom w-full" />
        </div>
      </div>

      {/* Today's Schedule */}
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">Today’s Schedule</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {appointments.map((item, index) => (
          <div key={index} className={`${item.color} p-4 rounded-xl shadow-sm`}>
            <div className="flex items-center gap-3">
              <div className={`text-xl ${item.textColor}`}>{item.icon}</div>
              <div>
                <p className={`font-semibold ${item.textColor}`}>{item.title}</p>
                <p className="text-sm text-gray-700">{item.doctor}</p>
                <p className="text-xs text-gray-500">{item.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Events */}
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">Upcoming Events</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {upcoming.map((event, index) => (
          <div key={index} className={`${event.color} p-4 rounded-xl shadow-sm`}>
            <div className="flex items-center gap-3">
              <div className={`text-xl ${event.textColor}`}>{event.icon}</div>
              <div>
                <p className={`font-semibold ${event.textColor}`}>{event.title}</p>
                <p className="text-sm text-gray-700">{event.doctor}</p>
                <p className="text-xs text-gray-500">{event.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
