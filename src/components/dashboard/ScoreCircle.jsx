import { motion } from "framer-motion";
import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

export default function ScoreCircle({
  value,
  color,
  label,
}) {
  return (
    <motion.div
      initial={{
        scale: 0.7,
        opacity: 0,
      }}
      animate={{
        scale: 1,
        opacity: 1,
      }}
      transition={{
        duration: 0.7,
      }}
      className="flex flex-col items-center"
    >
      <motion.div
        whileHover={{
          scale: 1.05,
        }}
        className="w-44 h-44"
      >
        <CircularProgressbar
          value={value}
          text={`${value}`}
          styles={buildStyles({
            pathColor: color,
            trailColor: "#1e293b",
            textColor: "#fff",
            textSize: "18px",
          })}
        />
      </motion.div>

      <p className="mt-6 text-xl font-semibold">
        {label}
      </p>
    </motion.div>
  );
}