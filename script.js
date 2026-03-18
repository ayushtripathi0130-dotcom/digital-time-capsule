// Register the GSAP plugin
gsap.registerPlugin(ScrollTrigger);

const portalButton = document.getElementById("portal-button");
const entrance = document.getElementById("entrance");
const tunnelContainer = document.getElementById("tunnel-container");
const scrollSpace = document.querySelector(".scroll-space");

// Phase 2: The Transition (When you click the portal)
portalButton.addEventListener("click", () => {
  
  // 1. Animate the portal zooming past the camera
  gsap.to(entrance, {
    scale: 15,
    opacity: 0,
    duration: 1.5,
    ease: "power2.inOut",
    onComplete: () => {
      entrance.style.display = "none"; // Remove from screen
      
      // 2. Reveal the tunnel and enable scrolling
      tunnelContainer.style.visibility = "visible";
      scrollSpace.style.display = "block";
      document.body.style.overflow = "auto";
      
      // Fade in the tunnel softly
      gsap.to(tunnelContainer, { opacity: 1, duration: 1 });
      
      // Initialize the 3D scroll animation
      init3DScroll();
    }
  });
});

// Phase 3: The 3D Scroll Logic
function init3DScroll() {
  // As the user scrolls down the page, move the entire tunnel FORWARD on the Z-axis
  // This makes the cards fly past the screen
  gsap.to(".tunnel", {
    translateZ: 10000, // Move it 10,000 pixels closer to the camera
    ease: "none",
    scrollTrigger: {
      trigger: ".scroll-space",
      start: "top top",
      end: "bottom bottom",
      scrub: 1 // Ties the animation smoothly to the scrollbar
    }
  });
}