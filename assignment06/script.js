 const textarea = document.getElementById("textarea");
    const totalChars = document.getElementById("totalChars");
    const remaining = document.getElementById("remaining");
    const maxLength = textarea.getAttribute("maxlength");

    textarea.addEventListener("input", () => {
      const currentLength = textarea.value.length;
      totalChars.textContent = currentLength;
      remaining.textContent = maxLength - currentLength;
    });