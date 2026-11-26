import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { sendContactMessage } from '../api';
import toast from 'react-hot-toast';
import { useTheme } from '../context/ThemeContext';
import BorderedIcon from '../components/common/BorderedIcon';
import { LuLightbulb, LuHandshake } from 'react-icons/lu';
import {
  FiCpu,
  FiPackage,
  FiTool,
  FiSettings,
  FiBookOpen,
  FiAward,
  FiUsers,
  FiCheckCircle,
  FiShield,
  FiTruck,
  FiZap,
  FiLayers,
  FiActivity,
  FiHardDrive,
  FiChevronDown,
  FiBriefcase,
  FiMail,
  FiArrowUpRight,
  FiArrowRight,
  FiShoppingCart,
  FiCode,
  FiMapPin,
  FiPhone,
  FiSun,
  FiMoon,
  FiWifi,
  FiHome,
  FiChevronLeft,
  FiChevronRight,
  FiSend,
  FiCloud,
  FiServer,
  FiGlobe,
  FiDatabase
} from 'react-icons/fi';
import becsLogo from '../assets/logo-2.png';

const rawEcommerceUrl = import.meta.env.VITE_ECOMMERCE_URL || 'https://store.becsofficial.com';
const ecommerceUrl = rawEcommerceUrl.endsWith('/') ? rawEcommerceUrl.slice(0, -1) : rawEcommerceUrl;
const trainingUrl = import.meta.env.VITE_TRAINING_URL || 'https://vidyapeeth.becsofficial.com';

const stats = [
  { icon: 'yr', value: '1', label: 'Years Experience' },
  { icon: 'cl', value: '10+', label: 'Happy Clients' },
  { icon: 'pj', value: '15+', label: 'Projects Completed' },
  { icon: 'ce', value: '10+', label: 'Certifications Earned' },
  { icon: 'pd', value: '15+',label: 'Products Delivered' },
];

const services = [
  {
    icon: 'code',
    title: 'Custom Software Development',
    text: 'Enterprise-grade full-stack web and mobile platforms, microservices architecture, and tailored business operating systems.',
    points: ['Enterprise ERP & HRMS', 'Real-Time Portals & APIs', 'Cross-Platform Mobile Apps'],
  },
  {
    icon: 'cloud',
    title: 'Cloud & Telemetry Platforms',
    text: 'High-availability cloud infrastructure, IoT edge streaming pipelines, and actionable executive dashboards for data-driven scale.',
    points: ['DevOps & Cloud Architecture', 'IoT Ingestion & Real-Time Sync', 'Big Data & Telemetry Analytics'],
  },
  {
    icon: 'auto',
    title: 'Automation & Robotics',
    text: 'Custom industrial control and smart building automation systems built for operational safety, throughput, and zero downtime.',
    points: ['PLC & SCADA Integration', 'Computer Vision Surveillance', 'Smart Workflow Automation'],
  },
  {
    icon: 'idea',
    title: 'Technology & System Consultancy',
    text: 'Strategic advisory spanning hardware prototyping, software architecture design, component sourcing, and cloud governance.',
    points: ['Software Architecture Audit', 'Hardware & Firmware Advisory', 'Full-Lifecycle Tech Roadmap'],
  },
  {
    icon: 'supply',
    title: 'Turnkey Hardware & Supply',
    text: 'Precision embedded systems, custom PCB design, sensor modules, and enterprise electronics supply with pan-India fulfillment.',
    points: ['Custom PCB & Rapid Prototyping', 'Certified Components & Kits', 'Enterprise Turnkey Supply'],
  },
  {
    icon: 'train',
    title: 'Training & Skill Development',
    text: 'Industry-accredited programs covering full-stack software, cloud engineering, IoT, PCB design, and industrial automation.',
    points: ['Corporate Technical Training', 'Certified Hands-On Bootcamps', 'Capstone Project Guidance'],
  },
];

const products = [
  {
    badge: 'New',
    image:
      'https://images.unsplash.com/photo-1558089687-f282ffcbc0d4?auto=format&fit=crop&w=600&q=80',
    name: 'Smart Switch Kit',
    detail: 'Home Automation + WiFi Enabled',
    price: '5,500',
    rating: '(48)',
  },
  {
    badge: 'Bestseller',
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80',
    name: 'Automation Controller',
    detail: 'Industrial Grade + Multi-Channel',
    price: '9,800',
    rating: '(92)',
  },
  {
    badge: '',
    image:
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80',
    name: 'Security Camera Set',
    detail: '4K Resolution + Night Vision',
    price: '12,500',
    rating: '(67)',
  },
  {
    badge: 'Popular',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    name: 'IoT Starter Kit',
    detail: '30+ Components + Beginner Friendly',
    price: '4,200',
    rating: '(134)',
  },
  {
    badge: '',
    image:
      'https://images.unsplash.com/photo-1563770660941-10a636076f6d?auto=format&fit=crop&w=600&q=80',
    name: 'Circuit Tools Kit',
    detail: 'Professional Grade + 25 Tools',
    price: '6,800',
    rating: '(55)',
  },
  {
    badge: 'In Stock',
    image:
      'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=600&q=80',
    name: 'Power Backup Module',
    detail: '2000VA + Auto Switchover',
    price: '15,000',
    rating: '(4.9)',
  },
];

const storeCategories = [
  { name: 'Electronic Components', icon: 'idea', count: '500+ Items' },
  { name: 'Automation Systems', icon: 'auto', count: '50+ Items' },
  { name: 'IoT Devices', icon: 'yr', count: '120+ Items' },
  { name: 'Smart Home Solutions', icon: 'maintain', count: '80+ Items' },
  { name: 'Educational Kits', icon: 'train', count: '35+ Items' },
  { name: 'Industrial Equipment', icon: 'install', count: '40+ Items' },
];

const storeStats = [
  { value: '10+', label: 'Products' },
  { value: '10+', label: 'Categories' },
  { value: 'Fast', label: 'Delivery' },
  { value: 'Secure', label: 'Payments' }
];

const tech = [
  { title: 'Enterprise Software', subtitle: 'ERP, HRMS & Portals', icon: FiGlobe },
  { title: 'Cloud & DevOps', subtitle: 'AWS, GCP & Microservices', icon: FiCloud },
  { title: 'AI & Machine Learning', subtitle: 'Computer Vision & LLMs', icon: FiActivity },
  { title: 'Embedded Systems', subtitle: 'Firmware & RTOS', icon: FiCpu },
  { title: 'IoT & Telemetry', subtitle: 'Connected Fleet & Devices', icon: FiWifi },
  { title: 'Industrial Automation', subtitle: 'PLC, SCADA & Robotics', icon: FiSettings },
  { title: 'PCB Engineering', subtitle: 'Multi-Layer Design', icon: FiLayers },
  { title: 'Database & Big Data', subtitle: 'Distributed Systems', icon: FiDatabase },
  { title: 'Smart Home & Security', subtitle: 'Surveillance & CCTV', icon: FiShield },
  { title: 'Full-Stack APIs', subtitle: 'High-Concurrency Nodes', icon: FiCode },
];

const team = [
  {
    name: 'Marco Barbieri',
    role: 'Chief Technology Officer',
    note: 'AI & Embedded Systems',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Operations',
    note: 'Supply Chain Optimization',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Marcus Thorne',
    role: 'Lead Design Engineer',
    note: 'PCB Design & Prototyping',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Director of Innovation',
    note: 'IoT & Smart Automation',
    image:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=400&q=80',
  },
];

