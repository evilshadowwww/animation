function animateProjects(){
  gsap.utils.toArray(".project-link").forEach((e=>{
    let r = e.querySelector(".project-image-wrapper"),
        o = e.querySelector(".project-image");
    gsap.timeline({
      defaults: {ease:"power3.out"},
      scrollTrigger: {trigger:e, once:true, start:"top bottom"},
      onComplete: ()=>{ gsap.set([e,o,r], {clearProps:"all"}) }
    })
    .from(e, {duration:1, autoAlpha:0})
    .from(o, {yPercent:-20, duration:2}, 0)
    .from(r, {yPercent:20, duration:2}, 0);
  }))
}

function projectHeadAnim(){
  gsap.timeline({
    defaults: {ease:"power3.out"},
    scrollTrigger: {trigger:".projects-heading_wrapper", once:true, start:"top bottom"}
  })
  .from(".projects-heading", {yPercent:100, duration:.75})
  .from(".projects-heading_line", {width:0, duration:2, ease:"power3.inOut"}, .5)
  .from(".projects-heading_wrapper .line-wrapper", {x:"-1.8em", duration:1}, "<25%")
  .from(".heading-bullet", {scale:0}, "<25%");
}

function homeLoader(){
  let e = $(".header-inner").children(),
      r = new SplitText($(".split-words"), {type:"words"}),
      o = new SplitText($(".hero-intro-text"), {type:"lines"}),
      t = gsap.timeline({
        defaults: {ease:"power3.out"},
        onComplete: function(){
          r.revert();
          o.revert();
        }
      });

  $(".hero-intro-text div").wrap('<div class="hero-intro_line">');

  t.set("body", {autoAlpha:1})
   .set(".projects-grid, .projects-heading_wrapper", {autoAlpha:0})

   // Header
   .from(".header-inner", {duration:0.8, y: -30, autoAlpha: 0}, 0)

   // Hero текст и амперсанд
   .from(r.words, {duration:1.2, yPercent:100, stagger:0.2, delay:0.2}, 0.1)
   .from(".herow .amp", {duration:1.2, yPercent:100}, 0.6)

   // Элементы внутри header-inner
   .from(e, {duration:1, stagger:0.075, autoAlpha:0}, 1)

   // Круги в герое
   .from(".hero-circle circle", {duration:1.8, drawSVG:0}, 0.9)
   .fromTo(".hero-circle", {rotation:-180}, {duration:1.8, rotation:-90}, 1)

   // Строки hero intro текста
   .from(o.lines, {duration:0.75, yPercent:100, autoAlpha:0, stagger:0.075}, 1.2)

   // Бегущая строка
   .from(".stroke", {duration:1, y:20, autoAlpha:0}, 1.6)

   // Социальные ссылки
   .from(".section-socials", {duration:1, y:20, autoAlpha:0}, 1.8)

   // CTA секция
   .from(".section-cta", {duration:1, y:20, autoAlpha:0}, 2)

   // Картинки — выезд с разных сторон
   .from(".left-img", {
     duration: 1,
     x: -100,
     autoAlpha: 0,
     ease: "power3.out"
   }, 2.3)
   .from(".center-img", {
     duration: 1,
     y: 100,
     autoAlpha: 0,
     ease: "power3.out"
   }, 2.4)
   .from(".right-img", {
     duration: 1,
     x: 100,
     autoAlpha: 0,
     ease: "power3.out"
   }, 2.5)

   // Очистка стилей и запуск анимаций проектов и заголовков
   .set(".projects-heading_wrapper", {clearProps:"all"}, 2.6)
   .add(projectHeadAnim, 2.6)
   .set(".projects-grid", {clearProps:"all"}, 2.8)
   .add(animateProjects, 2.8);
}

/* Set Footer Copyright Year */
function setCopyrightYear(){
  $(".copyright-year").text((new Date).getFullYear());
}

history.scrollRestoration ? history.scrollRestoration = "manual" : window.onbeforeunload = function(){ window.scrollTo(0,0) };
homeLoader();
setCopyrightYear();
$(window).bind("pageshow", function(e){
  if(e.originalEvent.persisted) window.location.reload();
});
