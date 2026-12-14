const main = document.querySelector("main");
const pageTitle = document.querySelector("h1");
const allImages = document.querySelectorAll("img");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

const players = [
    { id: 1, name: "Emam Ashour", position: "Midfielder" },
    { id: 2, name: "Marwan Attia", position: "Midfielder" },
    { id: 3, name: "Yasser Ibrahim", position: "Defender" },
    { id: 4, name: "Mohamed El Shenawy", position: "GoalKeepers" },
    { id: 5, name: "Mostafe Shobeir", position: "Goalkeepers" },
    { id: 6, name: "Ahmed Sayed Zizo", position: "Wingers" },
];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let activities = JSON.parse(localStorage.getItem("activities")) || [];

// Save data
function saveData() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
    localStorage.setItem("activities", JSON.stringify(activities));
}

if (main && main.children.length > 0) {
    const firstSection = main.children[0];
    const parent = firstSection.parentElement;
    const nextSection = firstSection.nextElementSibling;
}

if (main) {
    const section = document.createElement("section");
    section.id = "fanZone";
    section.classList.add("container", "my-5");

    section.innerHTML = `
        <h2>Al Ahly Fan Zone</h2>

        <h3>Search Players</h3>
        <input type="text" id="playerSearch"
               class="form-control"
               placeholder="Search players...">

        <div id="playerList" class="row my-3"></div>

        <h3>Favorite Players</h3>
        <ul id="favoriteList" class="list-group mb-4"></ul>

        <h3>Frequently Asked Questions</h3>
        <div id="faqList" class="mb-4"></div>

        <h3>Recent Activities</h3>
        <ul id="activityList" class="list-group mb-3"></ul>

        <button type="button" data-action="clear"
                class="btn btn-secondary">
            Clear Activities
        </button>

        <button type="button" id="themeButton"
                data-action="theme" class="btn btn-dark">
            Dark Mode
        </button>
    `;

    main.append(section);

    const themeButton = document.getElementById("themeButton");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    }

    const activityTemplate = document.createElement("template");

    activityTemplate.innerHTML = `
        <li class="list-group-item d-flex justify-content-between">
            <span class="activity-text"></span>
            <button class="btn btn-danger btn-sm"
                    data-action="delete-activity">
                Delete
            </button>
        </li>
    `;

    // Display players
    function renderPlayers(list = players) {
        const playerList = document.getElementById("playerList");
        playerList.textContent = "";

        const fragment = document.createDocumentFragment();

        list.forEach(player => {
            const card = document.createElement("div");
            card.classList.add("col-md-4", "mb-3");

            const box = document.createElement("div");
            box.classList.add("card", "p-3");

            const name = document.createElement("h4");
            name.textContent = player.name;

            const position = document.createElement("p");
            position.textContent = player.position;

            const button = document.createElement("button");
            button.classList.add("btn", "btn-danger");

            button.textContent = favorites.includes(player.id)
                ? "Remove Favorite"
                : "Add Favorite";

            button.setAttribute("type", "button");
            button.dataset.action = "favorite";
            button.dataset.playerId = player.id;

            box.append(name, position, button);
            card.append(box);
            fragment.append(card);
        });

        playerList.append(fragment);
    }

    // Display favorite players
    function renderFavorites() {
        const favoriteList = document.getElementById("favoriteList");
        favoriteList.textContent = "";

        if (favorites.length === 0) {
            favoriteList.textContent = "No favorite players.";
            return;
        }

        favorites.forEach(id => {
            const player = players.find(item => item.id === id);

            if (player) {
                const li = document.createElement("li");
                li.classList.add("list-group-item");
                li.textContent = player.name;
                favoriteList.append(li);
            }
        });
    }

    // Display activities
    function render() {
        const activityList = document.getElementById("activityList");
        activityList.textContent = "";

        const fragment = document.createDocumentFragment();

        activities.forEach(activity => {
            const item = activityTemplate.content.cloneNode(true);
            const li = item.querySelector("li");

            li.dataset.activityId = activity.id;
            li.querySelector(".activity-text").textContent = activity.text;

            fragment.append(item);
        });

        activityList.append(fragment);
    }

    // Add a new activity
    function addActivity(message) {
        activities.unshift({
            id: Date.now(),
            text: message
        });

        if (activities.length > 20) {
            activities.pop();
        }

        saveData();
        render();
    }

    renderPlayers();
    renderFavorites();
    render();

    const playerSearch = document.getElementById("playerSearch");

    // Search players
    playerSearch.addEventListener("input", function(e) {
        const value = e.target.value.toLowerCase();

        const filtered = players.filter(player =>
            player.name.toLowerCase().includes(value)
        );

        renderPlayers(filtered);
    });

    // Handle Enter key
    playerSearch.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            addActivity("Searched for: " + playerSearch.value);
        }
    });

    const questions = [
        {
            question: "When was Al Ahly founded?",
            answer: "Al Ahly was founded on 24 April 1907."
        },
        {
            question: "Where is Al Ahly located?",
            answer: "Al Ahly is located in Cairo, Egypt."
        },
        {
            question: "What are the club colors?",
            answer: "Red and white."
        }
    ];

    const faqList = document.getElementById("faqList");

    // Display FAQ questions
    questions.forEach(faq => {
        const item = document.createElement("div");
        item.classList.add("border", "p-3", "mb-2");

        const question = document.createElement("button");
        question.classList.add("btn", "w-100", "text-start");
        question.textContent = faq.question;
        question.dataset.action = "faq";
        question.setAttribute("type", "button");

        const answer = document.createElement("p");
        answer.textContent = faq.answer;
        answer.style.display = "none";

        item.append(question, answer);
        faqList.append(item);
    });

    // Handle interactive buttons
    main.addEventListener("click", function(e) {
        const button = e.target.closest("button[data-action]");

        if (!button) return;

        const action = button.dataset.action;

        if (action === "favorite") {
            const id = Number(button.dataset.playerId);

            if (favorites.includes(id)) {
                favorites = favorites.filter(item => item !== id);
            } else {
                favorites.push(id);
            }

            saveData();
            renderPlayers();
            renderFavorites();
            addActivity("Updated favorite players");
        }

        if (action === "faq") {
            const answer = button.nextElementSibling;
            const opened = answer.style.display === "none";

            answer.style.display = opened ? "block" : "none";
            button.classList.toggle("active", opened);
        }

        if (action === "delete-activity") {
            const li = button.closest("li");
            const id = Number(li.dataset.activityId);

            activities = activities.filter(item => item.id !== id);

            li.remove();
            saveData();
        }

        if (action === "clear") {
            activities = [];
            saveData();
            render();
        }

        if (action === "theme") {
            document.body.classList.toggle("dark-mode");

            const dark = document.body.classList.contains("dark-mode");

            localStorage.setItem("theme", dark ? "dark" : "light");

            button.textContent = dark ? "Light Mode" : "Dark Mode";
            button.style.backgroundColor = dark ? "#b00000" : "#222";
        }
    });

    // Contact form validation
    const form = document.querySelector("form");

    if (form) {
        form.setAttribute("novalidate", "true");

        const messageBox = document.createElement("p");
        messageBox.id = "formMessage";
        form.append(messageBox);

        const phoneInput = form.querySelector("#phone") ||
                           form.querySelector('[name="phone"]');

        form.addEventListener("submit", function(e) {
            e.preventDefault();

            const formData = new FormData(form);

            const name = String(formData.get("name") || "").trim();
            const email = String(formData.get("email") || "").trim();
            const message = String(formData.get("message") || "").trim();

            const phone = phoneInput
                ? phoneInput.value.trim()
                : "";

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phonePattern = /^01[0125][0-9]{8}$/;

            if (!name || !email || !message || !phone) {
                messageBox.textContent =
                    "Please fill in all required fields.";

                messageBox.style.color = "red";
                return;
            }

            if (!emailPattern.test(email)) {
                messageBox.textContent = "Enter a valid email.";
                messageBox.style.color = "red";
                return;
            }

            if (!phoneInput || !phonePattern.test(phone)) {
                messageBox.textContent =
                    "Enter a valid Egyptian mobile number (11 digits).";

                messageBox.style.color = "red";

                if (phoneInput) {
                    phoneInput.classList.add("is-invalid");
                }

                return;
            }

            phoneInput.classList.remove("is-invalid");

            messageBox.textContent =
                "Thank you " + name + "! Your message was received.";

            messageBox.style.color = "green";

            addActivity("Submitted contact form");
            form.reset();
        });

        // Clear validation message while typing
        form.addEventListener("input", function(e) {
            if (e.target.matches("input, textarea")) {
                messageBox.textContent = "";
                e.target.classList.remove("is-invalid");
            }
        });
    }

    // Search tables
    document.querySelectorAll("table").forEach(table => {
        const rows = table.querySelectorAll("tbody tr");

        if (rows.length > 0) {
            const search = document.createElement("input");

            search.type = "text";
            search.placeholder = "Search matches...";
            search.classList.add("form-control", "mb-3");

            table.parentElement.prepend(search);

            search.addEventListener("input", function(e) {
                const value = e.target.value.toLowerCase();

                rows.forEach(row => {
                    row.style.display =
                        row.textContent.toLowerCase().includes(value)
                        ? ""
                        : "none";
                });
            });
        }
    });
}

