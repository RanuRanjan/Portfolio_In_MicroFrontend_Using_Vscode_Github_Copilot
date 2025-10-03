import React, { useEffect, useState } from "react";
import {
  Box, Typography, Card, CardContent, CardMedia,
  IconButton, Stack, Chip, CardActions
} from "@mui/material";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

const projects = [
  {
    title: "React Calculator",
    description: "A modern calculator with theme switch, history, keyboard support.",
    image: "https://plus.unsplash.com/premium_photo-1683141170766-d84d15eb5046",
    technologies: ["React", "Material-UI", "JavaScript"],
    github: "https://github.com/yourusername/react-calculator",
    live: "https://react-calculator-demo.netlify.app"
  },
  {
    title: "Infinite Image Gallery",
    description: "Infinite scrolling gallery with search (Unsplash API).",
    image: "https://images.unsplash.com/photo-1500051638674-ff996a0ec29e",
    technologies: ["React", "Intersection Observer", "CSS Grid"],
    github: "https://github.com/yourusername/infinite-gallery",
    live: "https://infinite-gallery-demo.vercel.app"
  },
  {
    title: "E-Commerce Platform",
    description: "Full-stack commerce app with auth, cart, payments.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c",
    technologies: ["Next.js", "MongoDB", "Stripe", "Redux"],
    github: "https://github.com/yourusername/ecommerce-platform",
    live: "https://ecommerce-platform-demo.vercel.app"
  },
  {
    title: "Weather Dashboard",
    description: "Real-time weather & 5-day forecast visualization.",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b",
    technologies: ["React", "OpenWeather API", "Chart.js"],
    github: "https://github.com/yourusername/weather-dashboard",
    live: "https://weather-dashboard-demo.netlify.app"
  },
  {
    title: "Task Management App",
    description: "Collaborative tasks with real-time updates & drag-drop.",
    image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91",
    technologies: ["React", "Firebase", "Material-UI", "DnD"],
    github: "https://github.com/yourusername/task-manager",
    live: "https://task-manager-demo.firebase.app"
  }
];

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Box 
      ref={ref} 
      sx={{ 
        py: { xs: 4, sm: 6, md: 8 }, 
        minHeight: "100vh",
        px: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
      >
        <Typography
          variant="h2"
          sx={{
            mb: { xs: 4, sm: 5, md: 6 },
            textAlign: 'center',
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
            background: 'linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Featured Projects
        </Typography>

        <Swiper
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          spaceBetween={30}
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true
          }}
          pagination={{ 
            clickable: true,
            dynamicBullets: true,
          }}
          navigation={true}
          modules={[EffectCoverflow, Pagination, Navigation]}
          style={{ 
            padding: "50px 0",
            '--swiper-navigation-color': '#4f46e5',
            '--swiper-pagination-color': '#4f46e5',
            '--swiper-navigation-size': windowWidth < 640 ? '32px' : '44px',
          }}
          className="projects-swiper"
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            640: {
              slidesPerView: 'auto',
              spaceBetween: 30,
            },
          }}
        >
          {projects.map((p, i) => (
            <SwiperSlide 
              key={i} 
              style={{ 
                width: windowWidth < 640 ? '280px' : '350px',
                background: "transparent" 
              }}
            >
              <motion.div 
                whileHover={{ y: -10, scale: 1.02 }} 
                transition={{ duration: 0.3 }}
              >
                <Card
                  sx={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                    transition: 'all 0.3s ease',
                    height: 'auto',
                    '&:hover': {
                      border: '1px solid rgba(79, 70, 229, 0.3)',
                      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
                    },
                  }}
                >
                  <CardMedia 
                    component="img" 
                    height="200" 
                    image={p.image} 
                    alt={p.title}
                    sx={{
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)',
                      },
                    }}
                  />
                  <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    <Typography 
                      variant="h5" 
                      gutterBottom
                      sx={{
                        fontWeight: 600,
                        color: '#ffffff',
                        fontSize: { xs: '1.2rem', sm: '1.4rem' },
                        mb: 2,
                      }}
                    >
                      {p.title}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        mb: 3, 
                        color: 'rgba(255, 255, 255, 0.85)',
                        fontSize: { xs: '0.9rem', sm: '1rem' },
                        lineHeight: 1.6,
                        minHeight: { xs: 'auto', sm: '48px' },
                      }}
                    >
                      {p.description}
                    </Typography>
                    <Stack 
                      direction="row" 
                      spacing={1} 
                      flexWrap="wrap" 
                      sx={{ mb: 2, gap: 0.5 }}
                    >
                      {p.technologies.map(t => (
                        <Chip
                          key={t}
                          label={t}
                          size="small"
                          sx={{
                            background: 'rgba(79, 70, 229, 0.2)',
                            color: '#ffffff',
                            border: '1px solid rgba(79, 70, 229, 0.3)',
                            fontSize: { xs: '0.7rem', sm: '0.8rem' },
                            fontWeight: 500,
                            mb: 0.5,
                            height: { xs: '24px', sm: '28px' },
                            '&:hover': {
                              background: 'rgba(79, 70, 229, 0.3)',
                            },
                          }}
                        />
                      ))}
                    </Stack>
                  </CardContent>
                  <CardActions 
                    sx={{ 
                      justifyContent: "center", 
                      p: { xs: 2, sm: 3 }, 
                      pt: 0,
                      gap: 1,
                    }}
                  >
                    <motion.div whileHover={{ scale: 1.1 }}>
                      <IconButton
                        href={p.github}
                        target="_blank"
                        sx={{ 
                          color: 'white',
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          width: { xs: 40, sm: 48 },
                          height: { xs: 40, sm: 48 },
                          '&:hover': { 
                            color: '#4f46e5',
                            background: 'rgba(79, 70, 229, 0.2)',
                          },
                        }}
                      >
                        <GitHubIcon fontSize={windowWidth < 640 ? "small" : "medium"} />
                      </IconButton>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }}>
                      <IconButton
                        href={p.live}
                        target="_blank"
                        sx={{ 
                          color: 'white',
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          width: { xs: 40, sm: 48 },
                          height: { xs: 40, sm: 48 },
                          '&:hover': { 
                            color: '#06b6d4',
                            background: 'rgba(6, 182, 212, 0.2)',
                          },
                        }}
                      >
                        <LaunchIcon fontSize={windowWidth < 640 ? "small" : "medium"} />
                      </IconButton>
                    </motion.div>
                  </CardActions>
                </Card>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom CSS for better mobile navigation visibility */}
        <style jsx global>{`
          .projects-swiper .swiper-button-next,
          .projects-swiper .swiper-button-prev {
            background: rgba(79, 70, 229, 0.2) !important;
            backdrop-filter: blur(10px) !important;
            border: 1px solid rgba(79, 70, 229, 0.3) !important;
            border-radius: 50% !important;
            width: ${windowWidth < 640 ? '40px' : '50px'} !important;
            height: ${windowWidth < 640 ? '40px' : '50px'} !important;
            margin-top: -${windowWidth < 640 ? '20px' : '25px'} !important;
            color: #4f46e5 !important;
            font-weight: bold !important;
            z-index: 10 !important;
            transition: all 0.3s ease !important;
          }

          .projects-swiper .swiper-button-next:hover,
          .projects-swiper .swiper-button-prev:hover {
            background: rgba(79, 70, 229, 0.4) !important;
            border-color: #4f46e5 !important;
            transform: scale(1.1) !important;
          }

          .projects-swiper .swiper-button-next {
            right: ${windowWidth < 640 ? '10px' : '20px'} !important;
          }

          .projects-swiper .swiper-button-prev {
            left: ${windowWidth < 640 ? '10px' : '20px'} !important;
          }

          .projects-swiper .swiper-button-next::after,
          .projects-swiper .swiper-button-prev::after {
            font-size: ${windowWidth < 640 ? '16px' : '20px'} !important;
            font-weight: 900 !important;
          }

          .projects-swiper .swiper-pagination {
            bottom: 10px !important;
          }

          .projects-swiper .swiper-pagination-bullet {
            background: rgba(79, 70, 229, 0.5) !important;
            width: ${windowWidth < 640 ? '8px' : '12px'} !important;
            height: ${windowWidth < 640 ? '8px' : '12px'} !important;
            margin: 0 ${windowWidth < 640 ? '4px' : '6px'} !important;
          }

          .projects-swiper .swiper-pagination-bullet-active {
            background: #4f46e5 !important;
            transform: scale(1.2) !important;
          }

          @media (max-width: 480px) {
            .projects-swiper .swiper-button-next,
            .projects-swiper .swiper-button-prev {
              width: 36px !important;
              height: 36px !important;
              margin-top: -18px !important;
            }
            
            .projects-swiper .swiper-button-next::after,
            .projects-swiper .swiper-button-prev::after {
              font-size: 14px !important;
            }
          }
        `}</style>
      </motion.div>
    </Box>
  );
};

export default Projects;
