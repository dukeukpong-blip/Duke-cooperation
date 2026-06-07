// TERMINAL EMULATION SEQUENCING
const terminalLines = [
    { text: "duke@engine:~$ initialize --profile", type: "cmd" },
    { text: "Loading core developer environment...", type: "text" },
    { text: "✔️ Verification: University of Calabar [SE-200L]", type: "success" },
    { text: "duke@engine:~$ fetch --tech-stack", type: "cmd" },
    { text: "» Core Frameworks: Flutter, Node.js", type: "text" },
    { text: "» Database Systems: MongoDB Atlas", type: "text" },
    { text: "» Trading Engines: MQL5 Algorithmic Suite", type: "text" },
    { text: "✔️ Status: Systems operational. Ready to compile.", type: "success" }
];

let lineIndex = 0;

async function typeWriter(text, element) {
    // Use for...of to handle multi-byte characters like emojis correctly
    for (const char of text) {
        element.textContent += char;
        await new Promise(resolve => setTimeout(resolve, 15));
    }
}

async function printTerminalLine() {
    const outputContainer = document.getElementById("terminal-output");
    if (outputContainer && lineIndex < terminalLines.length) {
        const lineData = terminalLines[lineIndex];
        const lineElement = document.createElement("div");
        lineElement.className = "terminal-line";
        
        if (lineData.type === "cmd") lineElement.classList.add("terminal-cmd");
        else if (lineData.type === "success") lineElement.classList.add("terminal-success");

        outputContainer.appendChild(lineElement);
        
        await typeWriter(lineData.text, lineElement);
        lineIndex++;
        
        const delay = lineData.type === "cmd" ? 600 : 300;
        setTimeout(printTerminalLine, delay);
    }
}


// 2. Fluctuating Broker Latency Simulator
function simulateLatency() {
    const baseLatency = 12.0;
    const fluctuation = (Math.random() * 4).toFixed(1);
    const finalLatency = (parseFloat(baseLatency) + parseFloat(fluctuation)).toFixed(1);
    const latencyElement = document.getElementById("latency-val");
    if (latencyElement) {
        latencyElement.textContent = `${finalLatency} ms`;
    }
}
setInterval(simulateLatency, 2500);

// 3. System Architecture Switcher Logic
function toggleArchitecture() {
    const drawer = document.getElementById("bank-arch-drawer");
    const isHidden = window.getComputedStyle(drawer).display === "none";
    drawer.style.display = isHidden ? "block" : "none";
}

// 4. Forex Risk Math Calculator Engine
function calculateLotSize() {
    const balance = parseFloat(document.getElementById("calc-balance").value) || 0;
    const riskPercent = parseFloat(document.getElementById("calc-risk").value) || 0;
    const stopLoss = parseFloat(document.getElementById("calc-sl").value) || 0;
    const resultBox = document.getElementById("calc-result");

    if (balance <= 0 || riskPercent <= 0 || stopLoss <= 0) {
        resultBox.textContent = "0.00";
        return;
    }

    // Standard calculation formula for Standard Lots (Assuming $10 per pip per standard lot)
    const cashRisk = balance * (riskPercent / 100);
    const standardLotSize = cashRisk / (stopLoss * 10);
    
    resultBox.textContent = standardLotSize.toFixed(2);
}

// 8. PORTAL ACCESS & AUTHENTICATION ENGINE
// This section handles the user authentication modal for accessing the Duke Bank Portal.
// It simulates a secure handshake and provides UI feedback for login/registration processes.
let authMode = 'login'; // Initial mode for the authentication modal

/**
 * Opens the authentication modal and locks background scrolling.
 */
function openAuthModal() {
    const modal = document.getElementById("auth-modal");
    if (modal) {
        modal.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent scrolling behind the modal
    }
}

/**
 * Closes the authentication modal and re-enables background scrolling.
 */
function closeAuthModal() {
    const modal = document.getElementById("auth-modal");
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
}

/**
 * Switches between login and registration tabs within the authentication modal.
 * @param {string} mode - 'login' or 'register'
 */
function switchAuthMode(mode) {
    authMode = mode;
    const nameGroup = document.getElementById("group-name");
    const submitBtn = document.getElementById("auth-submit-btn");
    const loginTab = document.getElementById("tab-login");
    const regTab = document.getElementById("tab-register");

    // Toggle active classes on tabs and display of name input field
    if (loginTab) loginTab.classList.toggle("active", mode === 'login');
    if (regTab) regTab.classList.toggle("active", mode === 'register');
    if (nameGroup) nameGroup.style.display = (mode === 'register') ? "block" : "none";

    // Update submit button text based on mode
    if (submitBtn) {
        submitBtn.textContent = (mode === 'register') ? "INITIALIZE CORPORATE ACCOUNT" : "SECURE LOGON";
    }
}

