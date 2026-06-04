// Schola Everyday Hero Quest App logic (Dora the Explorer Treasure Hunt Style)

// Scenario Database with short, fun, active game-style choices
const scenarios = [
  {
    id: 1,
    location: "🌉 Location 1: Friendship Bridge",
    title: "Ola",
    visualType: "canteen",
    description: "We are at the Friendship Bridge! Look, Aiman forgot his lunch money and is looking super hungry at the canteen. Let's help him! What should we do?",
    options: [
      {
        text: "Let's share half of our Nasi Lemak! 🤝",
        dimension: "empathetic_communication",
        gem: "ruby",
        weight: 1
      },
      {
        text: "Let's nego with Auntie for a free extra egg! 🍳",
        dimension: "conflict_resolution",
        gem: "ruby",
        weight: 1
      },
      {
        text: "Let's calculate a cheap snack combo to share! 📊",
        dimension: "strategic_resource",
        gem: "ruby",
        weight: 1
      }
    ]
  },
  {
    id: 2,
    location: "🧗 Location 2: Study Caves",
    title: "Ola",
    visualType: "chat",
    description: "We made it to the Study Caves! But alamak, Hafiz and Mei Ling are ghosting our group project chat. We need to wake them up! What do we do?",
    options: [
      {
        text: "Let's DM them privately: 'Yo, is everything okay?' 💬",
        dimension: "empathetic_communication",
        gem: "emerald",
        weight: 1
      },
      {
        text: "Let's divide their slides so we don't fail! ⚡",
        dimension: "strategic_resource",
        gem: "emerald",
        weight: 1
      },
      {
        text: "Let's start a group call to pull them in! 📞",
        dimension: "conflict_resolution",
        gem: "emerald",
        weight: 1
      }
    ]
  },
  {
    id: 3,
    location: "🎪 Location 3: Canteen Bazaar",
    title: "Ola",
    visualType: "spreadsheet",
    description: "Last stop: Canteen Bazaar! We spent RM45 on ingredients and cups, leaving us with only RM5. To cover our costs and make a profit, we need to maximize our sales! What's your play?",
    options: [
      {
        text: "Let's use the last RM5 to make caramelized brown sugar syrup to stand out! 🍯",
        dimension: "strategic_resource",
        gem: "sapphire",
        weight: 1
      },
      {
        text: "Let's nego with teachers to get the prime stall spot near the canteen entrance! 🎪",
        dimension: "conflict_resolution",
        gem: "sapphire",
        weight: 1
      },
      {
        text: "Let's film a funny TikTok dance at our stall to attract the crowd! 📣",
        dimension: "empathetic_communication",
        gem: "sapphire",
        weight: 1
      }
    ]
  }
];

