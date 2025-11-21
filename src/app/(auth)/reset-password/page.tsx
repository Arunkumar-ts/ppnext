"use client";

import { useState } from "react";
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import authService from "@/services/authService";
import { useRouter } from "next/navigation";
import { Alert, Box, Button, CircularProgress, Container, Divider, IconButton, InputAdornment, Paper, TextField, Typography } from "@mui/material";
import { ArrowBack, CheckCircle, Lock, Visibility, VisibilityOff } from "@/style/icons";
import Link from "next/link";
import "@/style/ForgotPassword.css";

export default function ResetPasswordPage() {
     const router = useRouter();
     const [showPassword, setShowPassword] = useState(false);
     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
     const [error, setError] = useState<string | null>(null);
     const [success, setSuccess] = useState(false);

     const validationSchema = Yup.object({
          verificationCode: Yup.string()
               .trim()
               .length(6, 'Code must be 6 digits')
               .required('Verification code is required'),
          newPassword: Yup.string()
               .min(6, 'At least 6 characters')
               .required('New password is required'),
          confirmPassword: Yup.string()
               .oneOf([Yup.ref('newPassword')], 'Passwords must match')
               .required('Confirm password is required'),
     });

     const handleSubmit = async (
          values: { verificationCode: string; newPassword: string; confirmPassword: string },
          { setSubmitting }: any
     ) => {
          setError(null);
          try {
               const response = await authService.resetPassword(values.verificationCode, values.newPassword);
               if (!response.success) setError(response.message);
               else {
                    setSuccess(true);
                    router.push("/login");
               }
          } catch (err: any) {
               setError(err.response?.data?.message || 'Reset failed. Try again.');
          } finally {
               setSubmitting(false);
          }
     };

     if (success) {
          return (
               <Container maxWidth="xs" className="forgot-password-container">
                    <Paper sx={{ p: 3, textAlign: 'center' }} elevation={6}>
                         <CheckCircle sx={{ fontSize: 48, color: 'success.main', mb: 1 }} />
                         <Typography variant="h6" gutterBottom>
                              Password Reset Successful
                         </Typography>
                         <Typography variant="body2" color="text.secondary" mb={2}>
                              You can now log in with your new password.
                         </Typography>
                         <Link href="/login" style={{ textDecoration: "none" }}>
                              <Button
                                   variant="contained"
                                   fullWidth
                                   startIcon={<ArrowBack />}
                              >
                                   Go to Login
                              </Button>
                         </Link>
                    </Paper>
               </Container>
          );
     }

     return (
          <Container maxWidth="xs" className="forgot-password-container">
               <Paper sx={{ p: 3, maxWidth: { xs: 450 } }} elevation={6}>
                    <Box textAlign="center" mb={2}>
                         <Lock sx={{ fontSize: 48, color: "primary.main", mb: 1 }} />
                         <Typography variant="h6" gutterBottom>
                              Reset Password
                         </Typography>
                         <Typography variant="body2" color="text.secondary">
                              Enter the verification code and your new password.
                         </Typography>
                    </Box>

                    <Formik
                         initialValues={{
                              verificationCode: "",
                              newPassword: "",
                              confirmPassword: "",
                         }}
                         validationSchema={validationSchema}
                         onSubmit={handleSubmit}
                    >
                         {({ values, errors, touched, handleChange, isSubmitting }) => (
                              <Form>
                                   {error && (
                                        <Alert severity="error" sx={{ mb: 2 }}>
                                             {error}
                                        </Alert>
                                   )}

                                   <TextField
                                        fullWidth
                                        size="small"
                                        name="verificationCode"
                                        label="Verification Code"
                                        value={values.verificationCode}
                                        onChange={handleChange}
                                        error={
                                             touched.verificationCode && Boolean(errors.verificationCode)
                                        }
                                        helperText={touched.verificationCode && errors.verificationCode}
                                        disabled={isSubmitting}
                                        sx={{ mb: 2 }}
                                        inputProps={{ maxLength: 6 }}
                                   />

                                   <TextField
                                        fullWidth
                                        size="small"
                                        type={showPassword ? "text" : "password"}
                                        name="newPassword"
                                        label="New Password"
                                        value={values.newPassword}
                                        onChange={handleChange}
                                        error={touched.newPassword && Boolean(errors.newPassword)}
                                        helperText={touched.newPassword && errors.newPassword}
                                        disabled={isSubmitting}
                                        InputProps={{
                                             startAdornment: (
                                                  <Lock
                                                       sx={{ mr: 1, fontSize: 18, color: "text.secondary" }}
                                                  />
                                             ),
                                             endAdornment: (
                                                  <InputAdornment position="end">
                                                       <IconButton
                                                            onClick={() => setShowPassword(!showPassword)}
                                                            edge="end"
                                                            size="small"
                                                       >
                                                            {showPassword ? (
                                                                 <VisibilityOff fontSize="small" />
                                                            ) : (
                                                                 <Visibility fontSize="small" />
                                                            )}
                                                       </IconButton>
                                                  </InputAdornment>
                                             ),
                                        }}
                                        sx={{ mb: 2 }}
                                   />

                                   <TextField
                                        fullWidth
                                        size="small"
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        label="Confirm Password"
                                        value={values.confirmPassword}
                                        onChange={handleChange}
                                        error={
                                             touched.confirmPassword && Boolean(errors.confirmPassword)
                                        }
                                        helperText={touched.confirmPassword && errors.confirmPassword}
                                        disabled={isSubmitting}
                                        InputProps={{
                                             startAdornment: (
                                                  <Lock
                                                       sx={{ mr: 1, fontSize: 18, color: "text.secondary" }}
                                                  />
                                             ),
                                             endAdornment: (
                                                  <InputAdornment position="end">
                                                       <IconButton
                                                            onClick={() =>
                                                                 setShowConfirmPassword(!showConfirmPassword)
                                                            }
                                                            edge="end"
                                                            size="small"
                                                       >
                                                            {showConfirmPassword ? (
                                                                 <VisibilityOff fontSize="small" />
                                                            ) : (
                                                                 <Visibility fontSize="small" />
                                                            )}
                                                       </IconButton>
                                                  </InputAdornment>
                                             ),
                                        }}
                                        sx={{ mb: 2 }}
                                   />

                                   <Button
                                        type="submit"
                                        fullWidth
                                        variant="contained"
                                        size="small"
                                        disabled={isSubmitting}
                                        sx={{ py: 1, mb: 2 }}
                                   >
                                        {isSubmitting ? (
                                             <>
                                                  <CircularProgress size={16} sx={{ mr: 1 }} /> Resetting...
                                             </>
                                        ) : (
                                             "Reset Password"
                                        )}
                                   </Button>

                                   <Divider sx={{ my: 1.5 }} />

                                   <Box textAlign="center">
                                        <Link href="/login" style={{ textDecoration: "none" }}>
                                             <Button
                                                  variant="text"
                                                  size="small"
                                                  startIcon={<ArrowBack fontSize="small" />}
                                             >
                                                  Back to Login
                                             </Button>
                                        </Link>
                                   </Box>
                              </Form>
                         )}
                    </Formik>
               </Paper>
          </Container>
     );
};