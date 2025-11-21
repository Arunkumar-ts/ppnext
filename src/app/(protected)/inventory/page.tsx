"use client";

import { useAuthStore } from "@/store/authStore";
import { Business, Cancel, CheckCircle, Dashboard, ErrorOutline, KeyboardArrowDown, KeyboardArrowUp, LocationOn, Person, Refresh } from "@/style/icons";
import { Box, Button, Card, Chip, FormControl, LinearProgress, MenuItem, Select, Skeleton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useState } from "react";

const ChartSkeleton: React.FC = () => (
     <Box sx={{ p: 3 }}>
          <Skeleton variant="text" width="40%" height={32} sx={{ mb: 2 }} />
          <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 2 }} />
     </Box>
);

export default function InventoryPage() {
     const [timeframe, setTimeframe] = useState("weekly");

     const { user } = useAuthStore();

     const statsData = [
          {
               title: "Total Products",
               value: "1,245",
               change: "+12.5%",
               changeType: "increase" as const,
               icon: Dashboard,
               color: "#667eea",
          },
          {
               title: "In Stock",
               value: "987",
               change: "+8.2%",
               changeType: "increase" as const,
               icon: CheckCircle,
               color: "#10b981",
          },
          {
               title: "Low Stock",
               value: "23",
               change: "-5.1%",
               changeType: "decrease" as const,
               icon: ErrorOutline,
               color: "#f59e0b",
          },
          {
               title: "Out of Stock",
               value: "8",
               change: "-12.3%",
               changeType: "decrease" as const,
               icon: Cancel,
               color: "#ef4444",
          },
     ];

     const stockAlerts = [
          { id: "87305928", name: "iPhone 14 Pro", current: 5, status: "critical" },
          { id: "87305912", name: "Samsung Galaxy", current: 8, status: "warning" },
          { id: "87305452", name: "MacBook Pro", current: 12, status: "warning" },
          { id: "87305231", name: "AirPods Pro", current: 3, status: "critical" },
          { id: "87305789", name: "iPad Air", current: 15, status: "warning" },
     ];

     const recentTransactions = [
          {
               id: "87305928",
               customer: "John Doe",
               amount: 1200.0,
               paymentStatus: "Paid",
          },
          {
               id: "87305929",
               customer: "Angela Carter",
               amount: 1450.0,
               paymentStatus: "Partial",
          },
          {
               id: "87305927",
               customer: "Victor James",
               amount: 875.0,
               paymentStatus: "Paid",
          },
          {
               id: "87305926",
               customer: "Sarah Wilson",
               amount: 650.0,
               paymentStatus: "Paid",
          },
          {
               id: "87305915",
               customer: "Michael Brown",
               amount: 2100.0,
               paymentStatus: "Pending",
          },
     ];

     const getStatusColor = (status: string) => {
          switch (status) {
               case "critical":
                    return "#ef4444";
               case "warning":
                    return "#f59e0b";
               case "good":
                    return "#10b981";
               default:
                    return "#64748b";
          }
     };

     const getPaymentStatusColor = (status: string) => {
          switch (status) {
               case "Paid":
                    return "success";
               case "Partial":
                    return "warning";
               case "Pending":
                    return "error";
               default:
                    return "default";
          }
     };

     return (
          <Box
               sx={{ backgroundColor: "#f8fafc", minHeight: "calc(100vh - 64px)", p: 3 }}
          >
               {/* Modern Header Section */}
               <Box
                    sx={{
                         position: "relative",
                         mb: 4,
                         p: 4,
                         borderRadius: 4,
                         background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                         color: "white",
                         overflow: "hidden",
                         boxShadow: "0 20px 40px rgba(102, 126, 234, 0.3)",
                         "&::before": {
                              content: '""',
                              position: "absolute",
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                              background:
                                   'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
                              opacity: 0.3,
                         },
                    }}
               >
                    <Box sx={{ position: "relative", zIndex: 1 }}>
                         <Box
                              sx={{
                                   display: "flex",
                                   alignItems: "center",
                                   justifyContent: "space-between",
                                   flexWrap: "wrap",
                                   gap: 2,
                              }}
                         >
                              {/* Left Section - Title */}
                              <Box>
                                   <Typography
                                        variant="h4"
                                        sx={{
                                             fontWeight: 700,
                                             mb: 1,
                                             background:
                                                  "linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)",
                                             backgroundClip: "text",
                                             WebkitBackgroundClip: "text",
                                             color: "transparent",
                                             fontSize: { xs: "1.5rem", md: "2rem" },
                                        }}
                                   >
                                        Inventory Dashboard
                                   </Typography>
                                   <Typography
                                        variant="body1"
                                        sx={{
                                             opacity: 0.9,
                                             fontSize: "1rem",
                                             fontWeight: 400,
                                        }}
                                   >
                                        Real-time inventory tracking and analytics
                                   </Typography>
                              </Box>

                              {/* Right Section - Company, Branch, User Info */}
                              <Box
                                   sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 4,
                                        flexWrap: "wrap",
                                   }}
                              >
                                   {/* Company Info */}
                                   <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                        <Box
                                             sx={{
                                                  width: 40,
                                                  height: 40,
                                                  borderRadius: 2,
                                                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                                                  display: "flex",
                                                  alignItems: "center",
                                                  justifyContent: "center",
                                                  backdropFilter: "blur(10px)",
                                             }}
                                        >
                                             <Business sx={{ color: "white", fontSize: 20 }} />
                                        </Box>
                                        <Box>
                                             <Typography
                                                  variant="caption"
                                                  sx={{ opacity: 0.8, fontSize: "0.75rem", display: "block" }}
                                             >
                                                  Company
                                             </Typography>
                                             <Typography
                                                  variant="body2"
                                                  sx={{ fontWeight: 600, fontSize: "0.9rem" }}
                                             >
                                                  {user?.company?.CompanyName || "ProfitPeak Corp"}
                                             </Typography>
                                        </Box>
                                   </Box>

                                   {/* Branch Info */}
                                   <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                        <Box
                                             sx={{
                                                  width: 40,
                                                  height: 40,
                                                  borderRadius: 2,
                                                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                                                  display: "flex",
                                                  alignItems: "center",
                                                  justifyContent: "center",
                                                  backdropFilter: "blur(10px)",
                                             }}
                                        >
                                             <LocationOn sx={{ color: "white", fontSize: 20 }} />
                                        </Box>
                                        <Box>
                                             <Typography
                                                  variant="caption"
                                                  sx={{ opacity: 0.8, fontSize: "0.75rem", display: "block" }}
                                             >
                                                  Branch
                                             </Typography>
                                             <Typography
                                                  variant="body2"
                                                  sx={{ fontWeight: 600, fontSize: "0.9rem" }}
                                             >
                                                  {user?.branch?.BranchName || "Main Branch"}{" "}
                                                  {user?.branch?.BranchCode && `(${user.branch.BranchCode})`}
                                             </Typography>
                                        </Box>
                                   </Box>

                                   {/* User Info */}
                                   <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                                        <Box
                                             sx={{
                                                  width: 40,
                                                  height: 40,
                                                  borderRadius: 2,
                                                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                                                  display: "flex",
                                                  alignItems: "center",
                                                  justifyContent: "center",
                                                  backdropFilter: "blur(10px)",
                                             }}
                                        >
                                             <Person sx={{ color: "white", fontSize: 20 }} />
                                        </Box>
                                        <Box>
                                             <Typography
                                                  variant="caption"
                                                  sx={{ opacity: 0.8, fontSize: "0.75rem", display: "block" }}
                                             >
                                                  User
                                             </Typography>
                                             <Typography
                                                  variant="body2"
                                                  sx={{ fontWeight: 600, fontSize: "0.9rem" }}
                                             >
                                                  {user?.FullName || "Administrator"}
                                             </Typography>
                                        </Box>
                                   </Box>
                              </Box>
                         </Box>

                         {/* Action Buttons */}
                         <Box sx={{ display: "flex", gap: 2, mt: 3, flexWrap: "wrap" }}>
                              <Button
                                   startIcon={<Refresh />}
                                   sx={{
                                        backgroundColor: "rgba(255, 255, 255, 0.2)",
                                        color: "white",
                                        borderRadius: 2,
                                        px: 3,
                                        py: 1,
                                        backdropFilter: "blur(10px)",
                                        border: "1px solid rgba(255, 255, 255, 0.3)",
                                        "&:hover": {
                                             backgroundColor: "rgba(255, 255, 255, 0.3)",
                                             transform: "translateY(-2px)",
                                        },
                                   }}
                              >
                                   Refresh Data
                              </Button>
                              <FormControl size="small" sx={{ minWidth: 120 }}>
                                   <Select
                                        value={timeframe}
                                        onChange={(e) => setTimeframe(e.target.value)}
                                        sx={{
                                             backgroundColor: "rgba(255, 255, 255, 0.2)",
                                             color: "white",
                                             borderRadius: 2,
                                             backdropFilter: "blur(10px)",
                                             border: "1px solid rgba(255, 255, 255, 0.3)",
                                             "& .MuiSelect-icon": { color: "white" },
                                             "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                                             "&:hover .MuiOutlinedInput-notchedOutline": {
                                                  border: "none",
                                             },
                                        }}
                                   >
                                        <MenuItem value="daily">Daily</MenuItem>
                                        <MenuItem value="weekly">Weekly</MenuItem>
                                        <MenuItem value="monthly">Monthly</MenuItem>
                                   </Select>
                              </FormControl>
                         </Box>
                    </Box>
               </Box>

               {/* Modern Stats Cards */}
               <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mb: 4 }}>
                    {statsData.map((stat, index) => (
                         <Box
                              key={index}
                              sx={{ flex: { xs: "1 1 100%", sm: "1 1 45%", md: "1 1 22%" } }}
                         >
                              <Card
                                   sx={{
                                        position: "relative",
                                        p: 3,
                                        borderRadius: 3,
                                        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                                        border: "1px solid #e2e8f0",
                                        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                                        transition: "all 0.3s ease-in-out",
                                        overflow: "hidden",
                                        cursor: "pointer",
                                        "&:hover": {
                                             transform: "translateY(-8px)",
                                             boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
                                             "& .stat-icon": {
                                                  transform: "scale(1.1) rotate(5deg)",
                                             },
                                             "& .stat-value": {
                                                  transform: "scale(1.05)",
                                             },
                                        },
                                        "&::before": {
                                             content: '""',
                                             position: "absolute",
                                             top: 0,
                                             left: 0,
                                             right: 0,
                                             height: 4,
                                             background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}CC 100%)`,
                                             borderRadius: "3px 3px 0 0",
                                        },
                                   }}
                              >
                                   <Box
                                        sx={{
                                             display: "flex",
                                             alignItems: "flex-start",
                                             justifyContent: "space-between",
                                             mb: 2,
                                        }}
                                   >
                                        <Box>
                                             <Typography
                                                  variant="body2"
                                                  sx={{
                                                       color: "#64748b",
                                                       fontWeight: 500,
                                                       fontSize: "0.875rem",
                                                       textTransform: "uppercase",
                                                       letterSpacing: "0.5px",
                                                       mb: 1,
                                                  }}
                                             >
                                                  {stat.title}
                                             </Typography>
                                             <Typography
                                                  variant="h4"
                                                  className="stat-value"
                                                  sx={{
                                                       fontWeight: 700,
                                                       color: "#1a202c",
                                                       fontSize: { xs: "1.5rem", md: "1.75rem" },
                                                       lineHeight: 1,
                                                       transition: "transform 0.3s ease",
                                                  }}
                                             >
                                                  {stat.value}
                                             </Typography>
                                        </Box>
                                        <Box
                                             className="stat-icon"
                                             sx={{
                                                  width: 56,
                                                  height: 56,
                                                  borderRadius: 3,
                                                  background: `linear-gradient(135deg, ${stat.color}15 0%, ${stat.color}25 100%)`,
                                                  display: "flex",
                                                  alignItems: "center",
                                                  justifyContent: "center",
                                                  transition: "all 0.3s ease",
                                                  border: `1px solid ${stat.color}30`,
                                             }}
                                        >
                                             <stat.icon sx={{ color: stat.color, fontSize: 28 }} />
                                        </Box>
                                   </Box>
                                   <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                        {stat.changeType === "increase" ? (
                                             <KeyboardArrowUp sx={{ color: "#10b981", fontSize: 18 }} />
                                        ) : (
                                             <KeyboardArrowDown sx={{ color: "#ef4444", fontSize: 18 }} />
                                        )}
                                        <Typography
                                             variant="body2"
                                             sx={{
                                                  color:
                                                       stat.changeType === "increase" ? "#10b981" : "#ef4444",
                                                  fontWeight: 600,
                                                  fontSize: "0.8rem",
                                             }}
                                        >
                                             {stat.change}
                                        </Typography>
                                        <Typography
                                             variant="body2"
                                             sx={{
                                                  color: "#94a3b8",
                                                  fontSize: "0.8rem",
                                             }}
                                        >
                                             vs last month
                                        </Typography>
                                   </Box>
                              </Card>
                         </Box>
                    ))}
               </Box>

               {/* Charts and Tables Grid */}
               <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                    {/* Charts Section - Simplified without lazy loading for now */}
                    <Box sx={{ flex: { xs: "1 1 100%", lg: "1 1 65%" } }}>
                         <Card
                              sx={{
                                   p: 3,
                                   borderRadius: 3,
                                   background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                                   border: "1px solid #e2e8f0",
                                   boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                                   mb: 3,
                              }}
                         >
                              <Typography
                                   variant="h6"
                                   sx={{
                                        fontWeight: 600,
                                        color: "#1a202c",
                                        mb: 3,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                   }}
                              >
                                   📊 Performance Analytics
                              </Typography>
                              {/* Placeholder for charts - temporarily showing skeleton */}
                              <ChartSkeleton />
                         </Card>
                    </Box>

                    {/* Stock Alerts */}
                    <Box sx={{ flex: { xs: "1 1 100%", lg: "1 1 32%" } }}>
                         <Card
                              sx={{
                                   p: 3,
                                   borderRadius: 3,
                                   background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                                   border: "1px solid #e2e8f0",
                                   boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                                   mb: 3,
                              }}
                         >
                              <Typography
                                   variant="h6"
                                   sx={{
                                        fontWeight: 600,
                                        color: "#1a202c",
                                        mb: 3,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                   }}
                              >
                                   ⚠️ Stock Alerts
                              </Typography>
                              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                   {stockAlerts.map((item) => (
                                        <Box
                                             key={item.id}
                                             sx={{
                                                  p: 2,
                                                  borderRadius: 2,
                                                  border: "1px solid #e2e8f0",
                                                  background: "#ffffff",
                                                  transition: "all 0.2s ease",
                                                  "&:hover": {
                                                       transform: "translateX(4px)",
                                                       boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                                                  },
                                             }}
                                        >
                                             <Box
                                                  sx={{
                                                       display: "flex",
                                                       justifyContent: "space-between",
                                                       alignItems: "flex-start",
                                                       mb: 1,
                                                  }}
                                             >
                                                  <Typography
                                                       variant="body2"
                                                       sx={{ fontWeight: 600, color: "#1a202c" }}
                                                  >
                                                       {item.name}
                                                  </Typography>
                                                  <Chip
                                                       label={item.status.toUpperCase()}
                                                       size="small"
                                                       sx={{
                                                            backgroundColor: getStatusColor(item.status),
                                                            color: "white",
                                                            fontWeight: 600,
                                                            fontSize: "0.7rem",
                                                       }}
                                                  />
                                             </Box>
                                             <Typography variant="caption" sx={{ color: "#64748b" }}>
                                                  Stock: {item.current} units
                                             </Typography>
                                             <LinearProgress
                                                  variant="determinate"
                                                  value={item.current}
                                                  sx={{
                                                       mt: 1,
                                                       height: 6,
                                                       borderRadius: 3,
                                                       backgroundColor: "#f1f5f9",
                                                       "& .MuiLinearProgress-bar": {
                                                            backgroundColor: getStatusColor(item.status),
                                                            borderRadius: 3,
                                                       },
                                                  }}
                                             />
                                        </Box>
                                   ))}
                              </Box>
                         </Card>
                    </Box>

                    {/* Recent Transactions */}
                    <Box sx={{ flex: "1 1 100%" }}>
                         <Card
                              sx={{
                                   borderRadius: 3,
                                   background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                                   border: "1px solid #e2e8f0",
                                   boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                                   overflow: "hidden",
                              }}
                         >
                              <Box sx={{ p: 3, borderBottom: "1px solid #e2e8f0" }}>
                                   <Typography
                                        variant="h6"
                                        sx={{
                                             fontWeight: 600,
                                             color: "#1a202c",
                                             display: "flex",
                                             alignItems: "center",
                                             gap: 1,
                                        }}
                                   >
                                        💳 Recent Transactions
                                   </Typography>
                              </Box>
                              <TableContainer>
                                   <Table>
                                        <TableHead>
                                             <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                                                  <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                                                       Transaction ID
                                                  </TableCell>
                                                  <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                                                       Customer
                                                  </TableCell>
                                                  <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                                                       Amount
                                                  </TableCell>
                                                  <TableCell sx={{ fontWeight: 600, color: "#475569" }}>
                                                       Status
                                                  </TableCell>
                                             </TableRow>
                                        </TableHead>
                                        <TableBody>
                                             {recentTransactions.map((transaction) => (
                                                  <TableRow
                                                       key={transaction.id}
                                                       sx={{
                                                            "&:hover": {
                                                                 backgroundColor: "#f8fafc",
                                                                 cursor: "pointer",
                                                            },
                                                       }}
                                                  >
                                                       <TableCell
                                                            sx={{
                                                                 fontFamily: "monospace",
                                                                 color: "#667eea",
                                                                 fontWeight: 600,
                                                            }}
                                                       >
                                                            #{transaction.id}
                                                       </TableCell>
                                                       <TableCell sx={{ fontWeight: 500 }}>
                                                            {transaction.customer}
                                                       </TableCell>
                                                       <TableCell sx={{ fontWeight: 600, color: "#1a202c" }}>
                                                            ₹{transaction.amount.toLocaleString()}
                                                       </TableCell>
                                                       <TableCell>
                                                            <Chip
                                                                 label={transaction.paymentStatus}
                                                                 color={
                                                                      getPaymentStatusColor(
                                                                           transaction.paymentStatus
                                                                      ) as any
                                                                 }
                                                                 size="small"
                                                                 sx={{ fontWeight: 600 }}
                                                            />
                                                       </TableCell>
                                                  </TableRow>
                                             ))}
                                        </TableBody>
                                   </Table>
                              </TableContainer>
                         </Card>
                    </Box>
               </Box>
          </Box>
     );
}