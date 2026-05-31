const question = document.getElementById("question");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let count = 0;

const messages = [
"🥺 Are you sure?",
"😭 Really really sure?",
"💔 You're breaking my heart...",
"😢 Last chance...",
"🤭 Nice try! You have to choose Yes."
];

noBtn.addEventListener("click", () => {
if (count < messages.length) {
question.innerText = messages[count];
count++;
}


if (count === messages.length) {
    noBtn.style.display = "none";
}


});

yesBtn.addEventListener("click", showDatePage);

function showDatePage() {


document.querySelector(".container").innerHTML = `
    <h1>📅 Choose Our Special Date</h1>

    <p class="subtitle">
        Pick a magical day for us 💕
    </p>

    <input type="date" id="datePicker">

    <br><br><br>

    <button id="nextBtn">
        Continue 💖
    </button>
`;

document.getElementById("nextBtn").addEventListener("click", showTimePage);


}

function showTimePage() {


document.querySelector(".container").innerHTML = `
    <h1>⏰ Choose Our Time</h1>

    <p class="subtitle">
        What time should our date begin? ✨
    </p>

    <select id="timePicker">
        <option>6:00 PM</option>
        <option>7:00 PM</option>
        <option>8:00 PM</option>
        <option>9:00 PM</option>
    </select>

    <br><br><br>

    <button id="timeNextBtn">
        Continue 💖
    </button>
`;

document.getElementById("timeNextBtn").addEventListener("click", showDressPage);


}

function showDressPage() {

    document.querySelector(".container").innerHTML = `
        <h1>👗 Choose Your Dream Dress</h1>

        <p class="subtitle">
            Which colour would make you feel beautiful? ✨
        </p>

        <button class="dressBtn">💖 Pink</button>

        <button class="dressBtn">🤍 White</button>

        <button class="dressBtn">❤️ Red</button>

        <button class="dressBtn">💜 Purple</button>

        <button class="dressBtn">💙 Blue</button>

        <br>

        <p id="dressMessage"></p>

        <br>

        <button id="dressNextBtn" style="display:none;">
            Continue 💕
        </button>
    `;

    const compliments = {
        "💖 Pink": "Awww 🥺 Pink would make you look absolutely adorable 💕",
        "🤍 White": "🤍 White would make you look like an angel ✨",
        "❤️ Red": "❤️ Red would make everyone's heart skip a beat 😍",
        "💜 Purple": "💜 Purple would make you look like royalty 👑",
        "💙 Blue": "💙 Blue would make your eyes sparkle beautifully ✨"
    };

    document.querySelectorAll(".dressBtn").forEach(btn => {

        btn.addEventListener("click", () => {

            document.getElementById("dressMessage").innerText =
                compliments[btn.innerText];

            document.getElementById("dressNextBtn").style.display =
                "inline-block";

        });

    });

    document.getElementById("dressNextBtn")
        .addEventListener("click", showPlacePage);

}

function showPlacePage() {

    document.querySelector(".container").innerHTML = `
        <h1>📍 Choose Our Date Place</h1>

        <p class="subtitle">
            Where should our magical date happen? ✨
        </p>

        <button class="placeBtn">🌆 London Lights Date</button>

        <button class="placeBtn">🌉 Bristol Waterfront Walk</button>

        <button class="placeBtn">🏙️ Birmingham City Adventure</button>

        <button class="placeBtn">🌳 Romantic Park Picnic</button>

        <button class="placeBtn">🍽️ Fancy Dinner Night</button>

        <button class="placeBtn">🎡 Surprise Date Choice</button>

        <br>

        <p id="placeMessage"></p>

        <br>

        <button id="placeNextBtn" style="display:none;">
            Continue 💕
        </button>
    `;

    const placeMessages = {

        "🌆 London Lights Date":
        "✨ Walking together under London's beautiful night lights sounds magical 💖",

        "🌉 Bristol Waterfront Walk":
        "🌊 A peaceful walk by the water with you would be perfect 🥰",

        "🏙️ Birmingham City Adventure":
        "❤️ Exploring the city together sounds like so much fun 💕",

        "🌳 Romantic Park Picnic":
        "🌸 Just us, nature and beautiful memories together 🌷",

        "🍽️ Fancy Dinner Night":
        "🍷 A romantic dinner and endless conversations sounds wonderful 😍",

        "🎡 Surprise Date Choice":
        "🎁 Trust me... this might be the most memorable one 😏💖"

    };

    document.querySelectorAll(".placeBtn").forEach(btn => {

    btn.addEventListener("click", () => {

        document.getElementById("placeMessage").innerText =
            placeMessages[btn.innerText];

        document.getElementById("placeNextBtn").style.display =
            "inline-block";

    });

});

document.getElementById("placeNextBtn")
.addEventListener("click", showFoodPage);

}

