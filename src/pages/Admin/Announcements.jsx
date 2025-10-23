export default function Announcements() {
  const announcements = [
    { id: 1, title: "Term break announced", date: "2025-12-01" },
    { id: 2, title: "New scholarship program", date: "2025-10-10" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Announcements</h1>

      <div className="bg-white rounded shadow p-4">
        <ul>
          {announcements.map((a) => (
            <li key={a.id} className="py-3 border-t">
              <div className="font-medium">{a.title}</div>
              <div className="text-sm text-gray-500">{a.date}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
