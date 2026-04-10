// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  } else {
    console.warn('Lucide icons library not loaded');
  }

  // Interactive elements (Navigation, Actions, etc.)
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      // Remove active class from all links
      navLinks.forEach(l => l.classList.remove('active'));
      // Add active class to clicked link
      link.classList.add('active');
    });
  });

  // Example functionality for New Room buttons
  const newRoomButtons = document.querySelectorAll('.btn-primary, .new-room-card');
  newRoomButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      console.log('New room scan initiated...');
      // Implement your camera/upload logic here
    });
  });
});
