const wrapper = document.getElementById('cardWrapper');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

const scrollAmount = 300; 

nextBtn.addEventListener('click', () => {
  wrapper.scrollBy({
    left: scrollAmount,
    behavior: 'smooth'
  });
});

prevBtn.addEventListener('click', () => {
  wrapper.scrollBy({
    left: -scrollAmount,
    behavior: 'smooth'
  });
});

const wrap= document.getElementById('crdWrapper');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
next.addEventListener('click', () => {
  wrap.scrollBy({
    left: scrollAmount,
    behavior: 'smooth'
  });
});

prev.addEventListener('click', () => {
  wrap.scrollBy({
    left: -scrollAmount,
    behavior: 'smooth'
  });
});


const wrapper1 = document.getElementById('cardWrapper1');
const nextBtn1 = document.getElementById('nextBtn1');
const prevBtn1 = document.getElementById('prevBtn1');

const scrollam = 200; 

nextBtn1.addEventListener('click', () => {
  wrapper1.scrollBy({
    left: scrollam,
    behavior: 'smooth'
  });
});

prevBtn1.addEventListener('click', () => {
  wrapper1.scrollBy({
    left: -scrollam,
    behavior: 'smooth'
  });
});

const wrapper2 = document.getElementById('cardWrapper2');
const nextBtn2 = document.getElementById('nextBtn2');
const prevBtn2 = document.getElementById('prevBtn2');


nextBtn2.addEventListener('click', () => {
  wrapper2.scrollBy({
    left: scrollam,
    behavior: 'smooth'
  });
});

prevBtn2.addEventListener('click', () => {
  wrapper2.scrollBy({
    left: -scrollam,
    behavior: 'smooth'
  });
});

const wrapper3 = document.getElementById('cardWrapper3');
const nextBtn3 = document.getElementById('nextBtn3');
const prevBtn3 = document.getElementById('prevBtn3');


nextBtn3.addEventListener('click', () => {
  wrapper3.scrollBy({
    left: scrollam,
    behavior: 'smooth'
  });
});

prevBtn3.addEventListener('click', () => {
  wrapper3.scrollBy({
    left: -scrollam,
    behavior: 'smooth'
  });
});
