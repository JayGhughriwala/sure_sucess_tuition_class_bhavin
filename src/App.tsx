/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { 
  Phone, 
  MapPin, 
  CheckCircle2, 
  GraduationCap, 
  BookOpen, 
  Users, 
  ClipboardCheck, 
  TrendingUp,
  Star,
  Megaphone,
  ArrowRight,
  Sparkles,
  Award,
  Clock,
  Target,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  ChevronDown
} from "lucide-react";
import { ThreeBackground } from "./components/ThreeBackground";
import { Logo } from "./components/Logo";
import { CourseCard } from "./components/CourseCard";
import { FeatureCard } from "./components/FeatureCard";
import { useSound } from "./components/SoundEffect";
import { triggerSuccessConfetti, triggerSingleConfetti } from "./components/SuccessConfetti";
import { cn } from "./lib/utils";

export default function App() {
  const { playHoverSound, playClickSound, playSuccessSound } = useSound();
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleApplyNow = (e: React.MouseEvent) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    triggerSingleConfetti(x, y);
    playSuccessSound();
  };

  const courses = [
    {
      title: "Primary & Secondary",
      subtitle: "1st to 10th Grade",
      description: "Comprehensive coaching for all subjects with a focus on conceptual clarity and strong foundations.",
      icon: <BookOpen className="w-8 h-8" />,
      color: "blue" as const,
    },
    {
      title: "Higher Secondary",
      subtitle: "11th & 12th Commerce",
      description: "Expert guidance for commerce stream students, preparing them for board exams and future careers.",
      icon: <GraduationCap className="w-8 h-8" />,
      color: "yellow" as const,
    },
    {
      title: "Navodaya Entrance",
      subtitle: "Special Preparation",
      description: "Dedicated coaching for Jawahar Navodaya Vidyalaya entrance exams with proven success strategies.",
      icon: <Target className="w-8 h-8" />,
      color: "green" as const,
    },
    {
      title: "Foundation Course",
      subtitle: "Competitive Exams",
      description: "Early preparation for competitive exams to give students a head start in their academic journey.",
      icon: <Award className="w-8 h-8" />,
      color: "red" as const,
    }
  ];

  const features = [
    {
      title: "Experienced Faculty",
      description: "Learn from highly qualified teachers with years of experience in their respective subjects.",
      icon: <Users className="w-6 h-6" />,
    },
    {
      title: "Personal Attention",
      description: "Small batch sizes ensure every student gets the individual attention they need to excel.",
      icon: <Star className="w-6 h-6" />,
    },
    {
      title: "Regular Assessments",
      description: "Weekly tests and mock exams to track progress and identify areas for improvement.",
      icon: <ClipboardCheck className="w-6 h-6" />,
    },
    {
      title: "Modern Pedagogy",
      description: "Interactive teaching methods that make learning engaging and effective for students.",
      icon: <TrendingUp className="w-6 h-6" />,
    },
    {
      title: "Doubt Clearing",
      description: "Dedicated sessions for solving student queries and reinforcing difficult concepts.",
      icon: <Sparkles className="w-6 h-6" />,
    },
    {
      title: "Guaranteed Results",
      description: "Our track record of success speaks for itself. We are committed to your child's growth.",
      icon: <CheckCircle2 className="w-6 h-6" />,
    }
  ];

  return (
    <div className="relative min-h-screen text-slate-200 selection:bg-yellow-400 selection:text-blue-900 overflow-x-hidden">
      <ThreeBackground />

      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
        isScrolled ? "bg-slate-950/80 backdrop-blur-xl border-b border-white/10 py-3" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Logo size={50} className="group-hover:rotate-12 transition-transform duration-500" />
            <div className="hidden sm:block">
              <h1 className="text-xl font-black text-white leading-none tracking-tighter">SURE SUCCESS</h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-yellow-400 font-bold">Tuition Class</p>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {['Courses', 'Features', 'Success', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onMouseEnter={playHoverSound}
                className="text-sm font-bold uppercase tracking-widest hover:text-yellow-400 transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleApplyNow}
            className="bg-yellow-400 text-blue-900 px-6 py-2.5 rounded-full font-black text-sm uppercase tracking-widest shadow-[0_0_20px_rgba(251,191,36,0.3)] hover:shadow-[0_0_30px_rgba(251,191,36,0.5)] transition-all"
          >
            Apply Now
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
        <motion.div 
          style={{ opacity, scale }}
          className="max-w-5xl mx-auto text-center z-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full mb-8"
          >
            <Megaphone className="w-4 h-4 text-yellow-400 animate-bounce" />
            <span className="text-xs font-black uppercase tracking-[0.2em] text-yellow-400">Admissions Open 2026-27</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black text-white mb-6 leading-[0.9] tracking-tighter"
          >
            SHAPING <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">FUTURES</span>, <br />
            ENSURING <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">SUCCESS.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Premium coaching classes in Surat for students who aspire for excellence. 
            From foundational learning to competitive exam mastery.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleApplyNow}
              className="group bg-blue-600 text-white px-10 py-4 rounded-full font-black text-lg uppercase tracking-widest flex items-center gap-3 shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:bg-blue-700 transition-all"
            >
              Start Your Journey
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </motion.button>
            <motion.a
              href="#courses"
              whileHover={{ scale: 1.05 }}
              className="px-10 py-4 rounded-full font-black text-lg uppercase tracking-widest border border-white/20 hover:bg-white/5 transition-all"
            >
              Explore Courses
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll Down</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>

        {/* Decorative Blobs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10 animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-yellow-400/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-slate-950/50 backdrop-blur-md border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { label: 'Successful Students', value: '500+', icon: Users },
            { label: 'Years of Excellence', value: '4+', icon: Clock },
            { label: 'Expert Teachers', value: '15+', icon: Award },
            { label: 'Success Rate', value: '98%', icon: TrendingUp },
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="text-yellow-400 mb-4 flex justify-center">
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tighter">{stat.value}</div>
              <div className="text-xs uppercase tracking-widest font-bold text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter"
            >
              OUR <span className="text-yellow-400">COURSES</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-slate-400 max-w-2xl mx-auto"
            >
              Tailored educational programs designed to meet the unique needs of every student, 
              ensuring they reach their full potential.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course, idx) => (
              <CourseCard key={idx} {...course} delay={idx * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <motion.h2 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter"
              >
                WHY <span className="text-blue-500">SURE SUCCESS</span> <br />
                IS THE BEST CHOICE?
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-slate-400 mb-12 leading-relaxed"
              >
                We believe in quality over quantity. Our methodology focuses on deep understanding 
                rather than rote memorization, preparing students for life, not just exams.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  "Personalized Learning Paths",
                  "Interactive Digital Classrooms",
                  "Comprehensive Study Material",
                  "Regular Parent-Teacher Meetings"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="bg-blue-600/20 p-1 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-blue-500" />
                    </div>
                    <span className="font-bold text-slate-200">{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, idx) => (
                <FeatureCard key={idx} {...feature} delay={idx * 0.1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories / Testimonials */}
      <section id="success" className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
              VOICES OF <span className="text-green-500">SUCCESS</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Rahul Sharma",
                grade: "10th Grade (95%)",
                text: "The teachers here are amazing. They simplified complex math problems and made learning fun. I owe my success to Sure Success!",
                image: "https://i.pravatar.cc/150?u=rahul"
              },
              {
                name: "Priya Patel",
                grade: "12th Commerce (Top Scorer)",
                text: "The commerce faculty is top-notch. The regular tests helped me build confidence for my board exams. Highly recommended!",
                image: "https://i.pravatar.cc/150?u=priya"
              },
              {
                name: "Aniket Verma",
                grade: "Navodaya Selected",
                text: "The special preparation for Navodaya was exactly what I needed. The mock exams were very similar to the actual test.",
                image: "https://i.pravatar.cc/150?u=aniket"
              }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 relative group"
              >
                <div className="absolute -top-6 left-8">
                  <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/20">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-slate-300 italic mb-8 pt-4 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full border-2 border-green-500/50" />
                  <div>
                    <h4 className="font-black text-white">{testimonial.name}</h4>
                    <p className="text-xs font-bold text-green-500 uppercase tracking-widest">{testimonial.grade}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-gradient-to-br from-blue-600 to-blue-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-[0_0_50px_rgba(37,99,235,0.3)]"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">
              READY TO ACHIEVE <br />
              <span className="text-yellow-400 underline decoration-yellow-400/30 underline-offset-8">SURE SUCCESS?</span>
            </h2>
            <p className="text-blue-100 text-lg mb-12 max-w-xl mx-auto opacity-90">
              Join the hundreds of students who have transformed their academic journey with us. 
              Limited seats available for the upcoming session.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  handleApplyNow(e);
                  triggerSuccessConfetti();
                }}
                className="bg-yellow-400 text-blue-900 px-12 py-5 rounded-full font-black text-xl uppercase tracking-widest shadow-2xl hover:bg-white transition-all"
              >
                Enroll Now
              </motion.button>
              <div className="flex items-center gap-3 text-white">
                <Phone className="w-6 h-6 text-yellow-400" />
                <span className="text-2xl font-black tracking-tight">9773052474</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 pt-32 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-3 mb-8">
                <Logo size={60} />
                <div>
                  <h3 className="text-xl font-black text-white leading-none tracking-tighter">SURE SUCCESS</h3>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-yellow-400 font-bold">Tuition Class</p>
                </div>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                Empowering students with knowledge, confidence, and the skills to succeed in an ever-changing world.
              </p>
              <div className="flex items-center gap-4">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ y: -5, color: '#fbbf24' }}
                    className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 hover:bg-white/10 transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Quick Links</h4>
              <ul className="space-y-4">
                {['About Us', 'Courses', 'Admission', 'Success Stories', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-slate-500 hover:text-yellow-400 transition-colors text-sm font-bold">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Contact Us</h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-blue-600/20 p-2 rounded-lg mt-1">
                    <Phone className="w-4 h-4 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">Call Us</p>
                    <p className="text-slate-300 font-bold">+91 9773052474</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-yellow-400/20 p-2 rounded-lg mt-1">
                    <Mail className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">Email Us</p>
                    <p className="text-slate-300 font-bold">info@suresuccess.com</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-sm mb-8">Visit Us</h4>
              <div className="flex items-start gap-4">
                <div className="bg-red-600/20 p-2 rounded-lg mt-1">
                  <MapPin className="w-4 h-4 text-red-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">Our Location</p>
                  <p className="text-slate-300 font-bold leading-relaxed">
                    C-97, Sai Mohan Society-1, <br />
                    Vadod, Bhestan, Surat, <br />
                    Gujarat - 395023
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">
              © 2026 Sure Success Tuition Class. All Rights Reserved.
            </p>
            <div className="flex items-center gap-8">
              <a href="#" className="text-slate-600 hover:text-slate-400 text-[10px] font-bold uppercase tracking-widest">Privacy Policy</a>
              <a href="#" className="text-slate-600 hover:text-slate-400 text-[10px] font-bold uppercase tracking-widest">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
