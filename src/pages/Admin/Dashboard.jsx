export default function AdminDashboard() {
  // demo stats
  const stats = [
    { id: 1, label: "Students", value: 1243 },
    { id: 2, label: "Courses", value: 128 },
    { id: 3, label: "Applications", value: 342 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {stats.map((s) => (
          <div key={s.id} className="bg-white p-6 rounded shadow">
            <div className="text-sm text-gray-500">{s.label}</div>
            <div className="text-2xl font-bold mt-2">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded shadow p-6">
        <h2 className="font-semibold mb-2">Recent Applications</h2>
        <ul className="text-sm text-gray-700">
          <li className="py-2 border-t">Alice Johnson — Computer Science</li>
          <li className="py-2 border-t">Mohammed Ali — Business</li>
        </ul>
      </div>
    </div>
  );
}
