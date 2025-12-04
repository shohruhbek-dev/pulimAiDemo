
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line, CartesianGrid, Legend, ComposedChart } from 'recharts';
import { Card, Button, Badge } from '../components/UI';
import { AppMode } from '../types';
import { CASHFLOW_DATA, REVENUE_DATA, COLORS } from '../constants';

interface AnalyticsProps {
  mode: AppMode;
}

export const Analytics: React.FC<AnalyticsProps> = ({ mode }) => {
  const isBusiness = mode === AppMode.BUSINESS;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">{isBusiness ? 'Business Performance' : 'Financial Health'}</h2>
          <p className="text-gray-500 text-sm">Real-time analysis powered by Pulim AI</p>
        </div>
        <div className="flex gap-2">
            <Button variant="secondary" className="text-xs h-8 px-3">Last 7 Days</Button>
            <Button variant="primary" className="text-xs h-8 px-3">Last 30 Days</Button>
            <Button variant="secondary" className="text-xs h-8 px-3">This Year</Button>
        </div>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {[
             { label: isBusiness ? 'Gross Revenue' : 'Total Income', value: '45.2M', change: '+12%', color: 'text-green-500' },
             { label: isBusiness ? 'Op. Expenses' : 'Total Spent', value: '12.4M', change: '-5%', color: 'text-red-500' },
             { label: isBusiness ? 'Net Profit' : 'Savings', value: '32.8M', change: '+8%', color: 'text-blue-500' },
             { label: isBusiness ? 'Tax Liability' : 'Debt Repaid', value: '4.1M', change: '0%', color: 'text-gray-500' },
         ].map((stat, i) => (
             <Card key={i} className="p-4">
                 <p className="text-xs text-gray-500 uppercase font-semibold">{stat.label}</p>
                 <h3 className="text-xl font-bold mt-1">{stat.value}</h3>
                 <span className={`text-xs font-medium ${stat.color}`}>{stat.change} vs prev. period</span>
             </Card>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Trend Analysis */}
        <Card className="min-h-[350px]">
          <h3 className="font-bold text-lg mb-4">{isBusiness ? 'Profit & Loss Trend' : 'Net Worth Growth'}</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              {isBusiness ? (
                  <ComposedChart data={REVENUE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                    <XAxis dataKey="name" fontSize={12} stroke="#888" axisLine={false} tickLine={false} />
                    <YAxis fontSize={12} stroke="#888" axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Legend />
                    <Bar dataKey="income" name="Revenue" fill={COLORS.primary} barSize={20} radius={[4,4,0,0]} />
                    <Bar dataKey="expense" name="Expense" fill={COLORS.danger} barSize={20} radius={[4,4,0,0]} />
                    <Line type="monotone" dataKey="profit" name="Net Profit" stroke={COLORS.success} strokeWidth={3} dot={{r: 4}} />
                  </ComposedChart>
              ) : (
                  <AreaChart data={CASHFLOW_DATA}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                    <XAxis dataKey="name" fontSize={12} stroke="#888" axisLine={false} tickLine={false} />
                    <YAxis fontSize={12} stroke="#888" axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Area type="monotone" dataKey="value" stroke={COLORS.primary} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Chart 2: Cash Flow / Category */}
        <Card className="min-h-[350px]">
            <h3 className="font-bold text-lg mb-4">{isBusiness ? 'Cash Flow Forecast' : 'Category Analysis'}</h3>
            <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={CASHFLOW_DATA}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                        <XAxis dataKey="name" fontSize={12} stroke="#888" axisLine={false} tickLine={false} />
                        <YAxis fontSize={12} stroke="#888" axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                        <Line type="step" dataKey="value" stroke={COLORS.purple} strokeWidth={3} dot={false} />
                        <Line type="monotone" dataKey="value" stroke={COLORS.purple} strokeWidth={3} strokeOpacity={0.2} strokeDasharray="5 5" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </Card>
      </div>

      {/* AI Recommendation Section */}
      <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white border-none">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                  <Badge color="yellow" className="mb-2">AI Strategy</Badge>
                  <h3 className="text-xl font-bold mb-2">Optimization Opportunity</h3>
                  <p className="text-gray-300 max-w-xl">
                      Based on your cash flow patterns, {isBusiness ? "hiring 2 more contractors in Q3 is feasible without affecting liquidity." : "you can safely increase your monthly savings contribution by 15%."}
                  </p>
              </div>
              <Button variant="secondary" className="whitespace-nowrap">View Detailed Report</Button>
          </div>
      </Card>
    </div>
  );
};
