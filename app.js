const photoInput = document.getElementById('photoInput');
const audioInput = document.getElementById('audioInput');
const preview = document.getElementById('photoPreview');
const audioName = document.getElementById('audioName');
const status = document.getElementById('status');
let selectedTool = 'sing';

photoInput.addEventListener('change', () => {
  const file = photoInput.files[0];
  if (!file) return;
  preview.src = URL.createObjectURL(file);
  preview.style.display = 'block';
  status.textContent = 'Photo ready: ' + file.name;
});
audioInput.addEventListener('change', () => {
  const file = audioInput.files[0];
  if (!file) return;
  audioName.textContent = file.name;
  status.textContent = 'Audio ready: ' + file.name;
});

const toolCopy = {
  sing: ['Make a photo sing', 'Add a clear face photo and a song or music recording.'],
  talk: ['Make a photo talk', 'Add a clear face photo and a voice recording.'],
  video: ['Video lip sync', 'This tool will let you upload a video and replacement audio once its AI service is connected.'],
  avatar: ['Create an AI avatar', 'Create a digital presenter once the avatar engine is connected.'],
  speech: ['Text to speech', 'Type text and generate a voice once a speech service is connected.'],
  library: ['My creations', 'Your saved generated videos will appear here after accounts and storage are connected.']
};
document.querySelectorAll('.tool-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.tool-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');
    selectedTool = card.dataset.tool;
    document.getElementById('creatorTitle').textContent = toolCopy[selectedTool][0];
    document.getElementById('creatorDesc').textContent = toolCopy[selectedTool][1];
    document.getElementById('creator').scrollIntoView({behavior:'smooth'});
  });
});
const scriptInput = document.getElementById('scriptInput');
const voiceSelect = document.getElementById('voiceSelect');
document.getElementById('previewVoiceBtn').addEventListener('click', () => {
  const words = scriptInput.value.trim();
  if (!words) {
    status.textContent = 'Type a short message first, then preview it.';
    return;
  }
  if (!('speechSynthesis' in window)) {
    status.textContent = 'Your browser does not support voice preview. You can still type your script for the future AI engine.';
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(words);
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => voiceSelect.value === 'female' ? /female|zira|samantha|victoria|karen/i.test(v.name) : /male|david|daniel|alex/i.test(v.name));
  if (preferred) utterance.voice = preferred;
  utterance.rate = 0.96;
  window.speechSynthesis.speak(utterance);
  status.textContent = 'Playing a voice preview on this device. This does not create or upload a video.';
});
document.getElementById('generateBtn').addEventListener('click', () => {
  if (selectedTool !== 'sing' && selectedTool !== 'talk') {
    status.textContent = 'This feature is part of the planned platform and is not connected yet.';
    return;
  }
  const hasPhoto = !!photoInput.files[0];
  const hasAudio = !!audioInput.files[0];
  const hasText = !!scriptInput.value.trim();
  if (!hasPhoto) {
    status.textContent = 'Please upload a photo first.';
    return;
  }
  if (!hasAudio && !hasText) {
    status.textContent = 'Upload an audio file or type what you want the photo to say.';
    return;
  }
  if (hasAudio && hasText) {
    status.textContent = 'Choose one input for now: upload audio or type a script. The AI engine is not connected yet.';
    return;
  }
  status.textContent = hasText
    ? 'Your photo and text are ready. The server-side text-to-speech and lip-sync engine must be connected before an MP4 can be generated.'
    : 'Your photo and audio are ready. The server-side lip-sync engine must be connected before an MP4 can be generated. This demo does not upload your files.';
});
document.getElementById('loginBtn').addEventListener('click', () => {
  alert('User accounts will be added in a later development step.');
});
