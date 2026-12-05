// 'use client';

// import { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';

// interface Particle {
//   id: number;
//   x: number;
//   y: number;
// }

// export function CustomCursor() {
//   const [particles, setParticles] = useState<Particle[]>([]);

//   useEffect(() => {
//     let id = 0;

//     const handleMouseMove = (e: MouseEvent) => {
//       const newParticle = {
//         id: id++,
//         x: e.clientX,
//         y: e.clientY,
//       };

//       setParticles((prev) => [...prev.slice(-15), newParticle]);
//     };

//     window.addEventListener('mousemove', handleMouseMove);

//     return () => {
//       window.removeEventListener('mousemove', handleMouseMove);
//     };
//   }, []);

//   return (
//     <div className="fixed inset-0 pointer-events-none z-[9999]">
//       {particles.map((particle) => (
//         <motion.div
//           key={particle.id}
//           className="
//             absolute
//             w-1
//             h-1
//             rounded-full
//             bg-white
//             shadow-[0_0_8px_rgba(255,255,255,0.9)]
//           "
//           initial={{
//             x: particle.x,
//             y: particle.y,
//             opacity: 0.8,
//             scale: 1,
//           }}
//           animate={{
//             x: particle.x + (Math.random() - 0.5) * 20,
//             y: particle.y + 15 + Math.random() * 20,
//             opacity: 0,
//             scale: 0,
//           }}
//           transition={{
//             duration: 0.7,
//             ease: 'easeOut',
//           }}
//         />
//       ))}
//     </div>
//   );
// }