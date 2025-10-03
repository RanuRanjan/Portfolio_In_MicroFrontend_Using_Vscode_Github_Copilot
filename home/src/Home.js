import React from "react";
import { Box, Typography, Container, Button, IconButton, useMediaQuery, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { useInView } from "react-intersection-observer";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const Home = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const scrollToNext = () => {
    const nextPosition = window.innerHeight;
    window.scrollTo({
      top: nextPosition,
      behavior: 'smooth'
    });
  };

  const scrollToProjects = () => {
    const projectsPosition = window.innerHeight * 2;
    window.scrollTo({
      top: projectsPosition,
      behavior: 'smooth'
    });
  };

  const scrollToContact = () => {
    const contactPosition = window.innerHeight * 3;
    window.scrollTo({
      top: contactPosition,
      behavior: 'smooth'
    });
  };

  return (
    <Box
      ref={ref}
      component={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: inView ? 1 : 0 }}
      sx={{ 
        minHeight: "100vh", 
        display: "flex", 
        alignItems: "center",
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        px: { xs: 2, sm: 3, md: 4 },
      }}
    >
      {/* Background particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: '2px',
            height: '2px',
            background: `rgba(79, 70, 229, 0.6)`,
            borderRadius: '50%',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.random() * 50 - 25],
            y: [0, Math.random() * 50 - 25],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <motion.div
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <Typography 
              variant="h1" 
              sx={{ 
                mb: { xs: 2, sm: 3 },
                fontSize: { 
                  xs: '2rem', 
                  sm: '2.5rem', 
                  md: '3.5rem', 
                  lg: '4.5rem' 
                },
                fontWeight: 700,
                background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 50%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textAlign: 'center',
                lineHeight: { xs: 1.2, sm: 1.3 },
              }}
            >
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  2000,
                  "UI/UX Designer", 
                  2000,
                  "Problem Solver",
                  2000,
                  "Tech Enthusiast",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Typography 
              variant="h3" 
              sx={{ 
                mb: { xs: 4, sm: 5, md: 6 }, 
                fontSize: { 
                  xs: '1.2rem', 
                  sm: '1.5rem', 
                  md: '2rem', 
                  lg: '2.5rem' 
                },
                fontWeight: 400,
                color: 'rgba(255, 255, 255, 0.9)',
                textAlign: 'center',
                lineHeight: { xs: 1.3, sm: 1.4 },
                px: { xs: 1, sm: 2 },
              }}
            >
              Crafting{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: 600,
                }}
              >
                exceptional
              </Box>
              {' '}digital experiences
            </Typography>
          </motion.div>

          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: { xs: 2, sm: 3 }, 
              mt: { xs: 4, sm: 5, md: 6 },
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              px: { xs: 2, sm: 0 },
            }}
          >
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }} 
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              style={{ width: '100%', maxWidth: '300px' }}
            >
              <Button
                variant="outlined"
                size="large"
                onClick={scrollToProjects}
                fullWidth
                sx={{
                  px: { xs: 3, sm: 4 },
                  py: { xs: 1.2, sm: 1.5 },
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                  fontWeight: 500,
                  background: 'rgba(79, 70, 229, 0.1)',
                  borderColor: '#4f46e5',
                  color: '#ffffff',
                  borderRadius: '50px',
                  backdropFilter: 'blur(10px)',
                  minHeight: { xs: '48px', sm: '56px' },
                  '&:hover': {
                    background: 'rgba(79, 70, 229, 0.2)',
                    borderColor: '#6366f1',
                    boxShadow: '0 12px 24px rgba(79, 70, 229, 0.4)',
                  },
                }}
              >
                View My Work
              </Button>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.05, y: -5 }} 
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              style={{ width: '100%', maxWidth: '300px' }}
            >
              <Button
                variant="outlined"
                size="large"
                onClick={scrollToContact}
                fullWidth
                sx={{
                  px: { xs: 3, sm: 4 },
                  py: { xs: 1.2, sm: 1.5 },
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                  fontWeight: 500,
                  background: 'rgba(6, 182, 212, 0.1)',
                  borderColor: '#06b6d4',
                  color: '#ffffff',
                  borderRadius: '50px',
                  backdropFilter: 'blur(10px)',
                  minHeight: { xs: '48px', sm: '56px' },
                  '&:hover': {
                    background: 'rgba(6, 182, 212, 0.2)',
                    borderColor: '#0891b2',
                    boxShadow: '0 12px 24px rgba(6, 182, 212, 0.4)',
                  },
                }}
              >
                Get In Touch
              </Button>
            </motion.div>
          </Box>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <Box
        sx={{
          position: 'absolute',
          bottom: { xs: '20px', sm: '30px', md: '40px' },
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 1,
          zIndex: 1000,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: { xs: '0.8rem', sm: '0.9rem' },
              textAlign: 'center',
              fontWeight: 500,
              mb: 1,
            }}
          >
            Scroll to explore
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <IconButton
                onClick={scrollToNext}
                sx={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '50%',
                  width: { xs: 40, sm: 48 },
                  height: { xs: 40, sm: 48 },
                  '&:hover': {
                    color: '#4f46e5',
                    backgroundColor: 'rgba(79, 70, 229, 0.2)',
                    borderColor: 'rgba(79, 70, 229, 0.5)',
                    transform: 'scale(1.1)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                <KeyboardArrowDownIcon fontSize={isMobile ? "small" : "medium"} />
              </IconButton>
            </motion.div>
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
};

export default Home;

