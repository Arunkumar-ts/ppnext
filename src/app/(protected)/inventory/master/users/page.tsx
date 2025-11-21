"use client";

import { useAuthStore } from "@/store/authStore";
import { customSwalStyles } from "@/util/sweetAlertUtils";
import { useCallback, useEffect, useState } from "react";
import {
  DataGrid,
  GridColDef,
  GridActionsCellItem,
  GridRowParams,
  GridPaginationModel,
} from "@mui/x-data-grid";
import { Branch, UserListFilters, UserListParams, UserRegistration, UserRole } from "@/types";
import { permissionService } from "@/services/permissionService";
import { PermissionModules } from "@/constants/permissions";
import { userRegistrationService } from "@/services/userRegistrationService";
import Swal from "sweetalert2";
import { alpha, Autocomplete, Box, Button, Chip, Fade, FormControl, IconButton, InputAdornment, InputLabel, Menu, MenuItem, Paper, Select, Stack, TextField, Tooltip, Typography } from "@mui/material";
import { Add, Badge, Business, Clear, Delete, Edit, Email, Lock, LockOpen, MoreVert, Person, Phone, Refresh, Search } from "@/style/icons";
import CommonAccessDenied from "@/components/common/CommonAccessDenied";
import CommonDeleteDialog from "@/components/common/CommonDeleteDialog";
import UserRegistrationForm from "@/components/userRegister/UserRegistrationForm";

