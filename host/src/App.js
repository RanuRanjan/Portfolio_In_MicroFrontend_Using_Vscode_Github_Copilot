import React, { Suspense, useState, useEffect } from "react";
import { 
  AppBar, Toolbar, Button, Container, CircularProgress, Box, 
  createTheme, ThemeProvider, IconButton, Drawer, List, 
  ListItem, ListItemText, useMediaQuery, useTheme, Typography 
} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import { motion, AnimatePresence } from 'framer-motion';
import { alpha } from '@mui/material/styles';

// Dynamic imports for microfrontends
const Home = React.lazy(() => import("home/Home"));
const About = React.lazy(() => import("about/About"));
const Projects = React.lazy(() => import("projects/Projects"));
const Contact = React.lazy(() => import("contact/Contact"));

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center', 
            justifyContent: 'center',
            minHeight: '50vh',
            p: 4,
          }}
        >
          <Typography variant="h5" sx={{ mb: 2, color: 'white' }}>
            Something went wrong
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>
            Please refresh the page or try again later.
          </Typography>
          <Button 
            variant="outlined" 
            onClick={() => window.location.reload()}
            sx={{ mt: 2, color: 'white', borderColor: 'white' }}
          >
            Refresh Page
          </Button>
        </Box>
      );
    }
    return this.props.children;
  }
}

// Small wrapper to avoid repeating Suspense+ErrorBoundary
const RemoteWrapper = ({ children }) => (
  <ErrorBoundary>
    <Suspense
      fallback={
        <Box 
          sx={{ 
            display: "flex", 
            justifyContent: "center", 
            alignItems: "center",
            minHeight: "60vh" 
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <CircularProgress />
          </motion.div>
        </Box>
      }
    >
      {children}
    </Suspense>
  </ErrorBoundary>
);

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#000000",
      paper: "rgba(255, 255, 255, 0.08)",
    },
    primary: {
      main: '#4f46e5',
      light: '#6366f1',
      dark: '#3730a3',
    },
    secondary: {
      main: '#06b6d4',
    },
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.85)',
    }
  },
  typography: {
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: {
      fontSize: '4rem',
      fontWeight: 700,
      background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    h2: {
      fontSize: '3rem',
      fontWeight: 600,
      background: 'linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 600,
      color: '#ffffff',
    },
    body1: {
      fontSize: '1.125rem',
      lineHeight: 1.7,
      color: 'rgba(255, 255, 255, 0.9)',
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: 'none',
          boxShadow: 'none',
          transition: 'all 0.3s ease',
          padding: '0 16px',
          '&:hover': {
            background: 'rgba(0, 0, 0, 0.9)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          position: 'relative',
          textTransform: 'none',
          fontSize: '1rem',
          fontWeight: 500,
          borderRadius: '25px',
          padding: '10px 20px',
          overflow: 'hidden',
          '@media (max-width: 600px)': {
            fontSize: '0.9rem',
            padding: '8px 16px',
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '100%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
            transition: 'left 0.5s',
          },
          '&:hover::before': {
            left: '100%',
          },
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 25px rgba(79, 70, 229, 0.3)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          '@media (max-width: 600px)': {
            paddingLeft: '16px',
            paddingRight: '16px',
          },
        },
      },
    },
  },
});

