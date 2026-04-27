import React, { useMemo, useRef, useEffect } from 'react';
import Globe from 'react-globe.gl';
import { motion } from 'motion/react';

export const AstralGlobe: React.FC = React.memo(() => {
  const globeRef = useRef<any>(null);

  useEffect(() => {
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = true;
      globeRef.current.controls().autoRotateSpeed = 0.5;
      globeRef.current.controls().enableZoom = false;
    }
  }, []);

  const data = useMemo(() => {
    return Array.from({ length: 40 }, () => ({
      lat: (Math.random() - 0.5) * 180,
      lng: (Math.random() - 0.5) * 360,
      size: Math.random() * 0.1 + 0.1,
      color: ['#D4AF37', '#FFD700', '#F0E68C'][Math.floor(Math.random() * 3)]
    }));
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
      animate={{ opacity: 0.35, scale: 1, rotate: 0 }}
      transition={{ duration: 4, ease: "easeOut" }}
      className="fixed inset-0 z-[-1] flex items-center justify-center pointer-events-none"
    >
      <Globe
        ref={globeRef}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        pointsData={data}
        pointAltitude="size"
        pointColor="color"
        pointRadius={1.2}
        showAtmosphere={true}
        atmosphereColor="#FFF7D1"
        atmosphereAltitude={0.35}
        ringColor={() => '#D4AF37'}
      />
    </motion.div>
  );
});
