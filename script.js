console.log("JavaScript is linked and ready to go!");

// use variables to make your code shorter
var j1;
var j2;
var j3;
var j4;

function showInfo(title, description) {
  var info = document.getElementById("weapon-info");

  info.innerHTML = "<h2>" + title + "</h2>" + "<p>" + description + "</p>";
}

// declare your functions

//https://www.w3schools.com/jsref/met_audio_play.asp
function mainplayer() {}

function playAsval() {
  document.getElementById("mainplayer").classList.remove("hidden");
  document.getElementById("mainplayer").src =
    "https://www.youtube.com/embed/WWJHQMmlkrk?si=_6Ylsc7p56msgLYN";
  document.getElementById("mainimage").classList.add("hidden");

  showInfo(
    "Asval",
    "The Asval has one of if not the fastest firing rates in town with it being 865 with it being a big competator to the g3a3 in destroying armour opponents with its damage going to 40 -> 19 but with an insane recoil of Hor recoil 0.33 and Ver recoil 0.25 its pretty crazy to control"
  );
}

function playm4() {
  document.getElementById("mainplayer").classList.remove("hidden");
  document.getElementById("mainplayer").src =
    "https://www.youtube.com/embed/pMvS-AxMR1M?si=5Dx8uHLA8gou9bjw";
  document.getElementById("mainimage").classList.add("hidden");

  showInfo(
    "M4",
    "The M4 is a go too and major competitor with the AUG, its damage is up to 33 -> 23 but with a firerate of 800, Ver Recoil is at the Solid 0.3 and the Horizontal Recoil also at the solid 0.3, compared to the AUG, it can shred with the right attachments"
  );
}

function playaug() {
  document.getElementById("mainplayer").classList.remove("hidden");
  document.getElementById("mainplayer").src =
    "https://www.youtube.com/embed/vxO4aH6o-Aw?si=hMsIPvcS23NCs8Fx";
  document.getElementById("mainimage").classList.add("hidden");

  showInfo(
    "AUG",
    "The AUG with the Right attachments is an absolute beast, with its damage 33 -> 23 and a firerate of 710 it can shred anyone. But the Hor Recoil is a nightmareish 0.34 while the Ver Recoil is a good 0.3"
  );
}

function playmcx() {
  document.getElementById("mainplayer").classList.remove("hidden");
  document.getElementById("mainplayer").src =
    "https://www.youtube.com/embed/u_FOwcG7RsU?si=9aTRpJ7oieOmTCDX";
  document.getElementById("mainimage").classList.add("hidden");

  showInfo(
    "MCX",
    "The MCX is a competitor to the Sr-3, with a damage of 30 -> and a firerate of 815, you can get people at a pretty good distance. With a Ver of 0.28 and Hor of a 0.29 its pretty good with the right attachments of course"
  );
}

function playg3a3() {
  document.getElementById("mainplayer").classList.remove("hidden");
  document.getElementById("mainplayer").src =
    "https://www.youtube.com/embed/ZfarUvoaYZQ?si=kmaFnq4ozklc08tw";
  document.getElementById("mainimage").classList.add("hidden");

  showInfo(
    "G3A3",
    "The G3a3 my personal Favorites with an insane Damage rate of 53 -> 44 it is crazy against anyone using armor. But with a louse firerate of 480 it's pretty slow. The Ver Recoil is a 0.6 and Hor with a 0.25. Amazing with the right attachments and up close to your enemies"
  );
}

function playsr3() {
  document.getElementById("mainplayer").classList.remove("hidden");
  document.getElementById("mainplayer").src =
    "https://www.youtube.com/embed/tCuPbqiBfM8?si=ojc2I9y7yiUbjqcg";
  document.getElementById("mainimage").classList.add("hidden");

  showInfo(
    "SR-3",
    "The Sr-3 With a High damage rate of 40 -> and a firerate of 815 is a beast at close quarters. But its recoil kills it with a Ver Recoil of 0.3 and Hor Recoil of 0.33, if your far away with this, good luck controlling it without any attachments"
  );
}

function playf3x() {
  document.getElementById("mainplayer").classList.remove("hidden");
  document.getElementById("mainplayer").src =
    "https://www.youtube.com/embed/MuVoqTgDG_M?si=yvwHyvucziwD8IIR";
  document.getElementById("mainimage").classList.add("hidden");

  showInfo(
    "F3X Building Tools",
    "F3X allows players to build, edit, and modify structures in Roblox TOWN."
  );
}

const overlay = document.getElementById("warning-overlay");
const acceptBtn = document.getElementById("accept-btn");
const leaveBtn = document.getElementById("leave-btn");

if (sessionStorage.getItem("warningAccepted") === "true") {
  overlay.style.display = "none";
}

acceptBtn.addEventListener("click", () => {
  sessionStorage.setItem("warningAccepted", "true");
  overlay.style.display = "none";
});

leaveBtn.addEventListener("click", () => {
  window.location.href = "https://google.com";
});

const clickSound = new Audio("sounds/clicking.mp3");

function showInfo(title, description) {

  clickSound.currentTime = 0;
  clickSound.play();

  var info = document.getElementById("weapon-info");
  info.innerHTML = "<h2>" + title + "</h2>" + "<p>" + description + "</p>";
}
