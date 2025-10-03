import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Snackbar,
  Alert,
  IconButton,
  Paper,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { keyframes } from "@emotion/react";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailIcon from "@mui/icons-material/Email";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const StyledTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(10px)",
    borderRadius: "12px",
    "& fieldset": {
      borderColor: "rgba(255, 255, 255, 0.2)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(79, 70, 229, 0.5)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#4f46e5",
      borderWidth: "2px",
    },
    "& input": {
      color: "#ffffff",
      fontSize: "1rem",
    },
    "& textarea": {
      color: "#ffffff",
      fontSize: "1rem",
    },
  },
  "& .MuiInputLabel-root": {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: "1rem",
    "&.Mui-focused": {
      color: "#4f46e5",
    },
  },
});

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    setSnackbar({
      open: true,
      message: "Message sent successfully!",
      severity: "success",
    });
  };

  const socialLinks = [
    { href: "https://www.linkedin.com/in/ranuranjan25/", icon: LinkedInIcon, color: '#4f46e5' },
    { href: "https://github.com/RanuRanjan", icon: GitHubIcon, color: '#4f46e5' },
    { href: "mailto:ranuranjan25@gmail.com", icon: EmailIcon, color: '#06b6d4' },
  ];

  return (
    <Box sx={{ py: { xs: 4, sm: 6, md: 8 }, px: { xs: 2, sm: 3, md: 4 } }}>
      <Grid container spacing={{ xs: 4, sm: 6, md: 8 }}>
        <Grid
          item
          xs={12}
          md={6}
          sx={{ animation: `${fadeIn} 1s ease-out` }}
        >
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
              fontWeight: 700,
              mb: { xs: 3, sm: 4 },
              background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textAlign: { xs: 'center', md: 'left' },
            }}
          >
            Let's Connect
          </Typography>
          <Typography
            sx={{
              color: 'rgba(255, 255, 255, 0.85)',
              mb: { xs: 4, sm: 5, md: 6 },
              fontSize: { xs: '1rem', sm: '1.1rem', md: '1.2rem' },
              lineHeight: 1.7,
              animation: `${fadeIn} 1s ease-out 0.2s both`,
              textAlign: { xs: 'center', md: 'left' },
              px: { xs: 1, sm: 0 },
            }}
          >
            Ready to bring your ideas to life? Let's discuss how we can work together to create something amazing.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              gap: { xs: 2, sm: 3 },
              mb: { xs: 4, sm: 5, md: 6 },
              animation: `${fadeIn} 1s ease-out 0.4s both`,
              justifyContent: { xs: 'center', md: 'flex-start' },
              flexWrap: 'wrap',
            }}
          >
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <IconButton
                  key={index}
                  href={social.href}
                  target="_blank"
                  sx={{
                    color: 'white',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    p: { xs: 1.5, sm: 2 },
                    width: { xs: 48, sm: 56 },
                    height: { xs: 48, sm: 56 },
                    '&:hover': { 
                      transform: 'translateY(-3px)',
                      background: social.color === '#4f46e5' 
                        ? 'rgba(79, 70, 229, 0.2)' 
                        : 'rgba(6, 182, 212, 0.2)',
                      borderColor: social.color,
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <IconComponent sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem' } }} />
                </IconButton>
              );
            })}
          </Box>
        </Grid>

        <Grid
          item
          xs={12}
          md={6}
          sx={{ animation: `${fadeIn} 1s ease-out 0.6s both` }}
        >
          <Paper
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '20px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            }}
          >
            <form onSubmit={handleSubmit}>
              <StyledTextField
                fullWidth
                label="Your Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                margin="normal"
                required
                sx={{ 
                  mb: { xs: 2, sm: 3 },
                  '& .MuiInputBase-root': {
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                  },
                }}
              />
              <StyledTextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                margin="normal"
                required
                sx={{ 
                  mb: { xs: 2, sm: 3 },
                  '& .MuiInputBase-root': {
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                  },
                }}
              />
              <StyledTextField
                fullWidth
                label="Your Message"
                name="message"
                multiline
                rows={{ xs: 4, sm: 5 }}
                value={formData.message}
                onChange={handleChange}
                margin="normal"
                required
                sx={{ 
                  mb: { xs: 3, sm: 4 },
                  '& .MuiInputBase-root': {
                    fontSize: { xs: '0.9rem', sm: '1rem' },
                  },
                }}
              />
              <Button
                type="submit"
                variant="outlined"
                size="large"
                fullWidth
                sx={{
                  py: { xs: 1.5, sm: 2 },
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                  fontWeight: 600,
                  background: 'rgba(79, 70, 229, 0.1)',
                  borderColor: '#4f46e5',
                  color: '#ffffff',
                  borderRadius: '12px',
                  minHeight: { xs: '48px', sm: '56px' },
                  '&:hover': {
                    background: 'rgba(79, 70, 229, 0.2)',
                    borderColor: '#6366f1',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 24px rgba(79, 70, 229, 0.4)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Send Message
              </Button>
            </form>
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() =>
          setSnackbar((prev) => ({ ...prev, open: false }))
        }
      >
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};


export default Contact;
