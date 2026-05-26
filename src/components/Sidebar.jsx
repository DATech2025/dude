import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5">
      <h1 className="text-xl font-bold mb-6">Admin</h1>

      <ul className="space-y-4">
        <li><Link to="/admin">Dashboard</Link></li>
        <li><Link to="/admin/workers">Workers</Link></li>
        <li><Link to="/admin/approvals">Approvals</Link></li>
      </ul>
    </div>
  );
}