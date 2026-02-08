document.getElementById("yes").addEventListener("click", () => {
	 document.getElementById("answer").innerHTML = `<p> ❤️ Yaaay, super happy that you said YES! Eventhough we can´t see each other on Valentines day I want you to know that I always think about you and hope we can have an online date on sunday?<p>
<p> I Love you. <p>

<div class="gallery">
 <div class="card">
 <div class="card-inner">
	 <div class="card-front"><img src="WhatsApp Image 2026-02-08 at 22.22.18.jpeg" alt=""></div>
	 <div class="card-back"><p>Remote Cooking 🍝🌸</p></div>
 </div> 
</div>

 <div class="card">
 <div class="card-inner"> 
<div class="card-front"><img src="WhatsApp Image 2026-02-08 at 22.22.19.jpeg" alt=""></div>
 <div class="card-back"><p>Virtual Movie Night 🎬</p></div> </div> </div>

 <div class="card"> <div class="card-inner"> <div class="card-front"><img src="WhatsApp Image 2026-02-08 at 22.22.19 (1).jpeg" alt=""></div> <div class="card-back"><p>Virtual City Museum Tour 🖼️✨</p></div> </div> </div> 

<div class="card"> <div class="card-inner"> <div class="card-front"><img src="WhatsApp Image 2026-02-08 at 22.22.19 (2).jpeg" alt="" class="top-crop"></div> <div class="card-back"><p>creative Workshop 🤍✨</p></div> </div> </div> 

<div class="card"> <div class="card-inner"> <div class="card-front"><img src="WhatsApp Image 2026-02-08 at 22.22.19 (3).jpeg" alt="" class="top-crop"></div> <div class="card-back"><p>Drawing each other during date 🚶‍♂️🎨</p></div> </div> </div> 

<div class="card"> <div class="card-inner"> <div class="card-front"><img src="WhatsApp Image 2026-02-08 at 22.22.19 (4).jpeg" alt=""></div> <div class="card-back"><p>Online Games Night 🎮🎲</p></div> </div> </div> 

<div class="card"> <div class="card-inner"> <div class="card-front"><img src="WhatsApp Image 2026-02-08 at 22.22.19 (5).jpeg" alt=""></div> <div class="card-back"><p>Online Educational class 📚❤️</p></div> </div> </div> 

<div class="card"> <div class="card-inner"> <div class="card-front"><img src="WhatsApp Image 2026-02-08 at 22.22.19 (6).jpeg" alt="" class="top-crop"></div> <div class="card-back"><p>Virtual Escape Room 🔐🚗💨</p></div> </div> </div> 

<div class="card"> <div class="card-inner"> <div class="card-front"><img src="WhatsApp Image 2026-02-08 at 22.22.19 (7).jpeg" alt=""></div> <div class="card-back"><p>Video Yoga 💃🔥</p></div> </div> </div> </div> 

`; });

document.getElementById("no").addEventListener("mouseover", () => { 
	const btn = document.getElementById("no");
	btn.style.position = "absolute";
	btn.style.left = Math.random() * 80 + "%";
	btn.style.top = Math.random() * 80 + "%"; 
});

