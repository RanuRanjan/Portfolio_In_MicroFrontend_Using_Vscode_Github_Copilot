import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Chip,
  Stack,
  Button,
  Avatar,
  Card,
  CardContent,
  LinearProgress,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CodeIcon from "@mui/icons-material/Code";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import StorageIcon from "@mui/icons-material/Storage";
import BuildIcon from "@mui/icons-material/Build";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedCategory, setSelectedCategory] = useState(
    "Frontend Technologies"
  );

  const skillCategories = {
    "Frontend Technologies": {
      icon: <CodeIcon />,
      color: "#4f46e5",
      skills: [
        { name: "React.js", level: 95 },
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "Next.js", level: 80 },
        { name: "Redux", level: 85 },
        { name: "HTML/CSS", level: 95 },
      ],
    },
    "Backend Technologies": {
      icon: <StorageIcon />,
      color: "#06b6d4",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 80 },
        { name: "MongoDB", level: 75 },
        { name: "MySQL", level: 70 },
      ],
    },
    "Development Tools": {
      icon: <BuildIcon />,
      color: "#8b5cf6",
      skills: [
        { name: "Git", level: 90 },
        { name: "Webpack", level: 80 },
        { name: "Docker", level: 70 },
        { name: "CI/CD", level: 75 },
      ],
    },
    "Design & UI/UX": {
      icon: <DesignServicesIcon />,
      color: "#f59e0b",
      skills: [
        { name: "Figma", level: 85 },
        { name: "Adobe XD", level: 80 },
        { name: "UI Design", level: 90 },
        { name: "Prototyping", level: 85 },
      ],
    },
  };

  const stats = [
    { label: "Years Experience", value: "3+", color: "#4f46e5" },
    { label: "Projects Completed", value: "50+", color: "#06b6d4" },
    { label: "Happy Clients", value: "5+", color: "#8b5cf6" },
    { label: "Technologies", value: "20+", color: "#f59e0b" },
  ];

  const journey = [
    {
      year: "2022-Present",
      title: "Associate Consultant",
      company: "Capgemini Services India",
      description:
        "Leading micro-frontend development and mentoring junior developers",
      achievements: [
        "Improved app performance by 40%",
        "Led team of 5 developers",
        "Implemented CI/CD pipelines",
      ],
    },
    {
      year: "2019-2020",
      title: "Software Engineer Trainee",
      company: "Mass Softech Pvt Ltd",
      description: "Started journey in web development with React.js",
      achievements: [
        "Built 10+ responsive websites",
        "Learned modern development practices",
        "Collaborated with design teams",
      ],
    },
  ];

  const handleDownloadResume = () => {
    window.open(
      "https://drive.google.com/file/d/1MEMxaPRvaFJGQ6o8WMUhg_uPTjilOfvc/view?pli=1",
      "_blank"
    );
  };

  const handleViewResume = () => {
    window.open(
      "https://drive.google.com/file/d/1MEMxaPRvaFJGQ6o8WMUhg_uPTjilOfvc/view?pli=1",
      "_blank"
    );
  };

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
        {/* Hero Section */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, sm: 7, md: 8 } }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <Avatar
              sx={{
                width: { xs: 100, sm: 120, md: 150 },
                height: { xs: 100, sm: 120, md: 150 },
                mx: "auto",
                mb: { xs: 3, sm: 4 },
                background:
                  "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)",
                fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
                fontWeight: "bold",
              }}
            >
              R
            </Avatar>
          </motion.div>

          <Typography
            variant="h2"
            sx={{
              mb: { xs: 2, sm: 3 },
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3.5rem" },
              background:
                "linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Meet Ranu
          </Typography>

          <Typography
            variant="h5"
            sx={{
              mb: { xs: 3, sm: 4 },
              fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" },
              color: "rgba(255, 255, 255, 0.8)",
              maxWidth: { xs: "100%", sm: "600px" },
              mx: "auto",
              lineHeight: 1.6,
              px: { xs: 1, sm: 0 },
            }}
          >
            A passionate developer who turns ideas into digital realities
          </Typography>
        </Box>

        {/* Stats Grid */}
        <Grid
          container
          spacing={{ xs: 2, sm: 3 }}
          sx={{ mb: { xs: 6, sm: 7, md: 8 } }}
        >
          {stats.map((stat, index) => (
            <Grid item xs={6} sm={3} key={stat.label}>
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -10, scale: 1.05 }}
              >
                <Paper
                  sx={{
                    p: { xs: 2, sm: 3 },
                    textAlign: "center",
                    background: "rgba(255, 255, 255, 0.08)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    borderRadius: "16px",
                    cursor: "pointer",
                    minHeight: { xs: "100px", sm: "120px" },
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    "&:hover": {
                      borderColor: stat.color,
                    },
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      color: stat.color,
                      fontWeight: "bold",
                      mb: 1,
                      fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "rgba(255, 255, 255, 0.7)",
                      fontSize: { xs: "0.8rem", sm: "0.9rem" },
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Interactive Skills Section */}
        <Typography
          variant="h3"
          sx={{
            mb: { xs: 3, sm: 4 },
            textAlign: "center",
            fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
            color: "#ffffff",
          }}
        >
          Skills & Expertise
        </Typography>

        <Box sx={{ mb: { xs: 3, sm: 4 } }}>
          <Stack
            direction="row"
            spacing={{ xs: 1, sm: 2 }}
            justifyContent="center"
            flexWrap="wrap"
            sx={{ mb: { xs: 3, sm: 4 }, gap: { xs: 1, sm: 2 } }}
          >
            {Object.entries(skillCategories).map(([category, data]) => (
              <motion.div
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Chip
                  icon={data.icon}
                  label={category}
                  onClick={() => setSelectedCategory(category)}
                  sx={{
                    px: { xs: 1, sm: 2 },
                    py: { xs: 2, sm: 3 },
                    fontSize: { xs: "0.8rem", sm: "1rem" },
                    background:
                      selectedCategory === category
                        ? `rgba(${data.color
                            .slice(1)
                            .match(/.{2}/g)
                            .map((hex) => parseInt(hex, 16))
                            .join(", ")}, 0.3)`
                        : "rgba(255, 255, 255, 0.08)",
                    color: selectedCategory === category ? data.color : "#ffffff",
                    border: `1px solid ${
                      selectedCategory === category
                        ? data.color
                        : "rgba(255, 255, 255, 0.12)"
                    }`,
                    backdropFilter: "blur(10px)",
                    cursor: "pointer",
                    minHeight: { xs: "36px", sm: "48px" },
                    "&:hover": {
                      background:
                        `rgba(${data.color
                          .slice(1)
                          .match(/.{2}/g)
                          .map((hex) => parseInt(hex, 16))
                          .join(", ")}, 0.2)`,
                    },
                    "& .MuiChip-icon": {
                      fontSize: { xs: "1rem", sm: "1.2rem" },
                    },
                  }}
                />
              </motion.div>
            ))}
          </Stack>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Grid container spacing={{ xs: 2, sm: 3 }}>
                {skillCategories[selectedCategory].skills.map((skill, index) => (
                  <Grid item xs={12} sm={6} key={skill.name}>
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Box sx={{ mb: 2 }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            mb: 1,
                          }}
                        >
                          <Typography
                            variant="body1"
                            sx={{
                              color: "#ffffff",
                              fontWeight: 500,
                              fontSize: { xs: "0.9rem", sm: "1rem" },
                            }}
                          >
                            {skill.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: skillCategories[selectedCategory].color,
                              fontSize: { xs: "0.8rem", sm: "0.9rem" },
                            }}
                          >
                            {skill.level}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={skill.level}
                          sx={{
                            height: { xs: 6, sm: 8 },
                            borderRadius: 4,
                            backgroundColor: "rgba(255, 255, 255, 0.1)",
                            "& .MuiLinearProgress-bar": {
                              backgroundColor: skillCategories[selectedCategory].color,
                              borderRadius: 4,
                            },
                          }}
                        />
                      </Box>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          </AnimatePresence>
        </Box>

        {/* Journey Timeline */}
        <Typography
          variant="h3"
          sx={{
            mb: { xs: 4, sm: 5, md: 6 },
            textAlign: "center",
            fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
            color: "#ffffff",
            mt: { xs: 6, sm: 7, md: 8 },
          }}
        >
          My Journey
        </Typography>

        <Box sx={{ position: "relative", mb: { xs: 6, sm: 7, md: 8 } }}>
          {journey.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                x: index % 2 === 0 ? -100 : 100,
                opacity: 0,
              }}
              animate={inView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: index * 0.3 }}
            >
              <Card
                sx={{
                  mb: { xs: 3, sm: 4 },
                  background: "rgba(255, 255, 255, 0.08)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "16px",
                  overflow: "visible",
                  position: "relative",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
                    borderColor: "#4f46e5",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      color: "#4f46e5",
                      fontWeight: 600,
                      mb: 1,
                      fontSize: { xs: "0.9rem", sm: "1rem" },
                    }}
                  >
                    {item.year}
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{
                      color: "#ffffff",
                      mb: 1,
                      fontSize: { xs: "1.2rem", sm: "1.5rem" },
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      color: "#06b6d4",
                      mb: 2,
                      fontSize: { xs: "0.9rem", sm: "1rem" },
                    }}
                  >
                    {item.company}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "rgba(255, 255, 255, 0.8)",
                      mb: 3,
                      fontSize: { xs: "0.9rem", sm: "1rem" },
                      lineHeight: 1.6,
                    }}
                  >
                    {item.description}
                  </Typography>
                  <Stack spacing={1}>
                    {item.achievements.map((achievement, idx) => (
                      <Typography
                        key={idx}
                        variant="body2"
                        sx={{
                          color: "rgba(255, 255, 255, 0.7)",
                          fontSize: { xs: "0.8rem", sm: "0.9rem" },
                          "&::before": {
                            content: '"✨"',
                            marginRight: 1,
                          },
                        }}
                      >
                        {achievement}
                      </Typography>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>

        {/* CTA Section */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <Paper
            sx={{
              p: { xs: 4, sm: 5, md: 6 },
              textAlign: "center",
              background:
                "linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "20px",
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                mb: { xs: 2, sm: 3 },
                fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem" },
                color: "#ffffff",
              }}
            >
              Let's Build Something Amazing
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mb: { xs: 3, sm: 4 },
                color: "rgba(255, 255, 255, 0.8)",
                fontSize: { xs: "1rem", sm: "1.1rem" },
                px: { xs: 1, sm: 2 },
              }}
            >
              Ready to discuss your next project? Let's turn your vision into reality.
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 2, sm: 3 }}
              justifyContent="center"
              alignItems="center"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={handleDownloadResume}
                  sx={{
                    px: { xs: 3, sm: 4 },
                    py: { xs: 1.2, sm: 1.5 },
                    fontSize: { xs: "1rem", sm: "1.1rem" },
                    background: "rgba(79, 70, 229, 0.1)",
                    borderColor: "#4f46e5",
                    color: "#ffffff",
                    borderRadius: "50px",
                    minWidth: { xs: "200px", sm: "auto" },
                    "&:hover": {
                      background: "rgba(79, 70, 229, 0.2)",
                      borderColor: "#6366f1",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 24px rgba(79, 70, 229, 0.4)",
                    },
                  }}
                >
                  Download Resume
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outlined"
                  startIcon={<VisibilityIcon />}
                  onClick={handleViewResume}
                  sx={{
                    px: { xs: 3, sm: 4 },
                    py: { xs: 1.2, sm: 1.5 },
                    fontSize: { xs: "1rem", sm: "1.1rem" },
                    background: "rgba(6, 182, 212, 0.1)",
                    borderColor: "#06b6d4",
                    color: "#ffffff",
                    borderRadius: "50px",
                    minWidth: { xs: "200px", sm: "auto" },
                    "&:hover": {
                      background: "rgba(6, 182, 212, 0.2)",
                      borderColor: "#0891b2",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 24px rgba(6, 182, 212, 0.4)",
                    },
                  }}
                >
                  View Online
                </Button>
              </motion.div>
            </Stack>
          </Paper>
        </motion.div>
      </motion.div>
    </Box>
  );
};

export default About;
