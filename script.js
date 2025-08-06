let scrollRevealOption = {
    distance: "15px",
    duration: 500,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 500,
});

const otpArray = ['483920', '105738', '927461', '304859', '671204','592837', '748291', '360194', '819273', '204685','739182', '618204', '950372', '384920', '127493','864209', '503817', '291746', '678304', '419582'
];
let otpText = document.querySelector(".otpText");
let copyBtn = document.querySelector(".copyBtn");
let generateBtn = document.querySelector(".generateBtn");
generateBtn.addEventListener("click",()=>{
  let random = Math.floor(Math.random() * otpArray.length);
  let otp = otpArray[random];
otpText.innerHTML = otp;
  copyBtn.innerHTML = `Copy`;
});
copyBtn.addEventListener("click",()=>{
  copyBtn.innerHTML = `Copied`;
navigator.clipboard.writeText(otpText.innerHTML);
});
