import ParticleBackground from "@/components/ParticleBackground";
import FloatingNav from "@/components/FloatingNav";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import AchievementsSection from "@/components/AchievementsSection";
import EducationSection from "@/components/EducationSection";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import { motion } from "framer-motion";

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const Index = () => (
  <div className="relative min-h-screen overflow-x-hidden">
    <LoadingScreen />
    <ParticleBackground />
    <FloatingNav />
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 0.1 } },
      }}
    >
      <motion.div variants={sectionVariants}><HeroSection /></motion.div>
      <motion.div variants={sectionVariants}><ExperienceSection /></motion.div>
      <motion.div variants={sectionVariants}><ProjectsSection /></motion.div>
      <motion.div variants={sectionVariants}><SkillsSection /></motion.div>
      <motion.div variants={sectionVariants}><AchievementsSection /></motion.div>
      <motion.div variants={sectionVariants}><EducationSection /></motion.div>
      <motion.div variants={sectionVariants}><Footer /></motion.div>
    </motion.div>
  </div>
);

export default Index;
