const form = document.getElementById("commentForm");
const commentInput = document.getElementById("commentInput");
const commentsBox = document.getElementById("commentsBox");

async function loadComments() {
  const response = await fetch("/comments");
  const data = await response.json();

  commentsBox.innerHTML = "";

  data.comments.forEach(comment => {
    const div = document.createElement("div");
    div.className = "comment";

    // VULNERABILIDAD INTENCIONAL:
    // se inserta contenido del usuario directamente con innerHTML
    div.innerHTML = comment;

    commentsBox.appendChild(div);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("comment", commentInput.value);

  await fetch("/comments", {
    method: "POST",
    body: formData
  });

  commentInput.value = "";
  loadComments();
});

loadComments();