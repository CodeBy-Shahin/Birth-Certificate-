const demoRecord = {
    pdf: "Image/result.pdf",
    preview: "Image/Untitled document (1)-1.png"
};

document.addEventListener("DOMContentLoaded", () => {
    const searchForm = document.getElementById("searchForm");
    const clearBtn = document.getElementById("clearBtnForm");
    const closeBtn = document.getElementById("closeBtn");
    const downloadBtn = document.getElementById("downloadBtn");
    const menuToggle = document.querySelector(".menu-toggle");
    const topNav = document.getElementById("topNav");

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        handleSearch();
    });

    if (menuToggle && topNav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = topNav.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });
    }

    clearBtn.addEventListener("click", () => {
        document.getElementById("registrationNumber").value = "";
        document.getElementById("birthNumber").value = "";
        hideResult();
        clearMessage();
    });

    closeBtn.addEventListener("click", () => {
        hideResult();
        clearMessage();
    });

    downloadBtn.addEventListener("click", () => {
        window.open(encodeURI(demoRecord.pdf), "_blank", "noopener");
    });
});

function handleSearch() {
    const regNum = document.getElementById("registrationNumber").value.trim();
    const birthDate = document.getElementById("birthNumber").value.trim();

    if (!regNum || !birthDate) {
        showMessage("Please enter both birth registration number and birth date.", "error");
        return;
    }

    displayRecord();
    showMessage("Information verified successfully.", "success");
}

function displayRecord() {
    const pdfUrl = encodeURI(demoRecord.pdf);
    const previewUrl = encodeURI(demoRecord.preview);
    const previewImage = document.getElementById("certificatePreview");
    const pdfFallbackLink = document.getElementById("pdfFallbackLink");

    if (previewImage) {
        previewImage.setAttribute("src", previewUrl);
    }

    if (pdfFallbackLink) {
        pdfFallbackLink.setAttribute("href", pdfUrl);
    }

    document.getElementById("result").classList.remove("hidden");

    window.setTimeout(() => {
        document.getElementById("result").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}

function hideResult() {
    document.getElementById("result").classList.add("hidden");
}

function showMessage(text, type) {
    const messageBox = document.getElementById("message");
    messageBox.textContent = text;
    messageBox.classList.remove("error", "success");
    messageBox.classList.add(type);
}

function clearMessage() {
    const messageBox = document.getElementById("message");
    messageBox.textContent = "";
    messageBox.classList.remove("error", "success");
}