const UserPage = () => {
  useEffect(() => {
    if (typeof document !== "undefined") {
      const existingStyle = document.getElementById("swal-custom-styles");
      if (!existingStyle) {
        const styleElement = document.createElement("style");
        styleElement.id = "swal-custom-styles";
        styleElement.textContent = customSwalStyles;
        document.head.appendChild(styleElement);
      }
    }

    return () => {
      if (typeof document !== "undefined") {
        const existingStyle = document.getElementById("swal-custom-styles");
        if (existingStyle) {
          document.head.removeChild(existingStyle);
        }
      }
    };
  }, []);
  const { user } = useAuthStore();
  const [users, setUsers] = useState<UserRegistration[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [editUser, setEditUser] = useState<UserRegistration | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedUser, setSelectedUser] = useState<UserRegistration | null>(
    null
  );
  const [permissions, setPermissions] = useState<{
    read: boolean | null;
    create: boolean | null;
    update: boolean | null;
    delete: boolean | null;
  }>({
    read: null,
    create: null,
    update: null,
    delete: null,
  });
  const [filters, setFilters] = useState<UserListFilters>({
    search: "",
    roleId: undefined,
    branchId: undefined,
    isActive: undefined,
  });
  const [filterOptionsLoading, setFilterOptionsLoading] = useState(false);
  const [permissionsLoading, setPermissionsLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 10,
  });
  const [totalCount, setTotalCount] = useState(0);
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserRegistration | null>(
    null
  );
  const [isDeleting, setIsDeleting] = useState(false);


  const loadPermissions = useCallback(async () => {
    if (
      user?.roleDetails?.RoleName &&
      user?.roleDetails?.RoleName?.toLowerCase().includes("admin")
    ) {
      setPermissions({
        read: true,
        create: true,
        update: true,
        delete: true,
      });
    } else {
      setPermissionsLoading(true);
      const perms = await permissionService.getPermissions(PermissionModules.USER_MASTER);
      setPermissions(perms);
      setPermissionsLoading(false);
    }
  }, []);

  const loadFilterOptions = async (): Promise<void> => {
    try {
      setFilterOptionsLoading(true);
      const [rolesData, branchesData] = await Promise.all([
        userRegistrationService.getRoles(),
        userRegistrationService.getBranches(),
      ]);

      setRoles(rolesData ? rolesData : []);
      setBranches(branchesData ? branchesData : []);
    } catch (error: any) {
      console.error("Error loading filter options:", error);
      setRoles([]);
      setBranches([]);

      await Swal.fire({
        title: "Error",
        text: error.message,
        icon: "warning",
      });
    } finally {
      setFilterOptionsLoading(false);
    }
  };

  const loadUsers = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      const params: UserListParams = {
        page: paginationModel.page + 1,
        limit: paginationModel.pageSize,
        isActive: filters.isActive,
      };

      if (filters.search) params.search = filters.search;
      if (filters.roleId) params.roleId = filters.roleId;
      if (filters.branchId) params.branchId = filters.branchId;

      const response = await userRegistrationService.getUsers(params);

      if (response.data) {
        setUsers(response.data);
        setTotalCount(response.total);
      } else {
        setUsers([]);
        setTotalCount(0);
        await Swal.fire({
          title: "Error fetching Users",
          text: response.message,
          icon: "error",
        });
      }
    } catch (error: any) {
      console.log("Error fetching users", error.message);
      setUsers([]);
      setTotalCount(0);
      await Swal.fire({
        title: "Error",
        text: error.message,
        icon: "warning",
      });
    } finally {
      setLoading(false);
    }
  }, [
    paginationModel,
    filters.search,
    filters.roleId,
    filters.branchId,
    filters.isActive,
  ]);

  const handleCreateUser = (): void => {
    setFormMode("create");
    setEditUser(null);
    setFormOpen(true);
  };

  const handleEditUser = (user: UserRegistration): void => {
    setFormMode("edit");
    setEditUser(user);
    setFormOpen(true);
    handleMenuClose();
  };

  const handleDeleteUser = async (user: UserRegistration): Promise<void> => {
    if (!user) {
      return;
    }
    handleMenuClose();
    setUserToDelete(user);
    setDeleteDialogOpen(true);
  };

  const confirmDeleteUser = async () => {
    if (!userToDelete?.id) return;

    setIsDeleting(true);
    try {
      const response = await userRegistrationService.deleteUser(
        userToDelete.id
      );
      setIsDeleting(false);
      setDeleteDialogOpen(false);
      setUserToDelete(null);
      if (!response.success) {
        await Swal.fire({
          title: "Delete Failed",
          text: response.message,
          icon: "error",
          confirmButtonColor: "#ef4444",
        });
      }
      await Swal.fire({
        title: "Deleted!",
        text: `User "${userToDelete.fullName}" has been deleted successfully.`,
        icon: "success",
        timer: 1000,
      });
      await loadUsers();
    } catch (error: any) {
      console.error("Error deleting user:", error);
      await Swal.fire({
        title: "Error",
        text: error.message,
        icon: "warning",
      });
    }
  };

  const handleToggleStatus = async (user: UserRegistration): Promise<void> => {
    if (!user) {
      await Swal.fire({
        title: "Error",
        text: "Invalid user data. Please try again.",
        icon: "error",
      });
      handleMenuClose();
      return;
    }

    try {
      const response = await userRegistrationService.toggleUserStatus(user.id);
      if (!response.success) {
        await Swal.fire({
          title: "Toggle Failed",
          text: response.message,
          icon: "error",
          confirmButtonColor: "#ef4444",
        });
        return;
      }
      await Swal.fire({
        title: "Success!",
        text: `User has been ${user.isActive ? "Deactivated" : "Activated"
          } successfully.`,
        icon: "success",
        timer: 1000,
        showConfirmButton: false,
      });

      await loadUsers();
    } catch (error: any) {
      await Swal.fire({
        title: "Error",
        text: error.message,
        icon: "warning",
      });
    }
    handleMenuClose();
  };

  const handleResetPassword = async (user: UserRegistration): Promise<void> => {
    if (!user) {
      await Swal.fire({
        title: "Error",
        text: "Invalid user data. Please try again.",
        icon: "error",
      });
      handleMenuClose();
      return;
    }

    const { value: newPassword } = await Swal.fire({
      title: "Reset Password",
      text: `Reset password for "${user.fullName || "this user"}"`,
      input: "text",
      inputLabel: "New Password",
      inputPlaceholder: "Enter new password",
      inputAttributes: {
        autocapitalize: "off",
        autocorrect: "off",
      },
      showCancelButton: true,
      confirmButtonText: "Reset Password",
      cancelButtonText: "Cancel",
      inputValidator: (value) => {
        if (!value) {
          return "Password is required";
        }
        if (value.length < 8) {
          return "Password must be at least 8 characters long";
        }
        if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
          return "Password must contain at least one uppercase letter, one lowercase letter, and one number";
        }
        return null;
      },
    });

    if (newPassword) {
      try {
        const response = await userRegistrationService.resetUserPassword(
          user.id,
          newPassword
        );
        if (!response.success) {
          await Swal.fire({
            title: "Delete Failed",
            text: response.message,
            icon: "error",
            confirmButtonColor: "#ef4444",
          });
        }
        await Swal.fire({
          title: "Success!",
          text: "Password has been reset successfully.",
          icon: "success",
          timer: 1000,
          showConfirmButton: false,
        });
        await loadUsers();
      } catch (error: any) {
        await Swal.fire({
          title: "Error",
          text: error.message,
          icon: "warning",
        });
      }
    }
    handleMenuClose();
  };

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    user: UserRegistration
  ): void => {
    setAnchorEl(event.currentTarget);
    setSelectedUser(user);
  };

  const handleMenuClose = (): void => {
    setAnchorEl(null);
    setSelectedUser(null);
  };

  const handleFormSuccess = (): void => {
    if (formMode === "create") {
      setPaginationModel((prev) => ({ ...prev, page: 0 }));
    }
    loadUsers();
  };

  const handleFilterChange = (
    field: keyof UserListFilters,
    value: string | number | boolean | undefined
  ): void => {
    setPaginationModel((prev) => ({ ...prev, page: 0 }));
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const clearFilters = (): void => {
    setPaginationModel((prev) => ({ ...prev, page: 0 }));
    setFilters({
      search: "",
      roleId: undefined,
      branchId: undefined,
      isActive: undefined,
    });
  };

  const columns: GridColDef[] = [
    {
      field: "fullName",
      headerName: "User Information",
      width: 280,
      sortable: false,
      renderCell: (params) => (
        <Box display="flex" alignItems="center" gap={2} sx={{ py: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              padding: "8px",
              backgroundColor: "#6366f1",
            }}
          >
            <Person sx={{ color: "white" }} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                color: "#1e293b",
                fontSize: "0.95rem",
                lineHeight: 1.3,
                mb: 0.25,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {params.row.fullName}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "#64748b",
                fontSize: "0.825rem",
                fontWeight: 500,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              @{params.row.username}
            </Typography>
          </Box>
        </Box>
      ),
    },
    {
      field: "email",
      headerName: "Contact Details",
      width: 280,
      sortable: false,
      renderCell: (params) => (
        <Box sx={{ py: 1 }}>
          <Box display="flex" alignItems="center" gap={1.5} mb={0.75}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 20,
                height: 20,
                borderRadius: "50%",
                backgroundColor: alpha("#3b82f6", 0.1),
              }}
            >
              <Email sx={{ fontSize: "0.75rem", color: "#3b82f6" }} />
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: "#334155",
                fontSize: "0.85rem",
                fontWeight: 500,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                flex: 1,
              }}
            >
              {params.row.email}
            </Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={1.5}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 20,
                height: 20,
                borderRadius: "50%",
                backgroundColor: alpha("#10b981", 0.1),
              }}
            >
              <Phone sx={{ fontSize: "0.75rem", color: "#10b981" }} />
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: "#64748b",
                fontSize: "0.8rem",
                fontWeight: 500,
              }}
            >
              {params.row.mobileNumber || "No phone"}
            </Typography>
          </Box>
        </Box>
      ),
    },
    {
      field: "role",
      headerName: "Role",
      width: 180,
      sortable: false,
      headerAlign: "center",
      renderCell: (params) => {
        let roleName = params.row.role;
        return (
          <Box
            sx={{
              py: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
            }}
          >
            <Chip
              icon={<Badge sx={{ fontSize: "0.8rem" }} />}
              label={roleName}
              size="small"
              sx={{
                background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                color: "white",
                fontWeight: 700,
                fontSize: "0.75rem",
                height: 32,
                minWidth: "120px",
                maxWidth: "12px",
                paddingLeft: "10px",
                "& .MuiChip-icon": {
                  color: "white",
                },
                "& .MuiChip-label": {
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  paddingLeft: "8px",
                  paddingRight: "12px",
                },
              }}
            />
          </Box>
        );
      },
    },
    {
      field: "branch",
      headerName: "Branch",
      width: 200,
      sortable: false,
      headerAlign: "center",
      renderCell: (params) => {
        let branchName = params.row.branch.BranchName || "No Branch";
        return (
          <Box
            sx={{
              py: 1,
              display: "flex",
              alignItems: "center",
              height: "100%",
              justifyContent: "center",
            }}
          >
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              gap={1.5}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  backgroundColor: alpha("#6366f1", 0.1),
                }}
              >
                <Business sx={{ fontSize: "0.85rem", color: "#6366f1" }} />
              </Box>
              <Typography
                variant="body2"
                sx={{
                  color: "#374151",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  flex: 1,
                }}
              >
                {branchName}
              </Typography>
            </Box>
          </Box>
        );
      },
    },
    {
      field: "isActive",
      headerName: "Status",
      width: 120,
      sortable: false,
      headerAlign: "center",
      renderCell: (params) => (
        <Box
          sx={{
            py: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
          }}
        >
          <Chip
            label={params.row.isActive ? "Active" : "Inactive"}
            size="small"
            sx={{
              background: params.row.isActive
                ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                : "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
              color: "white",
              fontWeight: 700,
              fontSize: "0.75rem",
              minWidth: 80,
              height: 32,
              "&:hover": {
                background: params.row.isActive
                  ? "linear-gradient(135deg, #059669 0%, #047857 100%)"
                  : "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
              },
            }}
          />
        </Box>
      ),
    },
    {
      field: "lastLogin",
      headerName: "Last Login",
      width: 160,
      sortable: false,
      headerAlign: "center",
      renderCell: (params) => (
        <Box
          sx={{
            py: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: "#64748b",
              fontSize: "0.8rem",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            {params.row.lastLogin
              ? new Date(params.row.lastLogin).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
              : "Never"}
          </Typography>
          {params.row.lastLogin && (
            <Typography
              variant="caption"
              sx={{
                color: "#9ca3af",
                fontSize: "0.7rem",
                fontWeight: 500,
                textAlign: "center",
                mt: 0.25,
              }}
            >
              {new Date(params.row.lastLogin).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Typography>
          )}
        </Box>
      ),
    },
  ];

  if (permissions.update || permissions.delete) {
    columns.push({
      field: "actions",
      type: "actions",
      headerName: "Actions",
      width: 160,
      getActions: (params: GridRowParams) => {
        const actions: any = [];

        if (permissions.update) {
          actions.push(
            <GridActionsCellItem
              key="edit"
              icon={
                <Tooltip title="Edit User" placement="top">
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: alpha("#3b82f6", 0.1),
                      transition: "all 0.2s ease",
                      "&:hover": {
                        backgroundColor: alpha("#3b82f6", 0.2),
                        transform: "scale(1.1)",
                      },
                    }}
                  >
                    <Edit sx={{ color: "#3b82f6", fontSize: "1rem" }} />
                  </Box>
                </Tooltip>
              }
              label="Edit"
              onClick={() => handleEditUser(params.row as UserRegistration)}
            />
          );
        }

        if (permissions.delete) {
          actions.push(
            <GridActionsCellItem
              key="delete"
              icon={
                <Tooltip title="Delete User" placement="top">
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: alpha("#ef4444", 0.1),
                      transition: "all 0.2s ease",
                      "&:hover": {
                        backgroundColor: alpha("#ef4444", 0.2),
                        transform: "scale(1.1)",
                      },
                    }}
                  >
                    <Delete sx={{ color: "#ef4444", fontSize: "1rem" }} />
                  </Box>
                </Tooltip>
              }
              label="Delete"
              onClick={() => handleDeleteUser(params.row as UserRegistration)}
            />
          );
        }

        if (permissions.update) {
          actions.push(
            <GridActionsCellItem
              key="more"
              icon={
                <Tooltip title="More Actions" placement="top">
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: alpha("#64748b", 0.1),
                      transition: "all 0.2s ease",
                      "&:hover": {
                        backgroundColor: alpha("#667eea", 0.15),
                        transform: "scale(1.1)",
                      },
                    }}
                  >
                    <MoreVert sx={{ color: "#64748b", fontSize: "1rem" }} />
                  </Box>
                </Tooltip>
              }
              label="More"
              onClick={(event) =>
                handleMenuOpen(event, params.row as UserRegistration)
              }
            />
          );
        }

        return actions;
      },
    });
  }

  const hasActiveFilters = Boolean(
    filters.search ||
    filters.roleId ||
    filters.branchId ||
    filters.isActive !== undefined
  );

  useEffect(() => {
    loadPermissions();
    loadFilterOptions();
  }, []);

  useEffect(() => {
    loadUsers();
  }, [
    paginationModel,
    filters.search,
    filters.roleId,
    filters.branchId,
    filters.isActive,
  ]);


  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {!permissionsLoading &&
        !filterOptionsLoading &&
        permissions.read === false ? (
        <CommonAccessDenied />
      ) : (
        <>
          <Paper
            elevation={0}
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              p: 4,
              borderRadius: 0,
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background:
                  'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
                pointerEvents: "none",
              },
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              position="relative"
              zIndex={1}
            >
              <Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    mb: 1,
                    textShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  }}
                >
                  User Management
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    opacity: 0.9,
                    fontSize: "1.1rem",
                  }}
                >
                  Manage user accounts, roles, and permissions
                </Typography>
              </Box>
              <Box display="flex" gap={2}>
                <Tooltip title="Refresh Data">
                  <span>
                    <IconButton
                      onClick={() => loadUsers()}
                      disabled={loading}
                      sx={{
                        color: "white",
                        padding: 1.5,
                        backgroundColor: alpha("#ffffff", 0.1),
                        "&:hover": {
                          backgroundColor: alpha("#ffffff", 0.2),
                        },
                      }}
                    >
                      <Refresh />
                    </IconButton>
                  </span>
                </Tooltip>
                {permissions.create && (
                  <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={handleCreateUser}
                    sx={{
                      backgroundColor: "white",
                      color: "#667eea",
                      fontWeight: 600,
                      px: 3,
                      py: 1.5,
                      borderRadius: 2,
                      textTransform: "none",
                      fontSize: "0.95rem",
                      boxShadow: "0 4px 14px 0 rgba(255,255,255,0.2)",
                      "&:hover": {
                        backgroundColor: "#f8fafc",
                        transform: "translateY(-1px)",
                        boxShadow: "0 6px 20px 0 rgba(255,255,255,0.3)",
                      },
                    }}
                  >
                    Add New User
                  </Button>
                )}
              </Box>
            </Box>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderBottom: "1px solid #e2e8f0",
              backgroundColor: "#fafafa",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                gap: { xs: 2, md: 3 },
                alignItems: { xs: "stretch", md: "flex-end" },
                width: "100%",
              }}
            >
              <Box
                sx={{
                  flex: { xs: "1", md: "2" },
                  minWidth: { xs: "100%", md: "300px" },
                }}
              >
                <TextField
                  fullWidth
                  placeholder="Search users by name, email, or username..."
                  value={filters.search}
                  size="small"
                  onChange={(e) =>
                    handleFilterChange("search", e.target.value || undefined)
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: "#64748b" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "white",
                      borderRadius: 2,
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#667eea",
                      },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#667eea",
                      },
                    },
                  }}
                />
              </Box>

              {/* Filter Controls Container */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  flex: { xs: "1", md: "3" },
                  gap: 2,
                  alignItems: "center",
                }}
              >
                {/* Role Filter */}
                <Box sx={{ flex: 1 }}>
                  <Autocomplete
                    size="small"
                    fullWidth
                    options={roles}
                    loading={filterOptionsLoading}
                    getOptionLabel={(option) => option.name || "No Role"}
                    value={roles.find((r) => r.id === filters.roleId) || null}
                    onChange={(_, newValue) =>
                      handleFilterChange(
                        "roleId",
                        newValue ? newValue.id : undefined
                      )
                    }
                    ListboxProps={{
                      style: {
                        overflowY: "auto",
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                      },
                      sx: {
                        "&::-webkit-scrollbar": {
                          display: "none",
                        },
                      },
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Role"
                        placeholder="Select Roles"
                        sx={{
                          backgroundColor: "white",
                          borderRadius: 2,
                        }}
                      />
                    )}
                  />
                </Box>

                {/* Branch Filter */}
                <Box sx={{ flex: 1 }}>
                  <Autocomplete
                    size="small"
                    fullWidth
                    options={branches}
                    loading={filterOptionsLoading}
                    getOptionLabel={(option) => option.name || "No Branch"}
                    value={
                      branches.find((b) => b.id === filters.branchId) || null
                    }
                    onChange={(_, newValue) =>
                      handleFilterChange(
                        "branchId",
                        newValue ? newValue.id : undefined
                      )
                    }
                    ListboxProps={{
                      style: {
                        overflowY: "auto",
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                      },
                      sx: {
                        "&::-webkit-scrollbar": {
                          display: "none",
                        },
                      },
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Branch"
                        placeholder="Select Branch"
                        sx={{
                          backgroundColor: "white",
                          borderRadius: 2,
                        }}
                      />
                    )}
                  />
                </Box>

                {/* Status Filter */}
                <Box sx={{ flex: 1 }}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Status</InputLabel>
                    <Select
                      value={
                        filters.isActive !== undefined
                          ? filters.isActive
                            ? "active"
                            : "inactive"
                          : ""
                      }
                      label="Status"
                      onChange={(e) => {
                        const value = e.target.value as string;
                        handleFilterChange(
                          "isActive",
                          value === ""
                            ? undefined
                            : value === "active"
                              ? true
                              : false
                        );
                      }}
                      sx={{
                        backgroundColor: "white",
                        borderRadius: 2,
                      }}
                    >
                      <MenuItem value="">All Status</MenuItem>
                      <MenuItem value="active">Active</MenuItem>
                      <MenuItem value="inactive">Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </Box>

                {/* Clear Button */}
                {hasActiveFilters && (
                  <Box>
                    <Tooltip title="Clear All Filters">
                      <IconButton
                        onClick={clearFilters}
                        disabled={!hasActiveFilters}
                        sx={{
                          color: hasActiveFilters ? "#667eea" : "#9ca3af",
                          backgroundColor: hasActiveFilters
                            ? alpha("#667eea", 0.1)
                            : "transparent",
                          "&:hover": {
                            backgroundColor: hasActiveFilters
                              ? alpha("#667eea", 0.2)
                              : alpha("#9ca3af", 0.1),
                          },
                        }}
                      >
                        <Clear sx={{ color: "#64748b" }} />
                      </IconButton>
                    </Tooltip>
                  </Box>
                )}
              </Box>
            </Box>

            {/* Filter Summary */}
            {hasActiveFilters && (
              <Fade in={hasActiveFilters}>
                <Box mt={2} pt={2} borderTop="1px solid #e2e8f0">
                  <Typography variant="body2" color="text.secondary" mb={1}>
                    Active Filters:
                  </Typography>
                  <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                    {filters.search && (
                      <Chip
                        label={`Search: "${filters.search}"`}
                        size="small"
                        onDelete={() => {
                          handleFilterChange("search", "");
                        }}
                        sx={{ backgroundColor: "#e0f2fe", color: "#0284c7" }}
                      />
                    )}
                    {filters.roleId && (
                      <Chip
                        label={`Role: ${roles.find((r) => r.id === filters.roleId)?.name ||
                          "Unknown"
                          }`}
                        size="small"
                        onDelete={() => handleFilterChange("roleId", undefined)}
                        sx={{ backgroundColor: "#fef3c7", color: "#d97706" }}
                      />
                    )}
                    {filters.branchId && (
                      <Chip
                        label={`Branch: ${branches.find((b) => b.id === filters.branchId)
                            ?.name || "Unknown"
                          }`}
                        size="small"
                        onDelete={() =>
                          handleFilterChange("branchId", undefined)
                        }
                        sx={{ backgroundColor: "#ddd6fe", color: "#7c3aed" }}
                      />
                    )}
                    {filters.isActive !== undefined && (
                      <Chip
                        label={`Status: ${filters.isActive ? "Active" : "Inactive"
                          }`}
                        size="small"
                        onDelete={() =>
                          handleFilterChange("isActive", undefined)
                        }
                        sx={{
                          backgroundColor: filters.isActive
                            ? "#dcfce7"
                            : "#fee2e2",
                          color: filters.isActive ? "#16a34a" : "#dc2626",
                        }}
                      />
                    )}
                  </Stack>
                </Box>
              </Fade>
            )}
          </Paper>

          <Paper
            elevation={0}
            sx={{
              height: "100%",
              overflow: "hidden",
              border: "1px solid #e2e8f0",
              position: "relative",
            }}
          >
            <DataGrid
              rows={loading ? [] : users}
              columns={columns}
              loading={loading}
              disableRowSelectionOnClick
              disableColumnMenu
              getRowId={(row) => row.id}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              pageSizeOptions={[5, 10, 25, 50, 100]}
              paginationMode="server"
              rowCount={totalCount}
              sortingMode="server"
              rowHeight={80}
              slots={{
                loadingOverlay: () => (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      minHeight: "300px",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: "50%",
                          background:
                            "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          animation: "pulse 1.5s ease-in-out infinite",
                        }}
                      >
                        <Typography
                          variant="h6"
                          color="white"
                          sx={{ fontWeight: 700 }}
                        >
                          PP
                        </Typography>
                      </Box>
                      <Typography
                        variant="body1"
                        sx={{ color: "#667eea", fontWeight: 600 }}
                      >
                        Loading users...
                      </Typography>
                    </Box>
                  </Box>
                ),
                noRowsOverlay: () => (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    <Person sx={{ fontSize: 48, color: "text.secondary" }} />
                    <Typography variant="h6" color="text.secondary">
                      No items found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {filters.search
                        ? "Try adjusting your search or filter criteria"
                        : "Start by adding your first item"}
                    </Typography>
                  </Box>
                ),
              }}
              sx={{
                border: "none",
                "& .MuiDataGrid-main": {
                  borderRadius: 0,
                },
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor:
                    "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                  borderBottom: "3px solid #e2e8f0",
                  minHeight: "60px !important",
                  "& .MuiDataGrid-columnHeader": {
                    "&:focus": {
                      outline: "none",
                    },
                    "&:focus-within": {
                      outline: "none",
                    },
                  },
                },
                "& .MuiDataGrid-columnHeaderTitle": {
                  fontWeight: 700,
                  color: "#1e293b",
                  fontSize: "0.85rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                },
                "& .MuiDataGrid-row": {
                  borderBottom: "2px solid #f1f5f9",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    backgroundColor: alpha("#667eea", 0.04),
                    transform: "translateY(-1px)",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
                    borderBottomColor: alpha("#667eea", 0.2),
                  },
                  "&.Mui-selected": {
                    backgroundColor: alpha("#667eea", 0.08),
                    "&:hover": {
                      backgroundColor: alpha("#667eea", 0.12),
                    },
                  },
                  "&:last-child": {
                    borderBottom: "none",
                  },
                },
                "& .MuiDataGrid-cell": {
                  borderBottom: "none",
                  padding: "12px 16px",
                  "&:focus": {
                    outline: "none",
                  },
                  "&:focus-within": {
                    outline: "none",
                  },
                },
                "& .MuiDataGrid-footerContainer": {
                  borderTop: "3px solid #e2e8f0",
                  backgroundColor:
                    "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                  minHeight: "60px",
                  "& .MuiTablePagination-root": {
                    color: "#374151",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                  },
                  "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
                  {
                    fontWeight: 600,
                    color: "#4b5563",
                  },
                  "& .MuiTablePagination-select": {
                    fontWeight: 600,
                  },
                },
                "& .MuiDataGrid-virtualScroller": {
                  backgroundColor: "#ffffff",
                },
                "& .MuiDataGrid-overlayWrapper": {
                  minHeight: "400px",
                },
                "& .MuiCircularProgress-root": {
                  color: "#667eea",
                },
              }}
            />
          </Paper>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            PaperProps={{
              elevation: 8,
              sx: {
                borderRadius: 2,
                minWidth: 200,
                "& .MuiMenuItem-root": {
                  py: 1.5,
                  px: 2,
                  fontSize: "0.875rem",
                  "&:hover": {
                    backgroundColor: alpha("#667eea", 0.08),
                  },
                },
              },
            }}
          >
            <MenuItem
              onClick={() => {
                handleMenuClose();
                if (selectedUser) {
                  handleResetPassword(selectedUser);
                }
              }}
              disabled={!selectedUser}
            >
              <Lock sx={{ mr: 2, fontSize: "1.25rem", color: "#f59e0b" }} />
              Reset Password
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleMenuClose();
                if (selectedUser) {
                  handleToggleStatus(selectedUser);
                }
              }}
              disabled={!selectedUser}
            >
              {selectedUser ? (
                selectedUser.isActive ? (
                  <LockOpen
                    sx={{ mr: 2, fontSize: "1.25rem", color: "#ef4444" }}
                  />
                ) : (
                  <LockOpen
                    sx={{ mr: 2, fontSize: "1.25rem", color: "#10b981" }}
                  />
                )
              ) : (
                <LockOpen
                  sx={{ mr: 2, fontSize: "1.25rem", color: "#64748b" }}
                />
              )}
              {selectedUser
                ? selectedUser.isActive
                  ? "Deactivate"
                  : "Activate"
                : "Toggle Status"}
            </MenuItem>
          </Menu>

          {formOpen && (
            <UserRegistrationForm
              open={formOpen}
              onClose={() => setFormOpen(false)}
              onSuccess={handleFormSuccess}
              editUser={editUser}
              mode={formMode}
              roles={roles}
              branches={branches}
            />
          )}

          {deleteDialogOpen && (
            <CommonDeleteDialog
              open={deleteDialogOpen}
              onClose={() => {
                setDeleteDialogOpen(false);
                setUserToDelete(null);
              }}
              onConfirm={confirmDeleteUser}
              title="Delete User"
              entityName="User"
              entityDetails={{
                "Full Name": userToDelete?.fullName || "N/A",
                Username: userToDelete?.username || "N/A",
                Email: userToDelete?.email || "N/A",
                Role: userToDelete?.role || "N/A",
                Status: userToDelete?.isActive ? "Active" : "Inactive",
              }}
              isDeleting={isDeleting}
            />
          )}
        </>
      )}
    </Box>
  );
}

export default UserPage