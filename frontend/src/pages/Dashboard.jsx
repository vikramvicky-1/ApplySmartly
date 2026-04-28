import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Navigate } from 'react-router-dom';
import { Briefcase, Calendar, Award, BarChart3 } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import StatsCard from '../components/StatsCard';
import useAuthStore from '../store/auth.store';
import useResumeStore from '../store/useResumeStore';

const Skeleton = ({ className }) => (
  <div className={`bg-surface animate-pulse rounded ${className}`}></div>
);

const DashboardSkeleton = () => (
  <div className="space-y-8">
    {/* Stats Cards Skeleton */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="bg-card p-6 rounded-xl border border-border h-32 flex flex-col justify-between relative overflow-hidden">
          <div className="flex justify-between items-start">
            <Skeleton className="w-24 h-4" />
            <Skeleton className="w-8 h-8 rounded-lg" />
          </div>
          <Skeleton className="w-16 h-8" />
        </div>
      ))}
    </div>

    {/* Chart Skeleton */}
    <div className="bg-card p-6 rounded-xl border border-border h-80 flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <Skeleton className="w-48 h-6" />
          <Skeleton className="w-64 h-4" />
        </div>
        <Skeleton className="w-32 h-8" />
      </div>
      <Skeleton className="flex-1 w-full" />
    </div>

    {/* Table Skeleton */}
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="p-6 border-b border-border flex justify-between items-center">
        <Skeleton className="w-40 h-6" />
        <Skeleton className="w-16 h-4" />
      </div>
      <div className="p-6 space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex justify-between items-center py-2">
            <div className="flex items-center gap-3">
              <Skeleton className="w-8 h-8" />
              <Skeleton className="w-32 h-4" />
            </div>
            <Skeleton className="w-40 h-4" />
            <Skeleton className="w-24 h-6 rounded-full" />
            <Skeleton className="w-20 h-4" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const RecentApplicationsTable = () => {
  const applications = [
    { company: 'Atlassian', role: 'Senior Product Designer', status: 'Interviewing', date: 'Oct 28, 2023', initial: 'A' },
    { company: 'Stripe', role: 'Software Engineer (L4)', status: 'Offer Received', date: 'Oct 25, 2023', initial: 'S' },
    { company: 'Figma', role: 'Design Systems Engineer', status: 'Applied', date: 'Oct 22, 2023', initial: 'F' },
    { company: 'Notion', role: 'Front-end Developer', status: 'Rejected', date: 'Oct 18, 2023', initial: 'N' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Interviewing': return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'Offer Received': return 'bg-success/10 text-success border-success/20';
      case 'Applied': return 'bg-text-muted/10 text-text-secondary border-text-muted/20';
      case 'Rejected': return 'bg-danger/10 text-danger border-danger/20';
      default: return 'bg-text-muted/10 text-text-secondary border-text-muted/20';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden shadow-subtle animate-fadeIn">
      <div className="p-6 border-b border-border flex items-center justify-between">
        <h3 className="text-lg font-bold text-text-primary">Recent Applications</h3>
        <button className="text-primary hover:text-primary-hover text-sm font-semibold transition-colors">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-surface text-text-muted text-xs font-semibold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 border-b border-border">Company</th>
              <th className="px-6 py-4 border-b border-border">Role</th>
              <th className="px-6 py-4 border-b border-border">Status</th>
              <th className="px-6 py-4 border-b border-border text-right">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {applications.map((app, i) => (
              <tr key={i} className="hover:bg-surface/50 transition-all cursor-pointer group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-surface flex items-center justify-center text-text-muted font-bold text-xs group-hover:text-text-primary transition-colors">
                      {app.initial}
                    </div>
                    <span className="font-medium text-text-primary group-hover:text-primary transition-colors">{app.company}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-text-secondary">{app.role}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusStyle(app.status)}`}>
                    {app.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-text-muted text-sm">{app.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Reduce loading time
    return () => clearTimeout(timer);
  }, [user]);

  return (
    <DashboardLayout>
      {user && (!user.resumes || user.resumes.length === 0) ? (
        <Navigate to="/upload-resume" />
      ) : isLoading ? (
        <DashboardSkeleton />
      ) : (
        <div className="animate-fadeIn space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard title="Applications Sent" value="128" trend="up" trendValue="12%" icon={Briefcase} />
            <StatsCard title="Interviews" value="12" trend="up" trendValue="5%" icon={Calendar} />
            <StatsCard title="Offers" value="3" trend="neutral" trendValue="0%" icon={Award} />
            <StatsCard title="Response Rate" value="24%" trend="up" trendValue="2%" icon={BarChart3} />
          </div>

          <div className="bg-surface p-8 rounded-3xl border border-border/50 shadow-card">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="text-xl font-black text-text-primary font-display tracking-tight">Applications Over Time</h3>
                <p className="text-sm text-text-secondary mt-1">Growth analysis for the current month</p>
              </div>
              <div className="flex bg-background p-1 rounded-xl border border-border">
                <button className="bg-surface text-primary text-xs font-black px-4 py-2 rounded-lg shadow-subtle border border-border/50 transition-all">Monthly</button>
                <button className="text-text-muted text-xs font-bold px-4 py-2 rounded-lg hover:text-text-primary transition-colors">Daily</button>
              </div>
            </div>
            
            <div className="h-72 w-full relative group">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 800 200">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4549D5" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#4549D5" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.path 
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  d="M0,160 L50,140 L100,150 L150,100 L200,120 L250,90 L300,70 L350,110 L400,130 L450,100 L500,60 L550,80 L600,40 L650,50 L700,90 L750,70 L800,85" 
                  fill="none" 
                  stroke="#4549D5" 
                  strokeWidth="4" 
                  strokeLinecap="round"
                  strokeLinejoin="round" 
                />
                <motion.path 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  d="M0,160 L50,140 L100,150 L150,100 L200,120 L250,90 L300,70 L350,110 L400,130 L450,100 L500,60 L550,80 L600,40 L650,50 L700,90 L750,70 L800,85 L800,200 L0,200 Z" 
                  fill="url(#chartGradient)" 
                />
              </svg>
              <div className="flex justify-between mt-4 px-2">
                <span className="text-xs text-text-muted font-medium">Oct 01</span>
                <span className="text-xs text-text-muted font-medium">Oct 07</span>
                <span className="text-xs text-text-muted font-medium">Oct 14</span>
                <span className="text-xs text-text-muted font-medium">Oct 21</span>
                <span className="text-xs text-text-muted font-medium">Oct 30</span>
              </div>
            </div>
          </div>

          <RecentApplicationsTable />
        </div>
      )}
    </DashboardLayout>
  );
};

export default Dashboard;
