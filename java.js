let grandTotal = 0;

    function addItem() {
        let name = document.getElementById("name").value;
        let rate = parseFloat(document.getElementById("rate").value);
        let quantity = parseInt(document.getElementById("quantity").value);
        
        if (!name || isNaN(rate) || isNaN(quantity)) {
            alert("Please fill all fields correctly");
            return;
        }

        let total = rate * quantity;
        grandTotal += total;

        let table = document.getElementById("outputTable");
        let row = table.insertRow();
        row.insertCell(0).innerHTML = name;
        row.insertCell(1).innerHTML = rate;
        row.insertCell(2).innerHTML = quantity;
        row.insertCell(3).innerHTML = total;
        // Add reset button for this row
        let resetCell = row.insertCell(4);
        resetCell.innerHTML = `<button onclick="removeRow(this)"><i class="fa-solid fa-rotate-left"></i> Reset</button>`;

        document.getElementById("grandTotal").innerHTML = "Total: " + grandTotal;

        resetInput();
    }

    function removeRow(btn) {
        let row = btn.parentNode.parentNode;
        let total = parseFloat(row.cells[3].innerText);
        grandTotal -= total;
        document.getElementById("grandTotal").innerHTML = "Total: " + grandTotal;
        row.parentNode.removeChild(row);
    }

    function resetInput() {
        document.getElementById("name").value = "";
        document.getElementById("rate").value = "";
        document.getElementById("quantity").value = "";
    }

   
    function downloadPDF() {
    const { jsPDF } = window.jspdf;
    let doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Welcome to ug store", 14, 10);
    doc.text("UG STORE BILL", 14, 15);

    let table = document.getElementById("outputTable");
    let rows = [];
    let headers = ["Name", "Rate", "Quantity", "Total"];

    for (let i = 1; i < table.rows.length; i++) {
        let cells = table.rows[i].cells;
        rows.push([
            cells[0].innerText,
            cells[1].innerText,
            cells[2].innerText,
            cells[3].innerText
        ]);
    }

    doc.autoTable({
        head: [headers],
        body: rows,
        startY: 20,
        theme: 'grid',
        styles: { halign: 'center' }
    });

    doc.setFontSize(14);
    doc.text("Grand Total: " + grandTotal, 14, doc.lastAutoTable.finalY + 10);

    doc.save("UG_STORE_BILL.pdf");
}

    function shareWhatsApp() {
        let message = "🦋⃟ᴠͥɪͣᴘͫ✮⃝𝄟≛⃝ 𝓚𝓲𝓷𝓰 𝒰𝔾𝄟\n";
        message += "UG STORE BILL\n";
        message += "-----------------------------\n";
        message += "Name      | Rate   | Qty   | Total\n";
        message += "-----------------------------\n";

        let table = document.getElementById("outputTable");
        for (let i = 1; i < table.rows.length; i++) {
            let cells = table.rows[i].cells;
            let name = cells[0].innerText.padEnd(10, ' ');
            let rate = cells[1].innerText.padEnd(7, ' ');
            let qty = cells[2].innerText.padEnd(6, ' ');
            let total = cells[3].innerText.padEnd(7, ' ');
            message += `${name}| ${rate}| ${qty}| ${total}\n`;
        }

        message += "-----------------------------\n";
        message += "Grand Total: " + grandTotal + "\n";

        let url = "https://wa.me/?text=" + encodeURIComponent(message);
        window.open(url, "_blank");
    }

    function calcHalfPrice() {
        let price = parseFloat(document.getElementById("halfPriceInput").value);
        if (isNaN(price)) {
            alert("Please enter a valid price");
            return;
        }
        document.getElementById("halfPriceOutput").innerText = (price / 2).toFixed(2);
    }

    function resetHalfPrice() {
        document.getElementById("halfPriceInput").value = "";
        document.getElementById("halfPriceOutput").innerText = "-";
    }

    function calcDoubleHalf() {
        let half = parseFloat(document.getElementById("doubleHalfInput").value);
        if (isNaN(half)) {
            alert("Please enter a valid number");
            return;
        }
        document.getElementById("doubleHalfOutput").innerText = (half * 2).toFixed(2);
    }

    function resetDoubleHalf() {
        document.getElementById("doubleHalfInput").value = "";
        document.getElementById("doubleHalfOutput").innerText = "-";
    }
    /*--typing effect
  var typed = new Typed('.header h2', {
    strings: ["Hello Sir, I am UG"],
    typeSpeed: 150,
    backSpeed: 150,
    backDelay: 3000,
    loop: true,
    showCursor: false // Hide the cursor
  });*/

  let recognition;
let isListening = false;

document.getElementById("voiceBtn").onclick = function() {
    if (!isListening) {
        startVoiceInput();
    } else {
        stopVoiceInput();
    }
};

function startVoiceInput() {
    if (!('webkitSpeechRecognition' in window)) {
        alert("Voice input not supported in this browser.");
        return;
    }
    isListening = true;

    const voiceBtn = document.getElementById("voiceBtn");
    voiceBtn.style.background = "#00c853"; // green
    voiceBtn.style.color = "#fff";
    voiceBtn.style.boxShadow = "0 0 10px #00c853";

    recognition = new webkitSpeechRecognition();
    recognition.lang = 'bn-BD'; // Bengali
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript.trim();
        let nameMatch = transcript.match(/(?:item|নাম)\s*([^\s]+)/i);
        let rateMatch = transcript.match(/(?:rate|টাকা)\s*(\d+)/i);
        let qnMatch = transcript.match(/(?:QN|কয়টা|কটা|quantity)\s*(\d+)/i);

        let numbers = transcript.match(/\d+/g);

        if (nameMatch) document.getElementById("name").value = nameMatch[1];
        if (rateMatch) document.getElementById("rate").value = rateMatch[1];
        if (qnMatch) document.getElementById("quantity").value = qnMatch[1];

        if (!nameMatch && numbers) {
            if (numbers.length === 2) {
                document.getElementById("rate").value = numbers[0];
                document.getElementById("quantity").value = numbers[1];
            } else if (numbers.length === 1) {
                document.getElementById("rate").value = numbers[0];
            }
        }
    };

    recognition.onerror = function(event) {
        alert("Voice input error: " + event.error);
        stopVoiceInput();
    };

    recognition.onend = function() {
        stopVoiceInput();
    };

    recognition.start();
}

function stopVoiceInput() {
    isListening = false;
    const voiceBtn = document.getElementById("voiceBtn");
    voiceBtn.style.background = ""; // reset color
    voiceBtn.style.color = "";
    voiceBtn.style.boxShadow = "";
    if (recognition) {
        recognition.stop();
        recognition = null;
    }
}
