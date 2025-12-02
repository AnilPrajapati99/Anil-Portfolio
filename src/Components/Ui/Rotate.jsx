import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from "framer-motion";

const Rotate = ({whatIDo}) => {
const [num, setNum] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setNum((state) => {
        if (state >= whatIDo.length - 1) return 0;
        return state + 1;
      });
    }, 2000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="rotate" style={{position:"relative"}}>
                                  <AnimatePresence>
                                    <motion.p
                                      key={whatIDo[num].id}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ ease: "easeInOut" }}
          style={{ position: "absolute" }}
                                    >
                                   {whatIDo[num].text}
                                </motion.p>
                              </AnimatePresence>
        </div>
  )
}

export default Rotate
