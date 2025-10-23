export default function Timetable() {
  const timetable = [
    { day: "Monday", course: "Web Development", time: "9:00 AM - 11:00 AM" },
    { day: "Tuesday", course: "Database Systems", time: "11:30 AM - 1:30 PM" },
    { day: "Wednesday", course: "AI Fundamentals", time: "10:00 AM - 12:00 PM" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Timetable</h1>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-3">Day</th>
              <th className="p-3">Course</th>
              <th className="p-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((t, i) => (
              <tr key={i} className="border-b hover:bg-gray-100">
                <td className="p-3">{t.day}</td>
                <td className="p-3">{t.course}</td>
                <td className="p-3">{t.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
