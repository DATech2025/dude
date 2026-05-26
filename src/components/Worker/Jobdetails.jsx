export default function JobDetails() {
  return (
    <div className="p-5">
      <h1 className="text-xl font-semibold mb-4">Job Details</h1>

      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-semibold">Plumbing Work</h2>
        <p>User: Arun</p>
        <p>Address: Chennai</p>

        <div className="mt-4 flex gap-3">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Start
          </button>

          <button className="bg-green-500 text-white px-4 py-2 rounded">
            Complete
          </button>
        </div>
      </div>
    </div>
  );
}