function showFoodPage() {
    document.querySelector(".container").innerHTML = `
    <h1>🍽️ What Should We Eat?</h1>

    <p class="subtitle">
        Let's choose our dinner for the special date 💕
    </p>

    <button class="foodBtn">🥢 Chinese Food</button>

    <button class="foodBtn">🍛 Indian Food</button>

    <button class="foodBtn">🍝 Italian Food</button>

    <button class="foodBtn">🥐 French Food</button>

    <button class="foodBtn">🌭 German Food</button>

    <button class="foodBtn">🥟 Nepali Food 🇳🇵</button>

    <br>

    <p id="foodMessage"></p>

    <br>

    <button id="foodNextBtn" style="display:none;">
        Continue 💕
    </button>
`;

    const foodMessages = {

"🥢 Chinese Food":
"😋 Chinese sounds delicious... but we're Nepali though 🇳🇵💕",

"🍛 Indian Food":
"😍 Indian food is amazing... but let's keep looking 👀",

"🍝 Italian Food":
"🍕 Pizza is tempting... nice try 😆💕",

"🥐 French Food":
"👑 Very fancy... but not quite the perfect choice 💖",

"🌭 German Food":
"😂 Interesting choice... still not the one!",

"🥟 Nepali Food 🇳🇵":
"🎉 Yesssss! Nepali food wins! Momo date it is 🥟❤️"
};

document.querySelectorAll(".foodBtn").forEach(btn => {

    btn.addEventListener("click", () => {

        document.getElementById("foodMessage").innerText =
        foodMessages[btn.innerText];

        document.getElementById("foodNextBtn").style.display =
        "inline-block";

    });

});


    
      
document.getElementById("foodNextBtn")
 .addEventListener("click", showSurprisePage);

} 
  
 function showSurprisePage() {

    document.querySelector(".container").innerHTML = `
        <h1>🎁 One Last Surprise...</h1>

        <p class="subtitle">
            Thank you for saying yes 💖
        </p>

      <p id="surpriseText">

    Maybe it's just a little website, but every page made me think of you. 💕

    <br><br>

    The truth is, I don't really care where we go or what we do—

    because if it's with you, it'll always be special. ❤️

    <br><br>

    And maybe that's because I love you more than I can put into words. 🥺💖

    <br><br>

    Thank you for taking this little journey with me. ✨🌸

</p>

        <br>

        <button id="finalBtn">
            💍 Show Our Perfect Date
        </button>
    `;
    
     document.getElementById("finalBtn")
    .addEventListener("click", showFinalPage);

}
 function showFinalPage() {

    document.querySelector(".container").innerHTML = `
        <h1>💖 Our Perfect Date 💖</h1>

        <p>
            📅 A Special Date Together
        </p>

        <p>
            ⏰ A Beautiful Evening
        </p>

        <p>
            👗 Your Dream Dress
        </p>

        <p>
            📍 Our Romantic Place
        </p>

        <p>
            🍽️ Delicious Nepali Food 🇳🇵
        </p>

        <br>

        <h2>
            ❤️ Thank you for being part of my future ❤️
        </h2>

        <br>

        <p>
            🥺 Take a screenshot...
            <br>
            because this is our first date plan together 💕
        </p>

        <br>

        <h1>
            💍 I Love You 💍
        </h1>
    `;
}