
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Zap, TrendingUp, AlertTriangle, Eye, ArrowRight } from 'lucide-react';
import { Card, Button, Modal, Badge } from '../components/UI';
import { AppMode, Transaction } from '../types';
import { MOCK_TRANSACTIONS, MOCK_BUSINESS_TRANSACTIONS, EXPENSE_DATA, REVENUE_DATA, COLORS } from '../constants';

interface DashboardProps {
  mode: AppMode;
  onViewAllActivity: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ mode, onViewAllActivity }) => {
  const isPersonal = mode === AppMode.PERSONAL;
  const [timeRange, setTimeRange] = useState('This Month');
  const [showInsights, setShowInsights] = useState(false);
  const [dataModifier, setDataModifier] = useState(1);

  // Dynamic data simulation based on time range
  const transactions = (isPersonal ? MOCK_TRANSACTIONS : MOCK_BUSINESS_TRANSACTIONS).slice(0, 4);
  const currentExpenseData = EXPENSE_DATA.map(d => ({ ...d, value: d.value! * dataModifier }));
  const currentRevenueData = REVENUE_DATA.map(d => ({ ...d, income: d.income! * dataModifier, expense: d.expense! * dataModifier }));

  const handleTimeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTimeRange(e.target.value);
    // Simulate data change
    setDataModifier(e.target.value === 'Last Month' ? 0.8 : 1);
  };

  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-primary to-blue-600 text-white border-none relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-110 transition-transform duration-500">
            <TrendingUp size={64} />
          </div>
          <p className="text-blue-100 font-medium mb-1">{isPersonal ? 'Total Balance' : 'Company Liquidity'}</p>
          <h2 className="text-3xl font-bold mb-4">{isPersonal ? '12,450,000 UZS' : '845,200,000 UZS'}</h2>
          <div className="flex items-center gap-2 text-sm bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur-sm">
            <ArrowUpRight size={16} />
            <span>+12.5% vs last month</span>
          </div>
        </Card>

        <Card>
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{isPersonal ? 'Monthly Spending' : 'Net Profit'}</p>
              <h3 className="text-2xl font-bold mt-1">
                {isPersonal ? (4200000 * dataModifier).toLocaleString() : (124000000 * dataModifier).toLocaleString()} UZS
              </h3>
            </div>
            <div className={`p-2 rounded-lg ${isPersonal ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
              {isPersonal ? <ArrowDownRight size={24} /> : <ArrowUpRight size={24} />}
            </div>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full rounded-full transition-all duration-1000" style={{ width: `${65 * dataModifier}%` }}></div>
          </div>
          <p className="text-xs text-gray-500 mt-2">{Math.round(65 * dataModifier)}% of limit used</p>
        </Card>

        <Card className="border-l-4 border-l-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/10 cursor-pointer transition-colors" onClick={() => setShowInsights(true)}>
          <div className="flex items-center gap-2 mb-2">
            <Zap size={18} className="text-yellow-500" />
            <h4 className="font-semibold">AI Insights</h4>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
            {isPersonal 
              ? "Transport expenses increased by 20% this week. Consider using public transit." 
              : "Tax deadline approaching in 2 days. Estimated payment: 12M UZS."}
          </p>
          <Button variant="secondary" className="w-full text-xs py-2 h-auto">View Analysis</Button>
        </Card>
      </div>

      {/* Charts & Lists Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2">
          <Card className="h-full min-h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">{isPersonal ? 'Expense Breakdown' : 'Revenue vs Expenses'}</h3>
              <select 
                value={timeRange}
                onChange={handleTimeChange}
                className="bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-1 text-sm outline-none cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                <option>This Month</option>
                <option>Last Month</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                {isPersonal ? (
                  <PieChart>
                    <Pie
                      data={currentExpenseData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      animationBegin={0}
                      animationDuration={1500}
                    >
                      {currentExpenseData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={[COLORS.primary, COLORS.accent, COLORS.danger, COLORS.success][index % 4]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6', borderRadius: '8px' }} />
                    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-gray-900 dark:fill-white font-bold text-xl">
                      {Math.round(currentExpenseData.reduce((a, b) => a + b.value!, 0))}%
                    </text>
                  </PieChart>
                ) : (
                  <BarChart data={currentRevenueData}>
                    <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value/1000}k`} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6', borderRadius: '8px' }} />
                    <Bar dataKey="income" fill={COLORS.primary} radius={[4, 4, 0, 0]} barSize={12} animationDuration={1500} />
                    <Bar dataKey="expense" fill={COLORS.danger} radius={[4, 4, 0, 0]} barSize={12} animationDuration={1500} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Recent Transactions / Alerts */}
        <div className="space-y-6">
          <Card>
            <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-lg">Recent Activity</h3>
               <button onClick={onViewAllActivity} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"><ArrowRight size={16} /></button>
            </div>
            <div className="space-y-4">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-xl transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                      {tx.logo}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{tx.title}</p>
                      <p className="text-xs text-gray-500">{tx.category} • {tx.date}</p>
                    </div>
                  </div>
                  <span className={`font-bold text-sm ${tx.amount > 0 ? 'text-green-500' : 'text-gray-900 dark:text-gray-200'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
            <Button variant="ghost" onClick={onViewAllActivity} className="w-full mt-4 text-sm">View All</Button>
          </Card>

          {!isPersonal && (
             <Card className="bg-red-50 dark:bg-red-900/10 border-red-100 dark:border-red-900/30">
               <div className="flex items-start gap-3">
                 <AlertTriangle className="text-red-500 shrink-0" />
                 <div>
                   <h4 className="font-bold text-red-700 dark:text-red-400">Action Required</h4>
                   <p className="text-sm text-red-600 dark:text-red-300 mt-1">2 Invoices are overdue. Total value: 4.5M UZS</p>
                   <button className="text-xs font-bold text-red-700 dark:text-red-400 mt-2 underline hover:text-red-800">Send Reminder</button>
                 </div>
               </div>
             </Card>
          )}
        </div>
      </div>

      {/* AI Insights Modal */}
      <Modal isOpen={showInsights} onClose={() => setShowInsights(false)} title="AI Financial Insights">
        <div className="space-y-4">
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-100 dark:border-yellow-800 flex gap-3">
            <Zap className="text-yellow-600 dark:text-yellow-400 shrink-0" />
            <div>
              <h4 className="font-bold text-yellow-800 dark:text-yellow-400">Spending Alert</h4>
              <p className="text-sm text-yellow-700 dark:text-yellow-500 mt-1">
                Your transport spending is <strong>20% higher</strong> than last month's average. 
                Recommended action: Review Yandex Go trips.
              </p>
            </div>
          </div>

          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800 flex gap-3">
            <TrendingUp className="text-blue-600 dark:text-blue-400 shrink-0" />
            <div>
              <h4 className="font-bold text-blue-800 dark:text-blue-400">Savings Opportunity</h4>
              <p className="text-sm text-blue-700 dark:text-blue-500 mt-1">
                You have a surplus of 2M UZS this month. Investing this in a 20% p.a. deposit could earn you 400,000 UZS/year.
              </p>
            </div>
          </div>
          
          <Button onClick={() => setShowInsights(false)} className="w-full">Close Analysis</Button>
        </div>
      </Modal>
    </div>
  );
};
