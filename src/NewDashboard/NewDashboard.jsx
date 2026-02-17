"use client";

import { useState, useEffect, useRef } from "react";
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Clock,
  Users,
  X,
  Calendar,
  MessageCircle,
  Flag,
  Info,
  MapPin,
  Search,
  Briefcase,
  Trophy,
  ShieldCheck,
  Award,
  Star,
  Activity,
  ArrowRight,
} from "lucide-react";
import styles from "./NewDashboard.module.css";
import DadaBhai from "../assets/images/DadaBhai.jpg";
import AiFest from "../assets/images/AiFest.jpg";
import AIHackFor from "../assets/images/AiHackFor.jpg";
import BudgetManthan from "../assets/images/BudgetManthan.jpg";
import Research from "../assets/images/Research.jpg";
import Kriti from "../assets/images/Kriti.jpg";
import Ansys from "../assets/images/Ansys.jpg";
import DilSe from "../assets/images/DilSe.jpg";
import GameJam from "../assets/images/GameJam.jpg";
import dproto from "../assets/images/dproto.jpg";
import YOC from "../assets/images/YOCLOGO.png";
import socratic from "../assets/images/socratic.png";
import Robo from "../assets/images/Robo.jpeg";
import BrokenConsole from "../assets/images/Brokenconsole.png";

import apiClient from "../config/apiClient";
import shark from "./images/shark.png";
import ai from "./images/ai.png";
import ali from "./images/ali.png";
import sat from "./images/sat.png";
import fest from "./images/fest.png";
import alertI from "./images/alert.png";

const AnimatedCounter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);

      setCount(Math.floor(end * percentage));

      if (progress < duration) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count}+</span>;
};

