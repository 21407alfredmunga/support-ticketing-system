import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { 
  Ticket, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp, 
  Users,
  MessageSquare,
  Activity
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Total Open Tickets',
      value: '78',
      change: '+5%',
      changeType: 'increase',
      icon: Ticket,
      color: 'blue',
      description: 'Active tickets requiring attention'
    },
    {
      title: 'Pending Response',
      value: '12',
      change: '-2%',
      changeType: 'decrease',
      icon: Clock,
      color: 'orange',
      description: 'Awaiting customer reply'
    },
    {
      title: 'Resolved Today',
      value: '25',
      change: '+10%',
      changeType: 'increase',
      icon: CheckCircle,
      color: 'green',
      description: 'Successfully closed tickets'
    },
    {
      title: 'High Priority',
      value: '8',
      change: '+3',
      changeType: 'increase',
      icon: AlertCircle,
      color: 'red',
      description: 'Urgent issues to address'
    }
  ];

  const recentActivity = [
    { id: 1, action: 'New ticket created', ticket: '#TKT-12350', time: '5 minutes ago', type: 'new' },
    { id: 2, action: 'Ticket resolved', ticket: '#TKT-12347', time: '15 minutes ago', type: 'resolved' },
    { id: 3, action: 'Comment added', ticket: '#TKT-12345', time: '30 minutes ago', type: 'comment' },
    { id: 4, action: 'Priority updated', ticket: '#TKT-12348', time: '1 hour ago', type: 'update' },
    { id: 5, action: 'Ticket assigned', ticket: '#TKT-12346', time: '2 hours ago', type: 'assigned' }
  ];

  const teamPerformance = [
    { name: 'Alex Johnson', tickets: 45, resolved: 42, avatar: 'AJ' },
    { name: 'Maria Garcia', tickets: 38, resolved: 35, avatar: 'MG' },
    { name: 'Support Bot', tickets: 52, resolved: 50, avatar: 'SB' }
  ];

  const getStatColor = (color) => {
    const colors = {
      blue: 'from-blue-600 to-blue-700',
      orange: 'from-orange-600 to-orange-700',
      green: 'from-green-600 to-green-700',
      red: 'from-red-600 to-red-700'
    };
    return colors[color] || colors.blue;
  };

  const getActivityIcon = (type) => {
    switch(type) {
      case 'new': return 'bg-blue-500';
      case 'resolved': return 'bg-green-500';
      case 'comment': return 'bg-purple-500';
      case 'update': return 'bg-yellow-500';
      case 'assigned': return 'bg-indigo-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-slate-900">
      <Sidebar />
      <div className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Welcome back! Here's what's happening with your support tickets.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 hover:border-gray-300 dark:hover:border-slate-600 transition-all cursor-pointer transform hover:scale-105 shadow-sm dark:shadow-none"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${getStatColor(stat.color)}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-sm font-semibold ${stat.changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-1">{stat.title}</h3>
                <p className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stat.value}</p>
                <p className="text-gray-500 dark:text-gray-500 text-xs">{stat.description}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                Recent Activity
              </h2>
              <button 
                onClick={() => navigate('/tickets')}
                className="text-blue-600 dark:text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 text-sm font-medium"
              >
                View All →
              </button>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-4 pb-4 border-b border-gray-200 dark:border-slate-700 last:border-0 last:pb-0">
                  <div className={`w-2 h-2 rounded-full mt-2 ${getActivityIcon(activity.type)}`}></div>
                  <div className="flex-1">
                    <p className="text-slate-900 dark:text-white text-sm">{activity.action}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-blue-600 dark:text-blue-500 text-sm font-mono">{activity.ticket}</span>
                      <span className="text-gray-400 dark:text-gray-500 text-xs">•</span>
                      <span className="text-gray-600 dark:text-gray-400 text-xs">{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team Performance */}
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Team Performance
            </h2>
            <div className="space-y-4">
              {teamPerformance.map((member, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                    {member.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-900 dark:text-white text-sm font-medium">{member.name}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-gray-600 dark:text-gray-400 text-xs">{member.tickets} tickets</span>
                      <span className="text-gray-400 dark:text-gray-600">•</span>
                      <span className="text-green-500 text-xs">{member.resolved} resolved</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-slate-900 dark:text-white text-sm font-bold">
                      {Math.round((member.resolved / member.tickets) * 100)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Average Resolution Rate</span>
                <span className="text-green-500 font-bold">94%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <button
            onClick={() => navigate('/create-ticket')}
            className="bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl p-6 text-left transition-all transform hover:scale-105"
          >
            <Ticket className="w-8 h-8 mb-3" />
            <h3 className="text-lg font-bold mb-1">Create New Ticket</h3>
            <p className="text-blue-100 text-sm">Start a new support request</p>
          </button>

          <button
            onClick={() => navigate('/tickets')}
            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-blue-600 text-slate-900 dark:text-white rounded-xl p-6 text-left transition-all transform hover:scale-105 shadow-sm dark:shadow-none"
          >
            <MessageSquare className="w-8 h-8 mb-3 text-blue-500" />
            <h3 className="text-lg font-bold mb-1">View All Tickets</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Browse and manage tickets</p>
          </button>

          <button
            onClick={() => navigate('/reports')}
            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-blue-600 text-slate-900 dark:text-white rounded-xl p-6 text-left transition-all transform hover:scale-105 shadow-sm dark:shadow-none"
          >
            <TrendingUp className="w-8 h-8 mb-3 text-green-500" />
            <h3 className="text-lg font-bold mb-1">View Reports</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Analyze performance metrics</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
