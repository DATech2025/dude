import { Users, Briefcase, ClipboardList } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white shadow rounded-2xl p-5 flex items-center gap-4">
          <Users className="text-blue-500" />
          <div>
            <p className="text-gray-500">Total Users</p>
            <h2 className="text-xl font-bold">120</h2>
          </div>
        </div>

        <div className="bg-white shadow rounded-2xl p-5 flex items-center gap-4">
          <Briefcase className="text-green-500" />
          <div>
            <p className="text-gray-500">Workers</p>
            <h2 className="text-xl font-bold">45</h2>
          </div>
        </div>

        <div className="bg-white shadow rounded-2xl p-5 flex items-center gap-4">
          <ClipboardList className="text-orange-500" />
          <div>
            <p className="text-gray-500">Bookings</p>
            <h2 className="text-xl font-bold">230</h2>
          </div>
        </div>

      </div>

      {/* Recent Bookings */}
      <div className="mt-8 bg-white shadow rounded-2xl p-5">
        <h2 className="text-lg font-semibold mb-4">Recent Bookings</h2>
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-500 border-b">
              <th>User</th>
              <th>Service</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td>Arun</td>
              <td>Plumbing</td>
              <td className="text-yellow-500">Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}