export default function Profile() {
  const student = {
    name: "Umair Malik",
    email: "umair@example.com",
    program: "BS Computer Science",
    year: "3rd Year",
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>
      <div className="bg-white p-6 rounded-lg shadow w-full max-w-lg">
        <div className="space-y-4">
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Program:</strong> {student.program}</p>
          <p><strong>Year:</strong> {student.year}</p>
        </div>
        <button className="mt-6 bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800">
          Edit Profile
        </button>
      </div>
    </div>
  );
}
