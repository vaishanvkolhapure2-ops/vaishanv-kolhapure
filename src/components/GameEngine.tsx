import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface GameEngineProps {
  onGameOver: () => void;
}

export function GameEngine({ onGameOver }: GameEngineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(null);
  
  // Expose shoot function
  useEffect(() => {
    (window as any).shoot = () => {
      console.log("BOOM!");
      // Add visual feedback or logic here
    };
  }, []);

  // Input State
  const inputs = useRef({
    forward: 0,
    backward: 0,
    left: 0,
    right: 0,
    jump: false,
    mouseX: 0,
    mouseY: 0,
    touchX: 0,
    touchY: 0,
    isMobile: false
  });

  // Camera State
  const cameraState = useRef({
    phi: Math.PI / 2,
    theta: 0,
    distance: 5,
    target: new THREE.Vector3(0, 1.5, 0)
  });

  useEffect(() => {
    if (!containerRef.current) return;

    // Detect Mobile
    inputs.current.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.Fog(0x87ceeb, 20, 100);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1);
    sunLight.position.set(50, 100, 50);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.left = -50;
    sunLight.shadow.camera.right = 50;
    sunLight.shadow.camera.top = 50;
    sunLight.shadow.camera.bottom = -50;
    scene.add(sunLight);

    // --- Environment ---
    const grid = new THREE.GridHelper(200, 50, 0x000000, 0x000000);
    grid.material.opacity = 0.1;
    grid.material.transparent = true;
    scene.add(grid);

    const groundGeometry = new THREE.PlaneGeometry(200, 200);
    const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x2d3436 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // --- Player ---
    const playerGroup = new THREE.Group();
    const bodyGeometry = new THREE.CapsuleGeometry(0.4, 1, 4, 8);
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xff6a00 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.9;
    body.castShadow = true;
    playerGroup.add(body);

    // Gun
    const gunGroup = new THREE.Group();
    const gunBody = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.6), new THREE.MeshStandardMaterial({ color: 0x1a1a1a }));
    gunBody.position.set(0.3, 1.2, 0.3);
    gunGroup.add(gunBody);
    playerGroup.add(gunGroup);

    scene.add(playerGroup);

    // --- Enemies ---
    const enemies: THREE.Mesh[] = [];
    const enemyGeometry = new THREE.BoxGeometry(1, 2, 1);
    const enemyMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 });

    for (let i = 0; i < 15; i++) {
      const enemy = new THREE.Mesh(enemyGeometry, enemyMaterial);
      enemy.position.set(
        Math.random() * 100 - 50,
        1,
        Math.random() * 100 - 50
      );
      enemy.castShadow = true;
      scene.add(enemy);
      enemies.push(enemy);
    }

    // --- Input Listeners ---
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'KeyW') inputs.current.forward = 1;
      if (e.code === 'KeyS') inputs.current.backward = 1;
      if (e.code === 'KeyA') inputs.current.left = 1;
      if (e.code === 'KeyD') inputs.current.right = 1;
      if (e.code === 'Space') inputs.current.jump = true;
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'KeyW') inputs.current.forward = 0;
      if (e.code === 'KeyS') inputs.current.backward = 0;
      if (e.code === 'KeyA') inputs.current.left = 0;
      if (e.code === 'KeyD') inputs.current.right = 0;
      if (e.code === 'Space') inputs.current.jump = false;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement === renderer.domElement) {
        cameraState.current.theta -= e.movementX * 0.002;
        cameraState.current.phi -= e.movementY * 0.002;
        cameraState.current.phi = Math.max(0.1, Math.min(Math.PI - 0.1, cameraState.current.phi));
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      // Right side of screen for rotation
      if (touch.clientX > window.innerWidth / 2) {
        if (inputs.current.touchX !== 0) {
          const dx = touch.clientX - inputs.current.touchX;
          const dy = touch.clientY - inputs.current.touchY;
          cameraState.current.theta -= dx * 0.005;
          cameraState.current.phi -= dy * 0.005;
          cameraState.current.phi = Math.max(0.1, Math.min(Math.PI - 0.1, cameraState.current.phi));
        }
        inputs.current.touchX = touch.clientX;
        inputs.current.touchY = touch.clientY;
      } else {
        // Left side for movement (Joystick)
        const centerX = window.innerWidth / 4;
        const centerY = window.innerHeight * 0.75;
        const dx = touch.clientX - centerX;
        const dy = touch.clientY - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 50;
        
        if (dist > 10) {
          inputs.current.forward = Math.max(0, -dy / maxDist);
          inputs.current.backward = Math.max(0, dy / maxDist);
          inputs.current.left = Math.max(0, -dx / maxDist);
          inputs.current.right = Math.max(0, dx / maxDist);
        }
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length === 0) {
        inputs.current.touchX = 0;
        inputs.current.touchY = 0;
        inputs.current.forward = 0;
        inputs.current.backward = 0;
        inputs.current.left = 0;
        inputs.current.right = 0;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove);
    window.addEventListener('touchend', onTouchEnd);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // --- Game Loop ---
    const clock = new THREE.Clock();
    const velocity = new THREE.Vector3();

    const animate = () => {
      const delta = clock.getDelta();

      // Rotation Logic
      const theta = cameraState.current.theta;
      const phi = cameraState.current.phi;

      // Update Camera Position (Spherical to Cartesian)
      const x = cameraState.current.distance * Math.sin(phi) * Math.cos(theta);
      const y = cameraState.current.distance * Math.cos(phi);
      const z = cameraState.current.distance * Math.sin(phi) * Math.sin(theta);

      camera.position.set(
        playerGroup.position.x + x,
        playerGroup.position.y + y + 1.5,
        playerGroup.position.z + z
      );
      camera.lookAt(playerGroup.position.x, playerGroup.position.y + 1.5, playerGroup.position.z);

      // Movement Logic
      const moveX = inputs.current.right - inputs.current.left;
      const moveZ = inputs.current.forward - inputs.current.backward;

      if (moveX !== 0 || moveZ !== 0) {
        // Rotate player to face away from camera
        playerGroup.rotation.y = theta + Math.PI / 2;

        const direction = new THREE.Vector3(moveX, 0, -moveZ).normalize();
        direction.applyQuaternion(playerGroup.quaternion);
        velocity.copy(direction).multiplyScalar(0.15);
        playerGroup.position.add(velocity);
      }

      // Enemy AI
      enemies.forEach(enemy => {
        const direction = new THREE.Vector3().subVectors(playerGroup.position, enemy.position).normalize();
        enemy.position.add(direction.multiplyScalar(0.02));
        enemy.lookAt(playerGroup.position);
      });

      renderer.render(scene, camera);
      requestRef.current = requestAnimationFrame(animate);
    };

    animate();

    // --- Cleanup ---
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', handleResize);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="h-full w-full cursor-crosshair"
      onClick={(e) => {
        if (!inputs.current.isMobile) {
          (e.target as HTMLElement).requestPointerLock();
        }
      }}
    />
  );
}
