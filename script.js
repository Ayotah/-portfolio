

  const name = "Ayotah Endali"; // Change this to your name
  const typewriter = document.getElementById("typewriter");
  let index = 0;

  function type() {
    if (index < name.length) {
      typewriter.innerHTML += name.charAt(index);
      index++;
      setTimeout(type, 150);
    }
  }

  window.addEventListener('DOMContentLoaded', type);


