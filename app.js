
const menus = document.querySelectorAll('.mune-firstPart');
const rightButtons = document.querySelectorAll('.right-menu');
const leftButtons = document.querySelectorAll('.left-menu');
const ArrowDown=document.getElementById('Freeresourse');
const arrowdwon=document.getElementById('arrow-down');
const pageMune=document.querySelector('.mune-FreeResourse');
let currentIndex = 0;
if (menus.length === 0) {
	console.warn('No menus found (.mune-firstPart)');
} else {
	menus.forEach(m => {
		m.classList.add('Notshow');
		m.style.display = 'none';
	});
	menus[currentIndex].classList.remove('Notshow');
	menus[currentIndex].style.display = 'block';
}
function showMenu(index) {
	if (menus.length === 0) return;
	menus.forEach((m, i) => {
		if (i === index) {
			m.classList.remove('Notshow');
			m.style.display = 'block';
		} else {
			m.classList.add('Notshow');
			m.style.display = 'none';
		}
	});
}
rightButtons.forEach(btn => {
	btn.addEventListener('click', () => {
		if (menus.length === 0) return;
		currentIndex = (currentIndex + 1) % menus.length;
		showMenu(currentIndex);
	});
});
leftButtons.forEach(btn => {
	btn.addEventListener('click', () => {
		if (menus.length === 0) return;
		currentIndex = (currentIndex - 1 + menus.length) % menus.length;
		showMenu(currentIndex);
	});
});
ArrowDown.addEventListener('mouseover',()=>{
   setTimeout(()=>{
	 arrowdwon.style.display='block';
    pageMune.style.display='flex';
		pageMune.style.top='12vh';
		        arrowdwon.style.display='block';
		 pageMune.style.opacity='1';     
   },55)

});
pageMune.addEventListener('mouseover',()=>{
        arrowdwon.style.display='block';
		pageMune.style.top='12vh';
		 pageMune.style.opacity='1';
		pageMune.style.display='flex';
 })
pageMune.addEventListener('mouseleave',()=>{
 setTimeout(()=>{
arrowdwon.style.display='none';
		pageMune.style.top='-60vh';
 },100)
 pageMune.style.opacity='0';
setTimeout(()=>{
	pageMune.style.display='none';
   },30)
})
ArrowDown.addEventListener('mouseleave',()=>{
        // arrowdwon.style.display='none';
		pageMune.style.top='-60vh'
		arrowdwon.style.display='none';
;
		 pageMune.style.opacity='0';
setTimeout(()=>{
   },30)
})
let closeMuneRight=document.querySelector(".Close-mune-door");
let RightHeaderMunePage=document.querySelector(".Right-Mune-page");
let RightMune =document.querySelector("#Right-Mune");
closeMuneRight.addEventListener('click',()=>{
	RightHeaderMunePage.style.display='none';
});
RightMune.addEventListener('click',()=>{
	setTimeout(()=>{
			RightHeaderMunePage.style.display='block';

	},10);
	
});
RightHeaderMunePage.addEventListener('mouseleave',()=>{
		RightHeaderMunePage.style.display='none';
})
let LeftMune=document.getElementById('menu-Right');
let LeftMunePage=document.querySelector('.Left-Mune-Page');
let IconLiftMune=document.querySelector(".icon-mune-left");
LeftMune.addEventListener('click',()=>{
	setTimeout(()=>{
			LeftMunePage.style.display='block';

	},10);
	
});
IconLiftMune.addEventListener('click',()=>{
			LeftMunePage.style.display='none';
})
LeftMunePage.addEventListener('mouseleave',()=>{
		LeftMunePage.style.display='none';
});

let ImagesAtSecondSection=document.querySelectorAll(".resource-view-img");
let MuneLeftImages=document.getElementById('menu-left-images');
let MuneRightImages=document.getElementById('menu-right-images');
var current=0;

function imgesMove(){
	const width = window.innerWidth;
	let visibleCount;
	// Set visibleCount based on screen width
	if (width === 1100 || width>1100) {
		visibleCount =4;
	} else if (width < 1100 && width>800) {
		visibleCount = 3;
	} else if(width<800 && width>600){
		visibleCount =2;
	}
	else{
				visibleCount =1;

}
	
	const total = ImagesAtSecondSection.length;
	if (total === 0) return;

	// clamp current to valid range
	const maxStart = Math.max(0, total - visibleCount);
	if (current < 0) current = 0;
	if (current > maxStart) current = maxStart;

	// hide all
	ImagesAtSecondSection.forEach(element => {
		element.style.display = 'none';
	});

	// show visible items
	for (let i = 0; i < visibleCount; i++) {
		const idx = current + i;
		if (idx < total) {
			ImagesAtSecondSection[idx].style.display = 'inline';		}
	}
}
// navigation handlers for left/right controls
if (MuneRightImages) {
	MuneRightImages.addEventListener('click', () => {
		const visibleCount = 3;
		const total = ImagesAtSecondSection.length;
		const maxStart = Math.max(0, total - visibleCount);
		current = Math.min(maxStart, current + 1);
		imgesMove();
	});
}
if (MuneLeftImages) {
	MuneLeftImages.addEventListener('click', () => {
		current = Math.max(0, current - 1);
		imgesMove();
	});
}
// initial render
imgesMove();
window.addEventListener('resize',imgesMove);

let LeftFiveSectionMune = document.getElementById("Left-Five-Mune");
let DivSectionFive = document.querySelectorAll(".section-five-BigesstDiv1");
let RightFiveSectionMune=document.querySelector("#Right-Five-Mune");
let Numbers = false;
let Addinton=-200;

RightFiveSectionMune.addEventListener(('click','mouseover'), () => {
    Numbers = !Numbers; // toggle true/false each click
Addinton=Addinton-200;
	if(Addinton<-1600){
		Addinton=0;
	}

    DivSectionFive.forEach(div => {
        if (Numbers) {
            div.style.transform = `translateX(${Addinton}px)`;
        } else {
            div.style.transform = `translateX(${Addinton})`; // back to original
        }
    });
	

});
let AddintonOne=0;
LeftFiveSectionMune.addEventListener(('click','mouseover'), () => {
    Numbers = !Numbers; // toggle true/false each click
AddintonOne=AddintonOne+200;
	if(AddintonOne>1800){
		AddintonOne=0;
	}
    DivSectionFive.forEach(div => {
        if (Numbers) {
            div.style.transform = `translateX(${AddintonOne}px)`;
			
        } else {
            div.style.transform = `translateX(${AddintonOne})`;
			div.style.animation // back to original
			div.style.animation=`trnslate infinite ease-in-out`;

        }
    });
	


});

const placeholders = ["نقشه کش...", "مهندس...", "طراح...", "برنامه‌نویس...", "مدیر پروژه..."];
let index = 0;

setInterval(() => {
  index = (index + 1) % placeholders.length;
  document.getElementById("dynamicInput").placeholder = placeholders[index];
},1000); // 0.5 seconds