// Apply dark mode styles
const style = document.createElement("style");

style.textContent = `
    body.dark-mode {
        background-color: #181818 !important;
        color: #f5f5f5 !important;
    }

    body.dark-mode main,
    body.dark-mode section,
    body.dark-mode .content-section,
    body.dark-mode .container {
        background-color: #242424 !important;
        color: #f5f5f5 !important;
    }

    body.dark-mode h1,
    body.dark-mode h2,
    body.dark-mode h3,
    body.dark-mode h4,
    body.dark-mode h5,
    body.dark-mode p,
    body.dark-mode li,
    body.dark-mode label,
    body.dark-mode td,
    body.dark-mode th,
    body.dark-mode span,
    body.dark-mode legend,
    body.dark-mode figcaption {
        color: #f5f5f5 !important;
    }

    body.dark-mode .card,
    body.dark-mode .bg-white,
    body.dark-mode .bg-light,
    body.dark-mode article,
    body.dark-mode .list-group-item,
    body.dark-mode .border,
    body.dark-mode fieldset {
        background-color: #303030 !important;
        color: #f5f5f5 !important;
        border-color: #555 !important;
    }

    body.dark-mode .table {
        --bs-table-bg: #303030;
        --bs-table-color: #f5f5f5;
        --bs-table-striped-bg: #383838;
        --bs-table-striped-color: #fff;
        --bs-table-border-color: #555;
    }

    body.dark-mode input,
    body.dark-mode textarea,
    body.dark-mode select {
        background-color: #333 !important;
        color: #fff !important;
        border-color: #666 !important;
    }

    body.dark-mode input::placeholder,
    body.dark-mode textarea::placeholder {
        color: #bbb !important;
    }

    body.dark-mode a {
        color: #ff7777 !important;
    }

    body.dark-mode .navbar {
        background-color: #222 !important;
    }

    body.dark-mode .text-dark,
    body.dark-mode .text-muted {
        color: #eee !important;
    }

    body.dark-mode img {
        opacity: 1 !important;
    }
`;

document.head.append(style);
