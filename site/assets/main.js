// TLN FPV — plain JS, no dependencies.

// Video facades: load the social embed only after a click.
document.querySelectorAll(".video-facade").forEach(function (button) {
  button.addEventListener("click", function () {
    var iframe = document.createElement("iframe");
    iframe.src = button.dataset.embed;
    iframe.title = button.dataset.title || "Video";
    iframe.loading = "lazy";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    button.replaceWith(iframe);
  });
});

// Contact form: send via fetch, fall back to a normal POST without JS.
var form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var status = form.querySelector(".form-status");
    var button = form.querySelector("button[type=submit]");
    var originalLabel = button.textContent;
    button.disabled = true;
    button.textContent = form.dataset.sending;
    status.textContent = "";
    status.className = "form-status";

    fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    })
      .then(function (response) {
        if (!response.ok) throw new Error("send failed");
        form.reset();
        status.textContent = form.dataset.success;
        status.classList.add("success");
      })
      .catch(function () {
        status.textContent = form.dataset.error;
        status.classList.add("error");
      })
      .finally(function () {
        button.disabled = false;
        button.textContent = originalLabel;
      });
  });
}

var year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();
