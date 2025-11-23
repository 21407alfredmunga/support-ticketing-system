import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { 
  TrendingUp, 
  TrendingDown,
  Clock, 
  CheckCircle, 
  AlertCircle,
  Users,
  BarChart3,
  PieChart,
  Calendar,
  Download,
  Filter
} from 'lucide-react';

const Reports = () => {
  const [timeRange, setTimeRange] = useState('7days');

  const overviewStats = [
    {
      title: 'Total Tickets',
      value: '1,247',
      change: '+12.5%',
      trend: 'up',
      icon: BarChart3,
      color: 'blue'
    },
    {
      title: 'Avg. Response Time',
      value: '2.4h',
      change: '-18%',
      trend: 'down',
      icon: Clock,
      color: 'green'
    },
    {
      title: 'Resolution Rate',
      value: '94.2%',
      change: '+5.3%',
      trend: 'up',
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'Customer Satisfaction',
      value: '4.8/5',
      change: '+0.3',
      trend: 'up',
      icon: Users,
      color: 'purple'
    }
  ];

  const ticketsByStatus = [
    { status: 'Open', count: 78, percentage: 35, color: 'bg-blue-500' },
    { status: 'Pending', count: 45, percentage: 20, color: 'bg-orange-500' },
    { status: 'Resolved', count: 89, percentage: 40, color: 'bg-green-500' },
    { status: 'Closed', count: 11, percentage: 5, color: 'bg-gray-500' }
  ];

  const ticketsByPriority = [
    { priority: 'Critical', count: 8, percentage: 4, color: 'bg-red-600' },
    { priority: 'High', count: 32, percentage: 15, color: 'bg-red-500' },
    { priority: 'Medium', count: 98, percentage: 45, color: 'bg-yellow-500' },
    { priority: 'Low', count: 79, percentage: 36, color: 'bg-green-500' }
  ];

  const categoryBreakdown = [
    { category: 'Technical Issues', count: 456, percentage: 37 },
    { category: 'Billing Inquiries', count: 312, percentage: 25 },
    { category: 'Feature Requests', count: 234, percentage: 19 },
    { category: 'Account Issues', count: 156, percentage: 13 },
    { category: 'Other', count: 89, percentage: 6 }
  ];

  const weeklyTrends = [
    { day: 'Mon', tickets: 45, resolved: 38 },
    { day: 'Tue', tickets: 52, resolved: 45 },
    { day: 'Wed', tickets: 48, resolved: 42 },
    { day: 'Thu', tickets: 61, resolved: 55 },
    { day: 'Fri', tickets: 58, resolved: 50 },
    { day: 'Sat', tickets: 32, resolved: 28 },
    { day: 'Sun', tickets: 28, resolved: 25 }
  ];

  const topAgents = [
    { name: 'Alex Johnson', resolved: 156, rating: 4.9, responseTime: '1.2h' },
    { name: 'Maria Garcia', resolved: 142, rating: 4.8, responseTime: '1.5h' },
    { name: 'David Chen', resolved: 138, rating: 4.7, responseTime: '1.8h' },
    { name: 'Sarah Williams', resolved: 125, rating: 4.8, responseTime: '1.4h' },
    { name: 'Support Bot', resolved: 289, rating: 4.6, responseTime: '0.5h' }
  ];

  const getMaxValue = () => {
    return Math.max(...weeklyTrends.map(t => Math.max(t.tickets, t.resolved)));
  };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-slate-900">
      <Sidebar />
      <div className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Reports & Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400">Comprehensive insights into your support operations</p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-4 py-2 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="24hours">Last 24 Hours</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="year">This Year</option>
            </select>
            <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {overviewStats.map((stat, index) => {
            const Icon = stat.icon;
            const isPositive = stat.trend === 'up' && !stat.title.includes('Time');
            const TrendIcon = isPositive ? TrendingUp : TrendingDown;
            
            return (
              <div key={index} className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${stat.color === 'blue' ? 'bg-blue-600' : stat.color === 'green' ? 'bg-green-600' : stat.color === 'purple' ? 'bg-purple-600' : 'bg-gray-600'}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className={`flex items-center space-x-1 text-sm ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                    <TrendIcon className="w-4 h-4" />
                    <span>{stat.change}</span>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Weekly Trends Chart */}
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Weekly Ticket Trends
              </h2>
            </div>
            <div className="space-y-4">
              {weeklyTrends.map((trend, index) => {
                const maxValue = getMaxValue();
                return (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-600 dark:text-gray-400 text-sm w-12">{trend.day}</span>
                      <div className="flex-1 mx-4">
                        <div className="flex space-x-1 h-8">
                          <div 
                            className="bg-blue-600 rounded transition-all"
                            style={{ width: `${(trend.tickets / maxValue) * 100}%` }}
                            title={`${trend.tickets} tickets`}
                          ></div>
                        </div>
                        <div className="flex space-x-1 h-8 mt-1">
                          <div 
                            className="bg-green-600 rounded transition-all"
                            style={{ width: `${(trend.resolved / maxValue) * 100}%` }}
                            title={`${trend.resolved} resolved`}
                          ></div>
                        </div>
                      </div>
                      <div className="text-right w-16">
                        <p className="text-blue-400 text-sm">{trend.tickets}</p>
                        <p className="text-green-400 text-sm">{trend.resolved}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-gray-200 dark:border-slate-700">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-600 rounded"></div>
                <span className="text-gray-600 dark:text-gray-400 text-sm">Created</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-600 rounded"></div>
                <span className="text-gray-600 dark:text-gray-400 text-sm">Resolved</span>
              </div>
            </div>
          </div>

          {/* Tickets by Status */}
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
              <PieChart className="w-5 h-5 mr-2" />
              Tickets by Status
            </h2>
            <div className="space-y-4">
              {ticketsByStatus.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700 dark:text-gray-300">{item.status}</span>
                    <span className="text-slate-900 dark:text-white font-semibold">{item.count}</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                    <div 
                      className={`${item.color} h-full rounded-full transition-all duration-500`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-gray-500 text-xs mt-1">{item.percentage}% of total</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Tickets by Priority */}
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
              <AlertCircle className="w-5 h-5 mr-2" />
              Priority Distribution
            </h2>
            <div className="space-y-4">
              {ticketsByPriority.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1">
                    <div className={`w-4 h-4 ${item.color} rounded`}></div>
                    <span className="text-gray-700 dark:text-gray-300">{item.priority}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-slate-900 dark:text-white font-semibold">{item.count}</span>
                    <span className="text-gray-500 text-sm w-12 text-right">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400 text-sm">Total Tickets</span>
                <span className="text-slate-900 dark:text-white font-bold">{ticketsByPriority.reduce((sum, item) => sum + item.count, 0)}</span>
              </div>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Category Breakdown
            </h2>
            <div className="space-y-3">
              {categoryBreakdown.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2">
                  <span className="text-gray-700 dark:text-gray-300 text-sm">{item.category}</span>
                  <div className="flex items-center space-x-3">
                    <div className="w-32 bg-gray-100 dark:bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-full rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-slate-900 dark:text-white font-semibold w-12 text-right">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Performing Agents */}
        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Top Performing Agents
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-slate-700">
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium text-sm">Rank</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium text-sm">Agent Name</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium text-sm">Tickets Resolved</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium text-sm">Avg. Response Time</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium text-sm">Rating</th>
                  <th className="text-left py-3 px-4 text-gray-600 dark:text-gray-400 font-medium text-sm">Performance</th>
                </tr>
              </thead>
              <tbody>
                {topAgents.map((agent, index) => (
                  <tr key={index} className="border-b border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-750">
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm ${
                        index === 0 ? 'bg-yellow-600 text-white' : 
                        index === 1 ? 'bg-gray-400 text-white' : 
                        index === 2 ? 'bg-orange-600 text-white' : 
                        'bg-slate-700 text-gray-400'
                      }`}>
                        {index + 1}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-900 dark:text-white font-medium">{agent.name}</td>
                    <td className="py-4 px-4 text-gray-700 dark:text-gray-300">{agent.resolved}</td>
                    <td className="py-4 px-4 text-gray-700 dark:text-gray-300">{agent.responseTime}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-slate-900 dark:text-white font-semibold">{agent.rating}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-full rounded-full"
                          style={{ width: `${(agent.rating / 5) * 100}%` }}
                        ></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
