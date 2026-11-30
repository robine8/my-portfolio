import { ScrollAnimation } from "@/components/ScrollAnimation";
import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink } from "lucide-react";

const certificates = [
  {
    id: 1,
    title: "Certificate Title",
    issuer: "Online Learning Platform",
    date: "2026",
    link: "#",
    description:
      "An online certificate earned through completing a course, training program, or assessment.",
    skills: ["Web Development", "Programming", "Problem Solving"],
  },
  {
    id: 2,
    title: "Certificate Title",
    issuer: "Online Learning Platform",
    date: "2026",
    link: "#",
    description:
      "Completed online training focused on practical knowledge and developing technical skills.",
    skills: ["JavaScript", "Frontend Development"],
  },
  {
    id: 3,
    title: "Certificate Title",
    issuer: "Online Learning Platform",
    date: "2026",
    link: "#",
    description:
      "Successfully completed an online course and gained knowledge through practical learning.",
    skills: ["TypeScript", "Software Development"],
  },
];

const Certificates = () => {
  return (
    <div className="min-h-screen pt-20 px-4 max-w-6xl mx-auto pb-20">
      <ScrollAnimation>
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Award className="w-8 h-8" />
          <h2 className="text-4xl font-bold gradient-text">
            Certificates & Achievements
          </h2>
        </motion.div>
      </ScrollAnimation>

      <div className="grid md:grid-cols-2 gap-6">
        {certificates.map((cert) => (
          <ScrollAnimation key={cert.id}>
            <div className="bg-gray-800/50 p-6 rounded-lg backdrop-blur-sm hover:bg-gray-800/70 transition-all group border border-white/5 h-full flex flex-col">
              <h3 className="text-xl font-semibold mb-2">
                {cert.title}
              </h3>

              <div className="text-gray-400 space-y-2 flex flex-col flex-grow">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-lg">{cert.issuer}</span>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                <p className="text-gray-300 line-clamp-2">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 text-sm bg-white/10 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 group-hover:translate-x-2 transition-transform"
                  >
                    View Certificate
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Certificates;
