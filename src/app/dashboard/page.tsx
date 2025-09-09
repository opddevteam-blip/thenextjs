export default function DashboardPage() {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Stats Cards */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-1">
              <h2 className="text-sm font-medium text-gray-500">Total Users</h2>
              <p className="text-2xl font-semibold text-gray-900">1,234</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-1">
              <h2 className="text-sm font-medium text-gray-500">Active Users</h2>
              <p className="text-2xl font-semibold text-gray-900">891</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-1">
              <h2 className="text-sm font-medium text-gray-500">New Users (Today)</h2>
              <p className="text-2xl font-semibold text-gray-900">24</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h2>
        <div className="bg-white shadow rounded-lg">
          <div className="p-6">
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <p className="text-sm font-medium text-gray-900">New user registration</p>
                <p className="text-sm text-gray-500">John Doe signed up</p>
              </div>
              <span className="text-sm text-gray-500">5 minutes ago</span>
            </div>
            <div className="flex items-center justify-between border-b py-4">
              <div>
                <p className="text-sm font-medium text-gray-900">Profile update</p>
                <p className="text-sm text-gray-500">Jane Smith updated their profile</p>
              </div>
              <span className="text-sm text-gray-500">1 hour ago</span>
            </div>
            <div className="flex items-center justify-between pt-4">
              <div>
                <p className="text-sm font-medium text-gray-900">Settings changed</p>
                <p className="text-sm text-gray-500">System settings were updated</p>
              </div>
              <span className="text-sm text-gray-500">2 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
