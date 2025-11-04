import React from "react";
import { useAuth } from "../hooks/useAuth";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

// Dummy data for demonstration
const dummyHistory = [
  { timestamp: new Date("2025-10-01").getTime(), wordCount: 150 },
  { timestamp: new Date("2025-10-01").getTime(), wordCount: 200 },
  { timestamp: new Date("2025-10-02").getTime(), wordCount: 120 },
  { timestamp: new Date("2025-10-03").getTime(), wordCount: 300 },
  { timestamp: new Date("2025-10-03").getTime(), wordCount: 180 },
  { timestamp: new Date("2025-10-03").getTime(), wordCount: 220 },
  { timestamp: new Date("2025-10-05").getTime(), wordCount: 100 },
  { timestamp: new Date("2025-10-06").getTime(), wordCount: 250 },
  { timestamp: new Date("2025-10-07").getTime(), wordCount: 190 },
];

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  // const { history } = useHistory(); // Using dummy data for now

  // Process data for charts using dummy data
  const usageData = dummyHistory.map((item) => ({
    date: new Date(item.timestamp).toLocaleDateString(),
    queries: 1,
  }));

  const queriesByDay = usageData.reduce((acc, item) => {
    acc[item.date] = (acc[item.date] || 0) + 1;
    return acc;
  }, {} as { [key: string]: number });

  const chartData = Object.keys(queriesByDay).map((date) => ({
    date,
    queries: queriesByDay[date],
  }));

  const totalQueries = dummyHistory.length;
  const averageWordCount =
    dummyHistory.reduce((acc, item) => acc + item.wordCount, 0) /
      totalQueries || 0;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Welcome, {user?.name}!
      </h1>
      <p className="text-gray-600 mb-8">
        Here's a summary of your activity and progress.
      </p>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-gray-700">Total Queries</h2>
          <p className="text-3xl font-bold text-blue-600">{totalQueries}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-gray-700">
            Avg. Word Count
          </h2>
          <p className="text-3xl font-bold text-green-600">
            {averageWordCount.toFixed(0)}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-gray-700">Active Days</h2>
          <p className="text-3xl font-bold text-purple-600">
            {chartData.length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-gray-700">Joined</h2>
          <p className="text-3xl font-bold text-yellow-600">
            {user?.joinDate
              ? new Date(user.joinDate).toLocaleDateString()
              : "N/A"}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Usage Trends</h2>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="queries"
              stroke="#8884d8"
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-6 mt-8 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Queries per Day</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="queries" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
