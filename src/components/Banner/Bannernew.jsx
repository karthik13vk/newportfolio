import React from "react";
import "./Banner.scss";
import banner from "./banner-img.png";
import scrollimg from "./../../../public/scroll.png";
import download from "./download.svg";
import Karthikeyan_resume from "./../../../public/resume/Karthikeyan_V_Full_Stack_Developer.pdf";
import { motion } from "framer-motion";
import { Audio } from "react-loader-spinner";
import { IoMdDownload } from "react-icons/io";
import { FaDownload } from "react-icons/fa";
import { IoCodeSlash } from "react-icons/io5";
import {
  // IoCodeSlash,
  IoLogoReact,
  IoServerOutline,
  IoLaptopOutline,
} from "react-icons/io5";

import { FaDatabase } from "react-icons/fa";
<Audio
  height="80"
  width="80"
  radius="9"
  color="green"
  ariaLabel="three-dots-loading"
  wrapperStyle
  wrapperClass
/>;
const textVariants = {
  initial: {
    x: -500,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.1,
    },
  },
  scrollButton: {
    opacity: 0,
    y: 10,
    transition: {
      duration: 2,
      repeat: Infinity,
    },
  },
};

const sliderVariants = {
  initial: {
    x: 0,
  },
  animate: {
    x: "-220%",
    transition: {
      repeat: Infinity,
      repeatType: "mirror",
      duration: 20,
    },
  },
};

const Bannernew = () => {
  return (
    <div className="banner" id="/">
      <div className="container">
        {/* <motion.div
  className="banner-icon"
  initial={{ opacity: 0, scale: 0, rotate: -90 }}
  animate={{
    opacity: 1,
    scale: 1,
    rotate: 0,
    y: [0, -15, 0],
  }}
  transition={{
    opacity: { duration: 0.8 },
    scale: { duration: 0.8, type: "spring", stiffness: 120 },
    rotate: { duration: 0.8 },
    y: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }}
>
  <IoCodeSlash />
</motion.div> */}
        <motion.div
          className="floating-icon react-icon"
          animate={{
            y: [0, -12, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <IoLogoReact />
        </motion.div>

        <motion.div
          className="floating-icon database-icon"
          animate={{ y: [0, 15, 0] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <IoCodeSlash />
        </motion.div>

        <motion.div
          className="floating-icon server-icon"
          animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <IoServerOutline />
        </motion.div>

        <motion.div
          className="floating-icon laptop-icon"
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <IoLaptopOutline />
        </motion.div>

        <div className="row">
          <div className="col-lg-6">
            <div className="wrapper">
              <motion.div
                className="textContainer"
                variants={textVariants}
                initial="initial"
                animate="animate"
              >
                <motion.h2 variants={textVariants}>
                  <span>Hello, I'm </span> <br /> Karthikeyan
                </motion.h2>
                <motion.h1 variants={textVariants}>
                  Full Stack Developer <br />
                  {/* UI/UX  Designer <br /> */}
                </motion.h1>
                <motion.div variants={textVariants} className="buttons">
                  <a
                    className="banner-main-btn"
                    variants={textVariants}
                    href={Karthikeyan_resume}
                    download="Karthikeyan_resume"
                  >
                    Resume &nbsp;
                    <FaDownload />{" "}
                  </a>
                  {/* <a variants={textVariants} href='karthik_updated_file_new.pdf' download>See  the Works</a> */}
                  <a
                    variants={textVariants}
                    href="#contact"
                    className="banner-main-btn"
                  >
                    Contact Us
                  </a>
                </motion.div>
                <motion.img
                  variants={textVariants}
                  animate="scrollButton"
                  src={scrollimg}
                  alt=""
                />
              </motion.div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="imgcontainer">
              <img src={banner} alt="img" />
            </div>
          </div>
        </div>
      </div>

      <motion.div
        variants={sliderVariants}
        className="slidingTextContainer"
        initial="initial"
        animate="animate"
      >
        Web Developer, Web Designer, Frontend Developer, UI Developer
      </motion.div>
    </div>
  );
};

export default Bannernew;
