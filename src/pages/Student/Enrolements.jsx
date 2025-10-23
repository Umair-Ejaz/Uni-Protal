export default function Enrollments() {
  const enrollments = [
    { id: 1, course: "Web Development", instructor: "Dr. Ali", status: "Active" },
    { id: 2, course: "Database Systems", instructor: "Prof. Sara", status: "Completed" },
    { id: 3, course: "AI Fundamentals", instructor: "Dr. Ahmed", status: "Active" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Enrollments</h1>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-blue-700 text-white">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Course</th>
              <th className="p-3">Instructor</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {enrollments.map((e) => (
              <tr key={e.id} className="border-b hover:bg-gray-100">
                <td className="p-3">{e.id}</td>
                <td className="p-3">{e.course}</td>
                <td className="p-3">{e.instructor}</td>
                <td className={`p-3 font-semibold ${e.status === "Active" ? "text-green-600" : "text-gray-500"}`}>
                  {e.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
