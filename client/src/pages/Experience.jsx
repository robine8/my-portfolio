import { motion } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Building2,
  Code2,
  ArrowRight,
  Layers3,
} from "lucide-react";
import { ScrollAnimation } from "@/components/ScrollAnimation";

const experiences = [
  {
    id: 1,
    title: "Full Stack Web Developer",
    company: "ServiceHub — MERN Stack Project",
    location: "Personal Project",
    period: "Project Development",
    type: "Full Stack",
    icon: Code2,
    description: [
      "Developed a full-stack service marketplace using MongoDB, Express.js, React, and Node.js.",
      "Implemented REST APIs, user authentication, service listings, category filtering, and search functionality.",
      "Built backend architecture with controllers, routes, models, and middleware to organize the application.",
      "Worked on connecting the frontend with backend APIs and managing application data.",
    ],
  },
  {
    id: 2,
    title: "Web Application Developer",
    company: "Hotel & Restaurant Management System",
    location: "University Project",
    period: "Academic Project",
    type: "Backend Development",
    icon: Layers3,
    description: [
      "Developed a hotel and restaurant management application using PHP and CodeIgniter 4.",
      "Designed management modules for rooms, guests, reservations, restaurant services, and payments.",
      "Implemented role-based access for administrators, receptionists, and kitchen staff.",
      "Organized application functionality into controllers, models, views, routes, and database operations.",
    ],
  },
  {
    id: 3,
    title: "Mobile Application Developer",
    company: "Oromia Communication Bureau App",
    location: "Academic / Practical Project",
    period: "Project Development",
    type: "Flutter & API Integration",
    icon: Code2,
    description: [
      "Developed a mobile application interface using Flutter inspired by the Oromia Communication Bureau website.",
      "Built a CodeIgniter 4 backend with REST API endpoints for news, categories, videos, and downloadable files.",
      "Integrated Flutter with backend APIs to retrieve and display content dynamically.",
      "Worked on API versioning, device identification, secure local storage, and application request headers.",
    ],
  },
  {
    id: 4,
    title: "Flutter App Developer",
    company: "Hotel Booking Application",
    location: "University / Practice Project",
    period: "Project Development",
    type: "Mobile Development",
    icon: Layers3,
    description: [
      "Built a Flutter hotel booking application with hotel selection and room booking functionality.",
      "Designed booking forms for guest details, phone number, number of guests, and room type.",
      "Implemented check-in and check-out date selection and booking confirmation flow.",
      "Created a responsive mobile interface with reusable Flutter components.",
    ],
  },
];

const Experience = () => {
  return (
    <div className="min-h-screen pt-16 sm:pt-20 px-4 max-w-5xl mx-auto pb-16 sm:pb-20">
      <ScrollAnimation>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text flex items-center gap-3">
          <Briefcase className="w-7 h-7 sm:w-8 sm:h-8" />
          Experience & Projects
        </h2>

        <p className="text-gray-400 text-sm sm:text-base mb-8 sm:mb-12 max-w-2xl leading-relaxed">
          My practical experience building web applications and mobile apps,
          working with frontend technologies, backend systems, APIs, and databases.
        </p>
      </ScrollAnimation>

      <div className="space-y-6 sm:space-y-8">
        {experiences.map((exp) => {
          const Icon = exp.icon;

          return (
            <ScrollAnimation key={exp.id}>
              <div className="group relative bg-gray-800/50 rounded-xl sm:rounded-2xl overflow-hidden backdrop-blur-sm hover:bg-gray-800/70 transition-all border border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-[1fr,220px]">
                  {/* Project Details */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-2 sm:p-3 bg-white/10 rounded-lg sm:rounded-xl group-hover:bg-white/20 transition-colors">
                        <Building2 className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                      </div>

                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-gray-400 text-sm sm:text-base">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-gray-300 mb-5 text-sm">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                      <span>•</span>
                      <span>{exp.period}</span>
                    </div>

                    <ul className="space-y-3">
                      {exp.description.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-gray-300 text-sm sm:text-base"
                        >
                          <ArrowRight className="w-5 h-5 mt-0.5 text-gray-400 flex-shrink-0" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Project Side Panel */}
                  <div className="relative hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-white/5 to-transparent border-l border-white/5 p-6">
                    <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-10 h-10 text-gray-300" />
                    </div>

                    <span className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                      Project {String(exp.id).padStart(2, "0")}
                    </span>

                    <p className="text-center text-sm font-semibold text-gray-300">
                      {exp.type}
                    </p>

                    <div className="mt-5 w-12 h-1 rounded-full bg-white/20 group-hover:w-20 transition-all duration-300" />
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;