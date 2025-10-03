const form = document.getElementById('productForm');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // Evita que se recargue la página

  const name = document.getElementById('name').value;
  const price = Number(document.getElementById('price').value);

  fetch('http://localhost:5005/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, price })
  })
  .then(response => response.json())
  .then(data => {
    console.log('Producto agregado:', data);
    loadProducts(); // Actualiza la tabla
    form.reset();   // Limpia los campos del formulario
  })
  .catch(err => console.error(err));
});

// Función para mostrar los productos
function loadProducts() {
  fetch('http://localhost:5005/productos')
    .then(res => res.json())
    .then(products => {
      const tbody = document.querySelector('#productsTable tbody');
      tbody.innerHTML = '';
      products.forEach(p => {
        const row = `<tr><td>${p.id}</td><td>${p.name}</td><td>${p.price}</td></tr>`;
        tbody.innerHTML += row;
      });
    });
}

// Cargar productos al inicio
loadProducts();
