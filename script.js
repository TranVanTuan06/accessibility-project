window.onload = function () {
  console.log("Trang đã load xong — sự kiện onload hoạt động.");
  addTabFocus();
};

function addTabFocus() {
  let thumbnails = document.querySelectorAll(".thumb");
  thumbnails.forEach(img => img.setAttribute("tabindex", "0"));
  console.log("tabindex đã được đảm bảo cho tất cả ảnh.");
}

const displayImage = document.getElementById("display-image");
const thumbnails = document.querySelectorAll(".thumb");

for (let i = 0; i < thumbnails.length; i++) {
  let img = thumbnails[i];

  img.addEventListener("mouseover", function () {
    console.log("mouseover: " + img.alt);
    displayImage.src = img.src;
    displayImage.alt = img.alt;
  });

  img.addEventListener("mouseleave", function () {
    console.log("mouseleave: " + img.alt);
  });

  img.addEventListener("focus", function () {
    console.log("focus: " + img.alt);
    displayImage.src = img.src;
    displayImage.alt = img.alt;
  });

  img.addEventListener("blur", function () {
    console.log("blur: " + img.alt);
  });
}
