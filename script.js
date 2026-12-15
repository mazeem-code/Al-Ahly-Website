const main = document.querySelector("main");

// Dark Mode
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

const style = document.createElement("style");
style.textContent = `
body.dark-mode { background:#181818 !important; color:#fff !important; }
body.dark-mode main, body.dark-mode section { color:#fff !important; }
body.dark-mode main * { border-color:#555; }
body.dark-mode main h1, body.dark-mode main h2,
body.dark-mode main h3, body.dark-mode main h4,
body.dark-mode main p, body.dark-mode main li,
body.dark-mode main label, body.dark-mode main td,
body.dark-mode main th, body.dark-mode main a {
    color:#fff !important;
}
body.dark-mode main .card,
body.dark-mode main .list-group-item,
body.dark-mode main .border,
body.dark-mode main td,
body.dark-mode main th {
    background:#303030 !important;
    color:#fff !important;
}
body.dark-mode input, body.dark-mode textarea {
    background:#333 !important;
    color:#fff !important;
}
body.dark-mode input::placeholder,
body.dark-mode textarea::placeholder { color:#bbb !important; }
`;
document.head.append(style);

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

function saveData() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
    localStorage.setItem("activities", JSON.stringify(activities));
}

function render() {
    const playerList = document.getElementById("playerList");
    const favoriteList = document.getElementById("favoriteList");
    const activityList = document.getElementById("activityList");

    if (!playerList) return;

    playerList.textContent = "";
    favoriteList.textContent = "";
    activityList.textContent = "";

    const fragment = document.createDocumentFragment();

    players.forEach(player => {
        const card = document.createElement("div");
        card.classList.add("col-md-4", "mb-3");

        const box = document.createElement("div");
        box.classList.add("card", "p-3");

        const name = document.createElement("h4");
        name.textContent = player.name;

        const position = document.createElement("p");
        position.textContent = player.position;

        const button = document.createElement("button");
        button.textContent = favorites.includes(player.id)
            ? "Remove Favorite" : "Add Favorite";

        button.setAttribute("type", "button");
        button.dataset.action = "favorite";
        button.dataset.id = player.id;
        button.classList.add("btn", "btn-danger");

        box.append(name, position, button);
        card.append(box);
        fragment.append(card);
    });

    playerList.append(fragment);

    if (favorites.length === 0) {
        favoriteList.textContent = "No favorite players.";
    }

    favorites.forEach(id => {
        const player = players.find(p => p.id === id);
        if (player) {
            const li = document.createElement("li");
            li.classList.add("list-group-item");
            li.textContent = player.name;
            favoriteList.append(li);
        }
    });

    activities.forEach(activity => {
        const li = document.createElement("li");
        li.classList.add("list-group-item");
        li.dataset.id = activity.id;
        li.textContent = activity.text;

        const button = document.createElement("button");
        button.textContent = "Delete";
        button.dataset.action = "delete";
        button.classList.add("btn", "btn-danger", "btn-sm");

        li.append(button);
        activityList.append(li);
    });
}

function addActivity(text) {
    activities.unshift({id:Date.now(), text:text});
    if (activities.length > 20) activities.pop();
    saveData();
    render();
}