// Superpower Profiles & Role Models Database
const superpowers = {
  conflict_resolution: {
    title: "Harmony Ruby (Conflict Resolution)",
    description: "You have a natural ability to understand different perspectives, de-escalate emotional situations, and negotiate win-win solutions.",
    icon: "handshake",
    roleModel: {
      name: "Aiman, 24",
      title: "Operations Associate at Grab",
      nickname: "Aiman",
      ambition: "Prefect / Mediator",
      passions: ["🤝", "⚽", "🚚"],
      avatar: "Public/role_model_aiman.png",
      scholarship: "Creador Scholarship Recipient",
      salary: "RM 4,000 - RM 6,000 / mo",
      quote: "I used to resolve arguments in the school prefect room. Now, I balance logistics and manage driver relations for thousands of Grab partners!"
    },
    careers: [
      {
        title: "Operations Manager",
        subtitle: "Pengurus Operasi",
        description: "They keep businesses running smoothly by coordinating teams and solving problems fast!",
        illustration: "Public/Sales_Manager.png",
        bgColor: "#E3F2FD",
        salary: "RM 5,000 – 9,000 / mo",
        link: "https://schola.org.my/en/directory/all-jobs"
      },
      {
        title: "HR Business Partner",
        subtitle: "Rakan Kongsi HR",
        description: "They help companies build great teams and create a positive workplace culture!",
        illustration: "Public/Human Resource Executive.png",
        bgColor: "#E8F5E9",
        salary: "RM 4,500 – 7,500 / mo",
        link: "https://schola.org.my/en/directory/all-jobs"
      }
    ]
  },
  empathetic_communication: {
    title: "Inspiration Emerald (Empathetic Communication)",
    description: "You have a gift for storytelling and presentation. You break down complex ideas into simple, engaging concepts that motivate others.",
    icon: "campaign",
    roleModel: {
      name: "Syira, 23",
      title: "Learning Designer at Teach for Malaysia",
      nickname: "Syira",
      ambition: "Cartoonist / Teacher",
      passions: ["🎨", "📝", "👩‍🏫"],
      avatar: "Public/role_model_syira.png",
      scholarship: "Petronas Scholarship Recipient",
      salary: "RM 3,800 - RM 5,000 / mo",
      quote: "Drawing simple cartoons to explain science to my siblings was just fun. Now, I design educational curriculum packages used in government schools nationwide!"
    },
    careers: [
      {
        title: "Content Creator",
        subtitle: "Pencipta Kandungan",
        description: "They create engaging videos, stories, and posts that inspire and entertain millions!",
        illustration: "Public/Content Creator.png",
        bgColor: "#FFF3E0",
        salary: "RM 3,500 – 7,000 / mo",
        link: "https://schola.org.my/en/directory/all-jobs"
      },
      {
        title: "Learning Designer",
        subtitle: "Pereka Pembelajaran",
        description: "They design fun and effective lessons that make learning feel like an adventure!",
        illustration: "Public/UI UX Designer.png",
        bgColor: "#F3E5F5",
        salary: "RM 4,000 – 6,500 / mo",
        link: "https://schola.org.my/en/directory/all-jobs"
      }
    ]
  },
  strategic_resource: {
    title: "Logic Sapphire (Resource Management)",
    description: "You are a natural planner. You look at limited resources (time, money, materials) and figure out the absolute best way to utilize them.",
    icon: "query_stats",
    roleModel: {
      name: "Darren, 25",
      title: "Financial Analyst at Shopee",
      nickname: "Darren",
      ambition: "Auditor / Tech Planner",
      passions: ["📊", "🎮", "💰"],
      avatar: "Public/role_model_darren.png",
      scholarship: "Yayasan Sime Darby Scholar",
      salary: "RM 4,500 - RM 5,800 / mo",
      quote: "Stretching a tiny RM 50 school project budget taught me practical optimization. Today, I track millions of ringgit in operational margins!"
    },
    careers: [
      {
        title: "Financial Analyst",
        subtitle: "Penganalisis Kewangan",
        description: "They analyze money flows and help companies make smart financial decisions!",
        illustration: "Public/Analyst (Investment Banker).png",
        bgColor: "#E8F5E9",
        salary: "RM 4,500 – 8,000 / mo",
        link: "https://schola.org.my/en/directory/all-jobs"
      },
      {
        title: "Data Analyst",
        subtitle: "Penganalisis Data",
        description: "They turn raw numbers into powerful insights that drive business strategy!",
        illustration: "Public/Data Analyst.png",
        bgColor: "#E3F2FD",
        salary: "RM 4,000 – 7,500 / mo",
        link: "https://schola.org.my/en/directory/all-jobs"
      }
    ]
  }
};

// App State variables
let userName = "Hero";
let currentStep = 0;
let collectedGems = [];
let selectedOption = null;
let scores = {
  conflict_resolution: 0,
  empathetic_communication: 0,
  strategic_resource: 0
};

// DOM Elements
const screenOnboarding = document.getElementById("screen-onboarding");
const screenBriefing = document.getElementById("screen-briefing");
const screenQuest = document.getElementById("screen-quest");
const screenReveal = document.getElementById("screen-reveal");
const screenResults = document.getElementById("screen-results");

const inputName = document.getElementById("student-name");
const btnStart = document.getElementById("btn-start");
const btnRestart = document.getElementById("btn-restart");
const btnQuestRestart = document.getElementById("btn-quest-restart");
const btnNextLevel = document.getElementById("btn-next-level");
const btnNextLevelNatural = document.getElementById("btn-next-level-natural");
const btnNextLevelSentinel = document.getElementById("btn-next-level-sentinel");
const floatingBtnBar = document.getElementById("floating-btn-bar");

