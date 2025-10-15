import "./style.css";
// import { MonetaryTextInput } from "./monetary";
// import { Clock } from "./clock";

// new MonetaryTextInput("input", "BRL", "pt-BR");
// new Clock("#clock").init();

const carouselTrack = document.querySelector(".carousel>ul") as HTMLUListElement;
const carouselSlides = document.querySelectorAll('.carousel>ul li');

carouselTrack.style.width = `calc(${carouselSlides.length + 2} * 100%)`

const firstSlide = carouselSlides[0];
const lastSlide = carouselSlides[carouselSlides.length - 1];
const cloned1 = firstSlide.cloneNode(true);
const cloned2 = lastSlide.cloneNode(true);

firstSlide.before(cloned2);
lastSlide.after(cloned1);

