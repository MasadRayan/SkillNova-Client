import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaLightbulb } from 'react-icons/fa';
import image1 from '../../assets/content-img-1.png'
import image2 from '../../assets/content-img-2.png'
import image3 from '../../assets/content-img-3.png'

const HowWeStartJourney = () => {
  return (
    <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-12">
      {/* LEFT IMAGES */}
      <div className="flex gap-4 flex-1 justify-center items-center ">
        <motion.div
          className="overflow-hidden h-11/12 pt-15"
          initial={{ y: 0 }}
          animate={{ y: [0, -20, 0, 20, 0] }} // goes up, center, down, center
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut"
          }}
        >
          <img
            src={image1}
            alt="Students working"
            className="w-[350px] h-[480px] object-cover rounded-tl-3xl rounded-br-3xl"
          />
        </motion.div>

        <div className="flex flex-col gap-4">
          <motion.div
            className="overflow-hidden rounded-tr-3xl rounded-bl-3xl"
            animate={{ y: ["0px", "-20px", "0px", "20px", "0px"] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
          >
            <img src={image2} alt="Group study" className="w-[350px] h-[294px] object-cover" />
          </motion.div>

          <motion.div
            className="overflow-hidden rounded-tl-3xl rounded-br-3xl"
            animate={{ y: ["0px", "20px", "0px", "-20px", "0px"] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
          >
            <img src={image3} alt="Workshop" className="w-[350px] h-[294px] object-cover" />
          </motion.div>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="w-full flex-1 md:w-1/2 space-y-6">
        <button className="btn btn-outline btn-sm rounded-full text-[#07A698] border-[#07A698] hover:bg-[#07A698] hover:text-white transition">
          How We Start Journey
        </button>

        <h2 className="text-3xl md:text-4xl font-bold">
          We Care About Your Life For Better Future
        </h2>
        <p className="">
          At SkillNova, we genuinely care about your growth and success.
          Our mission is to empower you with the skills, confidence, and guidance needed to shape a brighter future.
        </p>

        <div className="space-y-4">
          {/* Card 1 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-4 p-6 rounded-xl shadow hover:shadow-md transition "
          >
            <div className="text-[#07A698] text-3xl">
              <FaAward size={35} />
            </div>
            <div>
              <h4 className="font-bold text-lg">Master Certified Trainer</h4>
              <p className="text-sm">
                Empower your learning with guidance from industry-leading experts.
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-4 p-6 rounded-xl shadow hover:shadow-md transition  group"
          >
            <div className="text-[#07A698] text-3xl group-hover:text-[#055e53] transition">
              <FaLightbulb size={35} />
            </div>
            <div>
              <h4 className="font-bold text-lg">Coach Certification Program</h4>
              <p className=" text-sm">
                Unlock your potential to inspire and lead.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HowWeStartJourney;