export const projects = [
  {
    id: 13,
    title: 'MonitorFlow: Complete HRMS & Payroll',
    category: 'Software Projects',
    status: 'Completed',
    image: '/monitorflow.png',
    tech: ['HRMS', 'Payroll', 'Data Analytics', 'Web Platform'],
    overview: 'MonitorFlow is a powerful, comprehensive Employee Tracking and Human Resource Management Solution. It provides a centralized, modern dashboard to effortlessly track employee presence, monitor productivity trends, and manage an end-to-end automated payroll system.',
    timeline: 'Status: Completed',
    impact: 'Dramatically reduces administrative overhead by automating complex HR tasks. It seamlessly calculates taxes, manages benefits, processes real-time leave requests, and generates dynamic department-wide performance analytics for modern enterprises.',
    gallery: []
  },
  {
    id: 14,
    title: 'VisionGuard AI: Intelligent Surveillance',
    category: 'Hardware & Automation',
    status: 'Completed',
    image: '/visionguard.png',
    tech: ['Facial Recognition', 'Object Detection', 'Thermal Imaging', 'AI Analytics'],
    overview: 'An advanced AI-powered security surveillance command center designed for absolute situational awareness. VisionGuard utilizes cutting-edge computer vision to provide real-time facial recognition, precise human and object detection, and dynamic zone-wise tracking.',
    timeline: 'Status: Completed',
    impact: 'Proactively secures large-scale infrastructure by integrating thermal imaging and early-warning fire & gas detection systems. It instantly maps critical threats on a centralized dashboard, drastically reducing response times for security personnel.',
    gallery: []
  },
  {
    id: 1,
    title: 'Smart USB Hub',
    category: 'Hardware & Automation',
    status: 'Completed',
    image: 'https://kritconsultancy.com/img/smart-usb-hub.jpeg',
    tech: ['Hardware', 'IoT', 'API', 'Automation'],
    overview: 'Our Smart USB Hub is an intelligent device designed to simplify and optimize the management of multiple USB-connected devices from a single platform. Unlike conventional USB hubs, it enables users to individually monitor and control each USB port, allowing devices to be switched ON or OFF remotely or automatically based on predefined conditions.',
    timeline: 'Status: Completed',
    impact: 'Individual port switching via scheduling, API, or dashboard. Real-time overload protection and energy-saving automation. Secure and encrypted data transfer for labs, offices, and smart workspaces. Seamless driver integration with Windows, Linux, and custom IoT platforms.',
    gallery: ['https://kritconsultancy.com/img/smart-usb-hub.jpeg']
  },
  {
    id: 2,
    title: 'Smart Holder',
    category: 'Energy Optimization',
    status: 'Completed',
    image: 'https://kritconsultancy.com/img/smart-holder.jpg',
    tech: ['Motion Sensing', 'Hardware', 'Automation'],
    overview: 'Smart Holder is an intelligent automation device that allows you to control electrical appliances with a preset time delay. Built with precision technology, it combines a digital display with motion sensing to deliver efficiency, safety, and convenience for homes, offices, and industrial applications.',
    timeline: 'Status: Completed',
    impact: 'Built-in motion sensor with digital display countdown. Adjustable time delay settings to prevent unnecessary electricity consumption. Hands-free controls ideal for staircases, corridors, and security perimeters. Robust and safety-compliant design that plugs into standard fixtures.',
    gallery: ['https://kritconsultancy.com/img/smart-holder.jpg']
  },
  {
    id: 3,
    title: 'Anti-Theft Alarm & Notification System',
    category: 'Environmental Security',
    status: 'Completed',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
    tech: ['Sensors', 'Real-time Alerts', 'Low Power IoT'],
    overview: 'An intelligent anti-theft solution designed to safeguard trees from illegal cutting and theft. It detects unauthorized movement or tampering in real-time and instantly alerts through notifications, ensuring quick action and effective protection of valuable green assets.',
    timeline: 'Status: Completed',
    impact: 'Real-time motion detection algorithms to minimize false alarms. Low power consumption technology with prolonged battery backup. Instantly fires app notifications and alarm sounds upon tampering detection. Easy installation in private plantations, public parks, or dense forests.',
    gallery: []
  },
  {
    id: 4,
    title: 'Fleet & Asset Tracking Platform',
    category: 'Software Projects',
    status: 'Completed',
    image: '/fleet_tracking.png',
    tech: ['GPS Tracking', 'Analytics', 'Web Platform'],
    overview: 'A robust digital platform designed to provide real-time location tracking and performance analytics for fleets and high-value assets across global logistics networks.',
    timeline: 'Status: Completed',
    impact: 'Enhances operational visibility and reduces downtime, saving costs and streamlining supply chain operations.',
    gallery: []
  },
  {
    id: 5,
    title: 'Sentinel Vision Security',
    category: 'Hardware & Automation',
    status: 'Completed',
    image: '/cctv_surveillance.png',
    tech: ['CCTV', 'Computer Vision', 'Security'],
    overview: 'An advanced CCTV surveillance ecosystem that leverages AI-driven monitoring to detect anomalies and secure premises 24/7.',
    timeline: 'Status: Completed',
    impact: 'Provides unparalleled security with instant threat notifications, significantly reducing security breaches.',
    gallery: []
  },
  {
    id: 6,
    title: 'ConnectPro Unified Communications',
    category: 'Software Projects',
    status: 'Ongoing',
    image: '/video_calling.png',
    tech: ['WebRTC', 'VoIP', 'Mobile App'],
    overview: 'A seamless, enterprise-grade video and voice calling application designed to connect distributed teams with crystal-clear audio and high-definition video.',
    timeline: 'Status: Ongoing',
    impact: 'Boosts team productivity and collaboration by providing reliable global communication channels.',
    gallery: []
  },
  {
    id: 7,
    title: 'VitalCare Telehealth Solutions',
    category: 'Software Projects',
    status: 'Completed',
    image: '/telemedicine.png',
    tech: ['Telemedicine', 'Healthcare API', 'Data Security'],
    overview: 'A comprehensive virtual care platform bridging the gap between doctors and patients through secure video consultations and real-time health analytics.',
    timeline: 'Status: Completed',
    impact: 'Expands healthcare accessibility and improves patient outcomes through continuous remote monitoring.',
    gallery: []
  },
  {
    id: 8,
    title: 'Industrial IoT Automation Suite',
    category: 'IoT Projects',
    status: 'Ongoing',
    image: '/iot_automation.png',
    tech: ['SCADA', 'Robotics', 'Sensors'],
    overview: 'A next-generation automation system designed to modernize manufacturing facilities by integrating robotic workflows with data-driven decision engines.',
    timeline: 'Status: Ongoing',
    impact: 'Optimizes factory floor efficiency by 40% and drastically reduces manual operational errors.',
    gallery: []
  },
  {
    id: 9,
    title: 'Academic Capstone Kits',
    category: 'Hardware Projects',
    status: 'Completed',
    image: '/capstone_kit.png',
    tech: ['Microcontrollers', 'Sensors', 'Educational Kits'],
    overview: 'Ready-to-use, comprehensive electronics kits tailored for engineering students to build, test, and present complex capstone projects with ease.',
    timeline: 'Status: Completed',
    impact: 'Empowers students with practical, hands-on learning experiences and accelerates their entry into the engineering industry.',
    gallery: []
  },
  {
    id: 10,
    title: 'GeoTrace Market Analytics',
    category: 'Software Projects',
    status: 'Completed',
    image: '/market_tracking.png',
    tech: ['Data Analytics', 'Geospatial Mapping', 'Big Data'],
    overview: 'A powerful market tracking software that aggregates spatial data and consumer trends into actionable insights through an intuitive 3D dashboard.',
    timeline: 'Status: Completed',
    impact: 'Enables businesses to make data-driven expansion decisions and pinpoint high-value market segments.',
    gallery: []
  },
  {
    id: 11,
    title: 'TalentConnect Staffing Portal',
    category: 'Software Projects',
    status: 'Ongoing',
    image: '/staffing_portal.png',
    tech: ['HR Tech', 'Machine Learning', 'Web App'],
    overview: 'An AI-powered recruitment platform that streamlines candidate sourcing, screening, and placement for modern enterprises.',
    timeline: 'Status: Ongoing',
    impact: 'Reduces time-to-hire by 50% and improves candidate quality match through algorithmic assessment.',
    gallery: []
  },
  {
    id: 12,
    title: 'Elevate Digital Marketing',
    category: 'Software Projects',
    status: 'Completed',
    image: '/digital_marketing.png',
    tech: ['SEO', 'Analytics', 'Marketing'],
    overview: 'A unified analytics dashboard that provides deep insights into campaign performance, SEO rankings, and social media growth metrics.',
    timeline: 'Status: Completed',
    impact: 'Maximizes ROI on marketing spend by highlighting the most effective digital channels and strategies.',
    gallery: []
  },
  {
    id: 15,
    title: 'Enterprise Resource Planner (ERP)',
    category: 'Software Projects',
    status: 'Completed',
    image: '/erp_system.png',
    tech: ['ERP', 'Finance', 'Supply Chain'],
    overview: 'A centralized enterprise management system integrating finance, human resources, and supply chain logistics into a single source of truth.',
    timeline: 'Status: Completed',
    impact: 'Eliminates data silos, ensuring seamless cross-departmental coordination and significantly boosting operational agility.',
    gallery: []
  }
];

const partnerCards = [
  {
    title: 'Global Reach',
    text: "Tap into BECS's worldwide network spanning 40+ markets. Expand your business footprint and connect with new audiences across continents with ease.",
    points: ['Access to 40+ international markets', 'Co-branded marketing campaigns', 'Multilingual partner support'],
  },
  {
    title: 'Technical Support',
    text: 'Our dedicated partner success team is with you every step of the way from onboarding to integration, ensuring seamless operations at all times.',
    points: ['24/7 dedicated partner helpdesk', 'Priority API & integration access', 'Custom onboarding & training'],
    featured: true,
  },
  {
    title: 'Revenue Growth',
    text: 'Unlock competitive commission structures, co-selling incentives, and performance-based bonuses designed to accelerate your bottom line.',
    points: ['Tiered commission up to 30%', 'Performance-based bonuses', 'Real-time revenue dashboard'],
  },
];

const clientLogos = [
  ['TechCorp', 'Technology'],
  ['Global Systems', 'Infrastructure'],
  ['Innovate', 'R&D Solutions'],
  ['Nexus Electronics', 'Electronics'],
  ['Apex Solutions', 'Consulting'],
  ['Visionary AI', 'Artificial Intelligence'],
  ['OmniTech', 'Industrial'],
  ['StellarNet', 'Communications'],
];

const testimonials = [
  {
    text: 'BECS transformed our workforce operations with the MonitorFlow HRMS & Payroll platform. The custom reporting and tax automation save our finance and HR team hundreds of hours every quarter.',
    name: 'Vikram Sengupta',
    company: 'Apex Cloud Solutions',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    text: 'BECS delivered a comprehensive real-time fleet telemetry and tracking portal tailored to our logistics network. The platform uptime, speed, and cloud stability are exceptional.',
    name: 'Priya Desai',
    company: 'LogixOne Global Logistics',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  },
  {
    text: 'BECS transformed our manufacturing unit with their robust industrial automation and embedded IoT solutions. The team is incredibly knowledgeable and delivered well ahead of schedule.',
    name: 'Rajesh Sharma',
    company: 'InnovateTech India',
    image:
      'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=200&q=80',
  },
  {
    text: 'The AI surveillance architecture and custom PCB design provided by BECS helped us launch our security command center seamlessly. Their software-hardware synergy is second to none.',
    name: 'Sneha Reddy',
    company: 'VisionGuard Systems',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
  },
];

