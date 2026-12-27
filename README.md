# 🎮 Tic Tac Toe — Arcade Edition

![HTML5](https://shields.io)
![CSS3](https://shields.io)
![JavaScript](https://shields.io)

A sleek, responsive, and interactive **Tic Tac Toe** web game built from scratch using **HTML, CSS, and Vanilla JavaScript**. Challenge a strategic Computer AI or play head-to-head with a friend!

## 🌐 Live Demo

👉 **[Play Now on GitHub Pages](https://rohitsingha-spec.github.io/tic-tac-toe/)**

---

## 🔥 Key Highlights

- **Dual Gameplay Modes:** Seamless toggle between **vs Computer 🤖** and **2 Players 👥** modes.
- **Custom Player Setup:** Personalized name inputs with automatic default fallbacks (`You`, `Player 1`, `Player 2`) and custom symbol selection (`X` or `O`).
- **Smart AI Opponent:**
  1. **Attack:** Completes its own winning line if a winning move is available.
  2. **Defend:** Detects and blocks the player's potential winning move.
  3. **Center Control:** Prioritizes the center tile (`index 4`) for maximum board control.
  4. **Fallback:** Selects a random open tile when no immediate threats exist.
- **Interactive UI & Animations:** Features 3D tactile buttons, smooth transitions, green glow highlights on winning combinations, and a board-overlay winner popup.
- **Fully Responsive:** Designed using `rem` units, CSS Grid, and media queries for mobile phones, tablets, and desktops.

---

## 🕹️ How to Play

1. **Choose a Mode:** Select **vs Computer** or **2 Players**.
2. **Enter Names:** Type in player names (or leave blank for defaults) and click **Next**.
3. **Pick Your Symbol:** Player 1 chooses **X** or **O** (the opponent automatically gets the remaining symbol).
4. **Win the Match:** Align 3 matching symbols horizontally, vertically, or diagonally to win!

---

## 📁 Folder Structure

- **`index.html`** — Multi-screen game layout (Mode, Name, Symbol & Board)
- **`style.css`** — Responsive `rem`-based styling, 3D buttons & animations
- **`app.js`** — Game state management, DOM events & AI logic
- **`README.md`** — Project documentation

---

## 💻 Run Locally

```bash
git clone https://github.com/rohitsingha-spec/tic-tac-toe.git
```

Open the folder and launch `index.html` in any browser.

---

## 👨‍💻 Built By

**Rohit Singha**  
🔗 GitHub: @rohitsingha-spec
