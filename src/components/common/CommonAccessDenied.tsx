import { alpha, Box } from "@mui/system";
import { Paper, Typography } from "@mui/material";
import { Lock } from "@/style/icons";

const CommonAccessDenied = () => {
  return (
    <Paper elevation={0}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "80vh",
          textAlign: "center",
          p: 4,
        }}
      >
        <Box
          sx={{
            mb: 3,
            p: 3,
            borderRadius: "50%",
            backgroundColor: alpha("#ef4444", 0.1),
            border: `2px solid ${alpha("#ef4444", 0.2)}`,
          }}
        >
          <Lock sx={{ fontSize: "3rem", color: "#ef4444" }} />
        </Box>
        <Typography
          variant="h6"
          sx={{ color: "#ef4444", fontWeight: 600, mb: 2 }}
        >
          Access Denied
        </Typography>
        <Typography variant="body1" sx={{ color: "#64748b", maxWidth: 400 }}>
          You do not have permission. Please contact your
          administrator.
        </Typography>
      </Box>
    </Paper>
  );
}

export default CommonAccessDenied