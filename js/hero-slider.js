
const videos = document.querySelectorAll('.bg-video');
let current = 0;
const DURATION_MS = 10000; 
const CLIP_ANIM_SECONDS = 1.4; 


videos.forEach((video, index) => {
  try { video.pause(); } catch (e) {}
  video.currentTime = 0;
  video.preload = "auto";

  
  video.style.clipPath = 'none';
  video.classList.remove('next');

  if (index === 0) {
    video.classList.add('active');
    video.play().catch(() => {});
  } else {
    video.classList.remove('active');
  }
});


function switchVideo(nextIndex) {
  if (nextIndex === current) return;

  const currentVideo = videos[current];
  const nextVideo = videos[nextIndex];

  
  nextVideo.currentTime = 0;
  nextVideo.classList.add('next');
  nextVideo.style.clipPath = 'polygon(0 0, 0 0, 0 100%, 0 100%)';
  nextVideo.play().catch(() => {});

  
  gsap.fromTo(
    nextVideo,
    { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
    {
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      duration: CLIP_ANIM_SECONDS,
      ease: 'power2.inOut',
      onComplete: () => {
        
        try { currentVideo.pause(); } catch (e) {}
        currentVideo.classList.remove('active');
        currentVideo.style.clipPath = 'none';

        nextVideo.classList.remove('next');
        nextVideo.classList.add('active');
        nextVideo.style.clipPath = 'none';

        current = nextIndex;
      }
    }
  );
}

let loopTimer = setInterval(() => {
  const next = (current + 1) % videos.length;
  switchVideo(next);
}, DURATION_MS);

