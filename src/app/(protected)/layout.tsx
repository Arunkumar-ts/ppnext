"use client";

import ProtectedLayout from "@/components/ProtectedLayout";
import { AppBar, Autocomplete, Avatar, Box, Divider, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Menu, MenuItem, TextField, Toolbar, Typography } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import { Person } from "@mui/icons-material";
import { useAuthStore } from "@/store/authStore";
import { useState } from "react";
import LockOutlineIcon from '@mui/icons-material/LockOutline';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import { usePathname, useRouter } from "next/navigation";
import ProfitPeakLogo from "@/components/dashboard/ProfitPeakLogo";
import { AccountBalance, AccountTree, Action, Badge, Balance, BOM, Calculate, Code, EventAvailable, GRN, Group, Inventory2, Module, Production, PurchaseOrder, Receipt, RequestForQuotation, Settings, StoreIcon, SupplierQuotation } from "@/style/icons";
import { MenuItemComponent } from "@/components/dashboard/SideMenu";
import UserProfileDialog from "@/components/dashboard/UserProfileDialog";
import ChangePasswordDialog from "@/components/dashboard/ChangePasswordDialog";

interface MenuItems {
  text: string;
  icon?: React.ReactNode;
  path?: string;
  hasSubmenu?: boolean;
  submenu?: MenuItems[];
}

