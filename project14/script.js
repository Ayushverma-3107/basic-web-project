// GSAP Animations
gsap.from("#title", {
    duration: 1.5,
    y: -50,
    opacity: 0,
    ease: "power4.out"
  });
  
  gsap.from("#subtitle", {
    duration: 1.5,
    y: 50,
    opacity: 0,
    delay: 0.5,
    ease: "power4.out"
  });
  
  gsap.from("#btn", {
    duration: 1,
    scale: 0.5,
    opacity: 0,
    delay: 1,
    ease: "back.out(1.7)"
  });
  
  // THREE.JS Background
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById("bgCanvas"),
    alpha: true,
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  
  const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
  const material = new THREE.MeshStandardMaterial({
    color: 0x3490dc,
    wireframe: true,
  });
  const torusKnot = new THREE.Mesh(geometry, material);
  scene.add(torusKnot);
  
  const light = new THREE.PointLight(0xffffff, 1);
  light.position.set(20, 20, 20);
  scene.add(light);
  
  camera.position.z = 50;
  
  function animate() {
    requestAnimationFrame(animate);
    torusKnot.rotation.x += 0.01;
    torusKnot.rotation.y += 0.005;
    renderer.render(scene, camera);
  }
  animate();
  
  // Handle Resize
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
  
