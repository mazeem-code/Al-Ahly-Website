const main = document.querySelector("main");

// Dark mode
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

// Players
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

// Create element
function create(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;

    if (className) {
        element.classList.add(...className.split(" "));
    }

    return element;
}

// Render players
function renderPlayers(list = players) {
    const playerList = document.getElementById("playerList");
    if (!playerList) return;

    playerList.textContent = "";

    list.forEach(player => {
        const card = create("div", "", "col-md-4 mb-3");
        const box = create("div", "", "card p-3");
        const name = create("h4", player.name);
        const position = create("p", player.position);

        const button = create(
            "button",
            favorites.includes(player.id) ? "Remove Favorite" : "Add Favorite",
            "btn btn-danger"
        );

        button.type = "button";
        button.dataset.action = "favorite";
        button.dataset.playerId = player.id;

        box.append(name, position, button);
        card.append(box);
        playerList.append(card);
    });
}

// Render favorites
function renderFavorites() {
    const list = document.getElementById("favoriteList");
    if (!list) return;

    list.textContent = "";

    if (favorites.length === 0) {
        list.textContent = "No favorite players.";
        return;
    }

    favorites.forEach(id => {
        const player = players.find(item => item.id === id);

        if (player) {
            list.append(create("li", player.name, "list-group-item"));
        }
    });
}

// Render activities
function renderActivities() {
    const list = document.getElementById("activityList");
    if (!list) return;

    list.textContent = "";

    activities.forEach(activity => {
        const item = create(
            "li", "", "list-group-item d-flex justify-content-between"
        );

        item.dataset.activityId = activity.id;

        const text = create("span", activity.text);
        const button = create("button", "Delete", "btn btn-danger btn-sm");

        button.type = "button";
        button.dataset.action = "delete";

        item.append(text, button);
        list.append(item);
    });
}

// Render all
function render() {
    renderPlayers();
    renderFavorites();
    renderActivities();
}

// Add activity
function addActivity(text) {
    activities.unshift({
        id: Date.now(),
        text: text
    });

    if (activities.length > 20) {
        activities.pop();
    }

    saveData();
    render();
}

