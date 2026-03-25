// THREE SCENE
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.z = 25;

const renderer = new THREE.WebGLRenderer({
  canvas: document.getElementById("bg"),
  alpha: true,
  antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);

// OBJECT
const geo = new THREE.TorusKnotGeometry(8, 2, 100, 16);
const mat = new THREE.MeshBasicMaterial({
  color: 0xaaaaaa,
  wireframe: true
});

const mesh = new THREE.Mesh(geo, mat);
scene.add(mesh);

// ANIMATION LOOP
function animate() {
  requestAnimationFrame(animate);

  mesh.rotation.x += 0.002;
  mesh.rotation.y += 0.003;

  renderer.render(scene, camera);
}

animate();

// GSAP SCROLL
gsap.registerPlugin(ScrollTrigger);

// ROTATION ON SCROLL
gsap.to(mesh.rotation, {
  x: Math.PI * 2,
  y: Math.PI * 2,
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: 1
  }
});

// CAMERA MOVE
gsap.to(camera.position, {
  z: 15,
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    scrub: 1
  }
});

// SECTION FADE
gsap.utils.toArray(".fade").forEach((sec) => {
  gsap.from(sec, {
    opacity: 0,
    y: 100,
    duration: 1,
    scrollTrigger: {
      trigger: sec,
      start: "top 80%"
    }
  });
});

// RESPONSIVE FIX
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
