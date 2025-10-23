export default function Grades() {
  const grades = [
    { id: 1, course: "Web Development", grade: "A" },
    { id: 2, course: "Database Systems", grade: "B+" },
    { id: 3, course: "AI Fundamentals", grade: "A-" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Grades</h1>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Course</th>
              <th className="p-3">Grade</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g) => (
              <tr key={g.id} className="border-b hover:bg-gray-100">
                <td className="p-3">{g.id}</td>
                <td className="p-3">{g.course}</td>
                <td className="p-3 font-bold text-green-600">{g.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
