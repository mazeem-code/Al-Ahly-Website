const main = document.querySelector("main");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

// Players array
const players = [
    { id: 1, name: "Emam Ashour", position: "Midfielder" },
    { id: 2, name: "Marwan Attia", position: "Midfielder" },
    { id: 3, name: "Yasser Ibrahim", position: "Defender" },
    { id: 4, name: "Mohamed El Shenawy", position: "GoalKeepers" },
    { id: 5, name: "Ahmed Sayed Zizo", position: "Wingers" }
];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let activities = JSON.parse(localStorage.getItem("activities")) || [];

// Save data
function saveData() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
    localStorage.setItem("activities", JSON.stringify(activities));
}

// Add activity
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

if (main) {

    // DOM traversal
    const firstSection = main.children[0];

    if (firstSection) {
        const parent = firstSection.parentElement;
        const nextSection = firstSection.nextElementSibling;
    }

    // Create Fan Zone
    const section = document.createElement("section");
    section.id = "fanZone";
    section.classList.add("container", "my-5");

    const title = document.createElement("h2");
    title.textContent = "Al Ahly Fan Zone";

    const searchTitle = document.createElement("h3");
    searchTitle.textContent = "Search Players";

    const playerSearch = document.createElement("input");
    playerSearch.setAttribute("type", "text");
    playerSearch.setAttribute("placeholder", "Search players...");
    playerSearch.classList.add("form-control");
    playerSearch.id = "playerSearch";

    const playerList = document.createElement("div");
    playerList.id = "playerList";
    playerList.classList.add("row", "my-3");

    const favoriteTitle = document.createElement("h3");
    favoriteTitle.textContent = "Favorite Players";

    const favoriteList = document.createElement("ul");
    favoriteList.id = "favoriteList";
    favoriteList.classList.add("list-group", "mb-4");

    const faqTitle = document.createElement("h3");
    faqTitle.textContent = "Frequently Asked Questions";

    const faqList = document.createElement("div");
    faqList.id = "faqList";
    faqList.classList.add("mb-4");

    const activityTitle = document.createElement("h3");
    activityTitle.textContent = "Recent Activities";

    const activityList = document.createElement("ul");
    activityList.id = "activityList";
    activityList.classList.add("list-group", "mb-3");

    const clearButton = document.createElement("button");
    clearButton.textContent = "Clear Activities";
    clearButton.setAttribute("type", "button");
    clearButton.dataset.action = "clear";
    clearButton.classList.add("btn", "btn-secondary");

    const themeButton = document.createElement("button");
    themeButton.textContent = "Dark Mode";
    themeButton.setAttribute("type", "button");
    themeButton.dataset.action = "theme";
    themeButton.classList.add("btn", "btn-dark", "ms-2");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    }

    section.append(
        title,
        searchTitle,
        playerSearch,
        playerList,
        favoriteTitle,
        favoriteList,
        faqTitle,
        faqList,
        activityTitle,
        activityList,
        clearButton,
        themeButton
    );

    main.append(section);

    // Display players
    function renderPlayers(list = players) {
        playerList.textContent = "";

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
            button.setAttribute("type", "button");
            button.dataset.action = "favorite";
            button.dataset.playerId = player.id;
            button.classList.add("btn", "btn-danger");

            button.textContent = favorites.includes(player.id)
                ? "Remove Favorite"
                : "Add Favorite";

            box.append(name, position, button);
            card.append(box);
            playerList.append(card);
        });
    }

    // Display favorite players
    function renderFavorites() {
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
    function renderActivities() {
        activityList.textContent = "";

        activities.forEach(activity => {
            const li = document.createElement("li");
            li.classList.add(
                "list-group-item",
                "d-flex",
                "justify-content-between"
            );

            li.dataset.activityId = activity.id;

            const text = document.createElement("span");
            text.textContent = activity.text;

            const button = document.createElement("button");
            button.textContent = "Delete";
            button.setAttribute("type", "button");
            button.dataset.action = "delete-activity";
            button.classList.add("btn", "btn-danger", "btn-sm");

            li.append(text, button);
            activityList.append(li);
        });
    }

    // Render all data
    function render() {
        renderPlayers();
        renderFavorites();
        renderActivities();
    }

    render();

    // Search players
    playerSearch.addEventListener("input", function(e) {
        const value = e.target.value.toLowerCase();

        const filtered = players.filter(player =>
            player.name.toLowerCase().includes(value)
        );

        renderPlayers(filtered);
    });

    // Search key event
    playerSearch.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            addActivity("Searched for: " + playerSearch.value);
        }
    });

    // FAQ questions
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

    // Display FAQ
    questions.forEach(faq => {
        const item = document.createElement("div");
        item.classList.add("border", "p-3", "mb-2");

        const question = document.createElement("button");
        question.textContent = faq.question;
        question.setAttribute("type", "button");
        question.dataset.action = "faq";
        question.classList.add("btn", "w-100", "text-start");

        const answer = document.createElement("p");
        answer.textContent = faq.answer;
        answer.style.display = "none";

        item.append(question, answer);
        faqList.append(item);
    });

    // Event delegation
    main.addEventListener("click", function(e) {
        const button = e.target.closest("button[data-action]");

        if (!button) return;

        const action = button.dataset.action;

        // Favorite players
        if (action === "favorite") {
            const id = Number(button.dataset.playerId);

            if (favorites.includes(id)) {
                favorites = favorites.filter(item => item !== id);
            } else {
                favorites.push(id);
            }

            saveData();
            render();
            addActivity("Updated favorite players");
        }

        // FAQ
        if (action === "faq") {
            const answer = button.nextElementSibling;
            const opened = answer.style.display === "none";

            answer.style.display = opened ? "block" : "none";
            button.classList.toggle("active", opened);
        }

        // Delete activity
        if (action === "delete-activity") {
            const li = button.closest("li");
            const id = Number(li.dataset.activityId);

            activities = activities.filter(item => item.id !== id);

            li.remove();
            saveData();
        }

        // Clear activities
        if (action === "clear") {
            activities = [];
            saveData();
            renderActivities();
        }

        // Dark mode
        if (action === "theme") {
            document.body.classList.toggle("dark-mode");

            const dark = document.body.classList.contains("dark-mode");

            localStorage.setItem("theme", dark ? "dark" : "light");

            button.textContent = dark ? "Light Mode" : "Dark Mode";
        }
    });

    // Search tables
    document.querySelectorAll("table").forEach(table => {
        const rows = table.querySelectorAll("tbody tr");

        if (rows.length > 0) {
            const search = document.createElement("input");

            search.setAttribute("type", "text");
            search.setAttribute("placeholder", "Search matches...");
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

// Contact form validation
const phoneInput = document.getElementById("phone");

if (phoneInput) {
    const form = phoneInput.closest("form");

    if (form) {
        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const messageInput = document.getElementById("message");

        phoneInput.setAttribute("required", "true");
        form.setAttribute("novalidate", "true");

        const messageBox = document.createElement("p");
        messageBox.id = "formMessage";
        messageBox.style.marginTop = "10px";

        form.append(messageBox);

        // Validate contact form
        form.addEventListener("submit", function(e) {
            e.preventDefault();

            const formData = new FormData(form);

            const name = String(formData.get("name") || "").trim();
            const email = String(formData.get("email") || "").trim();
            const phone = String(formData.get("phone") || "").trim();
            const message = String(formData.get("message") || "").trim();

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phonePattern = /^01[0125][0-9]{8}$/;

            messageBox.textContent = "";

            if (!name || !email || !phone || !message) {
                messageBox.textContent =
                    "Please fill in all required fields.";
                messageBox.style.color = "red";
                return;
            }

            if (!emailPattern.test(email)) {
                messageBox.textContent = "Enter a valid email address.";
                messageBox.style.color = "red";
                emailInput.classList.add("is-invalid");
                return;
            }

            if (!phonePattern.test(phone)) {
                messageBox.textContent =
                    "Enter a valid Egyptian mobile number (11 digits).";

                messageBox.style.color = "red";
                phoneInput.classList.add("is-invalid");
                return;
            }

            emailInput.classList.remove("is-invalid");
            phoneInput.classList.remove("is-invalid");

            messageBox.textContent =
                "Thank you " + name + "! Your message was received.";

            messageBox.style.color = "green";

            if (main) {
                addActivity("Submitted contact form");
            }

            form.reset();
        });

        // Clear validation messages
        form.addEventListener("input", function(e) {
            if (e.target.matches("input, textarea")) {
                messageBox.textContent = "";
                e.target.classList.remove("is-invalid");
            }
        });
    }
}

// Dark mode styles
const style = document.createElement("style");

style.textContent = `
    body.dark-mode {
        background-color: #181818 !important;
        color: #f5f5f5 !important;
    }

    body.dark-mode main,
    body.dark-mode .content-section,
    body.dark-mode #fanZone {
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
    body.dark-mode legend {
        color: #f5f5f5 !important;
    }

    body.dark-mode .card,
    body.dark-mode .list-group-item,
    body.dark-mode fieldset,
    body.dark-mode .border {
        background-color: #303030 !important;
        color: #f5f5f5 !important;
        border-color: #555 !important;
    }

    body.dark-mode table {
        background-color: #303030 !important;
        color: #f5f5f5 !important;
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
