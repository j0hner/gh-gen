const dropZone = document.getElementById("dropzone");
const info = document.getElementById("dropzoneInfo")
const fileInput = document.getElementById("fileInput");
const img = document.getElementById("poster-bg");

function handleFiles(files) {
    [...files].forEach(async (file) => {
        if (!file.type.startsWith("image/")) return;

        await saveBackgroundToCache(file)
        
        img.src = URL.createObjectURL(file);
        img.alt = file.name;
        info.innerText = file.name
    });
}

// Prevent browser from opening dropped files
window.addEventListener("dragover", (e) => {
    if ([...e.dataTransfer.items].some(item => item.kind === "file")) {
        e.preventDefault();
    }
});

window.addEventListener("drop", (e) => {
    if ([...e.dataTransfer.items].some(item => item.kind === "file")) {
        e.preventDefault();
    }
});

// Allow dropping files onto the drop zone
dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();

    e.dataTransfer.dropEffect = "copy";
});

dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
});

// File picker
fileInput.addEventListener("change", (e) => {
    handleFiles(e.target.files);
});