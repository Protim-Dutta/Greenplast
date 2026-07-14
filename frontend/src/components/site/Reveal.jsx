import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export const Reveal = ({ children, className = "", delay = 0, y = 28, testid }) => (
  <motion.div
    className={className}
    data-testid={testid}
    variants={fadeUp}
    custom={delay}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-80px" }}
  >
    {children}
  </motion.div>
);

export default Reveal;
