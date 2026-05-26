export default function WorkersList() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Workers</h1>

      <div className="bg-white shadow rounded-2xl p-5">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-500">
              <th>Name</th>
              <th>Service</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td>Ravi</td>
              <td>Electrician</td>
              <td className="text-green-500">Active</td>
              <td className="space-x-2">
                <button className="bg-blue-500 text-white px-3 py-1 rounded">
                  View
                </button>
                <button className="bg-red-500 text-white px-3 py-1 rounded">
                  Block
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}