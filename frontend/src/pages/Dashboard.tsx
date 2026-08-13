import { useAuth } from '../hooks/useAuth';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {user?.name}!</p>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-card">
          <h2>Profile Summary</h2>
          <p>Your DevPulse dashboard is loading...</p>
          <p className="placeholder">Profile information will be displayed here</p>
        </div>

        <div className="dashboard-card">
          <h2>GitHub Activity</h2>
          <p>GitHub repositories will be displayed here</p>
          <p className="placeholder">Stay tuned for your recent repositories</p>
        </div>

        <div className="dashboard-card">
          <h2>Skills</h2>
          <p>Your skills and expertise will appear here</p>
          <p className="placeholder">Manage your skills from your profile</p>
        </div>

        <div className="dashboard-card">
          <h2>Learning Progress</h2>
          <p>Track your development journey</p>
          <p className="placeholder">Statistics and insights coming soon</p>
        </div>
      </div>
    </div>
  );
};
