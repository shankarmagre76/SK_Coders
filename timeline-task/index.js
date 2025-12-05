const data = [
  {
    createdAt: "2025-11-26T17:17:10.727Z",
    name: "Arthur Hilll",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/25.jpg",
    mobile: "789.963.6526 x34681",
    city: "Lake Helenaton",
    image: "https://picsum.photos/seed/FXplJ/3016/1060",
    caption: "Tempore iusto contra vindico spoliatio talis carus vomer clarus tergiversatio. Suppellex civis admitto callide sapiente audeo. Vilicus debilito vestigium voluptatum tum tactus tero voluptates tenuis corporis.",
    id: "1",
  },
  {
    createdAt: "2025-11-26T19:05:01.413Z",
    name: "Dwayne Kreiger",
    avatar: "https://avatars.githubusercontent.com/u/80347246",
    mobile: "819-328-9544 x78809",
    city: "South Melvin",
    image: "https://picsum.photos/seed/LGgu2OS2/3681/1597",
    caption: "Absque synagoga creator adfectus maxime repudiandae torqueo facere nam celer. Aurum dens suppono. Cauda defessus adsidue venia.",
    id: "2",
  },
  {
    createdAt: "2025-11-27T12:06:52.914Z",
    name: "Dr. Karen Stark",
    avatar: "https://avatars.githubusercontent.com/u/69719366",
    mobile: "990.300.6900 x146",
    city: "Stanfordcester",
    image: "https://picsum.photos/seed/4Re8B4n/2937/1493",
    caption: "Aiunt abutor vita. Triumphus arceo peior tracto ex pauci. Spiculum acsi conservo acquiro curia stillicidium virtus thalassinus.",
    id: "3",
  },
];


const listUi = document.getElementById("render-list");

const container = document.getElementById("searchContainer");
container.className = "d-flex justify-content-center align-items-center mt-3 gap-2";

// const searchBox = document.getElementById("searchBox");
// searchBox.style.width = "300px";

const searchBtn = document.getElementById("searchBtn");

searchBtn.onclick = function(){
  const searchBox = document.getElementById("searchBox");
  searchBox.style.width = "300px";
  let searchName = searchBox.value;
  console.log(searchName);
  // createTimelineBlog(searchName);
  const result = data.find(cardData=>cardData.name===searchName);
  console.log(result);
  listUi.innerHTML = "";

  if (result) {
    createTimelineBlog(result);
  } else {
    listUi.innerHTML = "<h5>No record found</h5>";
  }
  
}


function createTimelineBlog(cardData) {

  const card = document.createElement("div");
  card.className = "card m-2 border-0 rounded-0 ";
  card.style.width = "350px";

  //username
  const username = document.createElement("div");
  username.className = "p-2 d-flex align-items-center gap-2";

  const avatar = document.createElement("img");
  avatar.src = cardData.avatar;
  avatar.style.width = "40px";
  avatar.style.height = "40px";
  avatar.style.borderRadius = "50%";

  const nameContainer = document.createElement("div");

  const name = document.createElement("h6");
  name.className = "m-1 fw-semibold";
  name.innerHTML = cardData.name;

  const location = document.createElement("p");
  location.className = "m-1 p-0 d-block ";
  location.innerHTML = cardData.city;

  nameContainer.appendChild(name);
  nameContainer.appendChild(location);

  username.appendChild(avatar);
  username.appendChild(nameContainer);

  //post imgs
  const img = document.createElement("img");
  img.className = "card-img-top rounded-0 p-2";
  img.src = cardData.image;
  img.style.height = "350px";
  img.style.objectFit = "cover";

  //icons
  const cardBody = document.createElement("div");
  cardBody.className = "card-body p-2";

  const btns = document.createElement("div");
  btns.className = "d-flex align-items-center gap-3 my-2 fs-5"; // icon spacing

  const likeBtn = document.createElement("p");
  likeBtn.className = "m-1 fa-regular fa-heart";

  const commentBtn = document.createElement("p");
  commentBtn.className = "m-1 fa-regular fa-comment";

  const shareBtn = document.createElement("p");
  shareBtn.className = "m-1 fa-solid fa-share";

  btns.appendChild(likeBtn);
  btns.appendChild(commentBtn);
  btns.appendChild(shareBtn);

  // captiosn
  const caption = document.createElement("p");
  caption.className = "card-caption mb-1";
  caption.innerHTML = cardData.caption;

  //date
  const cardText = document.createElement("small");
  cardText.className = "text-muted d-block mb-2";
  cardText.innerHTML = moment(cardData.createdAt).format("DD MMM YYYY");

  cardBody.appendChild(btns);
  cardBody.appendChild(caption);
  cardBody.appendChild(cardText);

  card.appendChild(username);
  card.appendChild(img);
  card.appendChild(cardBody);

  listUi.appendChild(card);
}

data.forEach(createTimelineBlog);
