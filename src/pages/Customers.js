import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { 
  Search, 
  Filter,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Ticket,
  Clock,
  CheckCircle,
  Star,
  MoreVertical,
  UserPlus,
  Download
} from 'lucide-react';

const Customers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const customers = [
    {
      id: 1,
      name: 'Jane Cooper',
      email: 'jane.cooper@example.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      joinDate: 'Jan 15, 2024',
      totalTickets: 12,
      openTickets: 3,
      resolvedTickets: 9,
      avgResponseTime: '2.3h',
      satisfaction: 4.8,
      status: 'active',
      avatar: 'JC',
      lastContact: '2 hours ago'
    },
    {
      id: 2,
      name: 'Cody Fisher',
      email: 'cody.fisher@example.com',
      phone: '+1 (555) 234-5678',
      location: 'New York, NY',
      joinDate: 'Feb 20, 2024',
      totalTickets: 8,
      openTickets: 1,
      resolvedTickets: 7,
      avgResponseTime: '1.8h',
      satisfaction: 4.9,
      status: 'active',
      avatar: 'CF',
      lastContact: '1 day ago'
    },
    {
      id: 3,
      name: 'Robert Fox',
      email: 'robert.fox@example.com',
      phone: '+1 (555) 345-6789',
      location: 'Los Angeles, CA',
      joinDate: 'Mar 10, 2024',
      totalTickets: 15,
      openTickets: 2,
      resolvedTickets: 13,
      avgResponseTime: '3.1h',
      satisfaction: 4.6,
      status: 'active',
      avatar: 'RF',
      lastContact: '3 hours ago'
    },
    {
      id: 4,
      name: 'Kristin Watson',
      email: 'kristin.watson@example.com',
      phone: '+1 (555) 456-7890',
      location: 'Chicago, IL',
      joinDate: 'Apr 5, 2024',
      totalTickets: 6,
      openTickets: 0,
      resolvedTickets: 6,
      avgResponseTime: '1.5h',
      satisfaction: 5.0,
      status: 'active',
      avatar: 'KW',
      lastContact: '5 days ago'
    },
    {
      id: 5,
      name: 'Annette Black',
      email: 'annette.black@example.com',
      phone: '+1 (555) 567-8901',
      location: 'Boston, MA',
      joinDate: 'May 12, 2024',
      totalTickets: 20,
      openTickets: 5,
      resolvedTickets: 15,
      avgResponseTime: '2.8h',
      satisfaction: 4.7,
      status: 'active',
      avatar: 'AB',
      lastContact: '30 minutes ago'
    },
    {
      id: 6,
      name: 'David Chen',
      email: 'david.chen@example.com',
      phone: '+1 (555) 678-9012',
      location: 'Seattle, WA',
      joinDate: 'Jun 8, 2024',
      totalTickets: 4,
      openTickets: 0,
      resolvedTickets: 4,
      avgResponseTime: '2.0h',
      satisfaction: 4.5,
      status: 'inactive',
      avatar: 'DC',
      lastContact: '2 weeks ago'
    }
  ];

  const stats = [
    { label: 'Total Customers', value: customers.length, icon: UserPlus, color: 'blue' },
    { label: 'Active Customers', value: customers.filter(c => c.status === 'active').length, icon: CheckCircle, color: 'green' },
    { label: 'Avg. Satisfaction', value: '4.75/5', icon: Star, color: 'yellow' },
    { label: 'Total Tickets', value: customers.reduce((sum, c) => sum + c.totalTickets, 0), icon: Ticket, color: 'purple' }
  ];

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || customer.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    return status === 'active' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  };

  const getAvatarColor = (index) => {
    const colors = [
      'from-blue-600 to-purple-600',
      'from-green-600 to-teal-600',
      'from-orange-600 to-red-600',
      'from-pink-600 to-purple-600',
      'from-indigo-600 to-blue-600',
      'from-yellow-600 to-orange-600'
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-slate-900">
      <Sidebar />
      <div className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">Customers</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage and view all your customers in one place</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-blue-600 text-slate-900 dark:text-white px-4 py-2 rounded-lg transition-colors shadow-sm dark:shadow-none">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
              <UserPlus className="w-4 h-4" />
              <span>Add Customer</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${
                    stat.color === 'blue' ? 'bg-blue-600' :
                    stat.color === 'green' ? 'bg-green-600' :
                    stat.color === 'yellow' ? 'bg-yellow-600' :
                    'bg-purple-600'
                  }`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Search and Filter */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search customers by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-3 text-slate-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm dark:shadow-none"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-4 py-3 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm dark:shadow-none"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Customers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCustomers.map((customer, index) => (
            <div key={customer.id} className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 hover:border-blue-600 transition-all shadow-sm dark:shadow-none">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getAvatarColor(index)} flex items-center justify-center text-white font-bold`}>
                    {customer.avatar}
                  </div>
                  <div>
                    <h3 className="text-slate-900 dark:text-white font-semibold">{customer.name}</h3>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border mt-1 ${getStatusColor(customer.status)}`}>
                      {customer.status}
                    </span>
                  </div>
                </div>
                <button className="text-gray-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mb-4 pb-4 border-b border-gray-200 dark:border-slate-700">
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">{customer.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">{customer.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">{customer.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">Joined {customer.joinDate}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-xs mb-1">Total Tickets</p>
                  <p className="text-slate-900 dark:text-white font-bold text-lg">{customer.totalTickets}</p>
                </div>
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-xs mb-1">Open Tickets</p>
                  <p className="text-blue-500 font-bold text-lg">{customer.openTickets}</p>
                </div>
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-xs mb-1">Resolved</p>
                  <p className="text-green-500 font-bold text-lg">{customer.resolvedTickets}</p>
                </div>
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-xs mb-1">Satisfaction</p>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-slate-900 dark:text-white font-bold text-lg">{customer.satisfaction}</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-slate-700">
                <div className="flex items-center space-x-2 text-xs text-gray-400">
                  <Clock className="w-3 h-3" />
                  <span>Last contact: {customer.lastContact}</span>
                </div>
                <button className="text-blue-500 hover:text-blue-400 text-sm font-medium">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCustomers.length === 0 && (
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-12 text-center shadow-sm dark:shadow-none">
            <div className="w-16 h-16 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-slate-900 dark:text-white text-lg font-semibold mb-2">No customers found</h3>
            <p className="text-gray-600 dark:text-gray-400">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Results Count */}
        <div className="mt-6 text-center">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Showing <span className="text-slate-900 dark:text-white font-semibold">{filteredCustomers.length}</span> of{' '}
            <span className="text-slate-900 dark:text-white font-semibold">{customers.length}</span> customers
          </p>
        </div>
      </div>
    </div>
  );
};

export default Customers;
