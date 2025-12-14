let members = [
    { id: 101, fname: "John Paul", lname: "Saunar", address: "Nabua, Camarines Sur", joined: "2023-01-15" }
];

let sales = [];

let inventory = [
    { id: 'INP-001', name: 'RC216 Rice Seeds', type: 'Seeds', qty: 50 },
    { id: 'INP-002', name: 'Complete Fertilizer (14-14-14)', type: 'Fertilizer', qty: 100 }
];

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(sectionId).classList.add('active');
    
    const buttons = document.querySelectorAll('.nav-btn');
    
    if(sectionId === 'dashboard') buttons[0].classList.add('active');
    if(sectionId === 'members') buttons[1].classList.add('active');
    if(sectionId === 'sales') buttons[2].classList.add('active');
    if(sectionId === 'inventory') buttons[3].classList.add('active');

    updateDashboard();
}

function renderMembers() {
    const tbody = document.getElementById('memberTableBody');
    const selectBox = document.getElementById('s-member');
    
    tbody.innerHTML = '';
    selectBox.innerHTML = '<option value="">-- Select Registered Member --</option>';

    members.forEach(m => {

        let row = `<tr>
            <td>${m.id}</td>
            <td>${m.fname} ${m.lname}</td>
            <td>${m.address}</td>
            <td>${m.joined}</td>
        </tr>`;
        tbody.innerHTML += row;


        let option = `<option value="${m.id}">${m.fname} ${m.lname} (ID: ${m.id})</option>`;
        selectBox.innerHTML += option;
    });
}

function addMember(e) {
    e.preventDefault();
    const fname = document.getElementById('m-fname').value;
    const lname = document.getElementById('m-lname').value;
    const address = document.getElementById('m-address').value;
    
    const newId = 100 + members.length + 1;
    const date = new Date().toISOString().split('T')[0];

    members.push({ id: newId, fname, lname, address, joined: date });
    
    renderMembers();
    document.getElementById('memberForm').reset();
    alert("Member Registered Successfully!");
}


function calculateTotal() {
    const qty = parseFloat(document.getElementById('s-qty').value) || 0;
    const price = parseFloat(document.getElementById('s-price').value) || 0;
    const total = qty * price;
    document.getElementById('s-total-display').innerText = "₱ " + total.toFixed(2);
}

function renderSales() {
    const tbody = document.getElementById('salesTableBody');
    tbody.innerHTML = '';

    sales.forEach(s => {

        const member = members.find(m => m.id == s.memberId);
        const memberName = member ? `${member.fname} ${member.lname}` : "Unknown";

        let row = `<tr>
            <td>${s.saleId}</td>
            <td>${memberName}</td>
            <td>${s.product}</td>
            <td>${s.qty} kg</td>
            <td>₱ ${s.total.toFixed(2)}</td>
            <td>${s.date}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

function addSale(e) {
    e.preventDefault();
    const memberId = document.getElementById('s-member').value;
    const product = document.getElementById('s-product').value;
    const qty = parseFloat(document.getElementById('s-qty').value);
    const price = parseFloat(document.getElementById('s-price').value);

    if(!memberId) {
        alert("Please select a valid member. Only registered members can transact.");
        return;
    }

    const total = qty * price;
    const saleId = 'SALE-' + (1000 + sales.length + 1);
    const date = new Date().toISOString().split('T')[0];

    sales.push({ saleId, memberId, product, qty, total, date });

    renderSales();
    document.getElementById('salesForm').reset();
    document.getElementById('s-total-display').innerText = "₱ 0.00";
    alert("Sales Transaction Recorded!");
}


function renderInventory() {
    const tbody = document.getElementById('inventoryTableBody');
    tbody.innerHTML = '';

    inventory.forEach(i => {
        const status = i.qty < 20 ? '<span style="color:red; font-weight:bold;">Low Stock</span>' : '<span style="color:green;">Good</span>';
        
        let row = `<tr>
            <td>${i.id}</td>
            <td>${i.name}</td>
            <td>${i.type}</td>
            <td>${i.qty}</td>
            <td>${status}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

function addInventory(e) {
    e.preventDefault();
    const name = document.getElementById('i-name').value;
    const type = document.getElementById('i-type').value;
    const qty = parseInt(document.getElementById('i-qty').value);

    const newId = 'INP-' + (Math.floor(Math.random() * 900) + 100);

    inventory.push({ id: newId, name, type, qty });
    
    renderInventory();
    document.getElementById('inventoryForm').reset();
    alert("Inventory Updated!");
}


function updateDashboard() {
    document.getElementById('total-members-count').innerText = members.length;
    
    const totalRevenue = sales.reduce((sum, item) => sum + item.total, 0);
    document.getElementById('total-sales-count').innerText = "₱ " + totalRevenue.toLocaleString(undefined, {minimumFractionDigits: 2});
    
    const totalItems = inventory.length;
    document.getElementById('total-stock-count').innerText = totalItems;
}


window.onload = function() {
    renderMembers();
    renderSales();
    renderInventory();
    updateDashboard();
};