const levelLocationName = document.getElementById("level-location-name");
const scenarioTitle = document.getElementById("scenario-title");
const scenarioDescription = document.getElementById("scenario-description");
const optionsList = document.getElementById("options-list");
const scenarioVisualContainer = document.getElementById("scenario-visual-container");

const chestBox = document.getElementById("chest-box");
const chestIcon = document.getElementById("chest-icon");
const revealStatusTitle = document.getElementById("reveal-status-title");
const revealStatusDesc = document.getElementById("reveal-status-desc");

const userDisplayName = document.getElementById("user-display-name");
const superpowerTitle = document.getElementById("superpower-title");
const superpowerDescription = document.getElementById("superpower-description");
const superpowerIcon = document.getElementById("superpower-icon");

const rmName = document.getElementById("rm-name");
const rmTitle = document.getElementById("rm-title");
const rmScholarship = document.getElementById("rm-scholarship");
const rmSalary = document.getElementById("rm-salary");
const rmQuote = document.getElementById("rm-quote");

// Initialize Event Listeners
if (btnNextLevel) {
  btnNextLevel.disabled = true;
}

// ---- Floating Continue Button Logic ----
let floatObserver = null;
let isButtonFloating = false;

// Move button into the floating bar
function floatButton() {
  if (isButtonFloating) return;
  if (!floatingBtnBar || !btnNextLevel) return;
  isButtonFloating = true;
  // Keep a placeholder height so the layout doesn't collapse
  if (btnNextLevelNatural) btnNextLevelNatural.classList.add("placeholder");
  floatingBtnBar.appendChild(btnNextLevel);
  floatingBtnBar.classList.add("visible");
  floatingBtnBar.removeAttribute("aria-hidden");
}

// Return button to its natural inline position
function landButton() {
  if (!isButtonFloating) return;
  if (!btnNextLevelNatural || !btnNextLevel) return;
  isButtonFloating = false;
  btnNextLevelNatural.appendChild(btnNextLevel);
  btnNextLevelNatural.classList.remove("placeholder");
  if (floatingBtnBar) {
    floatingBtnBar.classList.remove("visible");
    floatingBtnBar.setAttribute("aria-hidden", "true");
  }
}

function setupFloatingButton() {
  // Disconnect any previous observer
  if (floatObserver) {
    floatObserver.disconnect();
    floatObserver = null;
  }
  // Always land before setting up fresh
  landButton();

  if (!btnNextLevelSentinel) return;

  // The scroll container is .app-container
  const scrollRoot = document.querySelector(".app-container");

  floatObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (btnNextLevel && !btnNextLevel.disabled) {
          if (!entry.isIntersecting) {
            floatButton();
          } else {
            landButton();
          }
        } else {
          landButton();
        }
      });
    },
    {
      root: scrollRoot,
      threshold: 0,
      // Start floating when the sentinel scrolls 60px above the bottom edge
      rootMargin: "0px 0px -60px 0px"
    }
  );

  floatObserver.observe(btnNextLevelSentinel);
}
// ---- / Floating Continue Button Logic ----

btnStart.addEventListener("click", () => {
  const name = inputName.value.trim();

  // Mandatory field validation
  if (!name) {
    inputName.classList.add("input-error");
    // Show or create inline error message
    let errMsg = document.getElementById("name-error-msg");
    if (!errMsg) {
      errMsg = document.createElement("p");
      errMsg.id = "name-error-msg";
      errMsg.className = "input-error-msg";
      errMsg.textContent = "Please enter your explorer name to continue! 🙈";
      inputName.parentNode.appendChild(errMsg);
    }
    errMsg.style.display = "block";
    // Shake the input
    inputName.classList.remove("input-shake");
    void inputName.offsetWidth; // force reflow to restart animation
    inputName.classList.add("input-shake");
    inputName.focus();
    return;
  }

  userName = name;

  // Personalize the briefing title
  const briefingTitle = document.getElementById("briefing-title");
  if (briefingTitle) {
    briefingTitle.textContent = `Ready, ${userName}? 🌟`;
  }
  showScreen(screenBriefing);
});

