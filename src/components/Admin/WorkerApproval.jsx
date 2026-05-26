export default function WorkerApproval() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Pending Approvals</h1>

      <div className="grid md:grid-cols-2 gap-6">
        
        <div className="bg-white shadow rounded-2xl p-5">
          <h2 className="text-lg font-semibold">Kumar</h2>
          <p className="text-gray-500">Service: Carpenter</p>

          <div className="mt-4 flex gap-3">
            <button className="bg-green-500 text-white px-4 py-2 rounded">
              Approve
            </button>
            <button className="bg-red-500 text-white px-4 py-2 rounded">
              Reject
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}