if (main) {
    const first = main.children[0];
    if (first) {
        const parent = first.parentElement;
        const next = first.nextElementSibling;
    }

    // Fan Zone
    const section = document.createElement("section");
    section.id = "fanZone";
    section.classList.add("container", "my-5");

    section.innerHTML = `
        <h2>Al Ahly Fan Zone</h2>
        <h3>Search Players</h3>
        <input id="playerSearch" class="form-control"
        placeholder="Search players...">
        <div id="playerList" class="row my-3"></div>

        <h3>Favorite Players</h3>
        <ul id="favoriteList" class="list-group mb-4"></ul>

        <h3>Frequently Asked Questions</h3>
        <div id="faqList"></div>

        <h3>Recent Activities</h3>
        <ul id="activityList" class="list-group mb-3"></ul>

        <button data-action="clear" class="btn btn-secondary">
        Clear Activities</button>

        <button data-action="theme" class="btn btn-dark">
        Dark Mode</button>
    `;

    main.append(section);

    // Search
    const search = document.getElementById("playerSearch");

    search.addEventListener("input", e => {
        const value = e.target.value.toLowerCase();
        const filtered = players.filter(p =>
            p.name.toLowerCase().includes(value)
        );

        const list = document.getElementById("playerList");
        list.textContent = "";

        filtered.forEach(p => {
            const card = document.createElement("div");
            card.classList.add("col-md-4", "mb-3");

            const name = document.createElement("h4");
            name.textContent = p.name;

            const position = document.createElement("p");
            position.textContent = p.position;

            const button = document.createElement("button");
            button.textContent = favorites.includes(p.id)
                ? "Remove Favorite" : "Add Favorite";
            button.dataset.action = "favorite";
            button.dataset.id = p.id;
            button.classList.add("btn", "btn-danger");

            card.append(name, position, button);
            list.append(card);
        });
    });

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

    const faqList = document.getElementById("faqList");

    questions.forEach(faq => {
        const item = document.createElement("div");
        item.classList.add("border", "p-3", "mb-2");

        const question = document.createElement("button");
        question.textContent = faq[0];
        question.dataset.action = "faq";
        question.setAttribute("type", "button");

        const answer = document.createElement("p");
        answer.textContent = faq[1];
        answer.style.display = "none";

        item.append(question, answer);
        faqList.append(item);
    });

    // Event Delegation
    main.addEventListener("click", e => {
        const button = e.target.closest("button[data-action]");
        if (!button) return;

        const action = button.dataset.action;

        if (action === "favorite") {
            const id = Number(button.dataset.id);

            if (favorites.includes(id)) {
                favorites = favorites.filter(x => x !== id);
            } else {
                favorites.push(id);
            }

            addActivity("Updated favorite players");
        }

        if (action === "faq") {
            const answer = button.nextElementSibling;
            answer.style.display =
                answer.style.display === "none" ? "block" : "none";
            button.classList.toggle("active");
        }

        if (action === "delete") {
            const li = button.closest("li");
            activities = activities.filter(
                x => x.id !== Number(li.dataset.id)
            );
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
        }
    });

    // Table Search
    document.querySelectorAll("table").forEach(table => {
        const rows = table.querySelectorAll("tbody tr");

        if (rows.length > 0) {
            const input = document.createElement("input");
            input.placeholder = "Search matches...";
            input.classList.add("form-control", "mb-3");

            table.parentElement.prepend(input);

            input.addEventListener("input", e => {
                rows.forEach(row => {
                    row.style.display =
                        row.textContent.toLowerCase().includes(
                            e.target.value.toLowerCase()
                        ) ? "" : "none";
                });
            });
        }
    });

    render();
}

// Contact Form
const form = document.querySelector("form");

if (form) {
    const nameField = form.querySelector('input[type="text"]');
    const emailField = form.querySelector('input[type="email"]');
    const phoneField = form.querySelector('input[type="tel"]') ||
                       form.querySelector('input[name="phone"]') ||
                       form.querySelector("#phone");
    const messageField = form.querySelector("textarea");

    // Add names if they are missing
    if (nameField && !nameField.name) {
        nameField.setAttribute("name", "name");
    }

    if (emailField && !emailField.name) {
        emailField.setAttribute("name", "email");
    }

    if (phoneField && !phoneField.name) {
        phoneField.setAttribute("name", "phone");
    }

    if (messageField && !messageField.name) {
        messageField.setAttribute("name", "message");
    }

    const result = document.createElement("p");
    form.append(result);

    form.addEventListener("submit", e => {
        e.preventDefault();

        // Read form values using FormData
        const formData = new FormData(form);

        const name = nameField
            ? (formData.get(nameField.name) || "").trim() : "";

        const email = emailField
            ? (formData.get(emailField.name) || "").trim() : "";

        const phone = phoneField
            ? (formData.get(phoneField.name) || "").trim() : "";

        const message = messageField
            ? (formData.get(messageField.name) || "").trim() : "";

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^01[0125][0-9]{8}$/;

        if (!name || !email || !phone || !message) {
            result.textContent = "Please fill in all fields.";
            result.style.color = "red";
        }
        else if (!emailPattern.test(email)) {
            result.textContent = "Enter a valid email.";
            result.style.color = "red";
        }
        else if (!phonePattern.test(phone)) {
            result.textContent = "Enter a valid Egyptian mobile number.";
            result.style.color = "red";
        }
        else {
            result.textContent = "Your message was received.";
            result.style.color = "green";
            form.reset();
        }
    });

    form.addEventListener("input", e => {
        result.textContent = "";
        e.target.classList.remove("is-invalid");
    });
}
