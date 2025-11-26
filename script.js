function Generate() {
  const lowerChar = document.getElementById("lowerChar").checked;
  const upperChar = document.getElementById("upperChar").checked;
  const otherChar = document.getElementById("otherChar").checked;
  const numChar = document.getElementById("numChar").checked;
  const charLength = document.getElementById("charLength");
  const myDisplay = document.getElementById("myDisplay");

  const lowerChars = "abcdefghijklmnopqrstuvwxyz";
  const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const otherChars = "!@#$%^&*()_+=-";
  const numChars = "1234567890";
  const length = Number(charLength.value);

  let allowedChars = "";
  let password = "";

  allowedChars += lowerChar ? lowerChars : "";
  allowedChars += upperChar ? upperChars : "";
  allowedChars += otherChar ? otherChars : "";
  allowedChars += numChar ? numChars : "";

  if (length < 6 || length > 18) {
    myDisplay.textContent = `Please choose a number between 6-18`;
  } else if (allowedChars === "") {
    myDisplay.textContent = `Please choose and option`;
  } else {
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * allowedChars.length) + 1;
      password += allowedChars[randomIndex];
    }
    myDisplay.textContent = `Password: ${password}`;
  }
}