export default function DashboardLayout({ children} : Readonly<{
  children: React.ReactNode;
}>) {

  const drawerWidth = 280;
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(
    null
  );
  const [branches, setBranches] = useState<{ BranchName: string }[]>([]);
  const [filterBranch, setFilterBranch] = useState<{ BranchName: string } | null>(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [changePasswordDialogOpen, setChangePasswordDialogOpen] = useState(false);

  const [inventoryMenuOpen, setInventoryMenuOpen] = useState(false);
  const [financialMenuOpen, setFinancialMenuOpen] = useState(false);

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchor(event.currentTarget);
  }

  const handleUserMenuClose = () => {
    setUserMenuAnchor(null);
  }

  const handleLogout = () => {
    handleUserMenuClose();
    logout();
    router.push("/login");
  }

  const handleProfileDialogOpen = () => {
    handleUserMenuClose();
    setProfileDialogOpen(true);
  }

  const handleChangePasswordDialogOpen = () => {
    handleUserMenuClose();
    setChangePasswordDialogOpen(true);
  }

  const handleChangePasswordDialogClose = () => {
    setChangePasswordDialogOpen(false);
  }

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  }

  const handleProfileDialogClose =() => {
    setProfileDialogOpen(false);
  }

  const menuItems: MenuItems[] = [
    {
      text: "Inventory Management",
      icon: <Inventory2 />,
      path: "/inventory",
      hasSubmenu: true,
      submenu: [
        {
          text: "Masters",
          hasSubmenu: true,
          submenu: [
            ...(user?.roleDetails?.RoleName &&
              user?.roleDetails.RoleName.toLowerCase().includes("admin")
              ? [
                {
                  text: "User Management",
                  path: "/inventory/master/users",
                  icon: <Group />,
                },
                {
                  text: "Role Master",
                  path: "/inventory/master/roles",
                  icon: <Badge />,
                },
                {
                  text: "Role Permission",
                  path: "/inventory/master/role-permission",
                  icon: <Code />,
                },
                {
                  text: "User Branch Mapping",
                  path: "/inventory/master/user-branch-mapping",
                  icon: <AccountTree />,
                },
                {
                  text: "Module Master",
                  path: "/inventory/master/modules",
                  icon: <Module />,
                },
                {
                  text: "Action Master",
                  path: "/inventory/master/actions",
                  icon: <Action />,
                },
              ]
              : []),
            ...(user?.roleDetails?.RoleName &&
              user?.roleDetails.RoleName.toLowerCase().includes("manager")
              ? [
                {
                  text: "User Management",
                  path: "/inventory/master/users",
                  icon: <Group />,
                },
                {
                  text: "Role Master",
                  path: "/inventory/master/roles",
                  icon: <Badge />,
                },
                {
                  text: "Role Permission",
                  path: "/inventory/master/role-permission",
                  icon: <Code />,
                },
                {
                  text: "User Branch Mapping",
                  path: "/inventory/master/user-branch-mapping",
                  icon: <AccountTree />,
                },
              ]
              : []),
            {
              text: "Company Master",
              path: "/inventory/master/company",
              icon: <Settings />,
            },
            {
              text: "Branch Types",
              path: "/inventory/master/branch-types",
              icon: <Group />,
            },
            {
              text: "Branch Master",
              path: "/inventory/master/branches",
              icon: <StoreIcon />,
            },
            {
              text: "Brand Master",
              path: "/inventory/master/brand",
              icon: <StoreIcon />,
            },
            {
              text: "Tax Master",
              path: "/inventory/master/taxes",
              icon: <Calculate />,
            },
            {
              text: "Unit Master",
              path: "/inventory/master/units",
              icon: <Balance />,
            },
            {
              text: "Category Master",
              path: "/inventory/master/categories",
              icon: <AccountTree />,
            },
            {
              text: "Subcategory Master",
              path: "/inventory/master/subcategories",
              icon: <AccountTree />,
            },
            {
              text: "Item Master",
              path: "/inventory/master/items",
              icon: <Inventory2 />,
            },
            {
              text: "BOM Master",
              path: "/inventory/master/bom",
              icon: <BOM />,
            },
            {
              text: "Vendor Category Master",
              path: "/inventory/master/vendor-category",
              icon: <Group />,
            },
            {
              text: "Warehouse Master",
              path: "/inventory/master/warehouse",
              icon: <StoreIcon />,
            },
            {
              text: "Vendor Master",
              path: "/inventory/master/vendor",
              icon: <Group />,
            },
            {
              text: "Opening stock",
              path: "/inventory/master/opening-stock",
              icon: <Receipt />,
            },
          ],
        },
        {
          text: "Transactions",
          hasSubmenu: true,
          submenu: [
            {
              text: "Production",
              path: "/inventory/transaction/production",
              icon: <Production />,
            },
            {
              text: "RFQ",
              path: "/inventory/transaction/rfq",
              icon: <RequestForQuotation />,
            },
            {
              text: "Quotation",
              path: "/inventory/transaction/supplier-quotation",
              icon: <SupplierQuotation />,
            },
            {
              text: "Purchase Order",
              path: "/inventory/transaction/purchase-order",
              icon: <PurchaseOrder />,
            },
            {
              text: "GRN",
              path: "/inventory/transaction/grn",
              icon: <GRN />,
            },
          ],
        },
      ],
    },
    {
      text: "Financial Management",
      icon: <AccountBalance />,
      path: "/accounts",
      hasSubmenu: true,
      submenu: [
        {
          text: "Masters",
          hasSubmenu: true,
          submenu: [
            {
              text: "Accounting Years",
              path: "/accounts/master/accounting-years",
              icon: <EventAvailable />,
            },
          ],
        },
      ],
    },
  ];

  const drawer = (
    <Box
      sx={{
        height: "100%",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        scrollbarWidth: "none", 
        msOverflowStyle: "none",
        "&::-webkit-scrollbar": {
          display: "none",
        },
      }}
    >
      <Box
        sx={{
          py: 1.5,
          px: 2,
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: 130,
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            height: "100%",
            justifyContent: "center",
          }}
        >
          <ProfitPeakLogo height={90} width="auto" />
          {user && (
            <Typography
              variant="caption"
              sx={{
                opacity: 0.9,
                textAlign: "center",
                fontWeight: 500,
                mt: 0.5,
                fontSize: "0.7rem",
              }}
            >
              {user.branch?.BranchCode}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Navigation */}
      <Box sx={{ flex: 1, p: 2 }}>
        <List sx={{ p: 0 }}>
          {menuItems.map((item, index) => (
            <Box key={item.text}>
              <MenuItemComponent
                item={item}
                location={pathname}
                inventoryMenuOpen={inventoryMenuOpen}
                setInventoryMenuOpen={setInventoryMenuOpen}
                financialMenuOpen={financialMenuOpen}
                setFinancialMenuOpen={setFinancialMenuOpen}
              />
              {index < menuItems.length - 1 && <Box sx={{ my: 1 }} />}
            </Box>
          ))}
        </List>
      </Box>

      {/* Settings Section */}
      <Box sx={{ p: 2, borderTop: "1px solid #f1f5f9" }}>
        <ListItem disablePadding>
          <ListItemButton
            sx={{
              borderRadius: 1,
              color: "#64748b",
              "&:hover": { backgroundColor: "rgba(100, 116, 139, 0.1)" },
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: 32 }}>
              <Settings />
            </ListItemIcon>
            <ListItemText
              primary={<Typography variant="body2">Settings</Typography>}
            />
          </ListItemButton>
        </ListItem>
      </Box>
    </Box>
  );

  return (
  <ProtectedLayout>
    <Box sx={{ display: "flex" }}>
        <AppBar
          position="fixed"
          sx={{
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            ml: { sm: `${drawerWidth}px` },
            backgroundColor: "white",
            color: "#1a202c",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
            borderBottom: "1px solid #f1f5f9",
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: "none" } }}
            >
              <MenuIcon />
            </IconButton>

            {/* Styled Inventory Management Title */}
            <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column", textAlign:"center" }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  fontSize: "1.4rem",
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "0.5px",
                  lineHeight: 1.2,
                }}
              >
                Inventory Management
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#64748b",
                  fontWeight: 500,
                  fontSize: "0.75rem",
                  lineHeight: 1,
                }}
              >
                Real-time Dashboard & Analytics
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {/* User info */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Autocomplete
                  options={branches}
                  getOptionLabel={(option) => option.BranchName || "No Branch"}
                  disableClearable
                  value={filterBranch || undefined}
                  onChange={(_, newValue) => setFilterBranch(newValue)}
                  size="small"
                  sx={{
                    minWidth: 200,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                      height: 38,
                      paddingRight: "4px !important",
                      backgroundColor: "#f8f9fa",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                      "&:hover": {
                        backgroundColor: "#f1f5f9",
                      },
                      "&.Mui-focused": {
                        backgroundColor: "#eef2ff",
                        boxShadow: "0 4px 12px rgba(102,126,234,0.25)",
                      },
                      "& fieldset": {
                        border: "none",
                      },
                    },
                    "& .MuiAutocomplete-input": {
                      padding: "0 6px 0 10px !important",
                      fontSize: "1rem",
                      fontWeight: 500,
                      color: "#1e293b",
                      textAlign: "right",
                    },
                    "& .MuiAutocomplete-endAdornment": {
                      right: 4,
                      color: "#667eea",
                    },
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Select Branch"
                      variant="standard"
                      InputProps={{
                        ...params.InputProps,
                        disableUnderline: true,
                        endAdornment: <>{params.InputProps.endAdornment}</>,
                      }}
                    />
                  )}
                />
                <IconButton onClick={handleUserMenuOpen} sx={{ p: 0 }}>
                  <Avatar
                    sx={{ width: 32, height: 32, backgroundColor: "#667eea" }}
                  >
                    {user?.FullName.charAt(0).toUpperCase() ||
                      user?.UserName.charAt(0).toUpperCase() || <Person />}
                  </Avatar>
                </IconButton>
              </Box>
            </Box>
          </Toolbar>
        </AppBar>

        <Menu
          anchorEl={userMenuAnchor}
          open={Boolean(userMenuAnchor)}
          onClose={handleUserMenuClose}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          <MenuItem onClick={handleProfileDialogOpen}>
            <ListItemIcon>
              <Person fontSize="small" />
            </ListItemIcon>
            View Profile
          </MenuItem>
          <MenuItem onClick={handleChangePasswordDialogOpen}>
            <ListItemIcon>
              <LockOutlineIcon fontSize="small" />
            </ListItemIcon>
            Change Password
          </MenuItem>
          <MenuItem onClick={handleUserMenuClose}>
            <ListItemIcon>
              <SettingsIcon fontSize="small" />
            </ListItemIcon>
            Settings
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout}>
            <ListItemIcon>
              <LogoutIcon fontSize="small" />
            </ListItemIcon>
            Logout
          </MenuItem>
        </Menu>

        <Box
          component="nav"
          sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
          aria-label="navigation"
        >
          {/* Mobile drawer */}
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              display: { xs: "block", sm: "none" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: drawerWidth,
              },
            }}
          >
            {drawer}
          </Drawer>
          {/* Desktop drawer */}
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: "none", sm: "block" },
              "& .MuiDrawer-paper": {
                boxSizing: "border-box",
                width: drawerWidth,
              },
            }}
            open
          >
            {drawer}
          </Drawer>
        </Box>

        <Box
          component="main"
          sx={{ flexGrow: 1, width: { sm: `calc(100% - ${drawerWidth}px)` } }}
        >
          <Toolbar />
          <Box sx={{ p: 3 }}>
            {children}
          </Box>
        </Box>

        {profileDialogOpen && (
          <UserProfileDialog
            open={profileDialogOpen}
            onClose={handleProfileDialogClose}
            user={user}
          />
        )}

        {changePasswordDialogOpen && (
          <ChangePasswordDialog
            open={changePasswordDialogOpen}
            onClose={handleChangePasswordDialogClose}
            UserId={user?.UserID || ""}
          />
        )}

    </Box>
  </ProtectedLayout>);
}
