const text = document.getElementById("text");
const speakBtn = document.getElementById("speak");
const voiceSelect = document.getElementById("voices");

let voices = [];

function loadVoices() {
  voices = window.speechSynthesis.getVoices();
  voiceSelect.innerHTML = "";
  voices.forEach((voice) => {
    const option = document.createElement("option");
    option.value = voice.name;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });
}

window.speechSynthesis.onvoiceschanged = loadVoices;

speakBtn.addEventListener("click", () => {
  const utterance = new SpeechSynthesisUtterance(text.value);
  const selectedVoice = voices.find(
    (voice) => voice.name === voiceSelect.value
  );
  if (selectedVoice) utterance.voice = selectedVoice;
  window.speechSynthesis.speak(utterance);
});
