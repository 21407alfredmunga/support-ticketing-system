import React, { useState, useEffect } from 'react';
import { Search, Plus, Bell, User } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const TicketList = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [agentFilter, setAgentFilter] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:5000/api/tickets');
      setTickets(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tickets:', error);
      setLoading(false);
    }
  };

  const stats = {
    openTickets: tickets.filter(t => t.status === 'Open').length,
    pendingTickets: tickets.filter(t => t.status === 'Pending').length,
    closedToday: tickets.filter(t => t.status === 'Closed' && t.lastUpdated.includes('hours ago')).length,
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'Pending':
        return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'Closed':
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
      default:
        return 'bg-gray-500/10 text-gray-400';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'text-red-500';
      case 'Medium':
        return 'text-yellow-500';
      case 'Low':
        return 'text-green-500';
      default:
        return 'text-gray-400';
    }
  };

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ticket.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || ticket.priority === priorityFilter;
    const matchesAgent = agentFilter === 'All' || ticket.agent === agentFilter;
    return matchesSearch && matchesStatus && matchesPriority && matchesAgent;
  });

  return (
    <div className="flex-1 bg-gray-50 dark:bg-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-8 py-4 shadow-sm dark:shadow-none">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold text-blue-600">SupportDesk</h1>
            <nav className="flex space-x-6">
              <a href="/" className="text-blue-600 font-medium">Dashboard</a>
              <a href="/reports" className="text-gray-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white">Reports</a>
              <a href="/settings" className="text-gray-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white">Settings</a>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <button className="p-2 bg-blue-600 rounded-full">
              <User className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-8">
        {/* Page Title */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Tickets</h2>
            <p className="text-gray-600 dark:text-gray-400">Overview of all open, pending, and recently closed tickets.</p>
          </div>
          <button
            onClick={() => navigate('/create-ticket')}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Create New Ticket</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Total Open Tickets</p>
            <div className="flex items-end space-x-2">
              <h3 className="text-4xl font-bold text-slate-900 dark:text-white">{stats.openTickets}</h3>
              <span className="text-green-500 text-sm mb-1">+5%</span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Pending Customer Reply</p>
            <div className="flex items-end space-x-2">
              <h3 className="text-4xl font-bold text-slate-900 dark:text-white">{stats.pendingTickets}</h3>
              <span className="text-red-500 text-sm mb-1">-2%</span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm dark:shadow-none">
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Tickets Closed Today</p>
            <div className="flex items-end space-x-2">
              <h3 className="text-4xl font-bold text-slate-900 dark:text-white">{stats.closedToday}</h3>
              <span className="text-green-500 text-sm mb-1">+10%</span>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search tickets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm dark:shadow-none"
            />
          </div>
          <div className="flex items-center space-x-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm dark:shadow-none"
            >
              <option>Status: All</option>
              <option value="Open">Open</option>
              <option value="Pending">Pending</option>
              <option value="Closed">Closed</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm dark:shadow-none"
            >
              <option>Priority: All</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <select
              value={agentFilter}
              onChange={(e) => setAgentFilter(e.target.value)}
              className="bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm dark:shadow-none"
            >
              <option>Agent: All</option>
              <option value="Alex Johnson">Alex Johnson</option>
              <option value="Maria Garcia">Maria Garcia</option>
              <option value="Support Bot">Support Bot</option>
            </select>
          </div>
        </div>

        {/* Tickets Table */}
        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm dark:shadow-none">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800">
                <th className="text-left px-6 py-4">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 dark:border-slate-600" />
                </th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400 font-medium text-sm">TICKET ID</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400 font-medium text-sm">SUBJECT</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400 font-medium text-sm">CUSTOMER</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400 font-medium text-sm">AGENT</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400 font-medium text-sm">STATUS</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400 font-medium text-sm">PRIORITY</th>
                <th className="text-left px-6 py-4 text-gray-600 dark:text-gray-400 font-medium text-sm">LAST UPDATED</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-12 text-gray-600 dark:text-gray-400">
                    Loading tickets...
                  </td>
                </tr>
              ) : filteredTickets.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-12 text-gray-600 dark:text-gray-400">
                    No tickets found
                  </td>
                </tr>
              ) : (
                filteredTickets.map((ticket) => (
                  <tr key={ticket.id} className="border-b border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-750 transition-colors">
                    <td className="px-6 py-4">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 dark:border-slate-600" />
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300 font-mono text-sm">{ticket.id}</td>
                    <td className="px-6 py-4 text-slate-900 dark:text-white">{ticket.subject}</td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{ticket.customer}</td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">{ticket.agent}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(ticket.status)}`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${ticket.status === 'Open' ? 'bg-green-500' : ticket.status === 'Pending' ? 'bg-orange-500' : 'bg-gray-400'}`}></span>
                        {ticket.status}
                      </span>
                    </td>
                    <td className={`px-6 py-4 font-medium ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </td>
                    <td className="px-6 py-4 text-gray-400 text-sm">{ticket.lastUpdated}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-slate-700">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Showing <span className="text-slate-900 dark:text-white">1-5</span> of <span className="text-slate-900 dark:text-white">100</span>
            </p>
            <div className="flex space-x-2">
              <button className="px-4 py-2 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors">
                Previous
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketList;
