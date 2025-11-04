import React from "react";
import { useAuth } from "../hooks/useAuth";
import {
  CircularProgressbar,
  buildStyles,
  CircularProgressbarWithChildren,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const Work: React.FC = () => {
  const { user } = useAuth();

  // Dummy data for progress
  const progress = 66; // percentage
  const tasksCompleted = 10;
  const tasksTotal = 15;
  const hoursLogged = 40;
  const hoursGoal = 60;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        My Work Progress
      </h1>
      {user ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* User Info Card */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">User Information</h2>
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Role:</strong> {user.role || "N/A"}
            </p>
            <p>
              <strong>Join Date:</strong> {user.joinDate || "N/A"}
            </p>
          </div>

          {/* Progress Overview */}
          <div className="bg-white p-6 rounded-lg shadow-md col-span-1 lg:col-span-2">
            <h2 className="text-xl font-bold mb-4">Progress Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center">
                <div style={{ width: 120, height: 120 }}>
                  <CircularProgressbarWithChildren
                    value={progress}
                    styles={buildStyles({
                      pathColor: "#4A90E2",
                      trailColor: "#E0E0E0",
                    })}
                  >
                    <div className="text-2xl font-bold">{`${progress}%`}</div>
                    <div className="text-sm text-gray-500">Overall</div>
                  </CircularProgressbarWithChildren>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div style={{ width: 120, height: 120 }}>
                  <CircularProgressbar
                    value={(tasksCompleted / tasksTotal) * 100}
                    text={`${tasksCompleted}/${tasksTotal}`}
                    styles={buildStyles({
                      pathColor: "#50E3C2",
                      trailColor: "#E0E0E0",
                      textColor: "#333",
                    })}
                  />
                </div>
                <p className="mt-2 text-center font-semibold">
                  Tasks Completed
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div style={{ width: 120, height: 120 }}>
                  <CircularProgressbar
                    value={(hoursLogged / hoursGoal) * 100}
                    text={`${hoursLogged}h`}
                    styles={buildStyles({
                      pathColor: "#F5A623",
                      trailColor: "#E0E0E0",
                      textColor: "#333",
                    })}
                  />
                </div>
                <p className="mt-2 text-center font-semibold">Hours Logged</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p>Loading user data...</p>
      )}
    </div>
  );
};

export default Work;
