function submitForm() {
  const name = document.getElementById("name").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const nationality = document.getElementById("nationality").value;

  if (!name || !mobile || !nationality) {
    alert("Please fill all fields");
    return;
  }

  const scriptURL = "https://script.google.com/macros/s/AKfycbyCkeREcAClJMmkYfXxadxvnB52wW43VWgAgvuXO2vcsdhiBVInH1xz-jhgLqGLqR-hNg/exec";

  const url =
    scriptURL +
    "?name=" + encodeURIComponent(name) +
    "&mobile=" + encodeURIComponent(mobile) +
    "&nationality=" + encodeURIComponent(nationality);

  // Safe background submit
  const img = new Image();
  img.src = url;

  setTimeout(() => {
    window.location.href = "success.html";
  }, 500);
}
