
function showSection(id){
 document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
 document.getElementById(id).classList.add('active');
 document.querySelectorAll('.nav-link').forEach(n=>n.classList.remove('active'));
 event.target.classList.add('active');
}

function render(data){
 const tbody = document.getElementById('ordersTable');
 tbody.innerHTML='';
 data.forEach(o=>{
  tbody.innerHTML += `<tr>
    <td>${o.id}</td>
    <td>${o.customer}</td>
    <td>${o.date}</td>
    <td>₹${o.amount}</td>
    <td>${o.status}</td>
  </tr>`;
 });
}

document.getElementById('searchInput').addEventListener('input', filter);
document.getElementById('statusFilter').addEventListener('change', filter);

function filter(){
 const q = searchInput.value.toLowerCase();
 const s = statusFilter.value;
 render(orders.filter(o=>
  o.customer.toLowerCase().includes(q) &&
  (s=='' || o.status==s)
  ));
}

render(orders);
