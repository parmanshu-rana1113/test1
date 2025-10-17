
import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Box,
  Button,
  TextField,
  Typography,
  Modal,
  Backdrop,
  Fade,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Autocomplete,
  Chip,
  InputAdornment,
} from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";

const countries = ["India", "USA", "UK", "Canada", "Australia", "Germany", "France"];

const FeedbackModal = ({ open, onClose }) => {
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      address: "",
      country: "",
      email: "",
      phone: "",
      feedback: "",
    },
  });

  useEffect(() => {
    if (open) {
      reset();
    }
  }, [open, reset]);

  const onSubmit = (data) => {
    console.log("feedback form submitted ", data);
    reset();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
          sx: {
            backdropFilter: "blur(4px)",
            backgroundColor: "rgba(0, 0, 0, 0.3)",
          },
        },
      }}
    >
      <Fade in={open}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "90%", sm: 500 },
            maxWidth: 600,
            bgcolor: "white",
            borderRadius: 3,
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            p: { xs: 3, sm: 4 },
            outline: "none",
            maxHeight: "90vh",
            overflowY: "auto",
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#111827",
              mb: 1,
              fontSize: { xs: "1.125rem", sm: "1.25rem" },
            }}
          >
            Thank you so much for taking the time!
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: "#6b7280",
              mb: 4,
              fontSize: "1rem",
            }}
          >
            Please provide the below details!
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
            <Box sx={{ display: "flex", gap: 2, mb: 2, flexDirection: { xs: "column", sm: "row" } }}>
              <Controller
                name="firstName"
                control={control}
                rules={{ required: "First name is required" }}
                render={({ field }) => (
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 500,
                        color: "#374151",
                        mb: 1,
                        fontSize: "0.875rem",
                      }}
                    >
                      First Name:
                    </Typography>
                    <TextField
                      {...field}
                      fullWidth
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          bgcolor: "#f9fafb",
                        },
                      }}
                      error={!!errors.firstName}
                      helperText={errors.firstName?.message}
                    />
                  </Box>
                )}
              />
              <Controller
                name="lastName"
                control={control}
                rules={{ required: "Last name is required" }}
                render={({ field }) => (
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 500,
                        color: "#374151",
                        mb: 1,
                        fontSize: "0.875rem",
                      }}
                    >
                      Last Name:
                    </Typography>
                    <TextField
                      {...field}
                      fullWidth
                      size="small"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          bgcolor: "#f9fafb",
                        },
                      }}
                      error={!!errors.lastName}
                      helperText={errors.lastName?.message}
                    />
                  </Box>
                )}
              />
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  color: "#374151",
                  mb: 1,
                  fontSize: "0.875rem",
                }}
              >
                Address:
              </Typography>
              <Controller
                name="address"
                control={control}
                rules={{ required: "Address is required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    multiline
                    rows={3}
                    size="small"
                    placeholder="Enter your full Postal Address"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        bgcolor: "#f9fafb",
                      },
                    }}
                    error={!!errors.address}
                    helperText={errors.address?.message}
                  />
                )}
              />
            </Box>

            <Box sx={{ display: "flex", gap: 2, mb: 2, flexDirection: { xs: "column", sm: "row" } }}>
              <Controller
                name="country"
                control={control}
                rules={{ required: "Country is required" }}
                render={({ field }) => (
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 500,
                        color: "#374151",
                        mb: 1,
                        fontSize: "0.875rem",
                      }}
                    >
                      Country
                    </Typography>
                    <Autocomplete
                      {...field}
                      options={countries}
                      freeSolo
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          size="small"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 2,
                              bgcolor: "#f9fafb",
                            },
                          }}
                        />
                      )}
                      onChange={(_, value) => field.onChange(value)}
                      value={field.value || ""}
                    />
                  </Box>
                )}
              />
              <Controller
                name="email"
                control={control}
                rules={{
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Please enter a valid e-mail",
                  },
                }}
                render={({ field }) => (
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 500,
                        color: "#374151",
                        mb: 1,
                        fontSize: "0.875rem",
                      }}
                    >
                      Email ID:
                    </Typography>
                    <TextField
                      {...field}
                      fullWidth
                      size="small"
                      type="email"
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2,
                          bgcolor: "#f9fafb",
                        },
                      }}
                      error={!!errors.email}
                      helperText={errors.email?.message}
                    />
                  </Box>
                )}
              />
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  color: "#374151",
                  mb: 1,
                  fontSize: "0.875rem",
                }}
              >
                Phone Number:
              </Typography>
              <Controller
                name="phone"
                control={control}
                rules={{
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Please enter a valid number",
                  },
                }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    size="small"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        bgcolor: "#f9fafb",
                      },
                    }}
                    InputProps={{
                      startAdornment: <Chip label="+91" size="small" sx={{ mr: 1, bgcolor: "#f3f4f6", color: "#374151" }} />,
                    }}
                    error={!!errors.phone}
                    helperText={errors.phone?.message}
                  />
                )}
              />
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  color: "#374151",
                  mb: 1,
                  fontSize: "0.875rem",
                }}
              >
                Feedback:
              </Typography>
              <Controller
                name="feedback"
                control={control}
                rules={{ required: "Feedback is required" }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    multiline
                    rows={4}
                    size="small"
                    placeholder="Enter your feedback here..."
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        bgcolor: "#f9fafb",
                      },
                    }}
                    error={!!errors.feedback}
                    helperText={errors.feedback?.message}
                  />
                )}
              />
            </Box>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                bgcolor: "#10b981",
                color: "white",
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                py: 1.5,
                fontSize: "1rem",
                "&:hover": {
                  bgcolor: "#059669",
                },
              }}
            >
              Submit feedback
            </Button>
          </form>
        </Box>
      </Fade>
    </Modal>
  );
};

export default FeedbackModal;