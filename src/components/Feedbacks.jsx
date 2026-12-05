import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const FeedbackCard = ({
  index,
  testimonial,
  name,
  designation,
  company,
  image,
  date,
}) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.5, 0.75)}
    className='bg-black-200 p-10 rounded-3xl xs:w-[320px] w-full relative border border-white/5 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2'
  >
    {/* Realistic touch: A subtle top highlight to simulate light source */}
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

    {/* Large decorative quote mark in background */}
    <FaQuoteLeft className='absolute top-8 right-8 text-[48px] text-white/5' />

    <div className='mt-1 relative z-10'>
      <FaQuoteLeft className='text-[#915eff] text-[24px] mb-4' />

      <p className='text-white tracking-wider text-[18px] leading-[30px] font-light font-["Inter"]'>
        {testimonial}
      </p>

      <div className='mt-7 flex items-center gap-4 pt-6 border-t border-white/5'>
        <div className="relative">
          <img
            src={image}
            alt={`feedback_by-${name}`}
            className='w-12 h-12 rounded-full object-cover border-2 border-[#915eff]'
          />
        </div>

        <div className='flex-1 flex flex-col'>
          <p className='text-[#915eff] font-bold text-[16px] font-["Orbitron"] tracking-wider'>
            {name}
          </p>
          <p className='mt-1 text-secondary text-[12px] uppercase tracking-wider font-["Space_Mono"]'>
            {designation} of {company}
          </p>
          {date && (
            <p className='mt-1 text-[#915eff] text-[11px] font-medium font-["Space_Mono"]'>
              {date}
            </p>
          )}
        </div>
      </div>
    </div>
  </motion.div>
);


export default SectionWrapper(Feedbacks, "");