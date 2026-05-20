const demoRecord = {
    pdf: "Image/PDF.pdf"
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

    menuToggle.addEventListener("click", () => {
        const isOpen = topNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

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
        window.open(demoRecord.pdf, "_blank", "noopener");
    });
});

function handleSearch() {
    const regNum = document.getElementById("registrationNumber").value.trim();
    const birthDate = document.getElementById("birthNumber").value.trim();

    if (!regNum || !birthDate) {
        showMessage("সব তথ্য পূরণ করুন", "error");
        return;
    }

    if (!/^\d{10,17}$/.test(regNum)) {
        showMessage("জন্মনিবন্ধন নম্বর ১০ থেকে ১৭ অঙ্কের হতে হবে", "error");
        return;
    }

    if (!isValidDateInput(birthDate)) {
        showMessage("জন্ম তারিখ YYYY-MM-DD অথবা DD/MM/YYYY ফরম্যাটে লিখুন", "error");
        return;
    }

    displayRecord();
    showMessage("তথ্য যাচাই করা হয়েছে", "success");
}

function displayRecord() {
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

function isValidDateInput(value) {
    return /^\d{4}-\d{2}-\d{2}$/.test(value) || /^\d{2}\/\d{2}\/\d{4}$/.test(value);
}
