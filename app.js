const usersWrap = document.querySelector(".users-wrap");
const userBtn = document.querySelector(".navbar a:nth-child(1)");

userBtn.addEventListener("click", () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => {
      let hammaCardlar = "";

      data.forEach((user) => {
        hammaCardlar += `
          <div class="user-card">
            <div class="card-header">
              <div class="card-avatar">${user.name[0]}</div>
              <div class="card-names">
                <h3>${user.name}</h3>
                <span>${user.username}</span>
              </div>
            </div>
            <div class="card-info">
              <p><strong>Email:</strong> ${user.email}</p>
              <p><strong>City:</strong> ${user.address.city}</p>
              <p><strong>Company:</strong> ${user.company.name}</p>
            </div>
            <a href="./detail.html?id=${user.id}" target="_blank" class="view-btn">View Details</a>
          </div>
        `;
      });

      usersWrap.innerHTML = hammaCardlar;
    });
});
