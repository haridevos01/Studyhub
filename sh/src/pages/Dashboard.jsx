export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      
      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
        Dashboard
      </h1>

      {/* Grid Layout */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* Quick Actions */}
        <div className="p-5 bg-white dark:bg-gray-900 rounded-xl shadow">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
            Quick Actions
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Create notes, tasks or jump to your courses.
          </p>
        </div>

        {/* Recent Notes */}
        <div className="p-5 bg-white dark:bg-gray-900 rounded-xl shadow">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
            Recent Notes
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            No recent notes yet.
          </p>
        </div>

        {/* Progress */}
        <div className="p-5 bg-white dark:bg-gray-900 rounded-xl shadow">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
            Progress
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            You haven't started any course.
          </p>
        </div>

      </div>
    </div>
  );
}
