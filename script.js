const phone = "905335576347";
let cart = [];

// TÜM ÜRÜNLER (YEMEK + İÇECEK)
const products = [
  // Lahmacunlar
  { name:"Lahmacun", price:100, img:"images/lahmacun.jpg" },
  { name:"Kaşarlı Lahmacun", price:120, img:"images/kasarli-lahmacun.jpg" },
  { name:"Malatya Lahmacun", price:170, img:"images/malatya.jpg" },

  // Pideler
  { name:"Kaşarlı Pide", price:190, img:"images/kasarli-pide.jpg" },
  { name:"Kaşarlı Sucuklu Pide", price:200, img:"images/sucuklu.jpg" },
  { name:"Kıymalı Pide", price:200, img:"images/kiymali.jpg" },
  { name:"Kıymalı Kaşarlı Pide", price:220, img:"images/kiymali-kasarli.jpg" },
  { name:"Kuşbaşı Kaşarlı Pide", price:270, img:"images/kusbasi.jpg" },
  { name:"Kavurma Kaşarlı Pide", price:250, img:"images/kavurma.jpg" },
  { name:"Pastırmalı Kaşarlı Pide", price:280, img:"images/pastirma.jpg" },
  { name:"Karışık Pide", price:220, img:"images/karisik.jpg" },
  { name:"Salamlı Kaşarlı Pide", price:170, img:"images/salam.jpg" },
  { name:"Yörem Special Pide", price:300, img:"images/special.jpg" },

  // Pizzalar
  { name:"Orta Boy Karışık Pizza", price:200, img:"images/pizza-karisik.jpg" },
  { name:"Orta Boy Kavurmalı Pizza", price:250, img:"images/pizza-kavurma.jpg" },
  { name:"Orta Boy Special Pizza", price:300, img:"images/pizza-special.jpg" },

  // İçecekler (SENİN DOSYA İSİMLERİYLE BİREBİR)
  { name:"7UP", price:65, img:"images/7up.jpg" },
  { name:"Ayran", price:35, img:"images/ayran.jpg" },
  { name:"Coca Cola", price:65, img:"images/cocacola.jpg" },
  { name:"Coca Cola 1 Lt", price:85, img:"images/cocacola-1lt.jpg" },
  { name:"Fanta", price:65, img:"images/fanta.jpg" },
  { name:"Fuse Tea Mango", price:65, img:"images/fusetea-mango.jpg" },
  { name:"Fuse Tea Şeftali", price:65, img:"images/fusetea-seftali.jpg" },
  { name:"Pepsi", price:65, img:"images/pepsi.jpg" },
  { name:"Pepsi 1 Lt", price:85, img:"images/pepsi-1lt.jpg" },
  { name:"Pepsi Zero", price:65, img:"images/pepsi-zero.jpg" },
  { name:"Limonlu Soda", price:35, img:"images/limonlu-soda.jpg" },
  { name:"Soda", price:25, img:"images/soda.jpg" },
  { name:"Su", price:20, img:"images/su.jpg" },
  { name:"Şalgam", price:45, img:"images/salgam.jpg" },
  { name:"Yedigün 1 Lt", price:85, img:"images/yedigun.jpg" }
];

// MENÜYÜ BAS
const menu = document.getElementById("menu");

products.forEach(p => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${p.img}">
    <div class="card-content">
      <h3>${p.name}</h3>
      <p class="price">${p.price} ₺</p>
      <button onclick="addToCart('${p.name}',${p.price})">
        Sepete Ekle
      </button>
    </div>
  `;
  menu.appendChild(card);
});

// SEPETE EKLE
function addToCart(name, price) {
  cart.push({ name, price });
  document.getElementById("cartCount").innerText = cart.length;
}

// SEPETİ AÇ
function openCart() {
  const list = document.getElementById("cartList");
  list.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price} ₺`;
    list.appendChild(li);
  });

  document.getElementById("totalPrice").innerText =
    "Toplam: " + total + " ₺";

  document.getElementById("cartModal").style.display = "block";
}

// SEPETİ KAPAT
function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

// WHATSAPP’A GÖNDER
function sendCart() {
  if (cart.length === 0) return alert("Sepet boş");

  let message = "Merhaba, sipariş vermek istiyorum:%0A";
  let total = 0;

  cart.forEach(item => {
    message += `- ${item.name} (${item.price} ₺)%0A`;
    total += item.price;
  });

  message += `%0AToplam: ${total} ₺`;

  const url = `https://wa.me/${phone}?text=${message}`;
  window.open(url, "_blank");
}