function App() {
  const [page, setPage] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollSections, setScrollSections] = useState(["home"]);
  const [activeSection, setActiveSection] = useState("home");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Add mouse tracking for interactive background
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Handle scroll-based section loading - Fixed
  useEffect(() => {
    const handleScroll = () => {
      if (page !== "home") return;
      
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Load sections progressively - Fixed thresholds
      if (scrollPosition > windowHeight * 0.1 && !scrollSections.includes("about")) {
        setScrollSections(prev => [...prev, "about"]);
      }
      if (scrollPosition > windowHeight * 0.8 && !scrollSections.includes("projects")) {
        setScrollSections(prev => [...prev, "projects"]);
      }
      if (scrollPosition > windowHeight * 1.5 && !scrollSections.includes("contact")) {
        setScrollSections(prev => [...prev, "contact"]);
      }

      // Update active section
      if (scrollPosition < windowHeight * 0.5) {
        setActiveSection("home");
      } else if (scrollPosition < windowHeight * 1.5) {
        setActiveSection("about");
      } else if (scrollPosition < windowHeight * 2.5) {
        setActiveSection("projects");
      } else {
        setActiveSection("contact");
      }
    };

    if (page === "home") {
      window.addEventListener("scroll", handleScroll);
      // Trigger initial load
      handleScroll();
    }
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollSections, page]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = (newPage) => {
    if (page === "home") {
      // If we're on the scroll page, scroll to the appropriate section
      const sectionPositions = {
        home: 0,
        about: window.innerHeight,
        projects: window.innerHeight * 2,
        contact: window.innerHeight * 3,
      };
      
      window.scrollTo({
        top: sectionPositions[newPage] || 0,
        behavior: 'smooth'
      });
    } else {
      // Switch to home page and then scroll
      if (newPage === "home") {
        setPage("home");
        setScrollSections(["home"]);
        setActiveSection("home");
        window.scrollTo(0, 0);
      } else {
        setPage("home");
        setTimeout(() => {
          const sectionPositions = {
            about: window.innerHeight,
            projects: window.innerHeight * 2,
            contact: window.innerHeight * 3,
          };
          window.scrollTo({
            top: sectionPositions[newPage] || 0,
            behavior: 'smooth'
          });
        }, 100);
      }
    }
    setMobileOpen(false);
  };

  const menuItems = ['home', 'about', 'projects', 'contact'];

  const drawer = (
    <List>
      {menuItems.map((item) => (
        <ListItem 
          button 
          key={item}
          onClick={() => handleNavClick(item)}
          selected={page === "home" ? activeSection === item : page === item}
        >
          <ListItemText 
            primary={item.charAt(0).toUpperCase() + item.slice(1)} 
            sx={{ textAlign: 'center' }}
          />
        </ListItem>
      ))}
    </List>
  );

  const renderPage = () => {
    switch (page) {
      case "home":
        return renderScrollPage();
      case "about":
        return <About />;
      case "projects":
        return <Projects />;
      case "contact":
        return <Contact />;
      default:
        return renderScrollPage();
    }
  };

  const renderScrollPage = () => {
    return (
      <>
        {/* Home Section */}
        <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center" }}>
          <ErrorBoundary>
            <Suspense fallback={
              <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh", width: "100%" }}>
                <CircularProgress />
              </Box>
            }>
              <Home />
            </Suspense>
          </ErrorBoundary>
        </Box>

        {/* About Section */}
        {scrollSections.includes("about") && (
          <Box sx={{ minHeight: "100vh", py: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ErrorBoundary>
                <Suspense fallback={<CircularProgress />}>
                  <About />
                </Suspense>
              </ErrorBoundary>
            </motion.div>
          </Box>
        )}

        {/* Projects Section */}
        {scrollSections.includes("projects") && (
          <Box sx={{ minHeight: "100vh", py: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ErrorBoundary>
                <Suspense fallback={<CircularProgress />}>
                  <Projects />
                </Suspense>
              </ErrorBoundary>
            </motion.div>
          </Box>
        )}

        {/* Contact Section */}
        {scrollSections.includes("contact") && (
          <Box sx={{ minHeight: "100vh", py: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ErrorBoundary>
                <Suspense fallback={<CircularProgress />}>
                  <Contact />
                </Suspense>
              </ErrorBoundary>
            </motion.div>
          </Box>
        )}
      </>
    );
  };

  const NavButton = ({ item }) => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Button
        color="inherit"
        onClick={() => handleNavClick(item)}
        sx={{
          px: { xs: 2, sm: 3 },
          py: 1,
          mx: 0.5,
          fontSize: { xs: '0.8rem', sm: '1rem' },
          position: 'relative',
          background: (page === "home" ? activeSection === item : page === item) 
            ? 'rgba(79, 70, 229, 0.2)' 
            : 'transparent',
          backdropFilter: 'blur(10px)',
          border: (page === "home" ? activeSection === item : page === item) 
            ? '1px solid rgba(79, 70, 229, 0.5)' 
            : '1px solid transparent',
          '&:hover': {
            background: 'rgba(79, 70, 229, 0.1)',
            border: '1px solid rgba(79, 70, 229, 0.3)',
          },
        }}
      >
        {item.charAt(0).toUpperCase() + item.slice(1)}
        {(page === "home" ? activeSection === item : page === item) && (
          <motion.div
            layoutId="activeIndicator"
            style={{
              position: 'absolute',
              bottom: -2,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '20px',
              height: '2px',
              background: '#4f46e5',
              borderRadius: '1px',
            }}
          />
        )}
      </Button>
    </motion.div>
  );

  return (
    <ThemeProvider theme={darkTheme}>
      <Box
        sx={{
          background: '#000000',
          minHeight: "100vh",
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: `radial-gradient(circle 300px at ${mousePosition.x}px ${mousePosition.y}px, rgba(79, 70, 229, 0.1) 0%, transparent 50%)`,
            pointerEvents: 'none',
            zIndex: 0,
            transition: 'background 0.1s ease',
          },
        }}
      >
        <AppBar 
          position="fixed"
          elevation={0}
          sx={{
            zIndex: 1200,
          }}
        >
          <Toolbar 
            sx={{ 
              justifyContent: 'space-between',
              maxWidth: 'lg',
              width: '100%',
              margin: '0 auto',
              px: { xs: 1, sm: 2, md: 3 },
              minHeight: { xs: '56px', sm: '64px' },
            }}
          >
            {isMobile ? (
              <>
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="start"
                  onClick={handleDrawerToggle}
                  sx={{ mr: 2 }}
                >
                  <MenuIcon />
                </IconButton>
                <Typography 
                  variant="h6" 
                  component="div"
                  sx={{ 
                    fontSize: { xs: '1.1rem', sm: '1.25rem' },
                    fontWeight: 600,
                  }}
                >
                  Portfolio
                </Typography>
              </>
            ) : (
              <motion.div 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
              >
                <Box sx={{ display: 'flex', gap: { xs: 0.5, sm: 1 } }}>
                  {menuItems.map((item) => (
                    <NavButton key={item} item={item} />
                  ))}
                </Box>
              </motion.div>
            )}
          </Toolbar>
        </AppBar>
        
        <Drawer
          variant="temporary"
          anchor="left"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: 240,
              backgroundColor: 'background.default'
            },
          }}
        >
          <List>
            {menuItems.map((item) => (
              <ListItem 
                button 
                key={item}
                onClick={() => handleNavClick(item)}
                selected={page === "home" ? activeSection === item : page === item}
              >
                <ListItemText 
                  primary={item.charAt(0).toUpperCase() + item.slice(1)} 
                  sx={{ textAlign: 'center' }}
                />
              </ListItem>
            ))}
          </List>
        </Drawer>

        {/* Responsive content rendering */}
        {page === "home" ? (
          <Box sx={{ mt: { xs: 7, sm: 8, md: 10 } }}>
            <ErrorBoundary>
              <Suspense fallback={
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
                  <CircularProgress />
                </Box>
              }>
                {renderScrollPage()}
              </Suspense>
            </ErrorBoundary>
          </Box>
        ) : (
          <Container 
            component="main" 
            role="main" 
            maxWidth="lg" 
            sx={{ 
              mt: { xs: 9, sm: 10, md: 12 },
              px: { xs: 2, sm: 3, md: 4 },
              pb: { xs: 2, sm: 4 },
              position: 'relative',
              zIndex: 1,
            }}
          >
            <ErrorBoundary>
              <Suspense fallback={
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
                  <CircularProgress />
                </Box>
              }>
                <AnimatePresence mode='wait'>
                  <motion.div
                    key={page}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {page === "about" && <About />}
                    {page === "projects" && <Projects />}
                    {page === "contact" && <Contact />}
                  </motion.div>
                </AnimatePresence>
              </Suspense>
            </ErrorBoundary>
          </Container>
        )}

        {/* Interactive floating elements */}
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              style={{
                position: 'absolute',
                width: '4px',
                height: '4px',
                background: 'rgba(79, 70, 229, 0.5)',
                borderRadius: '50%',
                left: `${20 + i * 20}%`,
                top: `${30 + i * 15}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
