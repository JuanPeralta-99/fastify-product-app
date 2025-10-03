const API_URL = "http://localhost:5005/productos";

function renderProduct(producto) {
  const tableBody = document.getElementById("productos-body");
  const row = document.createElement("tr");

  row.id = `row-${producto.id}`;
  row.innerHTML = `
    <td>${producto.id}</td>
    <td>${producto.nombre}</td>
    <td>${producto.precio}</td>
    <td>
      <button onclick="deleteProduct(${producto.id})">Eliminar</button>
    </td>
  `;
  tableBody.appendChild(row);
}

async function loadProducts() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    const tableBody = document.getElementById("productos-body");
    tableBody.innerHTML = "";
    data.forEach(p => renderProduct(p));
  } catch (err) {
    console.error("Error al cargar productos:", err);
  }
}

document.getElementById("form-producto").addEventListener("submit", async (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const precio = document.getElementById("precio").value;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, precio })
    });
    if (!res.ok) throw new Error("Error en la petición");
    const nuevo = await res.json();
    renderProduct(nuevo);
    loadProducts();
    document.getElementById("form-producto").reset();
  } catch (err) {
    console.error("Error al agregar producto:", err);
    alert("❌ Error al agregar producto");
  }
});

async function deleteProduct(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Error al eliminar");
    document.getElementById(`row-${id}`).remove();
  } catch (err) {
    console.error("Error al eliminar producto:", err);
    alert("❌ Error al eliminar producto");
  }
}

loadProducts();
