import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Slide1 from './components/slides/Slide1';
import Slide2 from './components/slides/Slide2';
import Slide3 from './components/slides/Slide3';
import Slide4 from './components/slides/Slide4';
import Slide4b from './components/slides/Slide4b';
import Slide4c from './components/slides/Slide4c';
import Slide4d from './components/slides/Slide4d';
import Slide4e from './components/slides/Slide4e';
import Slide4f from './components/slides/Slide4f';
import Slide4g from './components/slides/Slide4g';
import Slide4h from './components/slides/Slide4h';
import Slide4i from './components/slides/Slide4i';
import Slide5 from './components/slides/Slide5';
import Slide8 from './components/slides/Slide8';
import Slide29 from './components/slides/Slide29';
import Slide30 from './components/slides/Slide30';
import { slideVariants, springConfig } from './animations';

const slides = [
  Slide1, Slide2, Slide3, Slide4, Slide4b, Slide4c, Slide4d, Slide4e, Slide4g,  Slide4i, Slide5, Slide8,
  Slide29, Slide4f, Slide4h, Slide30
];

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const lastWheelTimeRef = useRef(0);

  const paginate = useCallback((newDirection) => {
    setDirection(newDirection);
    setCurrentPage((prev) => {
      const newPage = prev + newDirection;
      return Math.max(0, Math.min(newPage, slides.length - 1));
    });
  }, []);

  const goToPage = useCallback((pageIndex) => {
    setDirection(pageIndex > currentPage ? 1 : -1);
    setCurrentPage(pageIndex);
  }, [currentPage]);

  // 键盘导航
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        if (currentPage < slides.length - 1) {
          paginate(1);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentPage > 0) {
          paginate(-1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, paginate]);

  // 触控导航
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentPage < slides.length - 1) {
      paginate(1);
    } else if (isRightSwipe && currentPage > 0) {
      paginate(-1);
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const handleWheel = useCallback((e) => {
    const threshold = 30;
    const cooldownMs = 550;
    const now = Date.now();

    if (Math.abs(e.deltaY) < threshold) {
      return;
    }

    if (now - lastWheelTimeRef.current < cooldownMs) {
      e.preventDefault();
      return;
    }

    if (e.deltaY > 0 && currentPage < slides.length - 1) {
      e.preventDefault();
      lastWheelTimeRef.current = now;
      paginate(1);
    } else if (e.deltaY < 0 && currentPage > 0) {
      e.preventDefault();
      lastWheelTimeRef.current = now;
      paginate(-1);
    }
  }, [currentPage, paginate]);

  useEffect(() => {
    const container = document.querySelector('.slides-container');
    if (container) {
      container.addEventListener('touchstart', handleTouchStart);
      container.addEventListener('touchmove', handleTouchMove);
      container.addEventListener('touchend', handleTouchEnd);
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => {
        container.removeEventListener('touchstart', handleTouchStart);
        container.removeEventListener('touchmove', handleTouchMove);
        container.removeEventListener('touchend', handleTouchEnd);
        container.removeEventListener('wheel', handleWheel);
      };
    }
  }, [currentPage, paginate, handleWheel]);

  const CurrentSlide = slides[currentPage];
  const progress = ((currentPage + 1) / slides.length) * 100;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[var(--bg-100)]">
      {/* 网格背景 */}
      <div className="grid-bg" />

      {/* 进度条 */}
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      {/* 页码 */}
      <div className="page-number">
        {String(currentPage + 1).padStart(2, '0')} / {slides.length}
      </div>

      {/* 幻灯片容器 */}
      <div
        className="slides-container absolute inset-0"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentPage}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={springConfig}
            className="absolute inset-0"
          >
            <CurrentSlide />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 底部控制栏 */}
      <div className="control-bar">
        <button
          className="control-btn"
          onClick={() => paginate(-1)}
          disabled={currentPage === 0}
          aria-label="上一页"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="dots-container">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentPage ? 'active' : ''}`}
              onClick={() => goToPage(index)}
              aria-label={`第 ${index + 1} 页`}
            />
          ))}
        </div>

        <button
          className="control-btn"
          onClick={() => paginate(1)}
          disabled={currentPage === slides.length - 1}
          aria-label="下一页"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}

export default App;