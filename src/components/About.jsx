import React from "react";
import "./About.css";
import { FaUserGraduate } from "react-icons/fa";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { potrait } from "../assets";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Highlight = ({ children }) => (
  <strong className="font-['Orbitron'] text-[#915eff]">{children}</strong>
);

const ServiceCard = ({ index, title, icon }) => (
  <Tilt
    className="xs:w-[250px] w-full"
    tiltMaxAngleX={45}
    tiltMaxAngleY={45}
    scale={1}
    transitionSpeed={450}
  >
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
        <img
          src={icon}
          alt={title}
          className="w-16 h-16 object-contain"
        />

        <h3 className='text-white text-[20px] font-bold text-center font-["Oswald"] tracking-wide'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p
          className={`${styles.sectionSubText} font-["Playfair_Display"] italic tracking-wider text-secondary text-[18px]`}
        >
          Introduction
        </p>
        <h2
          className={`${styles.sectionHeadText} font-["Oswald"] font-bold uppercase tracking-wider`}
        >
          Overview. <FaUserGraduate className="inline-block" />
        </h2>
      </motion.div>

      <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center">
        <motion.div
          variants={fadeIn("", "", 0.1, 1)}
          className='m-[6px] p-[8px] text-secondary text-[17px] max-w-3xl leading-[30px] font-["Inter"] font-normal'
        >
          <p>
            I'm a <Highlight>Senior Software AI Engineer</Highlight> at ITC
            Infotech, building <Highlight>AI-powered applications</Highlight>{" "}
            and scalable <Highlight>full-stack</Highlight> products. I work
            with <Highlight>Python</Highlight>,{" "}
            <Highlight>TypeScript</Highlight>, <Highlight>React.js</Highlight>,{" "}
            <Highlight>Next.js</Highlight> and <Highlight>NestJS</Highlight>,
            backed by <Highlight>PostgreSQL</Highlight> and{" "}
            <Highlight>SQL Server</Highlight>.
          </p>

          <p className="mt-4">
            Currently I'm the <Highlight>Lead Full Stack Developer</Highlight>{" "}
            on <Highlight>Agri360</Highlight>, an enterprise agriculture
            management platform, where I drive feature development, performance
            optimization and code quality. I've also built{" "}
            <Highlight>HyperApps</Highlight>, an AI-powered application and
            dashboard builder using <Highlight>LangChain</Highlight> and{" "}
            <Highlight>OpenAI</Highlight>.
          </p>

          <p className="mt-4">
            I'm passionate about <Highlight>Generative AI</Highlight>,{" "}
            <Highlight>LLMs</Highlight>, <Highlight>RAG</Highlight>,{" "}
            <Highlight>AI Agents</Highlight> and{" "}
            <Highlight>multi-agent systems</Highlight>. My AI-driven
            application modernization project won{" "}
            <Highlight>1st Prize at the AI Hackathon 2026</Highlight>, and my
            MicroStrategy to Power BI migration tool took{" "}
            <Highlight>3rd Prize in 2025</Highlight>, cutting manual migration
            effort by 50% and costs by 40%. I was also recognized as{" "}
            <Highlight>Performance of the Year</Highlight> at ITC Infotech.
          </p>

          <p className="mt-4">
            I enjoy turning complex business requirements into efficient,
            user-friendly solutions, and I'm always exploring{" "}
            <Highlight>MCP</Highlight>, agentic workflows and AI-assisted
            development to turn ideas into{" "}
            <Highlight>real-world impact</Highlight>!
          </p>

          <span className="text-white font-['Sacramento'] text-[32px] block mt-4 opacity-80 rotate-[-2deg]">
            Sahana MS .
          </span>
        </motion.div>

        <motion.div
          variants={fadeIn("left", "", 0.2, 1)}
          className="w-full md:w-auto flex justify-center"
        >
          <div className="relative w-[200px] h-[200px] md:w-[250px] md:h-[250px]">
            <img
              src={potrait}
              alt="profile"
              className="w-full h-full object-cover rounded-full border-4 border-white/10 shadow-card"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#915eff] to-transparent opacity-30" />
          </div>
        </motion.div>
      </div>

      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");