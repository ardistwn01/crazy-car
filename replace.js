const fs = require('fs');

let content = fs.readFileSync('c:\\xampp\\htdocs\\crazy-car\\index.html', 'utf8');
let originalLength = content.length;

// Normalize line endings for replacement
content = content.replace(/\r\n/g, '\n');

// 1. Remove from <!DOCTYPE html> to </style>
let styleEndIndex = content.indexOf('</style>');
if (styleEndIndex !== -1) {
  let beforeStyle = content.substring(styleEndIndex + 8);
  
  let newHead = `<!DOCTYPE html>
<html lang="en-us">
<head>
  <meta charset="UTF-8">
  <title>Crazy Car</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;700;800&family=Racing+Sans+One&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script src="https://deckard.openprocessing.org/user485717/visual2458132/hf42bec4b58ab09712c0f3bedb92cada1/index.wasm.js"></script>
  <script src="https://deckard.openprocessing.org/user485717/visual2458132/hf42bec4b58ab09712c0f3bedb92cada1/index.data.js"></script>
</head>
<body id="body">`;

  content = newHead + beforeStyle;
  console.log("Replaced head & styles.");
} else {
  console.log("Failed to find </style>");
}

// 2. Replace play_content div
let playContentRegex = /<div id="play_content" class="middle center">[\s\S]*?<canvas class="emscripten" id="canvas" tabindex="-1"><\/canvas>/m;
let newPlayContent = `      <div id="play_content" class="middle center">
        <div class="game-card">
          <div class="game-card-inner">
            <div class="image-wrapper">
              <img src="webapp/cover.jpg" class="cover" alt="Crazy Car" onerror="this.src='https://via.placeholder.com/128x128/111/fff.png?text=Crazy+Car'" />
              <div class="neon-overlay"></div>
            </div>
            <div class="info">
              <p class="title">CRAZY CAR</p>
              <p class="author">By A S</p>
            </div>
          </div>
        </div>
        <div id="progress_or_play">
          <div class="custom-progress-container">
            <div id="custom-progress-bar"></div>
            <div id="custom-progress-glow"></div>
          </div>
          <progress id="progress" class="loading" value="0" max="100" style="display: none;"></progress>
        </div>
        <p class="description"></p>
      </div>
      <canvas class="emscripten" id="canvas" tabindex="-1"></canvas>`;

if (playContentRegex.test(content)) {
  content = content.replace(playContentRegex, newPlayContent);
  console.log("Replaced play_content.");
} else {
  console.log("Failed to find play_content");
}

// 3. Replace updateLoadProgress
let updateFuncRegex = /function updateLoadProgress\(\) \{[\s\S]*?tryStartGame\(\);\s*\}\s*\}/m;
let updateFuncNew = `function updateLoadProgress() {
        let progressVal = Math.round(loadProgressFrac * fakeProgressPercentStart);
        
        let progressElement = document.getElementById('progress');
        if (progressElement) {
          progressElement.value = progressVal;
          progressElement.max = 100;
        }
        
        let customProgressBar = document.getElementById('custom-progress-bar');
        let customProgressGlow = document.getElementById('custom-progress-glow');
        if (customProgressBar) customProgressBar.style.width = progressVal + "%";
        if (customProgressGlow) customProgressGlow.style.width = progressVal + "%";

        if (loadProgressFrac >= 1) {
          console.log("Loading done");
          tryStartGame();
        }
      }`;

if (updateFuncRegex.test(content)) {
  content = content.replace(updateFuncRegex, updateFuncNew);
  console.log("Replaced updateLoadProgress.");
} else {
  console.log("Failed to find updateLoadProgress");
}

fs.writeFileSync('c:\\xampp\\htdocs\\crazy-car\\index.html', content, 'utf8');
console.log('index.html updated successfully.');
