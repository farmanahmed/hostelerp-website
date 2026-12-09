
document.addEventListener("DOMContentLoaded",()=>{
 const header=document.querySelector(".site-header");
 const toggle=document.querySelector(".menu-toggle");
 const links=document.querySelector(".nav-links");
 const setHeader=()=>{if(header)header.classList.toggle("is-scrolled",window.scrollY>8)};
 setHeader();window.addEventListener("scroll",setHeader,{passive:true});

 if(toggle&&links) toggle.addEventListener("click",()=>{
   const open=links.classList.toggle("open");
   toggle.setAttribute("aria-expanded",String(open));
   toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
   toggle.textContent=open?"×":"☰";
 });

 const megaItems=[...document.querySelectorAll(".nav-item.has-mega")];
 const closeItem=item=>{
   item.classList.remove("mega-open");
   const b=item.querySelector(".nav-trigger");
   if(b)b.setAttribute("aria-expanded","false");
 };
 megaItems.forEach(item=>{
   const button=item.querySelector(".nav-trigger");
   if(!button)return;
   button.addEventListener("click",()=>{
     const opening=!item.classList.contains("mega-open");
     megaItems.forEach(other=>{if(other!==item)closeItem(other)});
     item.classList.toggle("mega-open",opening);
     button.setAttribute("aria-expanded",String(opening));
   });
 });
 document.addEventListener("click",e=>{
   if(!e.target.closest(".nav-item.has-mega"))megaItems.forEach(closeItem);
 });
 document.addEventListener("keydown",e=>{
   if(e.key==="Escape"){
     megaItems.forEach(closeItem);
     if(links&&links.classList.contains("open")){
       links.classList.remove("open");
       if(toggle){toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");toggle.textContent="☰";toggle.focus();}
     }
   }
 });
 if(links)links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
   if(window.matchMedia("(max-width: 760px)").matches){
     links.classList.remove("open");
     if(toggle){toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");toggle.textContent="☰";}
   }
 }));
 document.querySelectorAll("form[data-demo]").forEach(form=>form.addEventListener("submit",e=>{
   e.preventDefault();const note=form.querySelector(".form-note");if(note)note.style.display="block";
 }));
});
