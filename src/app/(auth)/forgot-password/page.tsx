"use client";

import { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import authService from "@/services/authService";
import { Alert, Box, Button, CircularProgress, Container, Divider, Paper, TextField, Typography } from "@mui/material";
import { ArrowBack, CheckCircle, Email } from "@/style/icons";
import Link from "next/link";
import "@/style/ForgotPassword.css";

export default function ForgotPasswordPage() {
     const [success, setSuccess] = useState(false);
     const [emailSent, setEmailSent] = useState("");
     const [error, setError] = useState<string | null>(null);

     const validationSchema = Yup.object({
          email: Yup.string().email("Invalid email").required("Email is required"),
     });

     const handleSubmit = async (
          values: { email: string },
          { setSubmitting }: any
     ) => {
          setError(null);
          try {
               const response = await authService.forgotPassword(values.email);
               if (!response.success) {
                    setError(response.message);
               } else {
                    setEmailSent(values.email);
                    setSuccess(true);
               }
          } catch (err: any) {
               setError(
                    err.response?.data?.message ||
                    "Failed to send reset email. Please try again."
               );
          } finally {
               setSubmitting(false);
          }
     };

     if (success) {
          return (
               <Container maxWidth="xs" className="forgot-password-container">
                    <Paper sx={{ p: 3, textAlign: "center" }} elevation={6}>
                         <CheckCircle
                              sx={{ fontSize: 48, color: "success.main", mb: 1 }}
                         />
                         <Typography variant="h6" gutterBottom>
                              Check Your Email
                         </Typography>
                         <Typography variant="body2" color="text.secondary" mb={1}>
                              If an account with that email exists, we’ve sent a reset link to:
                         </Typography>
                         <Typography variant="body2" fontWeight="bold" sx={{ mb: 1 }}>
                              {emailSent}
                         </Typography>
                         <Typography variant="caption" color="text.secondary">
                              The link will expire in 1 hour. Check your spam folder if not found.
                         </Typography>


                         <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                              <Button
                                   variant="contained"
                                   size="small"
                                   onClick={() => {
                                        setSuccess(false);
                                        setEmailSent("");
                                   }}
                                   sx={{ py: 1, mt: 2 }}
                                   fullWidth
                              >
                                   Send Another Email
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
                         </Box>
                    </Paper>
               </Container>
          );
     }


     return (
          <Container maxWidth="xs" className="forgot-password-container">
               <Paper sx={{ p: 3 }} elevation={6}>
                    <Box textAlign="center" mb={2}>
                         <Email sx={{ fontSize: 48, color: "primary.main", mb: 1 }} />
                         <Typography variant="h6" gutterBottom>
                              Forgot Password
                         </Typography>
                         <Typography variant="body2" color="text.secondary">
                              Enter your email, and we’ll send you a link to reset your password.
                         </Typography>
                    </Box>

                    <Formik
                         initialValues={{ email: "" }}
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
                                        name="email"
                                        label="Email Address"
                                        type="email"
                                        value={values.email}
                                        onChange={handleChange}
                                        error={touched.email && Boolean(errors.email)}
                                        helperText={touched.email && errors.email}
                                        disabled={isSubmitting}
                                        autoComplete="email"
                                        InputProps={{
                                             startAdornment: (
                                                  <Email
                                                       sx={{ mr: 1, fontSize: 18, color: "text.secondary" }}
                                                  />
                                             ),
                                        }}
                                        sx={{ mb: 2 }}
                                   />

                                   <Button
                                        type="submit"
                                        fullWidth
                                        variant="contained"
                                        size="small"
                                        disabled={isSubmitting || !values.email.trim()}
                                        sx={{ py: 1, mb: 2 }}
                                   >
                                        {isSubmitting ? (
                                             <>
                                                  <CircularProgress size={16} sx={{ mr: 1 }} /> Sending...
                                             </>
                                        ) : (
                                             "Send Reset Link"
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
}