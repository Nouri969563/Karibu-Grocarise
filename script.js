// Data Storage (Simulating a database)
let inventory = [
    { name: "Maize Grains", type: "Cereal", price: 2500, stock: 500 },
    { name: "Soya Beans", type: "Legume", price: 4200, stock: 300 }
];

let totalRevenue = 0;
let totalTonnageSold = 0;

// login 
  document.getElementById('loginForm').onsubmit = (e) => {
            e.preventDefault();
            window.location.href= "kgl.html";
        };

// 1. Navigation Logic
function showSection(sectionId) {
    document.querySelectorAll('.role-section').forEach(sec => {
        sec.style.display = 'none';
    
    });
    const target = document.getElementById(sectionId);
    if (target) target.style.display = 'block';
}

// 2. Toggle Credit Fields
const isCreditCheckbox = document.getElementById('isCredit');
if (isCreditCheckbox) {
    isCreditCheckbox.addEventListener('change', function() {
        const fields = document.getElementById('creditFields');
        fields.style.display = this.checked ? 'block' : 'none';
    });
}

// 3. Procurement Logic (Stock In)
const procForm = document.getElementById('procurementForm');
if (procForm) {
    procForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const newStock = {
            name: document.getElementById('name').value,
            type: document.getElementById('type').value,
            tonnage: parseFloat(document.getElementById('pTonnage').value),
            price: parseFloat(document.getElementById('pPrice').value)
        };

        inventory.push(newStock);
        alert("Produce logged. Stock updated successfully.");
        procForm.reset();
        updateProductTable();
    });
}

// 4. Sales Logic & Validation
const salesForm = document.getElementById('salesForm');
if (salesForm) {
    salesForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const amountPaid = document.getElementById('salesPaid').value;
        const buyerName = document.getElementById('salesBuyer').value;
        const tonnageToSell = parseFloat(document.getElementById('salesTonnage').value);

        // Validation Rules
        if (amountPaid.length < 5) {
            alert("Error: Amount must be at least 5 digits.");
            return;
        }

        if (buyerName.length < 2) {
            alert("Error: Buyer name too short.");
            return;
        }

        // Update Global Reports
        totalRevenue += parseFloat(amountPaid);
        totalTonnageSold += tonnageToSell;

        alert("Sale processed. Tonnage reduced in stock.");
        salesForm.reset();
        updateExecutiveSummary();
    });
}

// 5. UI Update Functions
function updateProductTable() {
    const tableBody = document.getElementById('productTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = inventory.map(item => `
        <tr>
            <td>${item.name}</td>
            <td>${item.type}</td>
            <td>${item.price.toLocaleString()}</td>
            <td>${item.stock} kg</td>
        </tr>
    `).join('');
}

function updateExecutiveSummary() {
    const revDisplay = document.getElementById('totalRev');
    const tonDisplay = document.getElementById('totalTon');

    if (revDisplay) revDisplay.innerText = totalRevenue.toLocaleString();
    if (tonDisplay) tonDisplay.innerText = totalTonnageSold.toLocaleString();
}

// Initialize data on load
window.onload = () => {
    updateProductTable();
    updateExecutiveSummary();
};