export default function AdminCourses() {
  const courses = [
    { id: 1, title: "Computer Science", code: "CS101" },
    { id: 2, title: "Business Administration", code: "BA201" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Manage Courses</h1>
      <div className="bg-white rounded shadow p-4">
        <table className="w-full">
          <thead>
            <tr>
              <th className="py-2 text-left">Code</th>
              <th className="py-2 text-left">Title</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="py-2">{c.code}</td>
                <td className="py-2">{c.title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