const iconMap = {
  code: FiCode,
  cloud: FiCloud,
  idea: LuLightbulb,
  auto: FiCpu,
  supply: FiPackage,
  install: FiTool,
  maintain: FiSettings,
  train: FiBookOpen,
  yr: FiAward,
  cl: FiUsers,
  pj: FiCheckCircle,
  ce: FiShield,
  pd: FiTruck,
  'tech-1': FiCpu,
  'tech-2': FiZap,
  'tech-3': FiLayers,
  'tech-4': FiActivity,
  'tech-5': FiHardDrive,
};

const Icon = ({ kind }) => {
  const IconComponent = iconMap[kind] || FiZap;
  return <BorderedIcon icon={IconComponent} size="md" color="primary" variant="rounded" />;
};

const repeatArray = (arr, times) => Array(times).fill(arr).flat();
const carouselServices = repeatArray(services, 4);
const carouselTeam = repeatArray(team, 6);
const carouselTestimonials = repeatArray(testimonials, 6);

const ManualCarousel = ({ children, headingTitle, headingPill, headingText, speed = 1, isTestimonial = false }) => {
  const scrollRef = React.useRef(null);
  const isPausedRef = React.useRef(false);
  const interactTimeoutRef = React.useRef(null);

  React.useEffect(() => {
    let animationFrameId;
    let pos = 0;
    
    const scrollLoop = () => {
      if (scrollRef.current && !isPausedRef.current) {
        if (pos === 0 || Math.abs(pos - scrollRef.current.scrollLeft) > 10) {
           pos = scrollRef.current.scrollLeft;
        }
        
        pos += speed;
        scrollRef.current.scrollLeft = pos;
        
        if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 20) {
           scrollRef.current.scrollLeft = 0;
           pos = 0;
        }
      }
      animationFrameId = requestAnimationFrame(scrollLoop);
    };

    animationFrameId = requestAnimationFrame(scrollLoop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [speed]);

  const handleManualInteract = (offset) => {
    isPausedRef.current = true;
    if (interactTimeoutRef.current) clearTimeout(interactTimeoutRef.current);
    
    if (scrollRef.current && offset !== 0) {
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }

    interactTimeoutRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, 4000);
  };

  return (
    <>
      <div style={{ marginBottom: '32px' }}>
        <div className={`section-heading ${!isTestimonial ? 'section-heading--left' : ''}`} style={{ margin: 0, textAlign: 'left' }}>
          {headingPill && <span className="section-pill">{headingPill}</span>}
          <h2 style={{ marginBottom: '16px' }}>{headingTitle}</h2>
          <p style={{ margin: 0 }}>{headingText}</p>
        </div>
      </div>

      <div 
        className="carousel-container-wrapper"
        onMouseEnter={() => { isPausedRef.current = true; }}
        onMouseLeave={() => { if (!interactTimeoutRef.current) isPausedRef.current = false; }}
        onTouchStart={() => handleManualInteract(0)}
      >
        <button className="carousel-btn carousel-btn--left" onClick={() => handleManualInteract(-380)} aria-label="Previous">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        
        <div className="carousel-container-manual" ref={scrollRef}>
          <div className="carousel-track-manual">
            {children}
          </div>
        </div>

        <button className="carousel-btn carousel-btn--right" onClick={() => handleManualInteract(380)} aria-label="Next">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
    </>
  );
};

