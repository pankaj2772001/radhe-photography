import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const WebGLBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const canvas2d = document.createElement('canvas');
    canvas2d.width = 32; canvas2d.height = 32;
    const ctx = canvas2d.getContext('2d');
    ctx.beginPath();
    ctx.arc(16, 16, 14, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    const texture = new THREE.CanvasTexture(canvas2d);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1500;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i*3] = (Math.random() - 0.5) * 20;
        posArray[i*3+1] = (Math.random() - 0.5) * 20;
        posArray[i*3+2] = (Math.random() - 0.5) * 15;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.04,
        color: '#BFA980',
        transparent: true,
        opacity: 0.6,
        map: texture,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    camera.position.z = 5;

    const clock = new THREE.Clock();
    
    let scrollY = 0;
    const updateScroll = (e) => {
        scrollY = e.animatedScroll || window.scrollY;
    };
    
    // Slight delay to ensure Lenis is ready
    setTimeout(() => {
      if (window.lenis) {
          window.lenis.on('scroll', updateScroll);
      } else {
          window.addEventListener('scroll', () => { scrollY = window.scrollY; });
      }
    }, 100);

    let animationId;
    function animateWebgl() {
        const elapsedTime = clock.getElapsedTime();
        particlesMesh.rotation.y = elapsedTime * 0.03;
        particlesMesh.rotation.x = elapsedTime * 0.01;
        particlesMesh.position.y = scrollY * 0.001; // Parallax
        
        renderer.render(scene, camera);
        animationId = requestAnimationFrame(animateWebgl);
    }
    animateWebgl();

    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', handleResize);
        if (window.lenis) window.lenis.off('scroll', updateScroll);
        scene.remove(particlesMesh);
        particlesGeometry.dispose();
        particlesMaterial.dispose();
        texture.dispose();
        renderer.dispose();
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
        backgroundColor: 'var(--black)'
      }} 
    />
  );
};

export default WebGLBackground;