// Clear error state as soon as user starts typing
inputName.addEventListener("input", () => {
  inputName.classList.remove("input-error", "input-shake");
  const errMsg = document.getElementById("name-error-msg");
  if (errMsg) errMsg.style.display = "none";
});


// Begin Quest button on briefing screen
const btnBeginQuest = document.getElementById("btn-begin-quest");
if (btnBeginQuest) {
  btnBeginQuest.addEventListener("click", () => {
    showScreen(screenQuest);
    resetGemInventory();
    loadScenario(0);
  });
}

const resetToOnboarding = () => {
  userName = "Hero";
  currentStep = 0;
  collectedGems = [];
  selectedOption = null;
  scores = {
    conflict_resolution: 0,
    empathetic_communication: 0,
    strategic_resource: 0
  };
  inputName.value = "";
  
  if (btnNextLevel) {
    btnNextLevel.disabled = true;
    btnNextLevel.classList.remove("btn-pulse-active");
    btnNextLevel.innerHTML = `Continue`;
  }
  // Land the button back to its natural position and stop observing
  landButton();
  if (floatObserver) {
    floatObserver.disconnect();
    floatObserver = null;
  }

  
  const btnShowGuardian = document.getElementById("btn-show-guardian");
  const btnExploreCareers = document.getElementById("btn-explore-careers");
  const btnRestartElement = document.getElementById("btn-restart");
  const guardianSection = document.getElementById("guardian-section");

  if (btnShowGuardian) btnShowGuardian.classList.remove("hidden");
  if (btnExploreCareers) btnExploreCareers.classList.add("hidden");
  if (btnRestartElement) btnRestartElement.classList.add("hidden");
  if (guardianSection) guardianSection.classList.add("hidden");
  
  // Reset chest classes for next run
  chestBox.className = "chest-box";
  chestIcon.innerText = "lock";
  revealStatusTitle.innerText = "Inserting Gems...";
  revealStatusDesc.innerText = "Unlocking the Chest of Talents";
  
  showScreen(screenOnboarding);
};

btnRestart.addEventListener("click", resetToOnboarding);
btnQuestRestart.addEventListener("click", resetToOnboarding);

// Helpers
function showScreen(screen) {
  const container = document.querySelector(".app-container");
  if (container) {
    container.scrollTop = 0;
  }
  // Always land the floating button
  landButton();
  // If navigating away from the quest screen, stop observing so the
  // IntersectionObserver doesn't re-trigger when #screen-quest gets hidden
  if (screen !== screenQuest) {
    if (floatObserver) {
      floatObserver.disconnect();
      floatObserver = null;
    }
    if (floatingBtnBar) floatingBtnBar.classList.remove("visible");
  }
  [screenOnboarding, screenBriefing, screenQuest, screenReveal, screenResults].forEach(s => {
    s.classList.remove("active");
  });
  screen.classList.add("active");
}

function resetGemInventory() {
  const placeholders = ["🌉", "🧗", "🎪"];
  for (let i = 1; i <= 3; i++) {
    const slot = document.getElementById(`slot-${i}`);
    slot.className = "gem-slot";
    slot.innerHTML = `<span class="gem-inactive-emoji">${placeholders[i - 1]}</span>`;
  }
  // Reset progress connectors
  for (let i = 1; i <= 2; i++) {
    const connector = document.getElementById(`connector-${i}`);
    if (connector) connector.classList.remove("filled");
  }
}

