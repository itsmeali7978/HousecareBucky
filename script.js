function submitForm() {
  const name = document.getElementById("name").value;
  const mobile = document.getElementById("mobile").value;
  const nationality = document.getElementById("nationality").value;

  if (!name || !mobile || !nationality) {
    alert("Fill all fields");
    return;
  }

  const url =
    "https://script.google.com/macros/s/AKfycbyCkeREcAClJMmkYfXxadxvnB52wW43VWgAgvuXO2vcsdhiBVInH1xz-jhgLqGLqR-hNg/exec" +
    "?name=" + encodeURIComponent(name) +
    "&mobile=" + encodeURIComponent(mobile) +
    "&nationality=" + encodeURIComponent(nationality);


  const img = new Image();
  img.src = url;
  setTimeout(() => {
    window.location.href = "success.html";
  }, 500);
}