const AutoCarousel = ({ children, speed = 1, alwaysScroll = false, showArrows = false }) => {
  const { isDarkMode } = useTheme();
  const scrollRef = React.useRef(null);
  const isPausedRef = React.useRef(false);
  
  const childrenArray = React.Children.toArray(children);
  const shouldScroll = alwaysScroll || childrenArray.length >= 4;

  React.useEffect(() => {
    if (!shouldScroll) return;

    let animationFrameId;
    let pos = 0;
    
    const scrollLoop = () => {
      if (scrollRef.current && !isPausedRef.current) {
        if (pos === 0 || Math.abs(pos - scrollRef.current.scrollLeft) > 10) {
           pos = scrollRef.current.scrollLeft;
        }
        
        pos += speed;
        scrollRef.current.scrollLeft = pos;
        
        if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth / 2) {
           scrollRef.current.scrollLeft = 0;
           pos = 0;
        }
      } else if (scrollRef.current && isPausedRef.current) {
        pos = scrollRef.current.scrollLeft;
      }
      animationFrameId = requestAnimationFrame(scrollLoop);
    };

    animationFrameId = requestAnimationFrame(scrollLoop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [speed, shouldScroll]);

  const handleManualScroll = (dir) => {
    if (scrollRef.current) {
      isPausedRef.current = true;
      const scrollAmount = window.innerWidth < 768 ? 280 : 350;
      const newPos = scrollRef.current.scrollLeft + (dir === 'left' ? -scrollAmount : scrollAmount);
      scrollRef.current.scrollTo({ left: newPos, behavior: 'smooth' });
      
      setTimeout(() => {
        isPausedRef.current = false;
      }, 3000);
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', padding: showArrows ? '0 60px' : '0' }}>
      {showArrows && shouldScroll && (
        <>
          <button 
            onClick={() => handleManualScroll('left')} 
            onMouseEnter={() => { isPausedRef.current = true; }}
            aria-label="Previous items"
            className="autocarousel-nav-btn"
            style={{ 
              position: 'absolute', left: '0px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, 
              background: isDarkMode ? '#131d31' : '#fff', 
              border: `1px solid ${isDarkMode ? '#243556' : 'var(--line)'}`, 
              borderRadius: '50%', width: '45px', height: '45px', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', 
              boxShadow: isDarkMode ? '0 4px 15px rgba(0,0,0,0.5)' : '0 4px 15px rgba(0,0,0,0.15)', 
              color: isDarkMode ? '#f1f5f9' : 'var(--navy)', 
              fontSize: '1.2rem', transition: 'all 0.3s' 
            }}
          >
            <FiChevronLeft />
          </button>
          <button 
            onClick={() => handleManualScroll('right')} 
            onMouseEnter={() => { isPausedRef.current = true; }}
            aria-label="Next items"
            className="autocarousel-nav-btn"
            style={{ 
              position: 'absolute', right: '0px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, 
              background: isDarkMode ? '#131d31' : '#fff', 
              border: `1px solid ${isDarkMode ? '#243556' : 'var(--line)'}`, 
              borderRadius: '50%', width: '45px', height: '45px', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', 
              boxShadow: isDarkMode ? '0 4px 15px rgba(0,0,0,0.5)' : '0 4px 15px rgba(0,0,0,0.15)', 
              color: isDarkMode ? '#f1f5f9' : 'var(--navy)', 
              fontSize: '1.2rem', transition: 'all 0.3s' 
            }}
          >
            <FiChevronRight />
          </button>
        </>
      )}
      <div 
        style={{ overflow: shouldScroll ? 'hidden' : 'auto', display: 'flex', width: '100%', borderRadius: '16px' }}
        ref={scrollRef}
        onMouseEnter={() => { isPausedRef.current = true; }}
        onMouseLeave={() => { isPausedRef.current = false; }}
      >
        <div style={{ display: 'flex', gap: '20px', padding: '10px', margin: shouldScroll ? '0' : '0 auto' }}>
          {childrenArray.map((child, idx) => (
            <React.Fragment key={`orig-${child.key || idx}`}>
              {child}
            </React.Fragment>
          ))}
          {shouldScroll && childrenArray.map((child, idx) => (
            <React.Fragment key={`dup-${child.key || idx}`}>
              {child}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

const Landing = () => {
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactLoading, setContactLoading] = useState(false);
  const [serviceState, setServiceState] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeProjectCategory, setActiveProjectCategory] = useState('All');
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const aboutDropdownRef = React.useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (aboutDropdownRef.current && !aboutDropdownRef.current.contains(event.target)) {
        setIsAboutDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsAboutDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setServiceState((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const isElecActive = serviceState === 0 || serviceState === 3;
  const isSoftActive = serviceState === 1 || serviceState === 3;
  const isMktgActive = serviceState === 2 || serviceState === 3;

  const getHubColor = () => {
    if (serviceState === 0) return '#22d3ee';
    if (serviceState === 1) return '#fb923c';
    if (serviceState === 2) return '#34d399';
    return '#c084fc';
  };

  const getHubLabel = () => {
    if (serviceState === 0) return 'IOT';
    if (serviceState === 1) return 'DEV';
    if (serviceState === 2) return 'MKTG';
    return 'UNIFIED';
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactLoading(true);

    const submitPromise = sendContactMessage({
      name: contactName,
      email: contactEmail,
      subject: contactSubject,
      message: contactMessage,
    });

    toast.promise(
      submitPromise,
      {
        loading: 'Sending message...',
        success: (data) => {
          setContactName('');
          setContactEmail('');
          setContactSubject('');
          setContactMessage('');
          setContactLoading(false);
          return data.data?.message || 'Message sent successfully!';
        },
        error: (err) => {
          setContactLoading(false);
          return err.response?.data?.message || 'Failed to send message. Please try again.';
        },
      }
    );
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('becs_user');
    if (savedUser) {
      try { setUser(JSON.parse(savedUser)); } catch (e) {}
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('becs_user');
    setUser(null);
  };

  return (
    <div className="becs-page">
      <header className={`topbar ${isScrolled ? 'topbar--scrolled' : ''}`}>
        <div className="container topbar-inner">
          <a className="brand" href="#home">
            <img src={becsLogo} alt="BECS Logo" style={{ width: '56px', height: '56px', objectFit: 'contain' }} />
            <span className="brand-name">BECS</span>
          </a>

          <nav className="main-nav">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href={ecommerceUrl} onClick={(e) => { e.preventDefault(); window.location.href = ecommerceUrl; }}>BECS Store</a>
            
            <div 
              className="nav-dropdown-wrapper" 
              ref={aboutDropdownRef}
              onMouseEnter={() => setIsAboutDropdownOpen(true)}
              onMouseLeave={() => setIsAboutDropdownOpen(false)}
            >
              <button
                type="button"
                className={`nav-dropdown-link ${isAboutDropdownOpen ? 'active' : ''}`}
                onClick={() => setIsAboutDropdownOpen(!isAboutDropdownOpen)}
                aria-expanded={isAboutDropdownOpen}
                aria-haspopup="true"
              >
                <span>About BECS</span>
                <FiChevronDown className={`nav-chevron ${isAboutDropdownOpen ? 'open' : ''}`} />
              </button>

              {isAboutDropdownOpen && (
                <div className="nav-dropdown-card">
                  <a href="#about" className="dropdown-item" onClick={() => setIsAboutDropdownOpen(false)}>
                    <FiUsers className="dropdown-item-icon" />
                    <span>About Us</span>
                  </a>
                  <a href="#partners" className="dropdown-item" onClick={() => setIsAboutDropdownOpen(false)}>
                    <LuHandshake className="dropdown-item-icon" />
                    <span>Partners</span>
                  </a>
                  <a href="#projects" className="dropdown-item" onClick={() => setIsAboutDropdownOpen(false)}>
                    <FiBriefcase className="dropdown-item-icon" />
                    <span>Portfolio</span>
                  </a>
                  <a href="#contact" className="dropdown-item" onClick={() => setIsAboutDropdownOpen(false)}>
                    <FiMail className="dropdown-item-icon" />
                    <span>Contact Us</span>
                  </a>
                </div>
              )}
            </div>
          </nav>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <BorderedIcon
                icon={isDarkMode ? FiSun : FiMoon}
                size="sm"
                variant="rounded"
                onClick={toggleTheme}
                ariaLabel="Toggle Theme"
              />
              <div style={{ position: 'relative' }}>
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  style={{ 
                    background: 'none', border: 'none', cursor: 'pointer', 
                    display: 'flex', alignItems: 'center', gap: '8px', 
                    color: 'var(--navy)', fontWeight: 600 
                  }}
                >
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--accent-deep))', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', border: '2px solid var(--surface)', boxShadow: '0 4px 15px rgba(255, 112, 72, 0.3)' }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                </button>

                {isProfileOpen && (
                  <div style={{ 
                    position: 'absolute', top: '120%', right: '0', 
                    background: 'var(--surface)', borderRadius: '12px', padding: '16px', 
                    boxShadow: 'var(--shadow)', border: '1px solid var(--line)', 
                    minWidth: '220px', display: 'flex', flexDirection: 'column', gap: '12px', zIndex: 100 
                  }}>
                    <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: '12px', margin: '0 0 4px' }}>
                      <div style={{ fontWeight: 700, color: 'var(--text)' }}>{user.name}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>{user.email || 'user@becs.com'}</div>
                    </div>
                    
                    {user.isAdmin && (
                      <Link to="/admin" style={{ display: 'block', padding: '10px 12px', background: 'var(--surface-soft)', borderRadius: '8px', color: 'var(--text)', fontWeight: 700, textAlign: 'center', textDecoration: 'none' }}>
                        Admin Panel
                      </Link>
                    )}
                    
                    <button onClick={handleLogout} style={{ width: '100%', padding: '10px 12px', background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', transition: '0.2s' }}>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="topbar-actions">
              <BorderedIcon
                icon={isDarkMode ? FiSun : FiMoon}
                size="sm"
                variant="rounded"
                onClick={toggleTheme}
                ariaLabel="Toggle Theme"
              />
              <button 
                type="button" 
                className="btn-tech btn-tech--portal" 
                onClick={() => navigate('/login')}
              >
                <span>Client Portal</span>
                <FiArrowUpRight className="btn-icon" />
              </button>
              <a 
                href={trainingUrl} 
                className="btn-tech btn-tech--eduverse" 
                onClick={(e) => { e.preventDefault(); window.location.href = trainingUrl; }}
              >
                <span className="pulse-indicator" aria-hidden="true" />
                <span>BECS Eduverse</span>
                <FiArrowUpRight className="btn-icon" style={{ opacity: 0.8 }} />
              </a>
            </div>
          )}

          <button className="hamburger-btn" onClick={() => setIsMobileMenuOpen(true)}>
            ☰
          </button>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      <div className={`mobile-sidebar-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}></div>
      <div className={`mobile-sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-sidebar-header">
          <a className="brand" href="#home" onClick={() => setIsMobileMenuOpen(false)}>
            <img src={becsLogo} alt="BECS Logo" style={{ width: '48px', height: '48px', objectFit: 'contain' }} />
            <span className="brand-name">BECS</span>
          </a>
          <button className="close-btn" onClick={() => setIsMobileMenuOpen(false)}>✕</button>
        </div>
        <nav className="mobile-nav">
          <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
          <a href={ecommerceUrl} onClick={(e) => { e.preventDefault(); window.location.href = ecommerceUrl; }}>BECS Store</a>
          
          <div className="mobile-nav-group">
            <button
              type="button"
              className="mobile-nav-group-trigger"
              onClick={() => setIsMobileAboutOpen(!isMobileAboutOpen)}
            >
              <span>About BECS</span>
              <FiChevronDown className={`nav-chevron ${isMobileAboutOpen ? 'open' : ''}`} />
            </button>
            {isMobileAboutOpen && (
              <div className="mobile-nav-subitems">
                <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>
                  <FiUsers /> <span>About Us</span>
                </a>
                <a href="#partners" onClick={() => setIsMobileMenuOpen(false)}>
                  <LuHandshake /> <span>Partners</span>
                </a>
                <a href="#projects" onClick={() => setIsMobileMenuOpen(false)}>
                  <FiBriefcase /> <span>Portfolio</span>
                </a>
                <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                  <FiMail /> <span>Contact Us</span>
                </a>
              </div>
            )}
          </div>

          <a href={trainingUrl} onClick={(e) => { e.preventDefault(); window.location.href = trainingUrl; }} className="btn-tech btn-tech--eduverse" style={{ marginTop: '16px', width: '100%', height: '44px' }}>
            <span className="pulse-indicator" aria-hidden="true" />
            <span>BECS Eduverse</span>
            <FiArrowUpRight className="btn-icon" />
          </a>
          {!user && (
            <button className="btn-tech btn-tech--portal" style={{ marginTop: '10px', width: '100%', height: '44px' }} onClick={() => { setIsMobileMenuOpen(false); navigate('/login'); }}>
              <span>Client Portal</span>
              <FiArrowUpRight className="btn-icon" />
            </button>
          )}

          <button 
            type="button" 
            className="btn-tech btn-tech--outline" 
            style={{ marginTop: '12px', width: '100%', height: '44px', gap: '8px' }} 
            onClick={() => { toggleTheme(); setIsMobileMenuOpen(false); }}
          >
            <BorderedIcon icon={isDarkMode ? FiSun : FiMoon} size="xs" variant="rounded" color="ghost" />
            <span>Toggle {isDarkMode ? 'Light' : 'Dark'} Mode</span>
          </button>
        </nav>
      </div>

      <main style={{ background: isDarkMode ? '#0b0f19' : undefined }}>
        <section className="hero-section" id="home">
          {/* Animated Ambient Cybernetic Glows & Scanline */}
          <div className="hero-ambient-glow hero-ambient-glow--1" aria-hidden="true" />
          <div className="hero-ambient-glow hero-ambient-glow--2" aria-hidden="true" />
          <div className="hero-scanline" aria-hidden="true" />

          <div className="container hero-centered-content" style={{ position: 'relative', zIndex: 2 }}>
            <div className="hero-copy">
              <div className="hero-anim-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
                <span className="section-pill hero-status-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '7px 18px' }}>
                  <span className="hero-radar-dot" aria-hidden="true" />
                  <span>Next-Gen Enterprise Solutions & IoT Ecosystems</span>
                </span>
              </div>

              <h1 className="hero-anim-title" style={{ color: isDarkMode ? '#ffffff' : undefined }}>
                Architecting Advanced Software, Digital Platforms{' '}
                <span className="hero-gradient-text">& Smart IoT for the Modern Enterprise.</span>
              </h1>

              <p className="hero-anim-desc" style={{ color: isDarkMode ? '#94a3b8' : undefined }}>
                BECS empowers global industries with mission-critical digital platforms, cutting-edge embedded IoT hardware, and intelligent automation systems engineered for uncompromising reliability.
              </p>

              <div className="hero-actions hero-anim-actions">
                <a className="btn-tech btn-tech--solid btn-tech--lg" href="#services">
                  <span>Explore Services</span>
                  <FiArrowRight className="btn-icon" />
                </a>
                <a className="btn-tech btn-tech--ghost btn-tech--lg" href={ecommerceUrl}>
                  <span>Visit BECS Store</span>
                  <FiArrowUpRight className="btn-icon" />
                </a>
                <a className="btn-tech btn-tech--outline btn-tech--lg" href="#contact">
                  <span>Contact Us</span>
                  <FiArrowRight className="btn-icon" />
                </a>
              </div>

              {/* MNC-Grade Capability Badges Strip */}
              <div className="hero-capability-strip hero-anim-capabilities">
                <div className="capability-tag">
                  <BorderedIcon icon={FiCode} size="xs" variant="rounded" color="primary" />
                  <span>Enterprise Software & ERP</span>
                </div>
                <div className="capability-tag">
                  <BorderedIcon icon={FiCloud} size="xs" variant="rounded" color="primary" />
                  <span>Cloud & Distributed Systems</span>
                </div>
                <div className="capability-tag">
                  <BorderedIcon icon={FiCpu} size="xs" variant="rounded" color="primary" />
                  <span>Embedded Systems & PCB</span>
                </div>
                <div className="capability-tag">
                  <BorderedIcon icon={FiSettings} size="xs" variant="rounded" color="primary" />
                  <span>Industrial Automation</span>
                </div>
                <div className="capability-tag">
                  <BorderedIcon icon={FiLayers} size="xs" variant="rounded" color="primary" />
                  <span>Smart IoT Telemetry</span>
                </div>
              </div>

              {/* Dynamic Live Quality & Reliability Telemetry */}
              <div className="hero-telemetry-strip hero-anim-desc">
                <div className="telemetry-item">
                  <span className="telemetry-live-dot" aria-hidden="true" />
                  <span className="telemetry-val">99.9%</span>
                  <span className="telemetry-lbl">Uptime Standard</span>
                </div>
                <div className="telemetry-divider" aria-hidden="true" />
                <div className="telemetry-item">
                  <span style={{ fontSize: '0.9rem' }}>⚡</span>
                  <span className="telemetry-val">Mission-Critical</span>
                  <span className="telemetry-lbl">Software & IoT Systems</span>
                </div>
                <div className="telemetry-divider" aria-hidden="true" />
                <div className="telemetry-item">
                  <span style={{ fontSize: '0.9rem' }}>🛡️</span>
                  <span className="telemetry-val">Enterprise-Grade</span>
                  <span className="telemetry-lbl">Software & Firmware</span>
                </div>
                <div className="telemetry-divider" aria-hidden="true" />
                <div className="telemetry-item">
                  <span style={{ fontSize: '0.9rem' }}>🌐</span>
                  <span className="telemetry-val">Pan-India & Global</span>
                  <span className="telemetry-lbl">Deployment & Support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="quote-ceo-section" style={{ padding: '110px 20px', textAlign: 'center' }} id="about">
          <div className="quote-ambient-glow" aria-hidden="true" />
          <div className="container" style={{ maxWidth: '920px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
            <div className="ceo-quote-card">
              <div style={{ color: 'var(--accent)', fontSize: '5rem', lineHeight: 0.5, marginBottom: '24px', fontFamily: 'serif', opacity: 0.85 }}>"</div>
              <h2 style={{ fontSize: 'clamp(1.3rem, 2.4vw, 1.85rem)', fontWeight: 600, marginBottom: '36px', lineHeight: 1.6, color: '#f8fafc', fontStyle: 'italic', margin: '0 auto 36px auto' }}>
                "Innovation becomes meaningful when knowledge meets purpose. Our endeavour is to unite engineering, technology, and human insight to create solutions that are efficient, dependable, and valuable to every client we serve."
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '18px' }}>
                <div className="ceo-avatar-ring">
                  <img 
                    src="/mr-banerjee-cartoon.png" 
                    alt="Mr. Banerjee" 
                    className="ceo-avatar-img" 
                  />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.2rem', color: '#ffffff', letterSpacing: '0.3px' }}>Mr. Banerjee</div>
                  <div style={{ fontSize: '0.9rem', color: '#38bdf8', fontWeight: 600, marginTop: '2px', letterSpacing: '0.5px' }}>CEO, BECS</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-white" id="services" style={{ background: isDarkMode ? '#0b0f19' : undefined }}>
          <div className="container">
            <ManualCarousel 
              headingPill="What We Offer"
              headingTitle="Our Services & Solutions"
              headingText="Integrated enterprise software platforms, smart IoT ecosystems, and precision hardware solutions tailored from concept to global deployment."
              speed={1.2}
            >
              {carouselServices.map((service, index) => {
                const isTraining = service.title.includes('Training');
                return (
                  <article className="service-card" key={`${service.title}-${index}`}>
                    <div className="service-icon">
                      <Icon kind={service.icon} />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <ul>
                      {service.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <a
                      href={isTraining ? trainingUrl : "/contact"}
                      target={isTraining ? "_blank" : undefined}
                      rel={isTraining ? "noopener noreferrer" : undefined}
                    >
                      {isTraining ? 'Explore Courses' : 'Learn More'}
                    </a>
                  </article>
                );
              })}
            </ManualCarousel>
          </div>
        </section>

        <section className="section-cream store-showcase-section" id="products" style={{ padding: '60px 0', background: isDarkMode ? '#0b0f19' : undefined }}>
          <div className="container">
            <div className="store-showcase-grid">
              
              <div className="store-showcase-content">
                <span className="section-pill">Online Store</span>
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '3rem', fontWeight: 900, textTransform: 'uppercase', color: isDarkMode ? '#ffffff' : undefined }}>
                  <img src={becsLogo} alt="BECS Logo" style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
                  <span>BECS Store</span>
                </h2>
                <h3 className="store-highlight-text" style={{ color: isDarkMode ? '#f1f5f9' : undefined }}>
                  Premium Electronics,<br/>
                  IoT Devices,<br/>
                  Automation Components,<br/>
                  Smart Kits &<br/>
                  Professional Hardware.
                </h3>
                <p className="store-desc" style={{ color: isDarkMode ? '#94a3b8' : undefined }}>
                  Discover a curated collection of industry-grade electronic components and kits designed for professionals, educators, and hobbyists alike.
                </p>

                <div className="store-cta-group" style={{ display: 'flex', marginTop: '20px' }}>
                  <a 
                    href={ecommerceUrl}
                    className="pill-button pill-button--solid"
                    style={{ padding: '16px 32px', fontSize: '1.1rem', letterSpacing: '0.5px' }}
                  >
                    Visit BECS Store ➔
                  </a>
                </div>
              </div>

              <div style={{ width: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', height: '100%', padding: '20px 0' }}>
                <AutoCarousel speed={1} alwaysScroll={true}>
                  {/* Product 1 */}
                  <a href={ecommerceUrl} className="store-featured-card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', minWidth: '340px', maxWidth: '400px', background: isDarkMode ? '#131d31' : '#fff', border: isDarkMode ? '1px solid #243556' : undefined }}>
                    <div className="featured-img-wrapper" style={{ height: '320px', flexShrink: 0 }}>
                      <img src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80" alt="Industrial Automation Kit" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div className="featured-info" style={{ background: isDarkMode ? '#131d31' : undefined }}>
                      <span className="featured-badge">Best Seller</span>
                      <h4 style={{ color: isDarkMode ? '#ffffff' : undefined }}>Industrial Automation Kit</h4>
                      <div className="featured-price">₹12,999</div>
                    </div>
                  </a>

                  {/* Product 2 */}
                  <a href={ecommerceUrl} className="store-featured-card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', minWidth: '340px', maxWidth: '400px', background: isDarkMode ? '#131d31' : '#fff', border: isDarkMode ? '1px solid #243556' : undefined }}>
                    <div className="featured-img-wrapper" style={{ height: '320px', flexShrink: 0 }}>
                      <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80" alt="Smart IoT Controller" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div className="featured-info" style={{ background: isDarkMode ? '#131d31' : undefined }}>
                      <span className="featured-badge" style={{ background: 'rgba(249, 115, 22, 0.1)', color: '#f97316' }}>Trending</span>
                      <h4 style={{ color: isDarkMode ? '#ffffff' : undefined }}>Smart IoT Controller</h4>
                      <div className="featured-price">₹7,999</div>
                    </div>
                  </a>

                  {/* Product 3 */}
                  <a href={ecommerceUrl} className="store-featured-card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', minWidth: '340px', maxWidth: '400px', background: isDarkMode ? '#131d31' : '#fff', border: isDarkMode ? '1px solid #243556' : undefined }}>
                    <div className="featured-img-wrapper" style={{ height: '320px', flexShrink: 0 }}>
                      <img src="https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?auto=format&fit=crop&w=600&q=80" alt="Embedded Development Board" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div className="featured-info" style={{ background: isDarkMode ? '#131d31' : undefined }}>
                      <span className="featured-badge" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>New Arrival</span>
                      <h4 style={{ color: isDarkMode ? '#ffffff' : undefined }}>Embedded Development Board</h4>
                      <div className="featured-price">₹4,999</div>
                    </div>
                  </a>
                </AutoCarousel>
              </div>
            </div>
          </div>
        </section>

        <section className="section-white" id="partners" style={{ background: isDarkMode ? '#0b0f19' : undefined }}>
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '60px', alignItems: 'center' }}>
              
              {/* Left Column (40%) */}
              <div style={{ flex: '1 1 35%', minWidth: '300px' }}>
                <div className="section-heading" style={{ textAlign: 'left', marginBottom: '32px' }}>
                  <span className="section-pill">Strategic Partners</span>
                  <h2 style={{ color: isDarkMode ? '#ffffff' : undefined }}>Our Strategic Technology Partner</h2>
                  <p style={{ color: isDarkMode ? '#94a3b8' : undefined }}>Collaborating with trusted technology leaders to deliver innovative digital solutions.</p>
                </div>
                <a href="/contact" className="pill-button pill-button--solid">
                  Become a Partner
                </a>
              </div>

              {/* Right Column (60%) */}
              <div style={{ flex: '1 1 55%', minWidth: '350px' }}>
                <article className="service-card" style={{ padding: '40px', transition: 'all 0.4s ease', cursor: 'default', background: isDarkMode ? '#131d31' : undefined, border: isDarkMode ? '1px solid #243556' : undefined }} 
                  onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = isDarkMode ? '0 20px 40px rgba(0,0,0,0.5)' : '0 20px 40px rgba(0,0,0,0.1)'; e.currentTarget.style.borderColor = 'var(--accent)'; }} 
                  onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = isDarkMode ? '0 10px 30px rgba(0,0,0,0.3)' : 'var(--shadow-soft)'; e.currentTarget.style.borderColor = isDarkMode ? '#243556' : 'var(--line)'; }}>
                  
                  <img src="/krit-logo.png" alt="Krit Consultancy Services LLP Logo" style={{ width: '140px', height: '60px', objectFit: 'contain', marginBottom: '24px' }} />
                  
                  <span style={{ display: 'inline-block', fontSize: '0.8rem', fontWeight: 800, color: '#10b981', background: isDarkMode ? 'rgba(16, 185, 129, 0.15)' : '#d1fae5', padding: '6px 12px', borderRadius: '6px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
                    Official Technology Partner
                  </span>
                  
                  <h3 style={{ fontSize: '1.8rem', marginBottom: '16px', color: isDarkMode ? '#ffffff' : undefined }}>Krit Consultancy Services LLP</h3>
                  <p style={{ fontWeight: 600, color: isDarkMode ? '#cbd5e1' : 'var(--navy)', marginBottom: '8px' }}>Delivering expertise in:</p>
                  
                  <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px', color: isDarkMode ? '#94a3b8' : undefined }}>
                    <li>Artificial Intelligence</li>
                    <li>Cloud Computing</li>
                    <li>Custom Software Development</li>
                    <li>Data Analytics</li>
                    <li>DevOps</li>
                    <li>Digital Transformation</li>
                  </ul>
                  
                  <a href="https://kritconsultancy.com/" target="_blank" rel="noreferrer" style={{ marginTop: '32px' }}>
                    Visit Website ↗
                  </a>
                </article>
              </div>

            </div>
          </div>
        </section>

        <section className="section-cream" style={{ background: isDarkMode ? '#0b0f19' : undefined }}>
          <div className="container">
            <div className="section-heading">
              <span className="section-pill">Expertise</span>
              <h2 style={{ color: isDarkMode ? '#ffffff' : undefined }}>Technology We Master</h2>
              <p style={{ color: isDarkMode ? '#94a3b8' : undefined }}>
                Cutting-edge domains where our engineers deliver world-class results and
                innovative solutions.
              </p>
            </div>

            <style>
              {`
                .mobile-tech-carousel { display: none; }
                @media (max-width: 768px) {
                  .desktop-tech-grid { display: none !important; }
                  .mobile-tech-carousel { display: block; overflow: hidden; width: 100vw; margin-left: -24px; padding: 0 24px; margin-top: 30px; }
                  .tech-card-mobile { width: 280px; flex-shrink: 0; white-space: normal; }
                }
              `}
            </style>

            <div className="tech-grid desktop-tech-grid">
              {tech.map((item) => (
                <article className="tech-card" key={item.title} style={{ background: isDarkMode ? '#131d31' : undefined, border: isDarkMode ? '1px solid #243556' : undefined }}>
                  <BorderedIcon
                    icon={item.icon}
                    size="md"
                    variant="rounded"
                    color="primary"
                    className="tech-card-icon"
                    ariaLabel={item.title}
                  />
                  <h3 style={{ color: isDarkMode ? '#ffffff' : undefined }}>{item.title}</h3>
                  <span className="tech-card-subtitle" style={{ color: isDarkMode ? '#94a3b8' : undefined }}>{item.subtitle}</span>
                </article>
              ))}
            </div>

            <div className="mobile-tech-carousel">
              <AutoCarousel speed={1}>
                {tech.map((item) => (
                  <article className="tech-card tech-card-mobile" key={item.title} style={{ background: isDarkMode ? '#131d31' : undefined, border: isDarkMode ? '1px solid #243556' : undefined }}>
                    <BorderedIcon
                      icon={item.icon}
                      size="md"
                      variant="rounded"
                      color="primary"
                      className="tech-card-icon"
                      ariaLabel={item.title}
                    />
                    <h3 style={{ color: isDarkMode ? '#ffffff' : undefined }}>{item.title}</h3>
                    <span className="tech-card-subtitle" style={{ color: isDarkMode ? '#94a3b8' : undefined }}>{item.subtitle}</span>
                  </article>
                ))}
              </AutoCarousel>
            </div>
          </div>
        </section>

        <section className="section-white" id="projects" style={{ background: isDarkMode ? '#0b0f19' : undefined }}>
          <div className="container">
            <div className="section-heading">
              <span className="section-pill">Our Work</span>
              <h2 style={{ color: isDarkMode ? '#ffffff' : undefined }}>BECS Project Portfolio</h2>
              <p style={{ color: isDarkMode ? '#94a3b8' : undefined }}>Explore our recent and ongoing deployments across IoT, Automation, Hardware, and Software.</p>
            </div>

            <style>
              {`
                .portfolio-tabs {
                  display: flex;
                  flex-wrap: wrap;
                  gap: 10px;
                  justify-content: center;
                  margin-bottom: 40px;
                  padding: 0 15px;
                }
                @media (max-width: 768px) {
                  .portfolio-tabs {
                    flex-wrap: nowrap;
                    justify-content: flex-start;
                    overflow-x: auto;
                    padding-bottom: 15px;
                    -webkit-overflow-scrolling: touch;
                    scrollbar-width: none; /* Firefox */
                  }
                  .portfolio-tabs::-webkit-scrollbar {
                    display: none; /* Chrome/Safari */
                  }
                }
              `}
            </style>
            <div className="portfolio-tabs">
              {['All', ...new Set(projects.map(p => p.category))].map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveProjectCategory(cat)}
                  className={`portfolio-tab-btn ${activeProjectCategory === cat ? 'active' : ''}`}
                  style={{ 
                    padding: '9px 18px', borderRadius: '10px', fontWeight: 700, fontSize: '0.92rem', cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    background: activeProjectCategory === cat 
                      ? 'linear-gradient(180deg, #ea2b44 0%, #c4182f 100%)' 
                      : (isDarkMode ? '#131d31' : 'rgba(255, 255, 255, 0.95)'),
                    color: activeProjectCategory === cat 
                      ? '#fff' 
                      : (isDarkMode ? '#e2e8f0' : '#334155'),
                    border: `1px solid ${activeProjectCategory === cat 
                      ? 'rgba(255, 255, 255, 0.25)' 
                      : (isDarkMode ? '#243556' : '#cbd5e1')}`,
                    boxShadow: activeProjectCategory === cat 
                      ? 'inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 4px 12px rgba(230, 34, 59, 0.25)' 
                      : (isDarkMode ? 'none' : 'inset 0 1px 0 #ffffff, 0 1px 3px rgba(15, 23, 42, 0.04)'),
                    whiteSpace: 'nowrap',
                    flexShrink: 0
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ width: '100%', overflow: 'hidden', padding: '20px 0' }}>
              <AutoCarousel key={activeProjectCategory} speed={1} showArrows={true}>
                {projects.filter(p => activeProjectCategory === 'All' || p.category === activeProjectCategory).map((project) => (
                  <article key={project.id} className="project-portfolio-card" onClick={() => navigate(`/project/${project.id}`)} style={{ 
                    background: isDarkMode ? '#131d31' : '#fff', borderRadius: '16px', overflow: 'hidden', border: `1px solid ${isDarkMode ? '#243556' : 'var(--line)'}`, 
                    cursor: 'pointer', transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', boxShadow: isDarkMode ? '0 10px 30px rgba(0,0,0,0.4)' : '0 4px 6px rgba(0,0,0,0.05)',
                    minWidth: '320px', maxWidth: '350px', height: '100%', display: 'flex', flexDirection: 'column'
                  }} onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'; e.currentTarget.style.boxShadow = isDarkMode ? '0 20px 40px rgba(0,0,0,0.6)' : '0 20px 30px rgba(0,0,0,0.1)'; }} onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = isDarkMode ? '0 10px 30px rgba(0,0,0,0.4)' : '0 4px 6px rgba(0,0,0,0.05)'; }}>
                    <div style={{ position: 'relative', height: '200px', flexShrink: 0, background: isDarkMode ? '#0d1527' : '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '10px' }} />
                      <span style={{ 
                        position: 'absolute', top: '16px', right: '16px', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700,
                        background: project.status === 'Completed' ? '#10b981' : '#3b82f6', color: '#fff'
                      }}>{project.status}</span>
                    </div>
                    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <span style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>{project.category}</span>
                      <h3 style={{ margin: '8px 0 16px', fontSize: '1.3rem', color: isDarkMode ? '#ffffff' : 'var(--navy)' }}>{project.title}</h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: 'auto' }}>
                        {project.tech.map(t => (
                          <span 
                            key={t} 
                            className="project-tech-tag"
                            style={{ 
                              background: isDarkMode ? '#1e293b' : '#f1f5f9', 
                              color: isDarkMode ? '#94a3b8' : '#475569', 
                              padding: '4px 10px', 
                              borderRadius: '6px', 
                              fontSize: '0.8rem', 
                              fontWeight: 600 
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </AutoCarousel>
            </div>
          </div>
        </section>




        <section className="section-cream" id="clients" style={{ background: isDarkMode ? '#0b0f19' : undefined }}>
          <style>
            {`
              .mobile-only-carousel { display: none; margin-top: 40px; }
              @media (max-width: 768px) {
                .desktop-only-grid { display: none !important; }
                .mobile-only-carousel { display: block; }
              }
            `}
          </style>
          <div className="container">
            <div className="section-heading" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span className="section-pill">Our Clients</span>
              <h2 style={{ fontSize: '3rem', margin: '20px 0', color: isDarkMode ? '#ffffff' : undefined }}>Trusted by Industry Leaders</h2>
              <p style={{ maxWidth: '640px', margin: '0 auto', fontSize: '1.1rem', color: isDarkMode ? '#94a3b8' : '#64748b' }}>
                We are proud to collaborate with forward-thinking organizations across the globe,
                delivering mission-critical digital platforms, bespoke software, and intelligent hardware solutions that drive innovation.
              </p>
            </div>

            <div className="client-divider" style={{ margin: '40px 0' }} />

            {/* DESKTOP GRID */}
            <div className="client-grid desktop-only-grid">
              {clientLogos.map(([name, category], index) => (
                <article className="client-card" key={`desktop-${name}`} style={{ textAlign: 'center', background: isDarkMode ? '#131d31' : undefined, border: isDarkMode ? '1px solid #243556' : undefined }}>
                  <div className={`client-logo client-logo--${(index % 8) + 1}`} style={{ margin: '0 auto 16px' }}>{name.slice(0, 1)}</div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: isDarkMode ? '#ffffff' : undefined }}>{name}</h3>
                  <span style={{ fontSize: '0.9rem', color: isDarkMode ? '#94a3b8' : '#64748b' }}>{category}</span>
                </article>
              ))}
            </div>

            {/* MOBILE CAROUSEL */}
            <div className="mobile-only-carousel">
              <div style={{ width: '100%', overflow: 'hidden' }}>
                <AutoCarousel speed={1} alwaysScroll={true}>
                  {clientLogos.map(([name, category], index) => (
                    <article className="client-card" key={`mobile-${name}`} style={{ minWidth: '220px', textAlign: 'center', margin: '0 10px', background: isDarkMode ? '#131d31' : undefined, border: isDarkMode ? '1px solid #243556' : undefined }}>
                      <div className={`client-logo client-logo--${(index % 8) + 1}`} style={{ margin: '0 auto 16px' }}>{name.slice(0, 1)}</div>
                      <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: isDarkMode ? '#ffffff' : undefined }}>{name}</h3>
                      <span style={{ fontSize: '0.9rem', color: isDarkMode ? '#94a3b8' : '#64748b' }}>{category}</span>
                    </article>
                  ))}
                </AutoCarousel>
              </div>
            </div>

            <style>
              {`
                .client-metrics-responsive {
                  display: flex;
                  justify-content: center;
                  gap: 40px;
                  margin-top: 80px; /* Add space between cards and metrics */
                  flex-wrap: wrap;
                  background: var(--surface, #fff);
                  border: 1px solid var(--line, #e2e8f0);
                  padding: 40px;
                  border-radius: 24px;
                  box-shadow: 0 10px 40px rgba(0,0,0,0.03);
                }
                body.theme-dark .client-metrics-responsive {
                  background: #131d31 !important;
                  border: 1px solid #243556 !important;
                  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4) !important;
                }
                body.theme-dark .client-metrics-responsive strong {
                  color: #ffffff !important;
                }
                body.theme-dark .client-metrics-responsive span {
                  color: var(--accent) !important;
                }
                .client-metrics-responsive > div {
                  text-align: center;
                  min-width: 140px;
                }
                .client-metrics-responsive strong {
                  display: block;
                  font-size: 2.5rem;
                  color: var(--navy);
                  margin-bottom: 8px;
                  font-family: 'Outfit', sans-serif;
                }
                .client-metrics-responsive span {
                  color: var(--accent);
                  font-weight: 700;
                  font-size: 0.85rem;
                  text-transform: uppercase;
                  letter-spacing: 1px;
                }
                @media (max-width: 768px) {
                  .client-metrics-responsive {
                    gap: 30px 20px;
                    padding: 30px 20px;
                    margin-top: 60px;
                  }
                  .client-metrics-responsive > div {
                    min-width: calc(50% - 20px);
                  }
                  .client-metrics-responsive strong {
                    font-size: 2rem;
                  }
                }
              `}
            </style>
            <div 
              className="client-metrics-responsive"
              style={{
                background: isDarkMode ? '#131d31' : undefined,
                border: isDarkMode ? '1px solid #243556' : undefined,
                boxShadow: isDarkMode ? '0 10px 40px rgba(0, 0, 0, 0.4)' : undefined
              }}
            >
              <div>
                <strong style={{ color: isDarkMode ? '#ffffff' : undefined }}>10+</strong>
                <span style={{ color: 'var(--accent)' }}>Global Clients</span>
              </div>
              <div>
                <strong style={{ color: isDarkMode ? '#ffffff' : undefined }}>5+</strong>
                <span style={{ color: 'var(--accent)' }}>Countries Served</span>
              </div>
              <div>
                <strong style={{ color: isDarkMode ? '#ffffff' : undefined }}>98%</strong>
                <span style={{ color: 'var(--accent)' }}>Client Satisfaction</span>
              </div>
              <div>
                <strong style={{ color: isDarkMode ? '#ffffff' : undefined }}>1</strong>
                <span style={{ color: 'var(--accent)' }}>Years of Trust</span>
              </div>
              <div>
                <strong style={{ color: isDarkMode ? '#ffffff' : undefined }}>15+</strong>
                <span style={{ color: 'var(--accent)' }}>Projects Delivered</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-white testimonials-section" style={{ background: isDarkMode ? '#0b0f19' : undefined }}>
          <div className="container">
            <ManualCarousel 
              headingTitle="What Our Clients Say"
              headingText="Trusted by industry leaders and innovative companies here's what our clients have to say about working with us."
              speed={1.2}
              isTestimonial={true}
            >
              {carouselTestimonials.map((item, index) => (
                <article className="testimonial-card" key={`${item.name}-${index}`} style={{ background: isDarkMode ? '#131d31' : undefined, border: isDarkMode ? '1px solid #243556' : undefined }}>
                  <span className="quote-glyph">"</span>
                  <div className="testimonial-stars">5/5</div>
                  <p style={{ color: isDarkMode ? '#cbd5e1' : undefined }}>{item.text}</p>
                  <div className="testimonial-person" style={{ borderTopColor: isDarkMode ? '#243556' : undefined }}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <strong style={{ color: isDarkMode ? '#ffffff' : undefined }}>{item.name}</strong>
                      <span style={{ color: isDarkMode ? '#94a3b8' : undefined }}>{item.company}</span>
                    </div>
                  </div>
                </article>
              ))}
            </ManualCarousel>
          </div>
        </section>

        {/* Contact Us Section */}
        <section className="section-cream contact-section" id="contact" style={{ padding: '90px 0', background: isDarkMode ? '#080c16' : '#f8fafc', borderTop: `1px solid ${isDarkMode ? '#243556' : 'var(--line)'}` }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <span className="section-pill" style={{ padding: '6px 16px' }}>
                  <span className="pulse-indicator" style={{ width: '7px', height: '7px', background: 'var(--accent)' }} />
                  Get in Touch
                </span>
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: isDarkMode ? '#ffffff' : 'var(--navy)', marginBottom: '16px' }}>
                Contact <span style={{ color: 'var(--accent)' }}>Our Team</span>
              </h2>
              <p style={{ color: isDarkMode ? '#94a3b8' : '#475569', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto', lineHeight: 1.6 }}>
                Have an enterprise engineering inquiry, IoT telemetry requirement, or custom software project? Reach out to our engineers today.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '36px', alignItems: 'start', maxWidth: '1200px', margin: '0 auto' }}>
              {/* Left Column: Direct Info Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="contact-info-card" style={{
                  background: isDarkMode ? '#131d31' : '#ffffff',
                  border: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}`,
                  borderRadius: '18px',
                  padding: '28px',
                  boxShadow: isDarkMode ? '0 10px 30px rgba(0,0,0,0.3)' : '0 10px 30px rgba(15,23,42,0.04)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                    <BorderedIcon icon={FiMapPin} size="md" variant="rounded" color="primary" />
                    <div>
                      <h4 style={{ margin: '0 0 6px 0', fontSize: '1.1rem', color: isDarkMode ? '#ffffff' : 'var(--navy)' }}>Headquarters</h4>
                      <p style={{ margin: 0, color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.95rem', lineHeight: 1.6 }}>
                        70/5, Banerjee Para Rd, Kamala Park, Sarsuna, Kolkata, West Bengal 700061
                      </p>
                    </div>
                  </div>
                </div>

                <div className="contact-info-card" style={{
                  background: isDarkMode ? '#131d31' : '#ffffff',
                  border: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}`,
                  borderRadius: '18px',
                  padding: '28px',
                  boxShadow: isDarkMode ? '0 10px 30px rgba(0,0,0,0.3)' : '0 10px 30px rgba(15,23,42,0.04)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <BorderedIcon icon={FiMail} size="md" variant="rounded" color="primary" />
                    <div>
                      <h4 style={{ margin: '0 0 6px 0', fontSize: '1.1rem', color: isDarkMode ? '#ffffff' : 'var(--navy)' }}>Email Us</h4>
                      <a href="mailto:admin@becsofficial.com" style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: '1rem', fontWeight: 600 }}>
                        admin@becsofficial.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-card" style={{
                  background: isDarkMode ? '#131d31' : '#ffffff',
                  border: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}`,
                  borderRadius: '18px',
                  padding: '28px',
                  boxShadow: isDarkMode ? '0 10px 30px rgba(0,0,0,0.3)' : '0 10px 30px rgba(15,23,42,0.04)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <BorderedIcon icon={FiPhone} size="md" variant="rounded" color="primary" />
                    <div>
                      <h4 style={{ margin: '0 0 6px 0', fontSize: '1.1rem', color: isDarkMode ? '#ffffff' : 'var(--navy)' }}>Direct Line</h4>
                      <a href="tel:+919830640683" style={{ color: isDarkMode ? '#cbd5e1' : '#334155', textDecoration: 'none', fontSize: '1rem', fontWeight: 600 }}>
                        +91 9830640683
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Contact Form */}
              <div style={{
                background: isDarkMode ? '#131d31' : '#ffffff',
                border: `1px solid ${isDarkMode ? '#243556' : '#e2e8f0'}`,
                borderRadius: '24px',
                padding: '36px',
                boxShadow: isDarkMode ? '0 20px 40px rgba(0,0,0,0.4)' : '0 20px 40px rgba(15,23,42,0.06)'
              }}>
                <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '18px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontWeight: 600, color: isDarkMode ? '#cbd5e1' : 'var(--navy)', fontSize: '0.92rem' }}>
                        Full Name *
                      </label>
                      <input 
                        type="text" 
                        value={contactName} 
                        onChange={e => setContactName(e.target.value)} 
                        placeholder="John Doe"
                        required 
                        style={{
                          padding: '14px 16px',
                          borderRadius: '12px',
                          border: `1px solid ${isDarkMode ? '#243556' : '#dbe2ef'}`,
                          background: isDarkMode ? '#0b0f19' : '#f8fafc',
                          color: isDarkMode ? '#ffffff' : '#0f172a',
                          fontSize: '0.98rem',
                          outline: 'none',
                          transition: 'border-color 0.2s'
                        }}
                        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                        onBlur={e => e.target.style.borderColor = isDarkMode ? '#243556' : '#dbe2ef'}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontWeight: 600, color: isDarkMode ? '#cbd5e1' : 'var(--navy)', fontSize: '0.92rem' }}>
                        Email Address *
                      </label>
                      <input 
                        type="email" 
                        value={contactEmail} 
                        onChange={e => setContactEmail(e.target.value)} 
                        placeholder="john@example.com"
                        required 
                        style={{
                          padding: '14px 16px',
                          borderRadius: '12px',
                          border: `1px solid ${isDarkMode ? '#243556' : '#dbe2ef'}`,
                          background: isDarkMode ? '#0b0f19' : '#f8fafc',
                          color: isDarkMode ? '#ffffff' : '#0f172a',
                          fontSize: '0.98rem',
                          outline: 'none',
                          transition: 'border-color 0.2s'
                        }}
                        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                        onBlur={e => e.target.style.borderColor = isDarkMode ? '#243556' : '#dbe2ef'}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: 600, color: isDarkMode ? '#cbd5e1' : 'var(--navy)', fontSize: '0.92rem' }}>
                      Subject
                    </label>
                    <input 
                      type="text" 
                      value={contactSubject} 
                      onChange={e => setContactSubject(e.target.value)} 
                      placeholder="Project Consultation / Hardware Requirement"
                      style={{
                        padding: '14px 16px',
                        borderRadius: '12px',
                        border: `1px solid ${isDarkMode ? '#243556' : '#dbe2ef'}`,
                        background: isDarkMode ? '#0b0f19' : '#f8fafc',
                        color: isDarkMode ? '#ffffff' : '#0f172a',
                        fontSize: '0.98rem',
                        outline: 'none',
                        transition: 'border-color 0.2s'
                      }}
                      onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                      onBlur={e => e.target.style.borderColor = isDarkMode ? '#243556' : '#dbe2ef'}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontWeight: 600, color: isDarkMode ? '#cbd5e1' : 'var(--navy)', fontSize: '0.92rem' }}>
                      Message *
                    </label>
                    <textarea 
                      rows="4" 
                      value={contactMessage} 
                      onChange={e => setContactMessage(e.target.value)} 
                      placeholder="Tell us about your requirements, project scope, or timeline..."
                      required 
                      style={{
                        padding: '14px 16px',
                        borderRadius: '12px',
                        border: `1px solid ${isDarkMode ? '#243556' : '#dbe2ef'}`,
                        background: isDarkMode ? '#0b0f19' : '#f8fafc',
                        color: isDarkMode ? '#ffffff' : '#0f172a',
                        fontSize: '0.98rem',
                        outline: 'none',
                        resize: 'vertical',
                        transition: 'border-color 0.2s'
                      }}
                      onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                      onBlur={e => e.target.style.borderColor = isDarkMode ? '#243556' : '#dbe2ef'}
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={contactLoading}
                    className="btn-tech btn-tech--solid btn-tech--lg"
                    style={{ marginTop: '6px', width: '100%', fontSize: '1rem', minHeight: '50px' }}
                  >
                    <span>{contactLoading ? 'Sending Message...' : 'Send Message'}</span>
                    <FiSend className="btn-icon" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" style={{ marginTop: 'auto', borderTop: `1px solid ${isDarkMode ? '#243556' : 'var(--line)'}`, paddingTop: '60px', background: isDarkMode ? '#060911' : undefined }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', paddingBottom: '40px', borderBottom: `1px solid ${isDarkMode ? '#243556' : 'var(--line)'}` }}>
          
          {/* Brand Column */}
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <img 
                src={becsLogo} 
                alt="BECS Logo" 
                style={{ width: '56px', height: '56px', objectFit: 'contain', background: '#ffffff', borderRadius: '12px', padding: '4px', boxShadow: '0 0 16px rgba(255, 255, 255, 0.4)' }} 
              />
              <h2 style={{ margin: 0, color: 'var(--accent)', fontSize: '1.8rem' }}>BECS.</h2>
            </div>
            <p style={{ color: isDarkMode ? '#94a3b8' : '#475569', lineHeight: 1.6 }}>
              Banerjee Electronics Consultancy Services. Your trusted technology partner for
              enterprise software, scalable cloud platforms, intelligent automation, and advanced IoT ecosystems.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="footer-col">
            <h3 style={{ fontSize: '1.2rem', color: isDarkMode ? '#ffffff' : 'var(--navy)', marginBottom: '20px' }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><a href="#" style={{ color: isDarkMode ? '#94a3b8' : '#475569', textDecoration: 'none', transition: 'color 0.2s' }}>Home</a></li>
              <li><a href="#services" style={{ color: isDarkMode ? '#94a3b8' : '#475569', textDecoration: 'none', transition: 'color 0.2s' }}>Services</a></li>
              <li><a href="#projects" style={{ color: isDarkMode ? '#94a3b8' : '#475569', textDecoration: 'none', transition: 'color 0.2s' }}>Portfolio</a></li>
              <li><a href="#contact" style={{ color: isDarkMode ? '#94a3b8' : '#475569', textDecoration: 'none', transition: 'color 0.2s' }}>Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div className="footer-col">
            <h3 style={{ fontSize: '1.2rem', color: isDarkMode ? '#ffffff' : 'var(--navy)', marginBottom: '20px' }}>Contact Us</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', color: isDarkMode ? '#94a3b8' : '#475569', lineHeight: 1.5 }}>
                <BorderedIcon icon={FiMapPin} size="xs" variant="rounded" color="primary" />
                <span>70/5, Banerjee Para Rd, Kamala Park, Sarsuna, Kolkata, West Bengal 700061</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', color: isDarkMode ? '#94a3b8' : '#475569' }}>
                <BorderedIcon icon={FiMail} size="xs" variant="rounded" color="primary" />
                <a href="mailto:admin@becsofficial.com" style={{ color: isDarkMode ? '#94a3b8' : '#475569', textDecoration: 'none' }}>admin@becsofficial.com</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', color: isDarkMode ? '#94a3b8' : '#475569' }}>
                <BorderedIcon icon={FiPhone} size="xs" variant="rounded" color="primary" />
                <a href="tel:+919830640683" style={{ color: isDarkMode ? '#94a3b8' : '#475569', textDecoration: 'none' }}>+91 9830640683</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem' }}>
          <div>
            <span style={{ display: 'block' }}>&copy; {new Date().getFullYear()} BECS. All rights reserved.</span>
            <span style={{ display: 'block', marginTop: '4px', fontSize: '0.85rem' }}>GSTIN: 19BKNPB0402R1ZZ</span>
          </div>
          <div className="socials" style={{ display: 'flex', gap: '16px' }}>
            <a 
              href="https://www.linkedin.com/company/becselectronics" 
              target="_blank" 
              rel="noreferrer" 
              style={{ 
                color: isDarkMode ? '#94a3b8' : '#64748b', 
                background: isDarkMode ? '#131d31' : '#edf2fb',
                border: isDarkMode ? '1px solid #243556' : '1px solid transparent',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex', 
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }} 
              aria-label="LinkedIn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a 
              href="https://www.facebook.com/BanerjeeElectronicsConsultancyServices/" 
              target="_blank" 
              rel="noreferrer" 
              style={{ 
                color: isDarkMode ? '#94a3b8' : '#64748b', 
                background: isDarkMode ? '#131d31' : '#edf2fb',
                border: isDarkMode ? '1px solid #243556' : '1px solid transparent',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex', 
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }} 
              aria-label="Facebook"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a 
              href="https://www.instagram.com/_b.e.c.s_/" 
              target="_blank" 
              rel="noreferrer" 
              style={{ 
                color: isDarkMode ? '#94a3b8' : '#64748b', 
                background: isDarkMode ? '#131d31' : '#edf2fb',
                border: isDarkMode ? '1px solid #243556' : '1px solid transparent',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'flex', 
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }} 
              aria-label="Instagram"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