if (main) {

    // DOM traversal
    const first = main.children[0];

    if (first) {
        const parent = first.parentElement;
        const next = first.nextElementSibling;
    }

    // Fan Zone
    const section = create("section", "", "container my-5");
    section.id = "fanZone";

    const title = create("h2", "Al Ahly Fan Zone");
    const searchTitle = create("h3", "Search Players");

    const search = create("input", "", "form-control");
    search.id = "playerSearch";
    search.placeholder = "Search players...";

    const playerList = create("div", "", "row my-3");
    playerList.id = "playerList";

    const favoriteTitle = create("h3", "Favorite Players");
    const favoriteList = create("ul", "", "list-group mb-4");
    favoriteList.id = "favoriteList";

    const faqTitle = create("h3", "Frequently Asked Questions");
    const faqList = create("div", "", "mb-4");
    faqList.id = "faqList";

    const activityTitle = create("h3", "Recent Activities");
    const activityList = create("ul", "", "list-group mb-3");
    activityList.id = "activityList";

    const clear = create("button", "Clear Activities", "btn btn-secondary");
    clear.type = "button";
    clear.dataset.action = "clear";

    const theme = create(
        "button",
        document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode",
        "btn btn-dark ms-2"
    );

    theme.type = "button";
    theme.dataset.action = "theme";

    section.append(
        title, searchTitle, search, playerList,
        favoriteTitle, favoriteList,
        faqTitle, faqList,
        activityTitle, activityList,
        clear, theme
    );

    main.append(section);

    // Search players
    search.addEventListener("input", e => {
        const value = e.target.value.toLowerCase();

        const filtered = players.filter(player =>
            player.name.toLowerCase().includes(value)
        );

        renderPlayers(filtered);
    });

    // Enter key
    search.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            e.preventDefault();
            addActivity("Searched for: " + search.value);
        }
    });

    // FAQ
    const questions = [
        ["When was Al Ahly founded?", "Al Ahly was founded on 24 April 1907."],
        ["Where is Al Ahly located?", "Al Ahly is located in Cairo, Egypt."],
        ["What are the club colors?", "Red and white."]
    ];

    questions.forEach(faq => {
        const item = create("div", "", "border p-3 mb-2");
        const question = create("button", faq[0], "btn w-100 text-start");
        const answer = create("p", faq[1]);

        question.type = "button";
        question.dataset.action = "faq";
        answer.style.display = "none";

        item.append(question, answer);
        faqList.append(item);
    });

    // Event delegation
    main.addEventListener("click", e => {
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
        if (action === "delete") {
            const item = button.closest("li");
            const id = Number(item.dataset.activityId);

            activities = activities.filter(a => a.id !== id);

            item.remove();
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

    render();

    // Search tables
    document.querySelectorAll("table").forEach(table => {
        const rows = table.querySelectorAll("tbody tr");

        if (rows.length > 0) {
            const input = create("input", "", "form-control mb-3");
            input.placeholder = "Search matches...";

            table.parentElement.prepend(input);

            input.addEventListener("input", e => {
                const value = e.target.value.toLowerCase();

                rows.forEach(row => {
                    row.style.display =
                        row.textContent.toLowerCase().includes(value) ? "" : "none";
                });
            });
        }
    });
}

// Contact form
const phone = document.getElementById("phone");
const form = phone ? phone.closest("form") : null;

if (form && phone) {
    form.setAttribute("novalidate", "true");

    const messageBox = create("p", "");
    messageBox.id = "formMessage";
    form.append(messageBox);

    // Validate form
    form.addEventListener("submit", e => {
        e.preventDefault();

        const data = new FormData(form);

        const name = String(data.get("name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const number = String(data.get("phone") || "").trim();
        const message = String(data.get("message") || "").trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^01[0125][0-9]{8}$/;

        messageBox.textContent = "";
        phone.classList.remove("is-invalid");

        if (!name || !email || !number || !message) {
            messageBox.textContent = "Please fill in all required fields.";
            messageBox.style.color = "red";
        }
        else if (!emailPattern.test(email)) {
            messageBox.textContent = "Enter a valid email address.";
            messageBox.style.color = "red";
        }
        else if (!phonePattern.test(number)) {
            messageBox.textContent =
                "Enter a valid Egyptian mobile number (11 digits).";

            messageBox.style.color = "red";
            phone.classList.add("is-invalid");
        }
        else {
            messageBox.textContent =
                "Thank you " + name + "! Your message was received.";

            messageBox.style.color = "green";

            if (main) {
                addActivity("Submitted contact form");
            }

            form.reset();
        }
    });

    // Clear validation message
    form.addEventListener("input", e => {
        if (e.target.matches("input, textarea")) {
            messageBox.textContent = "";
            e.target.classList.remove("is-invalid");
        }
    });
}

// Dark mode styles
const style = document.createElement("style");

style.textContent = `
    body.dark-mode {
        background-color: #181818 !important;
        color: #f5f5f5 !important;
    }

    body.dark-mode main {
        background-color: #242424 !important;
        color: #f5f5f5 !important;
    }

    body.dark-mode main *:not(img):not(button):not(input):not(textarea):not(select) {
        color: #f5f5f5 !important;
    }

    body.dark-mode main .card,
    body.dark-mode main .list-group-item,
    body.dark-mode main .border {
        background-color: #303030 !important;
        color: #f5f5f5 !important;
        border-color: #555 !important;
    }

    body.dark-mode table,
    body.dark-mode .table {
        --bs-table-bg: #303030;
        --bs-table-color: #f5f5f5;
        --bs-table-striped-bg: #383838;
        --bs-table-striped-color: #f5f5f5;
        --bs-table-hover-bg: #444;
        --bs-table-hover-color: #fff;
        --bs-table-border-color: #555;

        background-color: #303030 !important;
        color: #f5f5f5 !important;
    }

    body.dark-mode td,
    body.dark-mode th {
        background-color: #303030 !important;
        color: #f5f5f5 !important;
        border-color: #555 !important;
        box-shadow: none !important;
    }

    body.dark-mode .table-light,
    body.dark-mode .bg-light,
    body.dark-mode .bg-white {
        background-color: #303030 !important;
        color: #f5f5f5 !important;
    }

    body.dark-mode input,
    body.dark-mode textarea,
    body.dark-mode select {
        background-color: #333 !important;
        color: white !important;
        border-color: #666 !important;
    }

    body.dark-mode input::placeholder,
    body.dark-mode textarea::placeholder {
        color: #bbb !important;
    }

    body.dark-mode img {
        opacity: 1 !important;
    }
`;

document.head.append(style);
