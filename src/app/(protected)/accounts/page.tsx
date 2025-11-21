"use client";

import { AccountBalanceWallet, Add, FileDownload, KeyboardArrowDown, KeyboardArrowUp, Receipt, Refresh, TrendingDown, TrendingUp } from "@/style/icons";
import { Box, Button, Card, Chip, FormControl, IconButton, LinearProgress, MenuItem, Select, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useState } from "react";
import {
     BarChart,
     Bar,
     AreaChart,
     Area,
     XAxis,
     YAxis,
     CartesianGrid,
     Tooltip,
     Legend,
     ResponsiveContainer,
} from 'recharts';

export default function AccountsPage() {
     const [timeframe, setTimeframe] = useState('monthly');

     // Mock data for accounts
     const accountsStats = [
          {
               title: 'Total Revenue',
               value: '$125,430',
               change: '+15.2%',
               changeType: 'increase',
               icon: TrendingUp,
               color: '#10b981',
               bgColor: 'rgba(16, 185, 129, 0.1)'
          },
          {
               title: 'Total Expenses',
               value: '$45,280',
               change: '+8.1%',
               changeType: 'increase',
               icon: TrendingDown,
               color: '#ef4444',
               bgColor: 'rgba(239, 68, 68, 0.1)'
          },
          {
               title: 'Net Profit',
               value: '$80,150',
               change: '+12.8%',
               changeType: 'increase',
               icon: AccountBalanceWallet,
               color: '#667eea',
               bgColor: 'rgba(102, 126, 234, 0.1)'
          },
          {
               title: 'Outstanding',
               value: '$12,540',
               change: '-5.3%',
               changeType: 'decrease',
               icon: Receipt,
               color: '#f59e0b',
               bgColor: 'rgba(245, 158, 11, 0.1)'
          }
     ];

     const revenueData = [
          { month: 'Jan', revenue: 12000, expenses: 8000, profit: 4000 },
          { month: 'Feb', revenue: 15000, expenses: 9500, profit: 5500 },
          { month: 'Mar', revenue: 18000, expenses: 11000, profit: 7000 },
          { month: 'Apr', revenue: 22000, expenses: 13500, profit: 8500 },
          { month: 'May', revenue: 25000, expenses: 15000, profit: 10000 },
          { month: 'Jun', revenue: 28000, expenses: 16500, profit: 11500 }
     ];

     const expenseCategories = [
          { name: 'Operations', value: 35, color: '#667eea' },
          { name: 'Marketing', value: 25, color: '#10b981' },
          { name: 'Salaries', value: 20, color: '#f59e0b' },
          { name: 'Utilities', value: 12, color: '#ef4444' },
          { name: 'Others', value: 8, color: '#8b5cf6' }
     ];

     const accountsReceivable = [
          { id: 'INV-001', customer: 'ABC Corp', amount: 5200.00, dueDate: '2024-01-15', status: 'overdue' },
          { id: 'INV-002', customer: 'XYZ Ltd', amount: 3800.00, dueDate: '2024-01-20', status: 'pending' },
          { id: 'INV-003', customer: 'Tech Solutions', amount: 7500.00, dueDate: '2024-01-25', status: 'pending' },
          { id: 'INV-004', customer: 'Global Inc', amount: 2100.00, dueDate: '2024-01-10', status: 'overdue' },
          { id: 'INV-005', customer: 'Smart Systems', amount: 4200.00, dueDate: '2024-01-30', status: 'pending' }
     ];

     const recentTransactions = [
          { id: 'TXN-001', type: 'Payment Received', customer: 'ABC Corp', amount: 5200.00, date: '2024-01-12', status: 'completed' },
          { id: 'TXN-002', type: 'Expense Payment', vendor: 'Office Supplies Co', amount: -850.00, date: '2024-01-11', status: 'completed' },
          { id: 'TXN-003', type: 'Payment Received', customer: 'Tech Solutions', amount: 3200.00, date: '2024-01-10', status: 'completed' },
          { id: 'TXN-004', type: 'Salary Payment', vendor: 'Employee Payroll', amount: -12500.00, date: '2024-01-08', status: 'completed' },
          { id: 'TXN-005', type: 'Payment Received', customer: 'Global Inc', amount: 1800.00, date: '2024-01-07', status: 'completed' }
     ];

     const cashFlowData = [
          { week: 'Week 1', inflow: 15000, outflow: 8000 },
          { week: 'Week 2', inflow: 18000, outflow: 12000 },
          { week: 'Week 3', inflow: 22000, outflow: 9500 },
          { week: 'Week 4', inflow: 20000, outflow: 11000 }
     ];

     const getStatusColor = (status: string) => {
          switch (status) {
               case 'overdue': return '#ef4444';
               case 'pending': return '#f59e0b';
               case 'paid': return '#10b981';
               case 'completed': return '#10b981';
               default: return '#64748b';
          }
     };

     return (
          <Box sx={{
               backgroundColor: '#f8fafc',
               minHeight: 'calc(100vh - 64px)',
               p: 3
          }}>
               {/* Header Section */}
               <Box sx={{ mb: 4 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                         <Box>
                              <Typography variant="h4" sx={{ fontWeight: 700, color: '#1e293b', mb: 0.5 }}>
                                   Accounts Dashboard
                              </Typography>
                              <Typography variant="body1" sx={{ color: '#64748b' }}>
                                   Welcome back! Here's what's happening with your accounts today.
                              </Typography>
                         </Box>
                         <Box sx={{ display: 'flex', gap: 2 }}>
                              <Button
                                   variant="outlined"
                                   startIcon={<Refresh />}
                                   sx={{
                                        borderRadius: 2,
                                        borderColor: '#e2e8f0',
                                        color: '#64748b',
                                        '&:hover': {
                                             borderColor: '#cbd5e1',
                                             backgroundColor: '#f8fafc'
                                        }
                                   }}
                              >
                                   Refresh
                              </Button>
                              <Button
                                   variant="outlined"
                                   startIcon={<FileDownload />}
                                   sx={{
                                        borderRadius: 2,
                                        borderColor: '#e2e8f0',
                                        color: '#64748b',
                                        '&:hover': {
                                             borderColor: '#cbd5e1',
                                             backgroundColor: '#f8fafc'
                                        }
                                   }}
                              >
                                   Export
                              </Button>
                              <Button
                                   variant="contained"
                                   startIcon={<Add />}
                                   sx={{
                                        borderRadius: 2,
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        boxShadow: '0 8px 20px rgba(102, 126, 234, 0.4)',
                                        '&:hover': {
                                             background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                                             boxShadow: '0 12px 25px rgba(102, 126, 234, 0.5)',
                                        }
                                   }}
                              >
                                   New Transaction
                              </Button>
                         </Box>
                    </Box>
               </Box>

               {/* Stats Cards Grid */}
               <Box sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr 1fr' },
                    gap: 3,
                    mb: 4
               }}>
                    {accountsStats.map((stat, index) => (
                         <Card
                              key={index}
                              sx={{
                                   p: 3,
                                   borderRadius: 3,
                                   border: '1px solid #e2e8f0',
                                   boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                                   transition: 'all 0.3s ease-in-out',
                                   position: 'relative',
                                   overflow: 'hidden',
                                   '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
                                        border: '1px solid #cbd5e1'
                                   },
                                   '&::before': {
                                        content: '""',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        height: 4,
                                        background: `linear-gradient(90deg, ${stat.color}, ${stat.color}dd)`
                                   }
                              }}
                         >
                              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                                   <Box
                                        sx={{
                                             width: 56,
                                             height: 56,
                                             borderRadius: 2,
                                             backgroundColor: stat.bgColor,
                                             display: 'flex',
                                             alignItems: 'center',
                                             justifyContent: 'center',
                                             position: 'relative',
                                             '&::after': {
                                                  content: '""',
                                                  position: 'absolute',
                                                  inset: 0,
                                                  borderRadius: 2,
                                                  background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}10)`
                                             }
                                        }}
                                   >
                                        <stat.icon sx={{ color: stat.color, fontSize: '1.75rem', zIndex: 1 }} />
                                   </Box>
                                   <Box sx={{ textAlign: 'right' }}>
                                        <Typography
                                             variant="body2"
                                             sx={{
                                                  color: stat.changeType === 'increase' ? '#10b981' : '#ef4444',
                                                  fontWeight: 600,
                                                  display: 'flex',
                                                  alignItems: 'center',
                                                  gap: 0.5
                                             }}
                                        >
                                             {stat.changeType === 'increase' ? <KeyboardArrowUp fontSize="small" /> : <KeyboardArrowDown fontSize="small" />}
                                             {stat.change}
                                        </Typography>
                                   </Box>
                              </Box>

                              <Box>
                                   <Typography variant="h4" sx={{ fontWeight: 700, color: '#1e293b', mb: 0.5 }}>
                                        {stat.value}
                                   </Typography>
                                   <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                                        {stat.title}
                                   </Typography>
                              </Box>
                         </Card>
                    ))}
               </Box>

               {/* Charts Row */}
               <Box sx={{ display: 'flex', gap: 3, mb: 4, flexWrap: 'wrap' }}>
                    {/* Revenue & Profit Chart */}
                    <Box sx={{ flex: '2 1 500px', minWidth: 500 }}>
                         <Card
                              sx={{
                                   p: 3,
                                   borderRadius: 3,
                                   border: '1px solid rgba(0, 0, 0, 0.05)',
                                   boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                                   height: 400
                              }}
                         >
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                                   <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a202c' }}>
                                        Revenue & Profit Trends
                                   </Typography>
                                   <FormControl size="small" sx={{ minWidth: 120 }}>
                                        <Select value={timeframe} onChange={(e) => setTimeframe(e.target.value)}>
                                             <MenuItem value="monthly">Monthly</MenuItem>
                                             <MenuItem value="quarterly">Quarterly</MenuItem>
                                             <MenuItem value="yearly">Yearly</MenuItem>
                                        </Select>
                                   </FormControl>
                              </Box>
                              <ResponsiveContainer width="100%" height={300}>
                                   <BarChart data={revenueData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                        <XAxis dataKey="month" stroke="#64748b" />
                                        <YAxis stroke="#64748b" />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="revenue" fill="#667eea" radius={[4, 4, 0, 0]} name="Revenue" />
                                        <Bar dataKey="expenses" fill="#ef4444" radius={[4, 4, 0, 0]} name="Expenses" />
                                        <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} name="Profit" />
                                   </BarChart>
                              </ResponsiveContainer>
                         </Card>
                    </Box>

                    {/* Expense Categories Chart */}
                    <Box sx={{ flex: '1 1 300px', minWidth: 300 }}>
                         <Card
                              sx={{
                                   p: 3,
                                   borderRadius: 3,
                                   border: '1px solid rgba(0, 0, 0, 0.05)',
                                   boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                                   height: 400
                              }}
                         >
                              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a202c', mb: 3 }}>
                                   Expense Categories
                              </Typography>
                              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                   {expenseCategories.map((category, index) => (
                                        <Box key={index}>
                                             <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                                  <Typography variant="body2" sx={{ color: '#1a202c', fontWeight: 500 }}>
                                                       {category.name}
                                                  </Typography>
                                                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                                                       {category.value}%
                                                  </Typography>
                                             </Box>
                                             <LinearProgress
                                                  variant="determinate"
                                                  value={category.value}
                                                  sx={{
                                                       height: 8,
                                                       borderRadius: 4,
                                                       backgroundColor: '#f1f5f9',
                                                       '& .MuiLinearProgress-bar': {
                                                            backgroundColor: category.color,
                                                            borderRadius: 4
                                                       }
                                                  }}
                                             />
                                        </Box>
                                   ))}
                              </Box>
                         </Card>
                    </Box>
               </Box>

               {/* Tables Row */}
               <Box sx={{ display: 'flex', gap: 3, mb: 4, flexWrap: 'wrap' }}>
                    {/* Accounts Receivable */}
                    <Box sx={{ flex: '1 1 500px', minWidth: 500 }}>
                         <Card
                              sx={{
                                   borderRadius: 3,
                                   border: '1px solid rgba(0, 0, 0, 0.05)',
                                   boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
                              }}
                         >
                              <Box sx={{ p: 3, borderBottom: '1px solid #f1f5f9' }}>
                                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a202c' }}>
                                             Accounts Receivable
                                        </Typography>
                                        <IconButton size="small">
                                             <Refresh />
                                        </IconButton>
                                   </Box>
                              </Box>
                              <TableContainer>
                                   <Table>
                                        <TableHead>
                                             <TableRow>
                                                  <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>Invoice ID</TableCell>
                                                  <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>Customer</TableCell>
                                                  <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>Amount</TableCell>
                                                  <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>Due Date</TableCell>
                                                  <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>Status</TableCell>
                                             </TableRow>
                                        </TableHead>
                                        <TableBody>
                                             {accountsReceivable.map((item) => (
                                                  <TableRow key={item.id} sx={{ '&:hover': { backgroundColor: '#f8fafc' } }}>
                                                       <TableCell sx={{ color: '#64748b' }}>{item.id}</TableCell>
                                                       <TableCell sx={{ color: '#1a202c', fontWeight: 500 }}>{item.customer}</TableCell>
                                                       <TableCell sx={{ color: '#1a202c', fontWeight: 600 }}>
                                                            ${item.amount.toFixed(2)}
                                                       </TableCell>
                                                       <TableCell sx={{ color: '#64748b' }}>{item.dueDate}</TableCell>
                                                       <TableCell>
                                                            <Chip
                                                                 label={item.status}
                                                                 size="small"
                                                                 sx={{
                                                                      backgroundColor: `${getStatusColor(item.status)}20`,
                                                                      color: getStatusColor(item.status),
                                                                      fontWeight: 500,
                                                                      textTransform: 'capitalize'
                                                                 }}
                                                            />
                                                       </TableCell>
                                                  </TableRow>
                                             ))}
                                        </TableBody>
                                   </Table>
                              </TableContainer>
                         </Card>
                    </Box>

                    {/* Recent Transactions */}
                    <Box sx={{ flex: '1 1 500px', minWidth: 500 }}>
                         <Card
                              sx={{
                                   borderRadius: 3,
                                   border: '1px solid rgba(0, 0, 0, 0.05)',
                                   boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
                              }}
                         >
                              <Box sx={{ p: 3, borderBottom: '1px solid #f1f5f9' }}>
                                   <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a202c' }}>
                                             Recent Transactions
                                        </Typography>
                                        <Button variant="text" size="small">
                                             View All
                                        </Button>
                                   </Box>
                              </Box>
                              <TableContainer>
                                   <Table>
                                        <TableHead>
                                             <TableRow>
                                                  <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>Transaction ID</TableCell>
                                                  <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>Type</TableCell>
                                                  <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>Amount</TableCell>
                                                  <TableCell sx={{ fontWeight: 600, color: '#64748b' }}>Date</TableCell>
                                             </TableRow>
                                        </TableHead>
                                        <TableBody>
                                             {recentTransactions.map((transaction) => (
                                                  <TableRow key={transaction.id} sx={{ '&:hover': { backgroundColor: '#f8fafc' } }}>
                                                       <TableCell sx={{ color: '#64748b' }}>{transaction.id}</TableCell>
                                                       <TableCell sx={{ color: '#1a202c', fontWeight: 500 }}>{transaction.type}</TableCell>
                                                       <TableCell sx={{
                                                            color: transaction.amount > 0 ? '#10b981' : '#ef4444',
                                                            fontWeight: 600
                                                       }}>
                                                            ${Math.abs(transaction.amount).toFixed(2)}
                                                       </TableCell>
                                                       <TableCell sx={{ color: '#64748b' }}>{transaction.date}</TableCell>
                                                  </TableRow>
                                             ))}
                                        </TableBody>
                                   </Table>
                              </TableContainer>
                         </Card>
                    </Box>
               </Box>

               {/* Cash Flow Chart */}
               <Box>
                    <Card
                         sx={{
                              p: 3,
                              borderRadius: 3,
                              border: '1px solid rgba(0, 0, 0, 0.05)',
                              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
                         }}
                    >
                         <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a202c', mb: 3 }}>
                              Cash Flow Analysis (Last 4 Weeks)
                         </Typography>
                         <ResponsiveContainer width="100%" height={300}>
                              <AreaChart data={cashFlowData}>
                                   <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                   <XAxis dataKey="week" stroke="#64748b" />
                                   <YAxis stroke="#64748b" />
                                   <Tooltip />
                                   <Legend />
                                   <Area
                                        type="monotone"
                                        dataKey="inflow"
                                        stackId="1"
                                        stroke="#10b981"
                                        fill="#10b981"
                                        fillOpacity={0.6}
                                        name="Cash Inflow"
                                   />
                                   <Area
                                        type="monotone"
                                        dataKey="outflow"
                                        stackId="2"
                                        stroke="#ef4444"
                                        fill="#ef4444"
                                        fillOpacity={0.6}
                                        name="Cash Outflow"
                                   />
                              </AreaChart>
                         </ResponsiveContainer>
                    </Card>
               </Box>
          </Box>
     );
}