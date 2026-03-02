// Define mood data with colors and quotes
const moodData = {
  Happy: {
    color: "#FFF9C4",
    backgroundImage: "url('https://i.imgur.com/7pOqSPb.png')",
    quote: "Keep smiling, it makes people wonder what you're up to.",
    quoteHindi: "मुस्कुराते रहो, यह लोगों को हैरान कर देगा कि आप क्या सोच रहे हैं।"
  },
  Sad: {
    color: "#B3E5FC",
    backgroundImage: "url('https://i.imgur.com/VtGHAVD.png')",
    quote: "It's okay to feel not okay.",
    quoteHindi: "ठीक नहीं महसूस करना भी ठीक है।"
  },
  Angry: {
    color: "#FFCDD2",
    backgroundImage: "url('https://i.imgur.com/SpHqzCT.png')",
    quote: "Take a deep breath and let it go.",
    quoteHindi: "गहरी सांस लें और जाने दें।"
  },
  Tired: {
    color: "#E0E0E0",
    backgroundImage: "url('https://i.imgur.com/w2tEgiF.png')",
    quote: "Rest if you must, but don’t quit.",
    quoteHindi: "अगर ज़रूरत हो तो आराम करें, लेकिन हार न मानें।"
  },
  Excited: {
    color: "#E1BEE7",
    backgroundImage: "url('https://i.imgur.com/OXJrLJ5.png')",
    quote: "Let your excitement be louder than your fears.",
    quoteHindi: "आपका उत्साह आपके डर से अधिक तेज हो।"
  },
};

function setMood(mood) {
  document.body.style.backgroundColor = moodData[mood].color;
  document.body.style.backgroundImage = `linear-gradient(rgba(89, 57, 57, 0.29), rgba(255,255,255,0.5)), ${moodData[mood].backgroundImage}`;
  document.getElementById("moodTitle").textContent = `Your Mood: ${mood}`;
  document.getElementById("quote").textContent = moodData[mood].quote;
  document.getElementById("quoteHindi").textContent = moodData[mood].quoteHindi;
  localStorage.setItem("lastMood", mood);
}

window.onload = function () {
  const lastMood = localStorage.getItem("lastMood");
  if (lastMood) {
    setMood(lastMood);
  }
};
