
let crsr = document.querySelector("#cursor");
let crsrBlur = document.querySelector("#cursorBlur");

document.addEventListener("mousemove", function(dets) {
    // Move the main cursor element directly to the mouse position
  

    gsap.to(crsr, {
        duration: 0.5, // Duration of the animation for smooth following
        x: dets.x, // Adjust offset to keep it centered around the cursor
        y: dets.y ,
        ease: "power2.out" // Smooth easing for the animation
    });

    // Use GSAP to animate #cursorBlur with a slight delay to create a trailing effect
    gsap.to(crsrBlur, {
        duration: 5, // Duration of the animation for smooth following
        x: dets.x - 120, // Adjust offset to keep it centered around the cursor
        y: dets.y - 120,
        ease: "power2.out" // Smooth easing for the animation
    });
});






gsap.to("#nav",{
    backgroundColor:"#000",
    // duration:1,
    height:"110px",
    duration:0.25,
    scrollTrigger:{
    marker:true,
    trigger:"#nav",
    scroller:"body",
    scrub:1,
    start:"top -10%",
    end:"top -11%",

  
}
    

})



gsap.to("#main",{
    backgroundColor:"#000",
    scrollTrigger:{
        trigger:"#main",
        scroller:"body",
        scrub:1,
        start:"top -25%",
        end:"top -70%",
       
    }
})