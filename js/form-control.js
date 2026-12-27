const institutionField = document.getElementById("name");
const posterInstitution = document.getElementById("poster-institution");

const locationField = document.getElementById("location");
const posterLocation = document.getElementById("poster-location");

const kindSelect = document.getElementById("kind");
const ownKind = document.getElementById("own-kind");
const posterKind = document.getElementById("poster-kind");

const startDate = document.getElementById("start-date");
const endDate = document.getElementById("end-date");
const posterDate = document.getElementById("poster-date");

const posterQr = document.getElementById("qr");
const urlField = document.getElementById("url");

const poster = document.getElementById("poster-preview");

let saveTimer;

function scheduleSave() {
    clearTimeout(saveTimer);

    saveTimer = setTimeout(async () => {
        saveFormToCache();
    }, 1000);
}

function generateQrCode(url) {
    posterQr.innerHTML = "";

    new QRCode(posterQr, {
        text: url,
        width: 300,
        height: 300,
        correctLevel: QRCode.CorrectLevel.M
    });
}

async function resolveForm() {
    posterInstitution.textContent = institutionField.value;
    posterLocation.textContent = locationField.value;

    const isCustom = kindSelect.value === "";

    ownKind.hidden = !isCustom;
    ownKind.disabled = !isCustom;

    const currentKind = isCustom ? ownKind.value : kindSelect.value;
    posterKind.textContent = currentKind;

    if (startDate.value) {
        posterDate.textContent = formatDateRange(
            startDate.value,
            endDate.value
        );
    } else {
        posterDate.textContent = "";
    }

    if (urlField.value.trim()) {
        generateQrCode(urlField.value.trim());
    } else {
        posterQr.innerHTML = "";
    }
}

function formatDateRange(startDate, endDate = null) {
    const months = [
        "ledna", "února", "března", "dubna",
        "května", "června", "července", "srpna",
        "září", "října", "listopadu", "prosince"
    ];

    const dayFormatter = new Intl.DateTimeFormat("cs-CZ", {
        day: "numeric"
    });

    const start = new Date(startDate);

    if (!endDate) {
        return `${dayFormatter.format(start)} ${months[start.getMonth()]}`;
    }

    const end = new Date(endDate);

    if (
        start.getMonth() === end.getMonth() &&
        start.getFullYear() === end.getFullYear()
    ) {
        return `${dayFormatter.format(start)} až ${dayFormatter.format(end)} ${months[end.getMonth()]}`;
    }

    return `${dayFormatter.format(start)} ${months[start.getMonth()]} až ${dayFormatter.format(end)} ${months[end.getMonth()]}`;
}

function handleFormChange() {
    resolveForm();
    scheduleSave();
}

institutionField.addEventListener("input", handleFormChange);
locationField.addEventListener("input", handleFormChange);
kindSelect.addEventListener("change", handleFormChange);
ownKind.addEventListener("input", handleFormChange);
startDate.addEventListener("input", handleFormChange);
endDate.addEventListener("input", handleFormChange);
urlField.addEventListener("input", handleFormChange);

async function initializeForm() {
    loadFormFromCache();
    await restoreBackground();
    await resolveForm();
}

initializeForm();