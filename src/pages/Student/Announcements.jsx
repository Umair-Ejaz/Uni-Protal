export default function Announcements() {
  const announcements = [
    { id: 1, title: "Midterm Exams Schedule", date: "2025-10-20" },
    { id: 2, title: "New Course Enrollment Open", date: "2025-10-15" },
    { id: 3, title: "AI Workshop Registration", date: "2025-10-10" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Announcements</h1>
      <div className="space-y-4">
        {announcements.map((a) => (
          <div key={a.id} className="bg-white shadow p-5 rounded-lg border-l-4 border-blue-700">
            <h2 className="text-xl font-semibold">{a.title}</h2>
            <p className="text-gray-500 text-sm">Date: {a.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
