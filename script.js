
function showSection(id) {
  document.querySelectorAll('.section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function sendData(data) {
  fetch(CONFIG.WEB_APP_URL, {
    method: "POST",
    body: JSON.stringify(data)
  })
  .then(res => res.text())
  .then(response => alert("Saved Successfully"))
  .catch(error => alert("Error: " + error));
}

function uploadFile(inputId, extraData) {
  const file = document.getElementById(inputId).files[0];
  const reader = new FileReader();
  reader.onload = function() {
    const base64 = reader.result.split(',')[1];
    const data = Object.assign({}, extraData, {fileData: base64, fileName: file.name});
    sendData(data);
  };
  reader.readAsDataURL(file);
}
