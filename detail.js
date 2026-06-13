const detailWrap = document.querySelector(".detail-wrap");

// URL'dan parmetrni (masalan: ?id=10) ajratib olish
const params = new URLSearchParams(window.location.search);
const userId = params.get("id");

// Faqatgina o'sha bitta user ma'lumotini onlayn backenddan so'rash
fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
  .then((response) => response.json())
  .then((user) => {
    // Skrinshotdagi barcha bloklar uchun yagona umumiy shablon
    detailWrap.innerHTML = `
      <div class="detail-card">
        <div class="detail-header">
          <div class="detail-avatar">${user.name[0]}</div>
          <div class="detail-names">
            <h2>${user.name}</h2>
            <span>@${user.username}</span>
          </div>
        </div>

        <h3>Contact Information</h3>
        <div class="info-grid">
          <div class="info-box"><label>Email</label><p>${user.email}</p></div>
          <div class="info-box"><label>Phone</label><p>${user.phone}</p></div>
          <div class="info-box"><label>Website</label><p>${user.website}</p></div>
        </div>

        <h3>Address</h3>
        <div class="info-grid">
          <div class="info-box"><label>Street</label><p>${user.address.street}</p></div>
          <div class="info-box"><label>Suite</label><p>${user.address.suite}</p></div>
          <div class="info-box"><label>City</label><p>${user.address.city}</p></div>
          <div class="info-box"><label>Zip Code</label><p>${user.address.zipcode}</p></div>
        </div>

        <h3>Company</h3>
        <div class="info-grid">
          <div class="info-box"><label>Company Name</label><p>${user.company.name}</p></div>
          <div class="info-box"><label>Catch Phrase</label><p>${user.company.catchPhrase}</p></div>
          <div class="info-box"><label>Business</label><p>${user.company.bs}</p></div>
        </div>
      </div>
    `;
  });