const NewDashboard = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date().toLocaleString("default", { month: "long" }));
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const [currentAnnouncementIndex, setCurrentAnnouncementIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("announcement");
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const [currentFeatureEventIndex, setCurrentFeatureEventIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeEventFilter, setActiveEventFilter] = useState("All");
  const [entityCounts, setEntityCounts] = useState({
    club: 0,
    departmentSociety: 0,
    professionalSociety: 0,
    community: 0,
  });
  const [publicNotifications, setPublicNotifications] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [newsAndViews, setNewsAndViews] = useState([]);
  const [isHovering, setIsHovering] = useState(false);
  const announcementTimerRef = useRef(null);
  const newsTimerRef = useRef(null);
  const [availableCategories, setAvailableCategories] = useState([]);
  const [featureEvents, setFeatureEvents] = useState([]);
  const [calendarEvents, setCalendarEvents] = useState({});
  const [events, setEvents] = useState([]);
  const [currentAchievementIndex, setCurrentAchievementIndex] = useState(0);
  const [activeHighlightTab, setActiveHighlightTab] = useState("achievements");

  // Entity type color mapping
  const entityTypeColors = {
    CLUB: "#FF9800", // Orange
    "DEPARTMENT SOCIETY": "#4CAF50", // Green
    "PROFESSIONAL SOCIETY": "#2196F3", // Blue
    COMMUNITY: "#9C27B0", // Purple
    DEFAULT: "#757575", // Gray (default)
  };

  // Fetch entity counts from API
  useEffect(() => {
    const fetchEntityCounts = async () => {
      try {
        const response = await fetch(
          "https://api.cuintranet.in/intranetapp/entity_count/"
        );
        const data = await response.json();

        // Map the API response to our state structure
        const counts = {
          club: 0,
          departmentSociety: 0,
          professionalSociety: 0,
          community: 0,
        };

        data.forEach((item) => {
          if (item.entity_name === "CLUB") {
            counts.club = item.entity_count;
          } else if (item.entity_name === "DEPARTMENT SOCIETY") {
            counts.departmentSociety = item.entity_count;
          } else if (item.entity_name === "PROFESSIONAL SOCIETY") {
            counts.professionalSociety = item.entity_count;
          } else if (item.entity_name === "COMMUNITY") {
            counts.community = item.entity_count;
          }
        });

        setEntityCounts(counts);
      } catch (error) {
        console.error("Error fetching entity counts:", error);
      }
    };

    fetchEntityCounts();
    getPublicNotifications();
    getNewsAndViews();
  }, []);

  useEffect(() => {
    getPublicNotifications();
    getNewsAndViews();
    getFeatureEvent();

    // Get the month number (1-12) from the current month name
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const monthNumber = monthNames.indexOf(currentMonth) + 1;

    // Call getCalenderEvent with the current month
    getCalenderEvent(monthNumber);
  }, [currentMonth, currentYear]);

  const announcements = [
    {
      id: 6,
      title: "Global Game Jam Chandigarh 2026",
      content:
        "Global Game Jam Chandigarh 2026 – A Celebration of Creativity & Collaboration concluded on a high note, showcasing the power of passionate minds coming together. Organised by the Office of Academic Affairs at Chandigarh University in collaboration with Broken Console Club, the dynamic 48-hour innovation sprint brought energy and excitement to campus.Students designed immersive games around the thought- provoking theme, “Mask,” pushing creative and technical boundaries.",
      from: "Alert System",
      messageTime: "1Hr ago",
      priority: "high",
      image: GameJam, // Replace with actual image import
      description:
        "Global Game Jam Chandigarh 2026 – A Celebration of Creativity & Collaboration concluded on a high note, showcasing the power of passionate minds coming together. Organised by the Office of Academic Affairs at Chandigarh University in collaboration with Broken Console Club, the dynamic 48-hour innovation sprint brought energy and excitement to campus.Students designed immersive games around the thought- provoking theme, “Mask,” pushing creative and technical boundaries.",
      date: "31st January- 1st February, 2026",
      time: "5:00 PM ONWARD",
      location: "Seminar Hall A",
      registerLink: "#",
    },
    {
      id: 1,
      title: "Advancing Hands-on Learning in 3D Printing",
      content:
        "Join us for an exclusive session with Anupam Mittal, Founder & CEO of Shaadi.com",
      from: "Professional Society: E-Cell",
      messageTime: "2hr ago",
      priority: "high",
      image: dproto, // Replace with actual image import
      description:
        "Under the guidance of the Office of Academic Affairs, RoboX Club at Chandigarh University successfully organised a full-day “From Design to Print: 3D Printing Workshop,” empowering students with practical, industry-relevant skills in additive manufacturing. The event was graced by Prof. (Dr.) Raghuveer V R, Pro-Vice Chancellor, Academic Affairs, whose insights motivated students to embrace innovation. Dr. Ankita Sharma, Assistant Dean, Academic Affairs, encouraged participants to prioritise skill development and experiential learning.",
      date: "3rd February, 2026",
      time: "10:00 AM ONWARD",
      location: "University Incubator",
      registerLink: "#",
    },
    {
      id: 2,
      title: "Dil Se Baatcheet",
      content:
        "Explore how AI is transforming the healthcare industry with Dr. Ritu Raj, Data Scientist at IBM.",
      from: "Department of Computer Science",
      messageTime: "5hr ago",
      priority: "medium",
      image: DilSe, // Replace with actual image import
      description:
        "“Dil Se Baatcheet,” organised by the Baatcheet Club under the guidance of the Office of Academic Affairs at Chandigarh University, was successfully conducted at the D8 Stairs area, creating a safe and inclusive space for meaningful dialogue. Centred on self-reflection, inner peace, trust, and emotional well-being, the session encouraged students to open up, listen with empathy, and connect beyond academics. With enthusiastic participation and interactive activities, the initiative reinforced the importance of community support and mental wellness on campus.",
      date: "6th February, 2026",
      time: "2:00 PM - 4:00 PM",
      location: "Auditorium Hall B",
      registerLink: "#",
    },
    {
      id: 3,
      title: "Hands-on Workshop on ANSYS Basics",
      content:
        "After a decade of growth and success, our alumni have come together to celebrate their journey, reconnect with old friends, and relive the unforgettable memories of their time at Chandigarh University.",
      from: "Student Affairs Committee",
      messageTime: "1 day ago",
      priority: "high",
      image: Ansys, // Replace with actual image import
      description:
        "The Mechanical Engineering Department at Chandigarh University successfully organised a Hands-on Workshop on ANSYS Basics, giving students practical exposure to simulation fundamentals. The workshop went beyond software training, focusing on building a strong conceptual foundation. Participants explored key aspects such as modelling, meshing, boundary conditions, and result interpretation, gaining clarity on the physics behind simulations.",
      date: "10th February, 2026",
      time: "All Day Event",
      location: "Main Ground",
      registerLink: "#",
    },
  ];

  const discussions = [
    {
      title: "Club",
      participants: ["G", "D", "T"],
      additionalCount: 5,
      content: "Discussion about various club activities and events.",
      trending: true,
      lastActive: "Active 5m ago"
    },
    {
      title: "Community",
      participants: ["A", "Q", "S"],
      additionalCount: 3,
      content:
        "Discussion forum for all Chandigarh University Student Tech Community & Community.",
      trending: false,
      lastActive: "Active 1h ago"
    },
    {
      title: "Department Society",
      participants: ["C", "D", "P", "J"],
      additionalCount: 2,
      content:
        "Discussion forum for all Chandigarh University Student Department Society.",
      trending: false,
      lastActive: "Active 3h ago"
    },
    {
      title: "Professional Society (Student Chapters)",
      participants: ["C", "S"],
      additionalCount: 2,
      content:
        "Discussion forum for all Chandigarh University Student Chapters.",
      trending: false,
      lastActive: "Active 1d ago"
    },
  ];

  const trendingClubs = [
    { id: 1, name: "Young Orators Chandigarh University Club", members: "1315 Members", category: "Communication & Media", logo: YOC },
    { id: 2, name: "Robo Chandigarh University Club", members: "249 Members", category: "Robotics", logo: Robo },
    { id: 3, name: "Socratic Circle Chandigarh University Club", members: "131 Members", category: "Communication & Media", logo: socratic },
    // { id: 4, name: "Baat Cheet Chandigarh University Club", members: "500 Members", category: "Health & Wellness", logo: "../assets/images/BC logo.png" },
    { id: 5, name: "Broken Console", members: "500 Members", category: "Game-Development", logo: BrokenConsole },
  ];

  const achievements = [
    {
      id: 1,
      title: "Gold Glory at IndiaSkills 2026",
      description: "Chandigarh University proudly celebrates Shaik Dad Khalandar, a Mechatronics Engineering student, for his outstanding achievement at IndiaSkills 2026. After clearing screening, district, and zonal rounds, he secured the Gold Medal at the state level, representing Andhra Pradesh in the mechatronics trade. Showcasing excellence in automation, robotics, and industrial control systems, he also earned a cash prize of ₹20,000.",
      image: DadaBhai,
      date: "February 2026",
      icon: "🏆"
    },
    {
      id: 2,
      title: "Representing Innovation at AI Summit 2026",
      description: "Chandigarh University students continue to create impact across emerging domains with a globally aware and industry-aligned education. Om Prakash Badal, MBA Flagship (4th Semester), represented the university at the eLets AI Summit and Impact AI Summit 2026 in New Delhi, gaining exposure to advancements in artificial intelligence and digital transformation.",
      image: Research,
      date: "February 2026",
      icon: "📄"
    },
    {
      id: 3,
      title: "Inter-University Sports Meet",
      description: "Excellence takes many forms, and Chandigarh University students and alumni continue to shine across disciplines. The Kirti Chakra conferred upon Arshdeep Singh Gill of Indian Army stands as a powerful testament to courage, leadership, and selfless service to the nation.",
      image: Kriti,
      date: "February 2026",
      icon: "🥇"
    },
  ];

  const userClubs = [
    { id: 1, name: "Coding Club", role: "Core Member", icon: "💻" },
    { id: 2, name: "Photography Society", role: "Volunteer", icon: "📸" },
    { id: 3, name: "Aikya - Community", role: "Member", icon: "🤝" },
  ];

  const pendingTasks = [
    { id: 1, title: "Submit Club Registration Form", deadline: "Tomorrow", priority: "High" },
    { id: 2, title: "RSVP for AI Hack Matrix", deadline: "Feb 15", priority: "Medium" },
    { id: 3, title: "Complete Profile Verification", deadline: "Feb 20", priority: "Low" },
  ];

  const recommendedItems = [
    { id: 1, name: "Robotics Club", category: "Tech", match: "95% Match" },
    { id: 2, name: "Entrepreneurship Cell", category: "Professional", match: "88% Match" },
    { id: 3, name: "Music Society", category: "Cultural", match: "82% Match" },
  ];

  const newsItems = [
    {
      id: 1,
      title:
        "Chandigarh University becomes India's First ABET Accredited Private University",
      content:
        "CU has earned the Accreditation Board for Engineering and Technology (ABET) recognition for its nine engineering programmes, highest in India.",
      image: AiFest,
      date: "April 10, 2025",
      category: "Achievement",
    },
    {
      id: 2,
      title: "University Ranks #1 in Placement Records",
      content:
        "Our university has achieved the highest placement record this year with over 95% students placed in top companies with excellent packages.",
      image: AIHackFor,
      date: "April 5, 2025",
      category: "Placement",
    },
    {
      id: 3,
      title: "Budget Manthan 2026 at Chandigarh University",
      content:
        "Budget Manthan 2026 witnessed insightful discussions on the Union Budget and its impact on industry and society. The event was enriched by the presence of distinguished leaders including Sanjay Kathuria (Founder, Profits First), CMA Anil Kumar Sharma (Founder, ANIL SHARMA and Co.), Dr. Swati Singh (UL Standards & Engagement), Mr. Abhineet Shukla (CFO, Hero Steels Limited), and Mr. Partap Krishan Aggarwal (Founder & CEO, IDS Infotech Limited).",
      image: BudgetManthan,
      date: "February 6, 2026",
      category: "Event",
    },
  ];

  const linkedInPosts = [
    {
      id: 1,
      title: "AI Fest 2026 has officially begun — and the future just got a new face.",
      description: "Chandigarh University marked a historic moment with the inauguration of India’s first AI Fest 2026, setting the stage for innovation, imagination and intelligent futures. Adding a powerful visual identity to the celebration, CU proudly unveiled its official AI Fest mascot — AI-Bro.",
      image: AiFest,
      date: "February 19-21, 2026",
      link: "https://www.linkedin.com/posts/chandigarh-university_aifest2026-aifest-aibro-activity-7420038078792167424-Xje7?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD24T2gBgHRirxE0iypBtZpJCTxUE20eauk"
    },
    {
      id: 2,
      title: "Chandigarh University is hosting AI Hack Matrix, a pre-event bootcamp",
      description: "As part of AI FEST and INNOVFEST 2026, Chandigarh University is hosting AI Hack Matrix, a pre-event bootcamp dedicated to using artificial intelligence to address real world challenges. Scheduled from 2nd to 4th February 2026 on campus, the initiative reflects a strong commitment to innovation that serves society.",
      image: AIHackFor,
      date: "February 2-4, 2026",
      link: "https://www.linkedin.com/posts/chandigarh-university_aifest-innovfest-aihackmatrix-activity-7423594537597562880-9lkg?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD24T2gBgHRirxE0iypBtZpJCTxUE20eauk"
    },
    {
      id: 3,
      title: "International Collaboration with MIT & Stanford",
      description: "Budget Manthan 2026 witnessed insightful discussions on the Union Budget and its impact on industry and society. The event was enriched by the presence of distinguished leaders including Sanjay Kathuria (Founder, Profits First), CMA Anil Kumar Sharma (Founder, ANIL SHARMA and Co.), Dr. Swati Singh (UL Standards & Engagement), Mr. Abhineet Shukla (CFO, Hero Steels Limited), and Mr. Partap Krishan Aggarwal (Founder & CEO, IDS Infotech Limited).",
      image: BudgetManthan,
      date: "February 6, 2026",
      link: "https://www.linkedin.com/posts/chandigarh-university_budgetmanthan-budgetmanthan2026-sanjaykathuria-activity-7425109045100896256-2vg4?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD24T2gBgHRirxE0iypBtZpJCTxUE20eauk"
    },
  ];


  // Calendar data generation
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Function to format date as YYYY-MM-DD
  const formatDateString = (year, month, day) => {
    const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
    const formattedMonth = String(monthIndex + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    return `${year}-${formattedMonth}-${formattedDay}`;
  };

  // Generate calendar days for current month with events from API
  const generateCalendarDays = () => {
    const year = currentYear;
    const month = new Date(`${currentMonth} 1, ${currentYear}`).getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const calendarDays = [];

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      calendarDays.push({
        day: daysInPrevMonth - i,
        month:
          month === 0
            ? "December"
            : new Date(year, month - 1, 1).toLocaleString("default", {
              month: "long",
            }),
        current: false,
        events: [],
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const dateString = formatDateString(year, currentMonth, i);

      // Get events for this date from calendarEvents
      const dayEvents = calendarEvents[dateString] || [];

      // Map API events to our event format
      const formattedEvents = dayEvents.map((event) => ({
        id: `${event.entity_id}-${event.event_name}-${dateString}`,
        date: dateString,
        title: event.event_name,
        time: `${new Date(event.start_date).toLocaleDateString()} - ${new Date(
          event.end_date
        ).toLocaleDateString()}`,
        entity_type: event.entity_type_name,
        activity_type: event.activity_type,
        color:
          entityTypeColors[event.entity_type_name] || entityTypeColors.DEFAULT,
        start_date: event.start_date,
        end_date: event.end_date,
        entity_id: event.entity_id,
      }));

      calendarDays.push({
        day: i,
        month: currentMonth,
        current: true,
        events: formattedEvents,
        dateString: dateString,
      });
    }

    // Next month days
    const remainingDays = 42 - calendarDays.length; // 6 rows of 7 days
    for (let i = 1; i <= remainingDays; i++) {
      calendarDays.push({
        day: i,
        month:
          month === 11
            ? "January"
            : new Date(year, month + 1, 1).toLocaleString("default", {
              month: "long",
            }),
        current: false,
        events: [],
      });
    }

    return calendarDays;
  };

  const calendarDays = generateCalendarDays();

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handlePrevMonth = () => {
    const date = new Date(`${currentMonth} 1, ${currentYear}`);
    date.setMonth(date.getMonth() - 1);
    setCurrentMonth(date.toLocaleString("default", { month: "long" }));
    setCurrentYear(date.getFullYear());
  };

  const handleNextMonth = () => {
    const date = new Date(`${currentMonth} 1, ${currentYear}`);
    date.setMonth(date.getMonth() + 1);
    setCurrentMonth(date.toLocaleString("default", { month: "long" }));
    setCurrentYear(date.getFullYear());
  };

  const handleDateClick = (day) => {
    setSelectedDate(day);
    setShowCalendarModal(true);
  };

  const handleEventClick = (event) => {
    setSelectedEvent(event);
  };

  const handleAnnouncementClick = (announcement) => {
    setSelectedAnnouncement(announcement);
    setShowAnnouncementModal(true);
  };

  const closeModal = () => {
    setShowCalendarModal(false);
    setShowAnnouncementModal(false);
    setSelectedEvent(null);
  };

  const getRandomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  // Redirect functions
  const redirectToClubs = () => {
    window.location.href = "/clubs";
  };

  const redirectToCommunities = () => {
    window.location.href = "/communities";
  };

  const redirectToDepartmentSociety = () => {
    window.location.href = "/department-society";
  };

  const redirectToProfessionalSociety = () => {
    window.location.href = "/professional-society";
  };

  const userData = () => {
    const getUser = JSON.parse(localStorage.getItem("user"));
    if (getUser?.user_name) {
      setLoggedInUser(getUser);
    } else {
      setLoggedInUser(null);
    }
  };

  useEffect(() => {
    userData();
  }, []);

  // Get time difference from now
  const getTimeDifference = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHrs = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHrs / 24);

    if (diffMins < 60) {
      return `${diffMins}min ago`;
    } else if (diffHrs < 24) {
      return `${diffHrs}hr ago`;
    } else {
      return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
    }
  };

  useEffect(() => {
    if (availableCategories.length > 0 && !activeCategory) {
      setActiveCategory(availableCategories[0]);
    }
  }, [availableCategories]);

  const getPublicNotifications = async () => {
    try {
      const payload = {
        role_id: [8],
      };
      const response = await apiClient.post("get-push-notifications/", payload);
      const data = response.data;

      // Filter notifications with category "public"
      const publicNotifs = data.filter(
        (notification) => notification.roles[0] === 8
      );

      setPublicNotifications(publicNotifs);

      // Extract unique categories
      const uniqueCategories = [
        ...new Set(publicNotifs.map((n) => n.category)),
      ];
      setAvailableCategories(uniqueCategories);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  const getNewsAndViews = async () => {
    try {
      const response = await apiClient.get("news-and-views/active/");
      const data = response.data;

      setNewsAndViews(data);
    } catch (error) {
      console.error("Error fetching news and views:", error);
    }
  };

  const getFeatureEvent = async () => {
    try {
      const response = await apiClient.get("feature-event/active/");
      const data = response.data;

      setFeatureEvents(data);
    } catch (error) {
      console.error("Error fetching feature events:", error);
    }
  };

  // Replace the getCalenderEvent function with this implementation that uses your actual API response format
  const getCalenderEvent = async (month = 5) => {
    try {
      const response = await apiClient.get(
        `/api/events/monthly-approved-events/?month=${month}`
      );

      // Store the raw calendar events data as received from the API
      setCalendarEvents(response.data);

      // Process events for the events state (used elsewhere in the component)
      const allEvents = [];
      Object.keys(response.data).forEach((date) => {
        response.data[date].forEach((event) => {
          allEvents.push({
            id: `${event.entity_id}-${event.event_name}-${date}`,
            date: date,
            title: event.event_name,
            time: `${new Date(
              event.start_date
            ).toLocaleDateString()} - ${new Date(
              event.end_date
            ).toLocaleDateString()}`,
            price: "Free",
            ticketsLeft: 50,
            attendees: [],
            color:
              entityTypeColors[event.entity_type_name] ||
              entityTypeColors.DEFAULT,
            entity_type: event.entity_type_name,
            activity_type: event.activity_type,
            start_date: event.start_date,
            end_date: event.end_date,
            entity_id: event.entity_id,
          });
        });
      });

      setEvents(allEvents);
    } catch (error) {
      console.error("Error fetching calendar events:", error);
    }
  };

  // Call this function in useEffect
  useEffect(() => {
    getPublicNotifications();
    getNewsAndViews();
    getFeatureEvent();
    getCalenderEvent();
  }, []);

  // Update the auto-scrolling logic to use feature events
  useEffect(() => {
    if (!isHovering) {
      announcementTimerRef.current = setInterval(() => {
        const totalItems =
          featureEvents.length > 0
            ? featureEvents.length
            : announcements.length;
        if (totalItems > 0) {
          setCurrentAnnouncementIndex(
            (prevIndex) => (prevIndex + 1) % totalItems
          );
        }
      }, 20000); // Changed from 5000 to 20000 (20 seconds)
    }

    return () => {
      if (announcementTimerRef.current) {
        clearInterval(announcementTimerRef.current);
      }
    };
  }, [isHovering, featureEvents.length, announcements.length]);

  // Update the auto-scrolling logic for the announcement carousel
  useEffect(() => {
    if (!isHovering) {
      announcementTimerRef.current = setInterval(() => {
        const totalItems = announcements.length;
        if (totalItems > 0) {
          setCurrentAnnouncementIndex(
            (prevIndex) => (prevIndex + 1) % totalItems
          );
        }
      }, 5000);
    }

    return () => {
      if (announcementTimerRef.current) {
        clearInterval(announcementTimerRef.current);
      }
    };
  }, [isHovering, announcements.length]);

  // Update the auto-scrolling logic for the news carousel
  useEffect(() => {
    if (!isHovering) {
      newsTimerRef.current = setInterval(() => {
        const totalItems =
          newsAndViews.length > 0 ? newsAndViews.length : newsItems.length;
        if (totalItems > 0) {
          setCurrentNewsIndex((prevIndex) => (prevIndex + 1) % totalItems);
        }
      }, 5000);
    }

    return () => {
      if (newsTimerRef.current) {
        clearInterval(newsTimerRef.current);
      }
    };
  }, [isHovering, newsAndViews.length, newsItems.length]);

  const renderCalendarDays = () => {
    return calendarDays.map((day, index) => (
      <div
        key={index}
        className={`${styles.calendarDay} ${!day.current ? styles.otherMonth : ""
          } ${day.events.length > 0 ? styles.hasEvents : ""}`}
        onClick={() => day.current && handleDateClick(day)}
      >
        <span className={styles.dayNumber}>{day.day}</span>
        {day.events.length > 0 && (
          <div className={styles.eventIndicators}>
            {day.events.slice(0, 2).map((event, i) => (
              <span
                key={i}
                className={styles.eventDot}
                style={{ backgroundColor: event.color }}
                title={event.entity_type}
              ></span>
            ))}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div
      className={
        loggedInUser
          ? styles.dashboardContainerLoggedIn
          : styles.dashboardContainerLoggedOut
      }
    >
      {!loggedInUser ? (
        <>
          <div className={styles.heroSection}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>Explore. Engage. Excel.</h1>
              <p className={styles.heroSubtitle}>
                Discover 40+ Clubs, 5 Communities & 100+ Department Societies.
                Join the vibrant ecosystem of Chandigarh University.
              </p>

              <div className={styles.heroActions}>
                <button className={styles.primaryBtn} onClick={() => window.location.href = '/clubs'}>
                  Explore Clubs <ArrowRight size={20} />
                </button>
                <button className={styles.secondaryBtn} onClick={() => window.location.href = '/communities'}>
                  Join Community
                </button>
              </div>

              {/* <div className={styles.trustIndicators}>
                <div className={styles.trustBadge}>
                  <ShieldCheck size={18} /> <span>NAAC A++</span> Accredited
                </div>
                <div className={styles.trustBadge}>
                  <Award size={18} /> Ranked <span>#1</span> in Placements
                </div>
                <div className={styles.trustBadge}>
                  <Star size={18} /> <span>4.8/5</span> Student Satisfaction
                </div>
              </div> */}
            </div>
          </div>

          <div className={styles.metricsSection} style={{ marginTop: '-3rem', position: 'relative', zIndex: 10, padding: '0 2rem' }}>
            <div className={styles.metricCardsGrid}>
              <div
                onClick={redirectToClubs}
                className={`${styles.metricCard} ${styles.card1}`}
                style={{ background: 'white', border: '1px solid #e2e8f0', color: '#1e293b' }}
              >
                <div className={styles.cardContent}>
                  <div className={styles.cardInfo}>
                    <h2 className={styles.cardCount} style={{ color: '#4f46e5' }}>{entityCounts.club}</h2>
                    <div className={styles.cardCategory} style={{ color: '#64748b' }}>CO-CURRICULAR</div>
                    <p className={styles.cardTitle}>Clubs</p>
                    <span className={styles.cardDescription} style={{ color: '#94a3b8' }}>Active this semester</span>
                  </div>
                  <div className={styles.cardIconContainer}>
                    <Flag className={styles.cardIcon} style={{ color: '#4f46e5' }} />
                  </div>
                </div>
              </div>

              <div
                onClick={redirectToCommunities}
                className={`${styles.metricCard} ${styles.card2}`}
                style={{ background: 'white', border: '1px solid #e2e8f0', color: '#1e293b' }}
              >
                <div className={styles.cardContent}>
                  <div className={styles.cardInfo}>
                    <h2 className={styles.cardCount} style={{ color: '#ec4899' }}>{entityCounts.community}</h2>
                    <div className={styles.cardCategory} style={{ color: '#64748b' }}>COMMUNITY</div>
                    <p className={styles.cardTitle}>Communities</p>
                    <span className={styles.cardDescription} style={{ color: '#94a3b8' }}>Join the conversation</span>
                  </div>
                  <div className={styles.cardIconContainer}>
                    <Users className={styles.cardIcon} style={{ color: '#ec4899' }} />
                  </div>
                </div>
              </div>

              <div
                onClick={redirectToDepartmentSociety}
                className={`${styles.metricCard} ${styles.card3}`}
                style={{ background: 'white', border: '1px solid #e2e8f0', color: '#1e293b' }}
              >
                <div className={styles.cardContent}>
                  <div className={styles.cardInfo}>
                    <h2 className={styles.cardCount} style={{ color: '#06b6d4' }}>
                      {entityCounts.departmentSociety}
                    </h2>
                    <div className={styles.cardCategory} style={{ color: '#64748b' }}>DEPARTMENT</div>
                    <p className={styles.cardTitle}>Societies</p>
                    <span className={styles.cardDescription} style={{ color: '#94a3b8' }}>Academic growth</span>
                  </div>
                  <div className={styles.cardIconContainer}>
                    <Briefcase className={styles.cardIcon} style={{ color: '#06b6d4' }} />
                  </div>
                </div>
              </div>

              <div
                onClick={redirectToProfessionalSociety}
                className={`${styles.metricCard} ${styles.card4}`}
                style={{ background: 'white', border: '1px solid #e2e8f0', color: '#1e293b' }}
              >
                <div className={styles.cardContent}>
                  <div className={styles.cardInfo}>
                    <h2 className={styles.cardCount} style={{ color: '#10b981' }}>
                      {entityCounts.professionalSociety}
                    </h2>
                    <div className={styles.cardCategory} style={{ color: '#64748b' }}>PROFESSIONAL</div>
                    <p className={styles.cardTitle}>Societies</p>
                    <span className={styles.cardDescription} style={{ color: '#94a3b8' }}>Industry ready</span>
                  </div>
                  <div className={styles.cardIconContainer}>
                    <Trophy className={styles.cardIcon} style={{ color: '#10b981' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.personalizedSection}>
          <div className={styles.welcomeBanner}>
            <div className={styles.welcomeText}>
              <h1 className={styles.welcomeHeader}>
                Welcome back, {loggedInUser.user_name || "Student"}! 👋
              </h1>
              <p className={styles.welcomeSubtitle}>Here's what's happening in your campus life today.</p>
            </div>
            <div className={styles.userProfileSummary}>
              <div className={styles.userXP}>
                <span className={styles.xpValue}>2,450 XP</span>
                <div className={styles.xpBar}><div className={styles.xpProgress} style={{ width: '70%' }}></div></div>
                <span className={styles.xpLevel}>Level 12 Explorer</span>
              </div>
            </div>
          </div>

          <div className={styles.personalizedGrid}>
            <div className={styles.personalMainCol}>
              <div className={styles.quickStatsGrid}>
                <div className={styles.quickStatCard}>
                  <div className={styles.statIcon} style={{ background: '#eef2ff', color: '#4f46e5' }}>📝</div>
                  <div className={styles.statInfo}>
                    <h3>{pendingTasks.length}</h3>
                    <p>Pending Tasks</p>
                  </div>
                </div>
                <div className={styles.quickStatCard}>
                  <div className={styles.statIcon} style={{ background: '#fdf2f8', color: '#ec4899' }}>📅</div>
                  <div className={styles.statInfo}>
                    <h3>2</h3>
                    <p>Events Today</p>
                  </div>
                </div>
                <div className={styles.quickStatCard}>
                  <div className={styles.statIcon} style={{ background: '#f0fdf4', color: '#16a34a' }}>🏆</div>
                  <div className={styles.statInfo}>
                    <h3>12</h3>
                    <p>Achievements</p>
                  </div>
                </div>
              </div>

              <div className={styles.userClubsSection}>
                <div className={styles.sectionHeader}>
                  <h3 className={styles.sectionTitle}>Your Clubs & Societies</h3>
                  <button className={styles.viewAllLink}>View All</button>
                </div>
                <div className={styles.userClubList}>
                  {userClubs.map(club => (
                    <div key={club.id} className={styles.userClubCard}>
                      <div className={styles.userClubHeader}>
                        <div className={styles.userClubIcon}>{club.icon}</div>
                        <div>
                          <h4 className={styles.userClubName}>{club.name}</h4>
                          <span className={styles.userClubRole}>{club.role}</span>
                        </div>
                      </div>
                      <div className={styles.userClubLink}>
                        Go to Dashboard <ArrowRight size={14} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.personalSideCol}>
              <div className={styles.tasksSection}>
                <h3 className={styles.sectionTitle}>Pending Tasks</h3>
                <div className={styles.tasksList}>
                  {pendingTasks.map(task => (
                    <div key={task.id} className={styles.taskItem}>
                      <div className={`${styles.taskPriority} ${styles[task.priority.toLowerCase()]}`}></div>
                      <div className={styles.taskInfo}>
                        <h4 className={styles.taskTitle}>{task.title}</h4>
                        <span className={styles.taskDeadline}>Due: {task.deadline}</span>
                      </div>
                      <div className={styles.taskAction}>
                        <div className={styles.checkbox}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.recommendationsSection}>
                <h3 className={styles.sectionTitle}>Recommended for You</h3>
                <div className={styles.recommendList}>
                  {recommendedItems.map(item => (
                    <div key={item.id} className={styles.recommendItem}>
                      <div className={styles.recommendInfo}>
                        <h4 className={styles.recommendName}>{item.name}</h4>
                        <span className={styles.recommendCategory}>{item.category}</span>
                      </div>
                      <div className={styles.matchBadge}>{item.match}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Flow */}
      <div className={styles.mainContent}>

        {/* Club Discovery */}

        {/* Feature Events */}
        <div className={styles.sectionWrapper}>
          <div className={styles.announcementSection}>
            <div className={styles.sectionHeader}>
              <h2>Feature Events</h2>
              {/* <div className={styles.filterTabs}>
                {["All", "Competition", "Workshop", "Talk"].map((filter) => (
                  <div
                    key={filter}
                    className={`${styles.filterTab} ${activeEventFilter === filter ? styles.activeFilterTab : ""}`}
                    onClick={() => setActiveEventFilter(filter)}
                  >
                    {filter}
                  </div>
                ))}
              </div> */}

              <div className={styles.carouselControls}>
                <button
                  className={styles.carouselNavBtn}
                  onClick={() => setCurrentFeatureEventIndex(prev => prev === 0 ? (featureEvents.length > 0 ? featureEvents.length : announcements.length) - 1 : prev - 1)}
                  aria-label="Previous"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className={styles.carouselIndicators}>
                  {(featureEvents.length > 0 ? featureEvents : announcements).map(
                    (_, index) => (
                      <span
                        key={index}
                        className={`${styles.indicator} ${currentFeatureEventIndex === index
                          ? styles.activeIndicator
                          : ""
                          }`}
                        onClick={() => setCurrentFeatureEventIndex(index)}
                      ></span>
                    )
                  )}
                </div>
                <button
                  className={styles.carouselNavBtn}
                  onClick={() => setCurrentFeatureEventIndex(prev => (prev + 1) % (featureEvents.length > 0 ? featureEvents.length : announcements.length))}
                  aria-label="Next"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className={styles.linkedInCarousel}>
              <div
                className={styles.linkedInSlides}
                style={{ transform: `translateX(-${currentFeatureEventIndex * 100}%)` }}
              >
                {(featureEvents.length > 0 ? featureEvents : announcements).map(
                  (event, index) => (
                    <div key={index} className={styles.linkedInCard}>
                      <div className={styles.linkedInImageContainer}>
                        <img
                          src={event.image || event.banner || DadaBhai}
                          alt={event.title}
                          className={styles.linkedInImage}
                        />
                      </div>
                      <div className={styles.linkedInContent}>
                        <div className={styles.linkedInHeader}>
                          <h3 className={styles.linkedInTitle}>{event.title}</h3>
                          <span className={styles.linkedInDate}>{event.date || "Coming Soon"}</span>
                        </div>
                        <p className={styles.linkedInDescription}>
                          {event.description || event.content || "Join us for this exciting event!"}
                        </p>
                        <div className={styles.announcementFooter} style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                          {/* <button
                            className={styles.registerBtn}
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(event.registerLink || '#', '_blank');
                            }}
                          >
                            Register Now
                          </button> */}
                          {/* <button className={styles.infoBtn}>More Info</button> */}
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

          </div>
        </div>


        {/* Expanded Calendar Section */}
        <div className={styles.sectionWrapper}>
          <div className={styles.expandedCalendarSection}>
            <div className={styles.sectionHeader}>
              <h2>Campus Calendar & Events</h2>
            </div>

            <div className={styles.calendarContainer}>
              {/* Left Side - Calendar Grid */}
              <div className={styles.calendarGridWrapper}>
                <div className={styles.calendarHeader}>
                  <div className={styles.monthSelector}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrevMonth();
                      }}
                      className={styles.navButton}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <div className={styles.currentMonth}>
                      {currentMonth} {currentYear}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNextMonth();
                      }}
                      className={styles.navButton}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
                <div className={styles.calendarGrid}>
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className={styles.calendarDayName}>
                      {day}
                    </div>
                  ))}
                  {renderCalendarDays()}
                </div>
              </div>

              {/* Right Side - Important Dates & Events */}
              <div className={styles.importantDatesWrapper}>
                <h3 className={styles.importantDatesTitle}>Important Dates</h3>
                <div className={styles.eventsList}>
                  {featureEvents && featureEvents.length > 0 ? (
                    featureEvents.slice(0, 5).map((event, index) => (
                      <div key={index} className={styles.eventItem}>
                        <div className={styles.eventDate}>
                          <div className={styles.eventDay}>
                            {new Date(event.date || event.start_date).getDate()}
                          </div>
                          <div className={styles.eventMonth}>
                            {new Date(event.date || event.start_date).toLocaleDateString('en-US', { month: 'short' })}
                          </div>
                        </div>
                        <div className={styles.eventDetails}>
                          <h4 className={styles.eventName}>{event.title}</h4>
                          <p className={styles.eventTime}>
                            {event.time || new Date(event.start_date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                          <p className={styles.eventLocation}>
                            {event.location || 'Campus'}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className={styles.noEvents}>
                      <Calendar size={48} style={{ color: '#cbd5e1', marginBottom: '1rem' }} />
                      <p>No upcoming events</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Combined Highlights Section: Achievements & News */}
        <div className={styles.sectionWrapper}>
          <div className={styles.newsSection}>
            <div className={styles.sectionHeader}>
              <div className={styles.highlightTabs}>
                <button
                  className={`${styles.highlightTab} ${activeHighlightTab === 'achievements' ? styles.activeHighlightTab : ''}`}
                  onClick={() => setActiveHighlightTab('achievements')}
                >
                  Student Achievements
                </button>
                <button
                  className={`${styles.highlightTab} ${activeHighlightTab === 'news' ? styles.activeHighlightTab : ''}`}
                  onClick={() => setActiveHighlightTab('news')}
                >
                  News & Views
                </button>
              </div>

              <div className={styles.carouselControls}>
                <button
                  className={styles.carouselNavBtn}
                  onClick={() => {
                    if (activeHighlightTab === 'achievements') {
                      setCurrentAchievementIndex(prev => prev === 0 ? achievements.length - 1 : prev - 1);
                    } else {
                      setCurrentNewsIndex(prev => prev === 0 ? linkedInPosts.length - 1 : prev - 1);
                    }
                  }}
                  aria-label="Previous"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className={styles.carouselIndicators}>
                  {(activeHighlightTab === 'achievements' ? achievements : linkedInPosts).map((_, index) => (
                    <span
                      key={index}
                      className={`${styles.indicator} ${(activeHighlightTab === 'achievements' ? currentAchievementIndex : currentNewsIndex) === index ? styles.activeIndicator : ''}`}
                      onClick={() => activeHighlightTab === 'achievements' ? setCurrentAchievementIndex(index) : setCurrentNewsIndex(index)}
                    ></span>
                  ))}
                </div>
                <button
                  className={styles.carouselNavBtn}
                  onClick={() => {
                    if (activeHighlightTab === 'achievements') {
                      setCurrentAchievementIndex(prev => (prev + 1) % achievements.length);
                    } else {
                      setCurrentNewsIndex(prev => (prev + 1) % linkedInPosts.length);
                    }
                  }}
                  aria-label="Next"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className={styles.linkedInCarousel}>
              {activeHighlightTab === 'achievements' ? (
                <div className={styles.linkedInSlides} style={{ transform: `translateX(-${currentAchievementIndex * 100}%)` }}>
                  {achievements.map((achievement, index) => (
                    <div key={index} className={styles.linkedInCard}>
                      <div className={styles.linkedInImageContainer}>
                        <img src={achievement.image} alt={achievement.title} className={styles.linkedInImage} />
                      </div>
                      <div className={styles.linkedInContent}>
                        <div className={styles.linkedInHeader}>
                          <h3 className={styles.linkedInTitle}>{achievement.title}</h3>
                          <span className={styles.linkedInDate}>{achievement.date}</span>
                        </div>
                        <p className={styles.linkedInDescription}>{achievement.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={styles.linkedInSlides} style={{ transform: `translateX(-${currentNewsIndex * 100}%)` }}>
                  {linkedInPosts.map((post, index) => (
                    <div key={index} className={styles.linkedInCard}>
                      <div className={styles.linkedInImageContainer}>
                        <img src={post.image} alt={post.title} className={styles.linkedInImage} />
                      </div>
                      <div className={styles.linkedInContent}>
                        <div className={styles.linkedInHeader}>
                          <h3 className={styles.linkedInTitle}>{post.title}</h3>
                          <span className={styles.linkedInDate}>{post.date}</span>
                        </div>
                        <p className={styles.linkedInDescription}>{post.description}</p>
                        <div className={styles.linkedInFooter}>
                          <a
                            href={post.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.linkedInButton}
                          >
                            View on LinkedIn
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={styles.sectionWrapper}>
          <div className={styles.clubDiscoverySection}>
            <div className={styles.marqueeHeader}>
              <h3 className={styles.sectionTitle}>Trending Clubs</h3>
              <button className={styles.viewAllLink} onClick={() => window.location.href = '/clubs'}>Explore All Clubs</button>
            </div>

            <div className={styles.clubListMarquee}>
              {/* Duplicate the list for seamless loop mapping */}
              {[...trendingClubs, ...trendingClubs].map((club, index) => (
                <div key={`${club.id}-${index}`} className={styles.clubCardMarquee}>
                  <div className={styles.clubImageMarquee} style={{
                    background: club.logo ? 'none' : `linear-gradient(45deg, ${['#4f46e5', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'][index % 5]}, #ffffff22)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3rem',
                    overflow: 'hidden'
                  }}>
                    {club.logo ? (
                      <img src={club.logo} alt={club.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      club.icon || (club.category === 'Tech' ? '💻' : club.category === 'Communication & Media' ? '📢' : club.category === 'Robotics' ? '🤖' : '🌍')
                    )}
                  </div>
                  <div className={styles.clubInfoMarquee}>
                    <h4 className={styles.clubNameMarquee}>{club.name}</h4>
                    <div className={styles.clubMetaMarquee}>
                      <span className={styles.clubMembersMarquee}>
                        <Users size={14} /> {club.members}
                      </span>
                      <span className={styles.clubCategoryMarquee}>{club.category}</span>
                    </div>
                  </div>
                  <button className={styles.joinClubBtnMarquee}>
                    Join Now <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showCalendarModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.calendarModal}>
            <div className={styles.modalHeader}>
              <h2>
                {selectedDate
                  ? `Events for ${selectedDate.month} ${selectedDate.day}`
                  : `${currentMonth} ${currentYear} Calendar`}
              </h2>
              <button className={styles.closeButton} onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <div className={styles.modalContent}>
              <div className={styles.calendarModalGrid}>
                <div className={styles.calendarModalDays}>
                  {daysOfWeek.map((day) => (
                    <div key={day} className={styles.modalDayHeader}>
                      {day}
                    </div>
                  ))}

                  {calendarDays.map((day, index) => (
                    <div
                      key={index}
                      className={`${styles.modalCalendarDay} ${!day.current ? styles.modalOtherMonth : ""
                        }
                        ${day.events.length > 0 ? styles.modalHasEvents : ""}
                        ${selectedDate &&
                          selectedDate.day === day.day &&
                          selectedDate.month === day.month
                          ? styles.modalSelectedDay
                          : ""
                        }`}
                      onClick={() => setSelectedDate(day)}
                    >
                      <span className={styles.modalDayNumber}>{day.day}</span>
                      {day.events.length > 0 && (
                        <div className={styles.modalEventIndicators}>
                          {day.events.slice(0, 3).map((event, i) => (
                            <span
                              key={i}
                              className={styles.modalEventDot}
                              style={{ backgroundColor: event.color }}
                              title={event.entity_type}
                            ></span>
                          ))}
                          {day.events.length > 3 && (
                            <span className={styles.modalMoreEvents}>
                              +{day.events.length - 3}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className={styles.eventsList}>
                  <h3 className={styles.eventsListTitle}>
                    {selectedDate
                      ? `Events on ${selectedDate.month} ${selectedDate.day}`
                      : "Select a date to view events"}
                  </h3>

                  {selectedDate && selectedDate.events.length > 0 ? (
                    selectedDate.events.map((event) => (
                      <div
                        key={event.id}
                        className={`${styles.eventItem} ${selectedEvent?.id === event.id
                          ? styles.selectedEvent
                          : ""
                          }`}
                        onClick={() => handleEventClick(event)}
                      >
                        <div className={styles.eventHeader}>
                          <h3 className={styles.eventTitle}>{event.title}</h3>
                          <div className={styles.eventTime}>
                            <Clock size={14} />
                            <span>{event.time}</span>
                          </div>
                        </div>
                        <div className={styles.eventDetails}>
                          <div className={styles.eventType}>
                            <span
                              className={styles.eventTypeBadge}
                              style={{ backgroundColor: event.color }}
                            >
                              {event.entity_type}
                            </span>
                            <span className={styles.eventActivityType}>
                              {event.activity_type}
                            </span>
                          </div>
                        </div>
                        {selectedEvent?.id === event.id && (
                          <div className={styles.eventExpandedDetails}>
                            <div className={styles.eventDates}>
                              <div className={styles.eventDateItem}>
                                <span className={styles.eventDateLabel}>
                                  Start:
                                </span>
                                <span className={styles.eventDateValue}>
                                  {new Date(
                                    event.start_date
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                              <div className={styles.eventDateItem}>
                                <span className={styles.eventDateLabel}>
                                  End:
                                </span>
                                <span className={styles.eventDateValue}>
                                  {new Date(
                                    event.end_date
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                            </div>

                          </div>
                        )}
                      </div>
                    ))
                  ) : selectedDate ? (
                    <div className={styles.noEvents}>
                      <p>No events scheduled for this day.</p>
                    </div>
                  ) : (
                    <div className={styles.noDateSelected}>
                      <Calendar
                        size={48}
                        className={styles.calendarPlaceholderIcon}
                      />
                      <p>Select a date from the calendar to view events</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAnnouncementModal && selectedAnnouncement && (
        <div className={styles.modalOverlay}>
          <div className={styles.announcementModal}>
            <div className={styles.modalHeader}>
              <h2>{selectedAnnouncement.title}</h2>
              <button className={styles.closeButton} onClick={closeModal}>
                <X size={20} />
              </button>
            </div>

            <div className={styles.announcementModalContent}>
              <div className={styles.announcementModalImageContainer}>
                <img
                  src={
                    selectedAnnouncement.banner || // featureEvents
                    selectedAnnouncement.image || // announcements
                    "/placeholder.svg"
                  }
                  alt={selectedAnnouncement.title}
                  className={styles.announcementModalImage}
                />
              </div>

              <div className={styles.announcementModalDetails}>
                <div className={styles.announcementModalInfo}>
                  {(selectedAnnouncement.date ||
                    selectedAnnouncement.messageTime) && (
                      <div className={styles.announcementModalInfoItem}>
                        <Calendar size={18} />
                        <span>
                          {selectedAnnouncement.date ||
                            new Date(
                              selectedAnnouncement.messageTime
                            ).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  {selectedAnnouncement.time && (
                    <div className={styles.announcementModalInfoItem}>
                      <Clock size={18} />
                      <span>{selectedAnnouncement.time}</span>
                    </div>
                  )}
                  {selectedAnnouncement.location && (
                    <div className={styles.announcementModalInfoItem}>
                      <MapPin size={18} />
                      <span>{selectedAnnouncement.location}</span>
                    </div>
                  )}
                </div>

                <div className={styles.announcementModalDescription}>
                  <h3>Description</h3>
                  <p>
                    {selectedAnnouncement.description ||
                      selectedAnnouncement.content}
                  </p>
                </div>

                <div className={styles.announcementModalFrom}>
                  <Info size={18} />
                  <span>{selectedAnnouncement.from || "Feature Event"}</span>
                </div>

                {/* {selectedAnnouncement.registerLink && (
                  <a
                    href={selectedAnnouncement.registerLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.registerButton}
                  >
                    Register Now
                  </a>
                )} */}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewDashboard;