function loadScenario(index) {
  const container = document.querySelector(".app-container");
  if (container) {
    container.scrollTop = 0;
  }
  currentStep = index;
  const currentScenario = scenarios[index];
  
  // Reset selection states
  selectedOption = null;
  btnNextLevel.disabled = true;
  btnNextLevel.classList.remove("btn-pulse-active");
  // Land the button before changing text / re-rendering
  landButton();
  if (index === scenarios.length - 1) {
    btnNextLevel.innerHTML = `Unlock Chest <span class="material-icons">lock_open</span>`;
  } else {
    btnNextLevel.innerHTML = `Continue`;
  }
  
  // Highlight the current level slot
  const currentSlot = document.getElementById(`slot-${index + 1}`);
  if (currentSlot) {
    currentSlot.classList.add("current");
  }
  
  // Location text parsing
  const locParts = currentScenario.location.split(":");
  if (locParts.length >= 2) {
    const levelMatch = locParts[0].match(/Location \d+/i);
    const levelText = levelMatch ? levelMatch[0].replace(/Location/i, "Level") : "Level " + (index + 1);
    document.getElementById("level-number-label").innerText = levelText;
    document.getElementById("level-location-name").innerText = locParts[1].trim();
  } else {
    document.getElementById("level-number-label").innerText = "Level " + (index + 1);
    document.getElementById("level-location-name").innerText = currentScenario.location;
  }
  
  // Load texts
  scenarioTitle.innerText = currentScenario.title;
  scenarioDescription.innerText = currentScenario.description;
  
  // Set personalized instruction
  const instructionLabel = document.getElementById("instruction-label");
  if (instructionLabel) {
    instructionLabel.innerText = `What will you do, ${userName}?`;
  }
  
  // Render Dynamic Visual Card
  renderVisual(currentScenario.visualType);
  
  // Clear and load options
  optionsList.innerHTML = "";
  currentScenario.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `
      <div class="option-select-indicator"></div>
      <span class="option-text">${opt.text}</span>
    `;
    btn.addEventListener("click", () => {
      const allBtns = optionsList.querySelectorAll(".option-btn");
      allBtns.forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedOption = opt;

      // Enable next button
      btnNextLevel.disabled = false;
      btnNextLevel.classList.add("btn-pulse-active");

      // Re-trigger the observer so it immediately floats if needed
      if (floatObserver && btnNextLevelSentinel) {
        floatObserver.unobserve(btnNextLevelSentinel);
        floatObserver.observe(btnNextLevelSentinel);
      }
    });
    optionsList.appendChild(btn);
  });

  // Start observing for floating button after options are rendered
  setupFloatingButton();
}

// Next / Confirm button listener
btnNextLevel.addEventListener("click", () => {
  if (!selectedOption) return;
  
  // Record gem selection
  collectedGems.push(selectedOption.gem);
  
  // Update inventory slot visually
  const slot = document.getElementById(`slot-${currentStep + 1}`);
  if (slot) {
    slot.classList.remove("current");
    slot.classList.add("active", selectedOption.gem);
  }
  // Fill the connector that follows this slot (progress line advances)
  const connector = document.getElementById(`connector-${currentStep + 1}`);
  if (connector) connector.classList.add("filled");
  
  // Score updates
  scores[selectedOption.dimension] += selectedOption.weight;
  
  // Transition to next screen/level
  if (currentStep + 1 < scenarios.length) {
    loadScenario(currentStep + 1);
  } else {
    processResults();
  }
});

