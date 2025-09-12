

document.addEventListener('DOMContentLoaded', () => {
  // Register the ScrollTrigger plugin with GSAP
  gsap.registerPlugin(ScrollTrigger);
  let $gallerySettings = document.querySelector('.scroll-wrapper');
  if ($gallerySettings.length === 0) return;
  let controls = JSON.parse($gallerySettings.getAttribute("data-settings"));
  let enableScrollTrigger = typeof (controls.scroll_trigger) != "undefined" ? controls.scroll_trigger === 'yes' ? true : false : false;
  let showProgressbar = typeof (controls.progress_bar) != "undefined" ? controls.progress_bar === 'yes' ? true : false : false;

  let scrollTrigger = document.querySelector(".scroll-section");
  
if(enableScrollTrigger){
    let scrollableRow1 = document.querySelector(".scroll__wrapper.row1");
  let totalScroll = scrollableRow1.scrollWidth - scrollableRow1.offsetWidth;
  let scrollableRow2 = document.querySelector(".scroll__wrapper.row2");
  let totalScrollRow2 = scrollableRow2.scrollWidth - scrollableRow2.offsetWidth;
  gsap.set(scrollableRow2, { x: -totalScrollRow2 });
  const tl = gsap.timeline({
    ease: 'power1.inOut',
    repeatRefresh: true,
    scrollTrigger: {
      trigger: scrollTrigger,
      start: "top top",
      scrub: true,
      pin: true,
      invalidateOnRefresh: true,
    }
  });
  tl.to(scrollableRow1, {
    x: -totalScroll
  })
    .to(scrollableRow2, {
      x: 0
    }, 0);
if(showProgressbar){
    let progressContainer = document.querySelector('.progress-container');
  let url = progressContainer.getAttribute('data-url');
  let progressCompleteText = progressContainer.getAttribute('data-text');
  let progressCircle = document.querySelector('.progress-circle');
  let progressText = document.querySelector('.progress-text');
  let circumference = progressCircle.getTotalLength();
  progressCircle.style.strokeDasharray = circumference;
  progressCircle.style.strokeDashoffset = circumference;
  gsap.set(progressCircle, {
    strokeDasharray: circumference,
    strokeDashoffset: circumference,
  });
  gsap.to(progressContainer, {
    opacity: 1,
    duration: 0.3,
    ease: 'power1.inOut',
    scrollTrigger: {
      trigger: scrollTrigger,
      start: "top top",
      invalidateOnRefresh: true,
    }
  })


  gsap.to(progressCircle, {
    strokeDashoffset: 0,
    ease: "none",
    scrollTrigger: {
      trigger: scrollTrigger,
      start: "top top",
      end: "bottom top",
      scrub: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        // Get the current progress of the ScrollTrigger
        const progress = Math.round(self.progress * 100);

        // Update the progress text
        progressText.textContent = `${progress}%`;

        // Change text when progress is complete
        if (progress >= 99) {
         if (url != '') {
            progressText.innerHTML = `<a href="${url}">${progressCompleteText}</a>`;
          } else {
            progressText.innerHTML = `${progressCompleteText}`;
          }
        }
      }
    }
  });
}
}
  let resizeTimer;
  // Rebuild on resize so dimensions recalc
  window.addEventListener('resize', () => {
    resizeTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
  });
});