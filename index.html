<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Миф или Реальность? | Разрушители стереотипов</title>
    <style>
        :root {
            --bg-color: #0a0a0f;
            --card-bg: #15151e;
            --text-main: #e2e2e8;
            --text-muted: #888899;
            --accent-cyan: #00f3ff;
            --accent-magenta: #ff00ea;
            --success: #00ff88;
            --error: #ff3366;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
        }

        body {
            background-color: var(--bg-color);
            color: var(--text-main);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background-image: 
                radial-gradient(circle at 10% 20%, rgba(0, 243, 255, 0.05) 0%, transparent 40%),
                radial-gradient(circle at 90% 80%, rgba(255, 0, 234, 0.05) 0%, transparent 40%);
        }

        .game-container {
            width: 100%;
            max-width: 500px;
            position: relative;
        }

        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding: 0 10px;
        }

        .progress-bar {
            width: 100%;
            height: 4px;
            background: #222;
            border-radius: 2px;
            margin-bottom: 30px;
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, var(--accent-cyan), var(--accent-magenta));
            transition: width 0.4s ease;
        }

        .card {
            background: var(--card-bg);
            border: 1px solid #2a2a35;
            border-radius: 24px;
            padding: 30px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.5);
            transition: transform 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .card::before {
            content: "";
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 2px;
            background: linear-gradient(90deg, var(--accent-cyan), var(--accent-magenta));
            opacity: 0.7;
        }

        .emoji-icon {
            font-size: 48px;
            margin-bottom: 15px;
            display: block;
            text-align: center;
        }

        .myth-text {
            font-size: 22px;
            font-weight: 600;
            text-align: center;
            line-height: 1.4;
            margin-bottom: 30px;
            min-height: 80px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .options {
            display: flex;
            gap: 15px;
            margin-bottom: 20px;
        }

        .btn {
            flex: 1;
            padding: 15px;
            border-radius: 12px;
            border: 2px solid #333;
            background: transparent;
            color: var(--text-main);
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
        }

        .btn:hover:not(:disabled) {
            border-color: var(--accent-cyan);
            background: rgba(0, 243, 255, 0.05);
            transform: translateY(-2px);
        }

        .btn:active:not(:disabled) {
            transform: scale(0.95);
        }

        .btn.correct {
            border-color: var(--success);
            background: rgba(0, 255, 136, 0.1);
            color: var(--success);
        }

        .btn.wrong {
            border-color: var(--error);
            background: rgba(255, 51, 102, 0.1);
            color: var(--error);
        }

        .truth-box {
            background: rgba(255, 255, 255, 0.03);
            border-left: 3px solid var(--accent-cyan);
            padding: 15px;
            border-radius: 8px;
            margin-top: 20px;
            display: none;
            animation: fadeIn 0.4s ease;
        }

        .truth-box h3 {
            color: var(--accent-cyan);
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 8px;
        }

        .truth-box p {
            font-size: 15px;
            line-height: 1.5;
            color: var(--text-muted);
        }

        .next-btn {
            width: 100%;
            margin-top: 20px;
            padding: 15px;
            border-radius: 12px;
            border: none;
            background: linear-gradient(90deg, var(--accent-cyan), var(--accent-magenta));
            color: #000;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            display: none;
            transition: opacity 0.2s;
        }

        .next-btn:hover {
            opacity: 0.9;
        }

        .score-display {
            text-align: center;
            color: var(--text-muted);
            font-size: 14px;
            margin-top: 15px;
        }

        .final-screen {
            text-align: center;
            display: none;
        }

        .final-screen h2 {
            font-size: 28px;
            margin-bottom: 10px;
            background: linear-gradient(90deg, var(--accent-cyan), var(--accent-magenta));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .final-screen p {
            color: var(--text-muted);
            margin-bottom: 30px;
            font-size: 16px;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .fade-out {
            animation: fadeOut 0.3s ease forwards;
        }

        @keyframes fadeOut {
            to { opacity: 0; transform: scale(0.95); }
        }
    </style>
</head>
<body>

    <div class="game-container">
        <div class="header">
            <div style="font-weight: bold; letter-spacing: 1px; font-size: 12px; color: var(--text-muted);">MYTH OR REALITY</div>
            <div class="score-display" id="scoreDisplay">Очки: 0</div>
        </div>
        
        <div class="progress-bar">
            <div class="progress-fill" id="progressFill" style="width: 0%"></div>
        </div>

        <div class="card" id="gameCard">
            <span class="emoji-icon" id="emoji">🧠</span>
            <div class="myth-text" id="mythText">Загрузка...</div>
            
            <div class="options" id="optionsContainer">
                <button class="btn" onclick="checkAnswer(0)">🤔 Это миф</button>
                <button class="btn" onclick="checkAnswer(1)">🧐 Это правда</button>
            </div>

            <div class="truth-box" id="truthBox">
                <h3>💡 На самом деле:</h3>
                <p id="truthText"></p>
            </div>

            <button class="next-btn" id="nextBtn" onclick="nextFact()">Дальше ➔</button>
        </div>

        <div class="final-screen" id="finalScreen">
            <h2>Тест пройден!</h2>
            <p id="finalMessage">Ты набрал 0 из 5. Мир полон сюрпризов!</p>
            <button class="next-btn" style="display: block;" onclick="restartGame()">Пройти заново 🔄</button>
        </div>
    </div>

    <script>
        const facts = [
            {
                emoji: "🌕",
                myth: "Флаг Палау — это солнце на фоне голубого неба.",
                isMyth: true,
                truth: "На самом деле это полная Луна над водой. Для жителей Палау луна — символ мира, зрелости и спокойствия, а не солнце. Полнолуние считается лучшим временем для праздников и важных дел."
            },
            {
                emoji: "🍵",
                myth: "Слова 'Чай' и 'Ти' (Tea) — это просто разные переводы одного и того же китайского слова.",
                isMyth: true,
                truth: "Всё дело в логистике! 'Ча' (чай, chai) распространялось по Шёлковому пути (суша). А 'Те' (tea, thé) пошло от морских торговцев из провинции Фуцзянь, которые произносили это как 'те'. То, как ты называешь напиток, зависит от того, как твои предки до него добирались!"
            },
            {
                emoji: "🧱",
                myth: "Великая Китайская стена — единственный рукотворный объект, видимый из космоса невооружённым глазом.",
                isMyth: true,
                truth: "Астронавты подтверждают: из космоса (и уж тем более с Луны) её вообще не видно без бинокля. Зато отлично видны огни ночных городов, дамбы в Нидерландах и теплицы в испанской Альмерии."
            },
            {
                emoji: "🍓",
                myth: "Клубника — это ягода.",
                isMyth: true,
                truth: "Ботанический факт, ломающий мозг: клубника — это 'многоорешек'. А вот банан, арбуз и тыква — настоящие ягоды. Да, ты только что съел ягодный салат."
            },
            {
                emoji: "🐠",
                myth: "Золотые рыбки помнят события только 3 секунды.",
                isMyth: true,
                truth: "Учёные доказали, что рыбы могут помнить вещи до нескольких месяцев. Их можно даже дрессировать и учить проходить лабиринты. Так что твой питомец точно помнит, что ты его не покормил."
            }
        ];

        let currentFact = 0;
        let score = 0;
        let answered = false;

        const mythText = document.getElementById('mythText');
        const emoji = document.getElementById('emoji');
        const truthBox = document.getElementById('truthBox');
        const truthText = document.getElementById('truthText');
        const optionsContainer = document.getElementById('optionsContainer');
        const nextBtn = document.getElementById('nextBtn');
        const progressFill = document.getElementById('progressFill');
        const scoreDisplay = document.getElementById('scoreDisplay');
        const gameCard = document.getElementById('gameCard');
        const finalScreen = document.getElementById('finalScreen');
        const finalMessage = document.getElementById('finalMessage');

        function loadFact() {
            answered = false;
            const fact = facts[currentFact];
            
            // Анимация смены карточки
            gameCard.classList.add('fade-out');
            
            setTimeout(() => {
                emoji.textContent = fact.emoji;
                mythText.textContent = fact.myth;
                truthText.textContent = fact.truth;
                truthBox.style.display = 'none';
                nextBtn.style.display = 'none';
                
                const buttons = optionsContainer.querySelectorAll('.btn');
                buttons.forEach(btn => {
                    btn.disabled = false;
                    btn.className = 'btn';
                });

                progressFill.style.width = `${(currentFact / facts.length) * 100}%`;
                gameCard.classList.remove('fade-out');
            }, 300);
        }

        function checkAnswer(userChoice) {
            if (answered) return;
            answered = true;

            const fact = facts[currentFact];
            const buttons = optionsContainer.querySelectorAll('.btn');
            
            // userChoice: 0 = Миф, 1 = Правда
            const userSaidIsMyth = userChoice === 0;
            const isCorrect = userSaidIsMyth === fact.isMyth;

            if (isCorrect) {
                score++;
                scoreDisplay.textContent = `Очки: ${score}`;
                buttons[userChoice].classList.add('correct');
            } else {
                buttons[userChoice].classList.add('wrong');
                // Подсвечиваем правильный ответ
                const correctIndex = fact.isMyth ? 0 : 1;
                buttons[correctIndex].classList.add('correct');
            }

            buttons.forEach(btn => btn.disabled = true);
            
            truthBox.style.display = 'block';
            nextBtn.style.display = 'block';
            nextBtn.textContent = currentFact === facts.length - 1 ? 'Показать результат 🏆' : 'Дальше ➔';
        }

        function nextFact() {
            currentFact++;
            if (currentFact < facts.length) {
                loadFact();
            } else {
                showFinalScreen();
            }
        }

        function showFinalScreen() {
            gameCard.style.display = 'none';
            finalScreen.style.display = 'block';
            
            let msg = "";
            if (score === facts.length) msg = "Идеально! Ты настоящий разоблачитель фейков. 🕵️‍♂️";
            else if (score >= 3) msg = `Неплохо! ${score} из ${facts.length}. Ты знаешь больше, чем кажется. 🧠`;
            else msg = `${score} из ${facts.length}. Мир полон сюрпризов, попробуй ещё раз! 🔄`;
            
            finalMessage.textContent = msg;
        }

        function restartGame() {
            currentFact = 0;
            score = 0;
            scoreDisplay.textContent = `Очки: 0`;
            finalScreen.style.display = 'none';
            gameCard.style.display = 'block';
            loadFact();
        }

        // Инициализация
        loadFact();
    </script>
</body>
</html>
