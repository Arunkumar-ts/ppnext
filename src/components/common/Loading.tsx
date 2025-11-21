"use client";

import { Box, CircularProgress, Typography } from "@mui/material";

const Loading = () => {
  return (
      <Box
          sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100vh',
              gap: 2,
          }}
      >
          <CircularProgress size={40} />
          <Typography variant="body1" color="text.secondary">
              Loading...
          </Typography>
      </Box>
  )
}

export default Loading