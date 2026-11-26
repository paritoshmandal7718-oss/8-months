
document.addEventListener("DOMContentLoaded", () => {
  const PASSWORD = "030716";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);

  const passwordOverlay = $("#passwordOverlay");
  const contentOverlay = $("#contentOverlay");
  const passwordInput = $("#passwordInput");
  const passwordError = $("#passwordError");
  const passwordTitle = $("#passwordTitle");
  const contentTitle = $("#contentTitle");
  const contentBody = $("#contentBody");

  let selectedSecret = null;
  let toastTimer = null;

  // ALL SIX SECRET SURPRISES
  const secrets = {
    secret1: {
      title: "A Secret Letter for Anurupa",
      body: `প্রিয় অনুরূপা,

আজ আমাদের আট মাস পূর্ণ হলো। এই আট মাসে তুমি আমার জীবনের একটি সুন্দর অংশ হয়ে উঠেছ।

আমি জানি, সম্পর্ক মানে শুধু সুন্দর কথা নয়। সম্পর্ক মানে একে অপরকে বোঝা, সম্মান করা, বিশ্বাস রাখা এবং একসঙ্গে শেখা।

তোমার হাসি, তোমার ছোট ছোট কথা আর আমাদের গল্পের প্রতিটি মুহূর্ত আমার কাছে বিশেষ।

আমি চাই, আমাদের গল্পটা প্রতিদিন আরও সুন্দর হোক।

শুভ ৮ মাসের Anniversary।

ইতি,
পারিতোষ ❤️`
    },

    secret2: {
      title: "A Promise from My Heart",
      body: `অনুরূপা,

আমি প্রতিশ্রুতি দিচ্ছি—

তোমার অনুভূতিকে সম্মান করার চেষ্টা করব।
তোমার স্বপ্নকে ছোট করে দেখব না।
ভুল হলে নিজের ভুল স্বীকার করতে শিখব।
কোনো সমস্যা হলে কথা বলে সমাধান খুঁজব।
তোমার ব্যক্তিগত সময় ও স্বাধীনতাকে সম্মান করব।

আমাদের সম্পর্ক যেন সবসময় বিশ্বাস, সম্মান ও যত্নের উপর দাঁড়িয়ে থাকে।

— পারিতোষ ❤️`
    },

    secret3: {
      title: "An Emotional Message",
      body: `কিছু অনুভূতি হয়তো প্রতিদিন বলা হয় না।

কিন্তু তোমাকে জানাতে চাই, আমাদের এই আট মাস আমার কাছে অনেক মূল্যবান।

কখনো সবকিছু নিখুঁত হবে না। কখনো মন খারাপ হবে, কখনো মতের অমিল হবে।

তবুও আমি চাই আমরা দুজন দুজনকে বোঝার চেষ্টা করি।

তোমার নিজের মতো করে হাসতে পারা, স্বপ্ন দেখতে পারা আর ভালো থাকা খুব গুরুত্বপূর্ণ।

Happy 8 Months, Anurupa. ❤️`
    },

    secret4: {
      title: "Our Dream Future",
      body: `একটা সুন্দর ভবিষ্যতের স্বপ্ন—

নিজেদের স্বপ্ন পূরণ করা।
একজন আরেকজনের সাফল্যে খুশি হওয়া।
নতুন নতুন জায়গা ও অভিজ্ঞতা আবিষ্কার করা।
পরিবার ও কাছের মানুষদের সম্মান করা।
একসঙ্গে অনেক সুন্দর স্মৃতি তৈরি করা।

ভবিষ্যৎ কেমন হবে জানি না, কিন্তু চাই আমরা দুজনেই নিজেদের জীবনকে সুন্দর করে গড়ে তুলি।

With hope,
Paritosh ❤️`
    },

    secret5: {
      title: "My Untold Feelings",
      body: `অনুরূপা,

অনেক কথা থাকে যা হয়তো প্রতিদিন বলা হয় না।

তোমার প্রতি আমার কৃতজ্ঞতা আছে।
আমাদের গল্পের জন্য আমার আনন্দ আছে।
ভবিষ্যৎ নিয়ে আমার অনেক সুন্দর আশা আছে।

আমি চাই না আমাদের সম্পর্ক শুধু প্রতিশ্রুতির মধ্যে আটকে থাকুক। আমি চাই প্রতিদিনের ছোট ছোট আচরণেও যত্ন, সম্মান ও বিশ্বাস প্রকাশ পাক।

তুমি নিজের স্বপ্নগুলো পূরণ করো। নিজের যত্ন নিও।

তোমার ভালো থাকাটাও খুব গুরুত্বপূর্ণ।

— পারিতোষ ❤️`
    },

    secret6: {
      title: "The Final Forever Surprise",
      body: `PARITOSH & ANURUPA

Eight Months Today.
A New Chapter Tomorrow.
A Lifetime of Dreams Ahead.

২৭ মার্চ ২০২৬ থেকে শুরু হওয়া আমাদের গল্পের আট মাস পূর্ণ হলো ২৭ নভেম্বর ২০২৬-এ।

আমি চাই আমাদের পথচলা হোক বিশ্বাস, সম্মান, বন্ধুত্ব, যত্ন ও বোঝাপড়ায় ভরা।

একসঙ্গে বড় হওয়া, একে অপরের স্বপ্নকে সম্মান করা এবং প্রতিটি নতুন অধ্যায়কে সুন্দর করে তোলাই হোক আমাদের লক্ষ্য।

LIFETIME COMMITMENT.

With love,
PARITOSH ❤️`
    }
  };

  // ORDINARY LETTERS
  const letters = {
    letter1: {
      title: "A Letter for You",
      body: `প্রিয় অনুরূপা,

আমাদের সম্পর্কের আট মাস পূর্ণ হলো। এই সময়ের প্রতিটি অভিজ্ঞতা আমাকে সম্পর্কের গুরুত্ব আরও ভালোভাবে বুঝিয়েছে।

তুমি নিজের মতো করে থেকো, নিজের স্বপ্ন পূরণ করো। আমি চাই তোমার জীবনে আনন্দ, সাফল্য আর শান্তি থাকুক।

আমাদের গল্পের জন্য অনেক শুভেচ্ছা।

— পারিতোষ ❤️`
    },
    letter2: {
      title: "When You Miss Me",
      body: `যদি কখনো আমার কথা মনে পড়ে, আমাদের সুন্দর মুহূর্তগুলো মনে করো।

নিজের যত্ন নিও, একটু বিশ্রাম নিও, নিজের পছন্দের কিছু করো।

মনে রেখো, দূরে থাকলেও সম্মান, বিশ্বাস আর সুন্দর স্মৃতিগুলো আমাদের সঙ্গে থাকে।

একটা সুন্দর দিন তোমার জন্য অপেক্ষা করছে। ❤️`
    },
    letter3: {
      title: "My Honest Words",
      body: `আমি নিখুঁত নই, তুমিও নও। আমাদের দুজনেরই শেখার অনেক কিছু আছে।

আমি চাই আমরা ভুল হলে কথা বলি, কষ্ট পেলে জানাই এবং একে অপরকে সম্মান করি।

একটা সুন্দর সম্পর্ক গড়ে ওঠে প্রতিদিনের ছোট ছোট ভালো আচরণ দিয়ে।

আমাদের গল্প সুন্দর হোক। ❤️`
    }
  };

  // TOAST MESSAGE
  function toast(message) {
    const box = $("#toast");
    box.textContent = message;
    box.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      box.classList.remove("show");
    }, 2800);
  }

  // FLYING HEARTS
  function hearts(amount = 20) {
    for (let i = 0; i < amount; i++) {
      const heart = document.createElement("span");
      heart.className = "flying-heart";
      heart.textContent = ["♡", "♥", "❤", "✧"][i % 4];

      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = 18 + Math.random() * 22 + "px";
      heart.style.color = ["#f4a8c0", "#d4ad6c", "#bd5478"][i % 3];
      heart.style.animationDuration = 3 + Math.random() * 2 + "s";

      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 5200);
    }
  }

  // CONTENT POPUP
  function openContent(title, body) {
    contentTitle.textContent = title;
    contentBody.textContent = body;
    contentOverlay.classList.add("active");
  }

  function closeContent() {
    contentOverlay.classList.remove("active");
  }

  $("#closeContent").addEventListener("click", closeContent);
  $("#doneContent").addEventListener("click", closeContent);

  contentOverlay.addEventListener("click", (event) => {
    if (event.target === contentOverlay) closeContent();
  });

  // PASSWORD POPUP
  function openPassword(secretKey) {
    selectedSecret = secretKey;
    passwordTitle.textContent = secrets[secretKey].title;
    passwordInput.value = "";
    passwordError.textContent = "";
    passwordOverlay.classList.add("active");

    setTimeout(() => passwordInput.focus(), 100);
  }

  function closePassword() {
    passwordOverlay.classList.remove("active");
    selectedSecret = null;
  }

  $("#closePassword").addEventListener("click", closePassword);

  passwordOverlay.addEventListener("click", (event) => {
    if (event.target === passwordOverlay) closePassword();
  });

  function unlockSecret() {
    if (!selectedSecret) return;

    if (passwordInput.value.trim() === PASSWORD) {
      const secret = secrets[selectedSecret];
      const card = document.querySelector(
        `[data-secret="${selectedSecret}"]`
      );

      closePassword();

      if (card) {
        card.classList.add("unlocked");
        card.querySelector("small").textContent = "Unlocked ♡";
      }

      openContent(secret.title, secret.body);
      hearts(20);
      toast("Surprise unlocked! ❤️");
    } else {
      passwordError.textContent = "Password ভুল হয়েছে। আবার চেষ্টা করো!";
      passwordInput.value = "";
      passwordInput.focus();
    }
  }

  $("#submitPassword").addEventListener("click", unlockSecret);

  passwordInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") unlockSecret();
  });

  // SIX DIFFERENT SECRET DOORS
  $$(".secret-card").forEach((card) => {
    card.addEventListener("click", () => {
      openPassword(card.dataset.secret);
    });
  });

  // ORDINARY LETTER BUTTONS
  $$(".letter-card").forEach((card) => {
    card.addEventListener("click", () => {
      const letter = letters[card.dataset.letter];
      if (letter) openContent(letter.title, letter.body);
    });
  });

  // REVEAL BUTTONS
  $$(".reveal-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.reveal);
      target.classList.toggle("show");

      button.textContent = target.classList.contains("show")
        ? "Hide Message ↑"
        : "Read the message ↓";

      if (target.classList.contains("show")) {
        target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  // MEMORY CARD FLIP
  $$(".memory-card").forEach((card) => {
    const front = card.dataset.front;
    const back = card.dataset.back;
    let flipped = false;

    card.addEventListener("click", () => {
      flipped = !flipped;
      card.classList.toggle("flipped", flipped);

      card.innerHTML = flipped
        ? `${back}<span>Tap to turn back</span>`
        : `♡<span>${front}</span>`;
    });
  });

  // PROMISE WALL
  const promises = [
    "We promise to keep learning and growing together. ♡",
    "We promise to respect each other's dreams. ✨",
    "We promise to communicate with kindness. 💗",
    "We promise to celebrate little achievements. 🌸",
    "We promise to make time for each other. ♡",
    "We promise to choose understanding over assumptions. 💕"
  ];

  let promiseIndex = 0;

  $("#promiseBtn").addEventListener("click", () => {
    $("#promiseOutput").textContent = promises[promiseIndex];
    $("#promiseOutput").classList.add("show");

    promiseIndex = (promiseIndex + 1) % promises.length;
    hearts(5);
  });

  // QUIZ
  const quizData = [
    {
      question: "What makes a relationship stronger?",
      options: [
        "Trust and communication",
        "Only expensive gifts",
        "Never talking about problems"
      ],
      answer: 0,
      explanation: "Exactly! Trust and honest communication matter. ❤️"
    },
    {
      question: "What should we do after a misunderstanding?",
      options: [
        "Ignore each other forever",
        "Talk calmly and listen",
        "Blame each other"
      ],
      answer: 1,
      explanation: "Listening and understanding can help solve problems. 🌸"
    },
    {
      question: "What is important in a healthy relationship?",
      options: [
        "Respect and personal space",
        "Controlling every decision",
        "Giving up personal dreams"
      ],
      answer: 0,
      explanation: "Yes! Respect and individuality are important. ✨"
    }
  ];

  let quizIndex = 0;
  let quizAnswered = false;

  function renderQuiz() {
    const question = quizData[quizIndex];
    $("#quizQuestion").textContent = question.question;
    $("#quizFeedback").textContent = "";
    quizAnswered = false;

    $("#quizOptions").innerHTML = "";

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.textContent = option;

      button.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;

        button.classList.add("selected");

        $("#quizFeedback").textContent =
          index === question.answer
            ? question.explanation
            : "Good try! The important thing is learning together. ❤️";
      });

      $("#quizOptions").appendChild(button);
    });
  }

  $("#nextQuiz").addEventListener("click", () => {
    quizIndex = (quizIndex + 1) % quizData.length;
    renderQuiz();
  });

  renderQuiz();

  // RANDOM LOVE MESSAGE GAME
  const randomMessages = [
    "You are a beautiful part of this chapter. ♡",
    "May your dreams always find their wings. ✨",
    "Little moments make the biggest memories.",
    "Keep smiling and keep being yourself. 🌸",
    "A good relationship grows through kindness.",
    "Eight months down, many chapters to write. ❤️",
    "Your happiness and dreams matter."
  ];

  $("#randomBtn").addEventListener("click", () => {
    const message =
      randomMessages[Math.floor(Math.random() * randomMessages.length)];

    $("#randomMessage").textContent = message;
    hearts(6);
  });

  // CHOOSE AN ADVENTURE
  $$(".choice-btn").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".choice-btn").forEach((item) => {
        item.classList.remove("selected");
      });

      button.classList.add("selected");
      $("#choiceResult").textContent =
        `Your choice: ${button.textContent} — a lovely idea for a future memory! ❤️`;
    });
  });

  // SPECIAL THOUGHT
  const specialThoughts = [
    "তোমার স্বপ্নগুলো পূরণ হোক, এটাই আমার শুভকামনা। ❤️",
    "একটি সুন্দর সম্পর্ক প্রতিদিনের যত্নে আরও সুন্দর হয়।",
    "আমাদের গল্পের সবচেয়ে সুন্দর অংশগুলো এখনও লেখা বাকি।",
    "নিজের মতো করে হাসো, নিজের মতো করে স্বপ্ন দেখো। 🌸"
  ];

  let thoughtIndex = 0;

  $("#specialBtn").addEventListener("click", () => {
    $("#specialOutput").textContent = specialThoughts[thoughtIndex];
    $("#specialOutput").classList.add("show");

    thoughtIndex = (thoughtIndex + 1) % specialThoughts.length;
    hearts(7);
  });

  // FINAL CELEBRATION
  $("#finalBtn").addEventListener("click", () => {
    $("#finalMessage").textContent =
      "Happy 8 Months, Paritosh & Anurupa! May your journey be full of kindness, trust and beautiful memories. ❤️";

    hearts(55);
    toast("A new chapter begins! Happy Anniversary! ❤️");
  });

  // ORIGINAL GENTLE BROWSER-GENERATED MUSIC
  let audioContext = null;
  let musicTimer = null;
  let musicOn = false;
  let noteNumber = 0;

  const melody = [
    261.63, 329.63, 392.00, 329.63,
    293.66, 349.23, 440.00, 349.23,
    261.63, 329.63, 392.00, 523.25
  ];

  function playNote(frequency) {
    if (!audioContext || !musicOn) return;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.025,
      audioContext.currentTime + 0.12
    );
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      audioContext.currentTime + 1.3
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 1.4);
  }

  $("#musicBtn").addEventListener("click", async () => {
    const AudioClass = window.AudioContext || window.webkitAudioContext;

    if (!AudioClass) {
      toast("Audio is not supported by this browser.");
      return;
    }

    if (!audioContext) audioContext = new AudioClass();

    if (musicOn) {
      musicOn = false;
      clearInterval(musicTimer);
      $("#musicBtn").textContent = "♫ Music Off";
      return;
    }

    await audioContext.resume();
    musicOn = true;
    $("#musicBtn").textContent = "♫ Music On";

    playNote(melody[noteNumber]);

    musicTimer = setInterval(() => {
      noteNumber = (noteNumber + 1) % melody.length;
      playNote(melody[noteNumber]);
    }, 850);
  });

  // ESCAPE KEY CLOSES POPUPS
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePassword();
      closeContent();
    }
  });

  // SMOOTH INTERNAL NAVIGATION
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // WELCOME MESSAGE
  setTimeout(() => {
    toast("Welcome to your 8-month love story! ❤️");
  }, 1200);

  console.log("Paritosh & Anurupa — Anniversary Website loaded ❤️");
});
