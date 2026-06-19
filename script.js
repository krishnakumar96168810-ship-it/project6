let qrCode;

function generateQR() {
    const text = document.getElementById("text").value.trim();
    const size = parseInt(document.getElementById("size").value);
    const color = document.getElementById("color").value;
    const qrContainer = document.getElementById("qrcode");

    if (text === "") {
        alert("Please enter text or a URL.");
        return;
    }

    // Clear previous QR code
    qrContainer.innerHTML = "";

    // Generate new QR code
    qrCode = new QRCode(qrContainer, {
        text: text,
        width: size,
        height: size,
        colorDark: color,
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}

function downloadQR() {
    const img = document.querySelector("#qrcode img");
    const canvas = document.querySelector("#qrcode canvas");

    let imageSource = "";

    if (img) {
        imageSource = img.src;
    } else if (canvas) {
        imageSource = canvas.toDataURL("image/png");
    } else {
        alert("Please generate a QR code first.");
        return;
    }

    const link = document.createElement("a");
    link.href = imageSource;
    link.download = "QRCode.png";
    link.click();
}

function toggleMode() {
    document.body.classList.toggle("dark");
}