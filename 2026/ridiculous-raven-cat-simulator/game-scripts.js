"use strict";

/* scripts used by game.html */

const items = ["Raven", "Raven With A Hat", "Raven With Glasses", "Raven With A Turtle Shell (Brown)", "Raven With A Turtle Shell (Green)", "Raven With Tiny Wings", 
               "Raven (Lying Down)", "Raven (Upside Down)", "Raven (Blurry)", "Raven (Pixelated)", "Raven (Cheshire Cat)", "Raven (...oops he disappeared)", 
               "Raven With Normal Teeth", "Raven With Big Teeth", "Raven With Smilodon Teeth", "Raven With Walrus Teeth", "Raven With Vampire Teeth", 
               "Cat With A Normal Amount of Body Parts", "CAT WITH TWO HEADS", "CATerpillar!!", 
               "Raven But He's Stretching", "Raven But He's REALLY Stretching", "Raven But He's REALLY REALLY Stretching", 
               "Weirdly Floating Raven Head", "The End", "Raven That Says Moo"];
const descriptions = ["he is a cat", "he is a cat in a hat", "insert :cat_nerd: emoji here", "i like turtles", "i hope Raven likes turtles too", "flapflapflap", 
                      "what a good boy", "cat physics be like:", "what's happening", "WHAT'S HAPPENING", "this looks more sinister than it ought to", "uh oh", 
                      "you can't even see his teeth in this image", "teef", "a formidable predator", "tusks?", "he tries to bite faces, not necks", 
                      "that title is totally not suspicious", "you can pet one kitty's head, and you can pet the other kitty's head!", "hey man, you got legs?", 
                      "long", "loooooooong", "loooooooong long loooooooooooooooooong cat", 
                      "floating on by", ":3", "oh hey you paid attention to the numbers. or you kept clicking just for fun. or both. anyway congrats"];
let currentIndex = 1;

const cat = document.getElementById("cat");
const catName = document.getElementById("catName");
const catDesciption = document.getElementById("catDescription");
const catNumber = document.getElementById("catNumber");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

prevButton.addEventListener("click", () => {
  if (currentIndex - 1 > 0) {
    currentIndex--;
    updateCat();
  }
});

nextButton.addEventListener("click", () => {
  if (currentIndex < items.length) {
    currentIndex++;
    updateCat();
  }
});

function updateCat() {
  cat.src = "images/cat" + currentIndex + ".png";
  catName.textContent = items[currentIndex - 1];
  catDescription.textContent = descriptions[currentIndex - 1];
  catNumber.textContent = currentIndex + "/26";
  prevButton.disabled = currentIndex - 1 === 0;
  nextButton.disabled = currentIndex === items.length;
}
