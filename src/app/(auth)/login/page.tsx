'use client';

import { useAuthStore } from "@/store/authStore";
import { Alert, Box, Button, Checkbox, FormControlLabel, IconButton, InputAdornment, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { LockOutlined, PersonOutline, Visibility, VisibilityOff } from "@mui/icons-material";
import Link from "next/link";
import { getRememberedCredentials, saveRememberedCredentials } from "@/util/rememnerMe";
import { useRouter } from "next/navigation";

export default function LoginPage() {
     const router = useRouter();
     const [showPassword, setShowPassword] = useState(false);
     const [isLoading, setIsLoading] = useState(false);
     const [remember, setRemember] = useState<{ username: string, rememberMe: boolean }>()

     const { login, isAuthenticated, error, loading, clearError } = useAuthStore();

     useEffect(() => {
          if (isAuthenticated && !loading && !error) {
               router.replace("/inventory");
          }
     }, [
          isAuthenticated,
          loading,
          error,
     ]);

     useEffect(() => {
          const remembered = getRememberedCredentials();
          if (remembered) {
               setRemember(remembered);
          }
     }, []);

     const handleSubmit = async (values: { username: string, password: string, rememberMe: boolean }) => {
          try {
               clearError();
               setIsLoading(true);
               await login({ username: values.username, password:values.password });
               saveRememberedCredentials(values.username, values.rememberMe);
               router.replace("/inventory");
          } catch (err) {
               console.error("Login error:", err);
          } finally {
               setIsLoading(false);
          }
     }

     const LoginSchema = Yup.object().shape({
          username: Yup.string().required("Username is required"),
          password: Yup.string().required("Password is required"),
     });

     const initialValues = {
          username: remember?.username || "",
          password: "",
          rememberMe: remember?.rememberMe || false,
     }

     return (
          <Box sx={{ minHeight: "100vh", display: "flex", width: "100%" }}>
               <Box
                    sx={{
                         flex: "0 0 70%",
                         background: `url('/images/ProfitPeak-1.jpeg') center/cover no-repeat`,
                         minHeight: "100vh",
                         display: { xs: "none", md: "block" },
                    }}
               />
               <Box
                    sx={{
                         flex: { xs: "1", md: "0 0 30%" },
                         p: 4,
                         display: "flex",
                         flexDirection: "column",
                         justifyContent: "center",
                         background: {
                              xs: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                              md: "transparent",
                         },
                    }}
               >
                    <Box
                         sx={{
                              backgroundColor: { xs: "background.paper", md: "transparent" },
                              boxShadow: { xs: 3, md: "none" },
                              borderRadius: { xs: 1.5, md: 0 },
                              p: 2,
                         }}
                    >
                         <Box sx={{ textAlign: "center" }}>
                              <img
                                   src="/images/ProfitPeakLogo.png"
                                   alt="ProfitPeak Logo"
                                   style={{
                                        height: "120px",
                                        width: "auto",
                                        maxWidth: "100%",
                                        objectFit: "contain",
                                   }}
                                   onError={(e) => {
                                        // Fallback if PNG logo fails to load
                                        console.error(
                                             "Logo failed to load from",
                                             "/images/ProfitPeakLogo.png"
                                        );
                                        const target = e.target as HTMLImageElement;
                                        target.style.display = "none";
                                   }}
                              />
                         </Box>

                         <Formik
                              initialValues={initialValues}
                              validationSchema= {LoginSchema}
                              onSubmit= {handleSubmit}
                              enableReinitialize
                         >
                              {({ errors, touched, values, handleChange }) => (
                                   <Form autoComplete="on">
                                        {(error) && (
                                             <Alert severity="error" sx={{ width: "100%", mb: 2 }}>
                                                  {error}
                                             </Alert>
                                        )}

                                        <TextField
                                             fullWidth
                                             margin="normal"
                                             label="Username"
                                             name="username"
                                             value={values.username}
                                             onChange={handleChange}
                                             error={touched.username && Boolean(errors.username)}
                                             helperText={touched.username && errors.username}
                                             autoComplete="username"
                                             InputProps={{
                                                  startAdornment: (
                                                       <InputAdornment position="start">
                                                            <PersonOutline />
                                                       </InputAdornment>
                                                  ),
                                             }}
                                             sx={{ mb: 2 }}
                                        />

                                        <TextField
                                             fullWidth
                                             margin="normal"
                                             label="Password"
                                             name="password"
                                             type={showPassword ? "text" : "password"}
                                             value={values.password}
                                             onChange={handleChange}
                                             error={touched.password && Boolean(errors.password)}
                                             helperText={touched.password && errors.password}
                                             autoComplete="current-password"
                                             onKeyDown={(e) => {
                                                  if (e.key === "Enter") {
                                                       (e.target as HTMLInputElement).form?.requestSubmit();
                                                  }
                                             }}
                                             InputProps={{
                                                  startAdornment: (
                                                       <InputAdornment position="start">
                                                            <LockOutlined />
                                                       </InputAdornment>
                                                  ),
                                                  endAdornment: (
                                                       <InputAdornment position="end">
                                                            <IconButton
                                                                 onClick={() => setShowPassword(!showPassword)}
                                                                 edge="end"
                                                            >
                                                                 {showPassword ? <VisibilityOff /> : <Visibility />}
                                                            </IconButton>
                                                       </InputAdornment>
                                                  ),
                                             }}
                                             sx={{ mb: 3 }}
                                        />

                                        <FormControlLabel
                                             control={
                                                  <Checkbox
                                                       name="rememberMe"
                                                       checked={values.rememberMe}
                                                       onChange={handleChange}
                                                       color="primary"
                                                  />
                                             }
                                             label="Remember me"
                                             sx={{ mb: 2 }}
                                        />

                                        <Button
                                             type="submit"
                                             fullWidth
                                             variant="contained"
                                             disabled={isLoading}
                                             sx={{ py: 1.5, mb: 2 }}
                                        >
                                             {isLoading ? "Signing In..." : "Sign In"}
                                        </Button>

                                        <Box sx={{ textAlign: "center", mb: 3 }}>
                                             <Link href="/forgot-password" style={{ textDecoration: "none" }}>
                                                  <Typography
                                                       variant="body2"
                                                       color="primary"
                                                       sx={{ "&:hover": { textDecoration: "underline" } }}
                                                  >
                                                       Forgot your password?
                                                  </Typography>
                                             </Link>
                                        </Box>
                                   </Form>
                              )}
                         </Formik>
                    </Box>
               </Box>
          </Box>
     );
}