const posterBg = document.getElementById("poster-bg")
const fileInfo = document.getElementById("dropzoneInfo")

const STORAGE_KEY = "poster-generator-data";
const DB_NAME = "poster-generator";
const DB_STORE = "images";
const BACKGROUND_KEY = "background";

function saveFormToCache() {
    const data = {
        name: institutionField.value,
        location: locationField.value,
        kind: kindSelect.value,
        ownKind: ownKind.value,
        startDate: startDate.value,
        endDate: endDate.value,
        url: urlField.value
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

async function loadFormFromCache() {
    const cached = localStorage.getItem(STORAGE_KEY);

    if (!cached) return;

    const data = JSON.parse(cached);

    institutionField.value = data.name ?? "";
    locationField.value = data.location ?? "";
    kindSelect.value = data.kind ?? "";
    ownKind.value = data.ownKind ?? "";
    startDate.value = data.startDate ?? "";
    endDate.value = data.endDate ?? "";
    urlField.value = data.url ?? "";

    await resolveForm()
}

function openImageDatabase() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);

        request.onupgradeneeded = () => {
            request.result.createObjectStore(DB_STORE);
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function saveBackgroundToCache(file) {
    const db = await openImageDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(DB_STORE, "readwrite");
        transaction.objectStore(DB_STORE).put(file, BACKGROUND_KEY);

        transaction.oncomplete = () => {
            db.close();
            resolve();
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };
    });
}

async function loadBackgroundFromCache() {
    const db = await openImageDatabase();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(DB_STORE, "readonly");
        const request = transaction.objectStore(DB_STORE).get(BACKGROUND_KEY);

        request.onsuccess = () => {
            db.close();
            resolve(request.result ?? null);
        };

        request.onerror = () => {
            db.close();
            reject(request.error);
        };
    });
}

async function restoreBackground() {
    const file = await loadBackgroundFromCache();

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    fileInfo.textContent = file.name    
    posterBg.src = imageUrl;
}