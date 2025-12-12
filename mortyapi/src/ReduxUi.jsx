import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decre, incre, inputSub1 , inputSub2 , inputSub3 , inputSub4 } from './ReduxSlice';
import { motion, AnimatePresence } from 'framer-motion';

const ReduxUi = () => {
  const data = useSelector(state => state.demo.no);
  const actionCall = useDispatch();

  const [inputVal, setInputVal] = useState("");

  const handleAddInput1 = () => {
    const inputData = parseFloat(inputVal);
    if (inputData != null) {
      actionCall(inputSub1(inputData));
      triggerAnimation((inputData))
      setInputVal("");
    }
  };

  const handleAddInput2 = () => {
    const inputData = parseFloat(inputVal);
    if (inputData != null) {
      actionCall(inputSub2(inputData));
      triggerAnimation((inputData))
      setInputVal("");
    }
  };

  const handleAddInput3 = () => {
    const inputData = parseFloat(inputVal);
    if (inputData != null) {
      actionCall(inputSub3(inputData));
      triggerAnimation((inputData))
      setInputVal("");
    }
  };

  const handleAddInput4 = () => {
    const inputData = parseFloat(inputVal);
    if (inputData != null) {
      actionCall(inputSub4(inputData));
      triggerAnimation((inputData))
      setInputVal("");
    }
  };
  
  // Animations Array
  const [animations, setAnimations] = useState([]);

  // Create a new animation on every button click
  const triggerAnimation = (type) => {
    const id = Date.now() + Math.random(); // unique id
    const newAnim = { id, type };
    setAnimations((prev) => [...prev, newAnim]);

    // Remove after animation completes
    setTimeout(() => {
      setAnimations((prev) => prev.filter(anim => anim.id !== id));
    }, 1500);
  };

  const handleMinus = () => {
    actionCall(decre());
    triggerAnimation("-1");
  };

  const handlePlus = () => {
    actionCall(incre());
    triggerAnimation("+1");
  };

  return (
    <div className="ui-scene">
      {/* Background */}
      <motion.div
        className="animated-bg"
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 15, repeat: Infinity }}
      />

      {/* Character */}
      <div className="animated-character">
        {/* HEAD Display */}
        <motion.div
          className="head-display"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Floating animations */}
          <AnimatePresence>
            {animations.map((anim) => (
              <motion.div
                key={anim.id}
                className={`float-anim ${anim.type === '+1' ? 'plus' : 'minus'}`}
                initial={{ opacity: 0, y: 50, x: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  y: [-13, -150],
                  x: [0, 10, -10, 10, 0 , 10 , 0],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              >
                {anim.type}
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="display-text">{data}</div>
        </motion.div>

        {/* ARMS */}
        <div className="arms-ui">
          <motion.button
            className="hand-button"
            onClick={handleMinus}
            whileHover={{ rotate: -15, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            -1
          </motion.button>

          <motion.button
            className="hand-button"
            onClick={handlePlus}
            whileHover={{ rotate: 15, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            +1
          </motion.button>
        </div>

        {/* CHEST */}
        <motion.div
          className="chest-input"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <input
            type="number"
            className="number-input"
            placeholder="Enter value"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />
          <motion.div className="chest-btn">
            <motion.button
              className="sub-btn"
              onClick={handleAddInput1}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              +++
            </motion.button>
            <motion.button
              className="sub-btn"
              onClick={handleAddInput2}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              -----
            </motion.button>
          </motion.div>
          <motion.div className="chest-btn">
            <motion.button
              className="sub-btn"
              onClick={handleAddInput3}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ****
            </motion.button>
            <motion.button
              className="sub-btn"
              onClick={handleAddInput4}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ////
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default ReduxUi;
