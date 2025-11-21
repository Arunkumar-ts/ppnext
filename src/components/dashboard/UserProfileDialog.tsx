import { User } from "@/types/user.types";
import { AccessTime, Business, CalendarToday, Close, Email, Person, Phone, Security } from "@/style/icons";
import { Avatar, Box, Button, Card, CardContent, Chip, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Stack, Typography } from "@mui/material";
import React from "react";

interface UserProfileDialogProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
}

const UserProfileDialog: React.FC<UserProfileDialogProps> = ({
  open,
  onClose,
  user,
}) => {
  if (!open) return null;
  if (!user) return null;

  const formatDate = (date: Date | string | undefined) => {
    if (!date) return 'N/A';
    try {
      const dateObj = typeof date === 'string' ? new Date(date) : date;
      return dateObj.toLocaleString(); 
    } catch {
      return 'N/A';
    }
  };

  const formatDateShort = (date: Date | string | undefined) => {
    if (!date) return 'N/A';
    try {
      const dateObj = typeof date === 'string' ? new Date(date) : date;
      return dateObj.toLocaleDateString(); 
    } catch {
      return 'N/A';
    }
  };

  const ProfileItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    value: string | React.ReactNode;
    color?: string;
  }> = ({ icon, label, value, color = "#667eea" }) => (
    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2, mb: 2 }}>
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          backgroundColor: `${color}15`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: color,
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>

      <Box sx={{ flex: 1 }}>
        <Typography
          variant="body2"
          color="text.secondary"
          component="div"
          sx={{ fontWeight: 500 }}
        >
          {label}
        </Typography>
        <Typography variant="body1" component="div" sx={{ fontWeight: 600, color: "#1a202c" }}>
          {value}
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
        },
      }}
    >
      <DialogTitle
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          p: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 3,
          color: "white",
        }}
      >
        {/* Left side: Avatar + user info + chip */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar
            sx={{
              width: 80,
              height: 80,
              bgcolor: "rgba(255, 255, 255, 0.2)",
              fontSize: "2rem",
              fontWeight: 700,
              border: "3px solid rgba(255, 255, 255, 0.3)",
            }}
            src={user.FullName}
          >
            {user.FullName?.charAt(0) || user.UserName?.charAt(0) || "U"}
          </Avatar>

          <Box sx={{ display: "flex" }}>
            <Box>
              <Typography
                variant="h5"
                component="div"
                sx={{ fontWeight: 700, mb: 1 }}
              >
                {user.FullName || user.UserName}
              </Typography>
              <Typography
                variant="body1"
                component="div"
                sx={{ opacity: 0.9, mb: 1 }}
              >
                {user.Email}
              </Typography>
            </Box>
            <Chip
              label={user.roleDetails?.RoleName || "User"}
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.2)",
                color: "white",
                fontWeight: 600,
                "& .MuiChip-label": { px: 2 },
              }}
              icon={<Security sx={{ color: "white !important" }} />}
            />
          </Box>
        </Box>

        {/* Right side: Close button */}
        <IconButton onClick={onClose} sx={{ color: "white" }}>
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 0 }}>
        {/* Profile Information */}
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
            <Box sx={{ flex: "1 1 400px", minWidth: 400 }}>
              <Card
                sx={{
                  border: "1px solid rgba(0, 0, 0, 0.05)",
                  borderRadius: 2,
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    component="div"
                    sx={{ fontWeight: 600, color: "#1a202c", mb: 3 }}
                  >
                    Personal Information
                  </Typography>

                  <ProfileItem
                    icon={<Person />}
                    label="Full Name"
                    value={user.FullName || "N/A"}
                    color="#667eea"
                  />

                  <ProfileItem
                    icon={<Email />}
                    label="Email Address"
                    value={user.Email || "N/A"}
                    color="#10b981"
                  />

                  <ProfileItem
                    icon={<Phone />}
                    label="Mobile Number"
                    value={user.MobileNumber || "N/A"}
                    color="#f59e0b"
                  />
                </CardContent>
              </Card>
            </Box>

            <Box sx={{ flex: "1 1 400px", minWidth: 400 }}>
              <Card
                sx={{
                  border: "1px solid rgba(0, 0, 0, 0.05)",
                  borderRadius: 2,
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    component="div"
                    sx={{ fontWeight: 600, color: "#1a202c", mb: 3 }}
                  >
                    Organization
                  </Typography>

                  <ProfileItem
                    icon={<Security />}
                    label="User Role"
                    value={
                      user.roleDetails && (
                        <Stack>
                          <Typography
                            variant="body1"
                            component="div"
                            sx={{ fontWeight: 600 }}
                          >
                            {user.roleDetails.RoleName}
                          </Typography>
                          {user.roleDetails.Description && (
                            <Typography
                              variant="body2"
                              component="div"
                              color="text.secondary"
                            >
                              {user.roleDetails.Description}
                            </Typography>
                          )}
                        </Stack>
                      )
                    }
                    color="#ef4444"
                  />

                  <ProfileItem
                    icon={<Business/>}
                    label="Branch"
                    value={
                      user.branch ? (
                        <Stack>
                          <Typography
                            variant="body1"
                            component="div"
                            sx={{ fontWeight: 600 }}
                          >
                            {user.branch.BranchName}
                          </Typography>
                          <Typography
                            variant="body2"
                            component="div"
                            color="text.secondary"
                          >
                            Code: {user.branch.BranchCode}
                          </Typography>
                        </Stack>
                      ) : (
                        "N/A"
                      )
                    }
                    color="#06b6d4"
                  />

                  {user.company && (
                    <ProfileItem
                      icon={<Business />}
                      label="Company"
                      value={user.company.CompanyName}
                      color="#84cc16"
                    />
                  )}
                </CardContent>
              </Card>
            </Box>

            {/* Account Information */}
            <Box sx={{ flex: "1 1 100%", width: "100%" }}>
              <Card
                sx={{
                  border: "1px solid rgba(0, 0, 0, 0.05)",
                  borderRadius: 2,
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    component="div"
                    sx={{ fontWeight: 600, color: "#1a202c", mb: 3 }}
                  >
                    Account Information
                  </Typography>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                    <Box sx={{ flex: "1 1 300px" }}>
                      <ProfileItem
                        icon={<CalendarToday />}
                        label="Account Created"
                        value={formatDateShort(user.CreatedOn)}
                        color="#f97316"
                      />
                    </Box>
                    <Box sx={{ flex: "1 1 300px" }}>
                      <ProfileItem
                        icon={<AccessTime />}
                        label="Last Login"
                        value={formatDate(user.LastLogin)}
                        color="#ec4899"
                      />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: 2,
            px: 4,
            "&:hover": {
              background: "linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)",
            },
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default React.memo(UserProfileDialog);