// 7. Duke Bank Portal Logic
let activeSessionUser = null;
let bankBalance = parseFloat(localStorage.getItem('duke_bank_balance')) || 24500.50;
let transactions = JSON.parse(localStorage.getItem('duke_bank_transactions')) || [
    { desc: "Server Maintenance - Node Cluster", date: "2023-10-24", amt: -450.00, type: "debit" },
    { desc: "Incoming Wire - Utilitz Associate", date: "2023-10-22", amt: 12500.00, type: "credit" }
];

function openBankPortal() {
    document.getElementById("bank-portal-modal").classList.add("active");
    document.body.style.overflow = "hidden";
    updateBankUI();
}

function closeBankPortal() {
    document.getElementById("bank-portal-modal").classList.remove("active");
    document.body.style.overflow = "auto";
}

function updateBankUI() {
    const balDisplay = document.getElementById("bank-balance-display");
    const logContainer = document.getElementById("transaction-items");
    
    if (balDisplay) balDisplay.textContent = bankBalance.toLocaleString(undefined, {minimumFractionDigits: 2});

    if (logContainer) {
        logContainer.innerHTML = '';
        transactions.slice().reverse().forEach(tx => {
            const item = document.createElement("div");
            item.className = "log-item";
            if (tx.type === 'debit') item.style.borderLeft = "3px solid var(--error-red)";
            else item.style.borderLeft = "3px solid var(--success-green)";
            item.style.paddingLeft = "10px";
            item.innerHTML = `
                <div class="log-info">
                    <h4>${tx.desc}</h4>
                    <span>${tx.date}</span>
                </div>
                <div class="log-amount ${tx.type}">${tx.amt >= 0 ? '+' : ''}${tx.amt.toFixed(2)}</div>
            `;
            logContainer.appendChild(item);
        });
    }
    renderBalanceGraph();
}

function renderBalanceGraph() {
    const graph = document.getElementById("bank-graph");
    if (!graph) return;
    graph.innerHTML = '';
    const points = [18000, 21000, 19500, 23000, 20500, 22000, bankBalance];
    const max = Math.max(...points);
    points.forEach(p => {
        const bar = document.createElement("div");
        bar.className = "graph-bar";
        bar.style.height = `${(p / max) * 100}%`;
        graph.appendChild(bar);
    });
}

function executeTransfer() {
    const accInput = document.getElementById("transfer-acc");
    const amtInput = document.getElementById("transfer-amt");
    const amount = parseFloat(amtInput.value);

    if (!accInput.value || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid account number and amount.");
        return;
    }

    if (amount > bankBalance) {
        alert("Insufficient funds for this transaction.");
        return;
    }

    // Process Transaction
    bankBalance -= amount;
    const newTx = {
        desc: `Transfer to ACC: ${accInput.value.slice(-4)}`,
        date: new Date().toISOString().split('T')[0],
        amt: -amount,
        type: "debit"
    };
    transactions.push(newTx);

    // Persist and Update
    saveAndUpdateBank();
    accInput.value = '';
    amtInput.value = '';
    alert("Transfer Authorized Successfully.");
}

function executeDeposit() {
    const amtInput = document.getElementById("deposit-amt");
    const amount = parseFloat(amtInput.value);
    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }
    bankBalance += amount;
    transactions.push({
        desc: "Capital Injection - Private",
        date: new Date().toISOString().split('T')[0],
        amt: amount,
        type: "credit"
    });
    saveAndUpdateBank();
    amtInput.value = '';
}

function saveAndUpdateBank() {
    localStorage.setItem('duke_bank_balance', bankBalance);
    localStorage.setItem('duke_bank_transactions', JSON.stringify(transactions));
    updateBankUI();
}

// 8. Live Backend Integration & Auth Logic
const API_BASE_URL = 'https://duke-bank-api.onrender.com/api';
let authMode = 'login';

async function handleAuthSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById("auth-submit-btn");
    const email = document.getElementById("auth-email").value;
    
    btn.disabled = true;
    btn.textContent = "VERIFYING CREDENTIALS...";

    // Prepare for live fetch calls to your Render/Railway backend
    // const response = await fetch(`${API_BASE_URL}/auth/${authMode}`, { ... });

    setTimeout(() => {
        btn.disabled = false;
        btn.textContent = authMode === 'login' ? "SECURE LOGIN" : "INITIALIZE ACCOUNT";
        
        // Transition to Dashboard
        closeAuthModal();
        activeSessionUser = email; // Simplified for simulation
        openBankPortal();
        
        const navBtn = document.getElementById("nav-auth-btn");
        if (navBtn) {
            navBtn.textContent = "DASHBOARD";
            navBtn.style.color = "var(--terminal-green)";
        }
    }, 1500);
}

// Fire terminal text initialization sequence when window assets load
window.addEventListener("DOMContentLoaded", () => {
    setTimeout(printTerminalLine, 500);
    calculateLotSize();
    renderBankDashboard();
});