function renderVisual(type) {
  scenarioVisualContainer.innerHTML = "";
  
  if (type === "canteen") {
    // Render Canteen visual using the generated 2D cartoon image
    scenarioVisualContainer.innerHTML = `
      <div class="canteen-visual">
        <img src="Public/canteen_option_a.png" alt="Aiman at the Canteen" class="canteen-visual-img">
      </div>
    `;
  } else if (type === "chat") {
    // Render Chat mockup inside a phone bezel frame
    scenarioVisualContainer.innerHTML = `
      <div class="phone-mockup">
        <div class="phone-status-bar">
          <span class="status-time">09:41</span>
          <div class="status-icons">
            <span class="material-icons status-icon">signal_cellular_4_bar</span>
            <span class="material-icons status-icon">wifi</span>
            <span class="material-icons status-icon">battery_full</span>
          </div>
        </div>
        <div class="phone-chat-header">
          <span class="material-icons back-arrow">arrow_back</span>
          <div class="chat-group-info">
            <span class="chat-group-name">Group Project 📚</span>
            <span class="chat-group-status">Mei Ling, Hafiz, You</span>
          </div>
        </div>
        <div class="chat-visual" id="chat-visual-container">
          <div class="chat-time-separator">Yesterday</div>
          <div class="chat-bubble incoming">
            <span class="chat-name">Mei Ling</span>
            We need to finish slides 5 to 10 today but no one is answering... 😭
          </div>
          <div class="chat-bubble incoming">
            <span class="chat-name">Hafiz</span>
            Yeah, the deadline is literally tomorrow morning.
          </div>
          <div class="chat-time-separator">Today</div>
          <div class="chat-bubble outgoing">
            <span class="chat-name">You</span>
            Hey guys, I finished my part. Are you guys editing yours?
          </div>
          <div class="chat-bubble outgoing">
            <span class="chat-name">You</span>
            Hello??? We have 12 hours left. 🥺
            <span class="message-status">Sent ✓</span>
          </div>
        </div>
        
        <!-- Animated Scroll Hint Overlay -->
        <div class="chat-scroll-hint" id="chat-scroll-hint">
          <span class="material-icons" style="font-size: 0.85rem;">keyboard_double_arrow_down</span>
          <span>scroll to read</span>
        </div>

        <div class="phone-chat-input">
          <div class="input-placeholder">Type a message...</div>
          <span class="material-icons send-btn">send</span>
        </div>
      </div>
    `;

    // Hide scroll hint once scrolled
    const chatVisual = document.getElementById("chat-visual-container");
    const scrollHint = document.getElementById("chat-scroll-hint");
    if (chatVisual && scrollHint) {
      chatVisual.addEventListener("scroll", () => {
        if (chatVisual.scrollTop > 5) {
          scrollHint.classList.add("hidden");
        } else {
          scrollHint.classList.remove("hidden");
        }
      });
    }
  } else if (type === "spreadsheet") {
    // Render Hari Kantin bubble tea stall inventory table
    scenarioVisualContainer.innerHTML = `
      <div class="spreadsheet-visual">
        <table class="sheet-table">
          <thead>
            <tr>
              <th>Stall Item</th>
              <th>Unit Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tea Leaves & Pearls</td>
              <td>RM 30.00</td>
            </tr>
            <tr>
              <td>Plastic Cups & Straws</td>
              <td>RM 15.00</td>
            </tr>
            <tr class="total-row">
              <td>Total Expenses</td>
              <td>RM 45.00</td>
            </tr>
            <tr class="balance-row">
              <td>Remaining Capital (from RM 50)</td>
              <td>RM 5.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }
}

function processResults() {
  showScreen(screenReveal);
  
  // Step 1: Shaking the Chest
  setTimeout(() => {
    chestBox.classList.add("shake");
    revealStatusTitle.innerText = "We got all 3 gems! 💎";
    revealStatusDesc.innerText = "Say: 'UNLOCK THE CHEST!'";
  }, 1000);
  
  // Step 2: Unlocking the Chest
  setTimeout(() => {
    chestBox.classList.remove("shake");
    chestBox.classList.add("open");
    chestIcon.innerText = "lock_open";
    revealStatusTitle.innerText = "Hooray! Chest Unlocked! 🎉";
    revealStatusDesc.innerText = "Your inner superpowers are popping out!";
  }, 2200);
  
  // Step 3: Render results
  setTimeout(() => {
    // Determine highest scored superpower
    let topDimension = "conflict_resolution";
    let maxScore = -1;
    for (const key in scores) {
      if (scores[key] > maxScore) {
        maxScore = scores[key];
        topDimension = key;
      }
    }
    
    // REDESIGNED Strength details matching Screen 3 mockup layout
    const strengthDetails = {
      empathetic_communication: {
        title: "Natural Connector",
        description: "You have a natural talent to understand and connect with other people's hearts.",
        icon: "favorite",
        tags: ["Empathy", "Communication", "Leadership"],
        quote: `"The actions you chose today — sharing your meal, listening to your friends, connecting with others — that is your true strength."`
      },
      conflict_resolution: {
        title: "Harmony Builder",
        description: "You naturally bring harmony to tense situations and help friends resolve arguments.",
        icon: "handshake",
        tags: ["Negotiation", "Harmony", "Teamwork"],
        quote: `"The choices you made today — negotiating with vendors, bringing peace to disputes — that is your true strength."`
      },
      strategic_resource: {
        title: "Smart Planner",
        description: "You maximize limited resources to solve complex structural challenges.",
        icon: "query_stats",
        tags: ["Logic", "Analysis", "Planning"],
        quote: `"The calculations you made today — stretching budgets, dividing resources — that is your true strength."`
      }
    };

    const details = strengthDetails[topDimension];
    const superpower = superpowers[topDimension];
    
    // Redesigned Strength Card DOM bindings
    superpowerTitle.innerText = details.title;
    superpowerDescription.innerText = details.description;
    if (superpowerIcon) superpowerIcon.innerText = details.icon;
    
    // Apply dynamic colored theme classes
    const strengthCard = document.querySelector(".strength-card");
    if (strengthCard) {
      strengthCard.className = "strength-card " + topDimension;
    }
    
    // Render tag pills dynamically
    const tagsRow = document.getElementById("strength-tags");
    if (tagsRow) {
      tagsRow.innerHTML = "";
      const colors = ["tag-purple", "tag-teal", "tag-amber"];
      details.tags.forEach((tag, i) => {
        const span = document.createElement("span");
        span.className = `tag-pill ${colors[i] || "tag-purple"}`;
        span.innerText = tag;
        tagsRow.appendChild(span);
      });
    }
    
    // Render Ola quote bubble text
    const quoteText = document.getElementById("strength-quote-text");
    if (quoteText) {
      quoteText.innerText = details.quote;
    }
    
    // Render matched role model
    document.getElementById("rm-name").innerText = superpower.roleModel.name;
    document.getElementById("rm-title").innerText = superpower.roleModel.title;
    document.getElementById("rm-avatar-img").src = superpower.roleModel.avatar;
    document.getElementById("rm-nickname").innerText = superpower.roleModel.nickname;
    document.getElementById("rm-ambition").innerText = superpower.roleModel.ambition;
    
    const passionsContainer = document.getElementById("rm-passions");
    if (passionsContainer) {
      passionsContainer.innerHTML = superpower.roleModel.passions.map(emoji => `<span class="passion-emoji">${emoji}</span>`).join("");
    }
    
    rmScholarship.innerText = superpower.roleModel.scholarship;
    rmSalary.innerText = superpower.roleModel.salary;
    rmQuote.innerText = `"${superpower.roleModel.quote}"`;

    // Render Career Cards
    const careerContainer = document.getElementById("career-cards-container");
    if (careerContainer && superpower.careers) {
      careerContainer.innerHTML = superpower.careers.map(career => `
        <div class="career-card">
          <div class="career-card-illustration" style="background:${career.bgColor}">
            <img src="${career.illustration}" alt="${career.title} illustration" class="career-card-img">
            <span class="career-bookmark material-icons">bookmark_border</span>
          </div>
          <div class="career-card-body">
            <div class="career-title">${career.title}</div>
            <div class="career-subtitle">${career.subtitle}</div>
            <p class="career-description">${career.description}</p>
            <div class="career-salary-row">
              <span class="career-salary-label">Starting salary:</span>
              <span class="career-salary-value">${career.salary}</span>
            </div>
            <a href="${career.link}" target="_blank" class="career-learn-more">
              Learn More <span class="material-icons" style="font-size:0.85rem;vertical-align:middle;">north_east</span>
            </a>
          </div>
        </div>
      `).join("");
    }
    
    showScreen(screenResults);
  }, 3800);
}

// Interactive button click to show the Career Guardian section
const btnShowGuardian = document.getElementById("btn-show-guardian");
const btnExploreCareers = document.getElementById("btn-explore-careers");
const btnRestartElement = document.getElementById("btn-restart");
const guardianSection = document.getElementById("guardian-section");

if (btnShowGuardian) {
  btnShowGuardian.addEventListener("click", () => {
    if (guardianSection) {
      guardianSection.classList.remove("hidden");
    }
    btnShowGuardian.classList.add("hidden");
    if (btnExploreCareers) {
      btnExploreCareers.classList.remove("hidden");
    }
    if (btnRestartElement) {
      btnRestartElement.classList.remove("hidden");
    }
    
    // Scroll container down smoothly to show guardian card
    const container = document.querySelector(".app-container");
    if (container) {
      setTimeout(() => {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: "smooth"
        });
      }, 100);
    }
  });
}
