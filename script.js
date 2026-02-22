/* CANVAS FUNDO */
const canvas = document.getElementById('mechanicsCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
let particles = [];
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.size = 2;
    }
    update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() { ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill(); }
}
function init() { for (let i = 0; i < 80; i++) particles.push(new Particle()); }
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
            let dist = Math.hypot(particles[a].x - particles[b].x, particles[a].y - particles[b].y);
            if (dist < 150) {
                ctx.strokeStyle = `rgba(34, 197, 94, ${1 - dist/150})`;
                ctx.lineWidth = 0.5; ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y); ctx.lineTo(particles[b].x, particles[b].y); ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animate);
}
init(); animate();

/* TOGGLE BOX HISTÓRICO */
function toggleHistory() {
    const content = document.getElementById('history-content');
    const icon = document.getElementById('history-icon');
    if (content.style.maxHeight === "0px" || !content.style.maxHeight) {
        content.style.maxHeight = "2000px";
        icon.style.transform = "rotate(180deg)";
    } else {
        content.style.maxHeight = "0px";
        icon.style.transform = "rotate(0deg)";
    }
}

/* DADOS DOS CIENTISTAS */
const cientistas = [
    { ano: "350 a.C.", nome: "Aristóteles", desc: "Pioneiro na teoria do movimento, acreditava que forças mantinham o movimento.", file: "aristoteles" },
    { ano: "250 a.C.", nome: "Arquimedes", desc: "Pai da estática, formulou as leis das alavancas e o princípio do empuxo.", file: "arquimedes" },
    { ano: "1340", nome: "Jean Buridan", desc: "Propôs a teoria do ímpeto, precursora da inércia.", file: "buridan" },
    { ano: "1610", nome: "Galileu Galilei", desc: "Provou a queda igual dos corpos e a trajetória parabólica.", file: "galileu" },
    { ano: "1619", nome: "Johannes Kepler", desc: "Estabeleceu as três leis do movimento planetário.", file: "kepler" },
    { ano: "1637", nome: "René Descartes", desc: "Introduziu as coordenadas cartesianas e leis matemáticas para o movimento.", file: "descartes" },
    { ano: "1673", nome: "Christiaan Huygens", desc: "Estudou força centrípeta e criou o relógio de pêndulo.", file: "huygens" },
    { ano: "1687", nome: "Isaac Newton", desc: "Unificou a mecânica com suas três leis e a gravitação universal.", file: "newton" }
];

const root = document.getElementById('timeline-root');
cientistas.forEach((c, i) => {
    const isEven = i % 2 === 0;
    root.innerHTML += `
        <div class="relative flex items-center justify-between w-full">
            <div class="timeline-dot"></div>
            <div class="w-full md:w-[46%] ${isEven ? 'text-right pr-12' : 'order-last text-left pl-12'}">
                <div class="sci-card-container glass-neon">
                    <img src="fotos/${c.file}.jpg" class="sci-photo ${isEven ? 'ml-auto' : 'mr-auto'}">
                    <span class="text-green-500 font-bold text-3xl font-['Syncopate']">${c.ano}</span>
                    <h3 class="text-3xl font-bold text-white uppercase mt-2 mb-6">${c.nome}</h3>
                    <p class="sci-description">${c.desc}</p>
                    <div class="mt-8 pt-6 border-t-2 border-green-500/10">
                        <audio controls class="w-full h-8"><source src="audio/${c.file}.mp3"></audio>
                    </div>
                </div>
            </div>
            <div class="hidden md:block w-[40%]"></div>
        </div>`;
});

/* QUIZ 10 QUESTÕES */
const quizDB = [
    { q: "Qual lei afirma que 'A toda ação corresponde uma reação'?", opts: ["1ª Lei", "2ª Lei", "3ª Lei", "Inércia"], correct: 2, exp: "Terceira Lei de Newton." },
    { q: "Quem provou que todos os corpos caem com a mesma aceleração?", opts: ["Aristóteles", "Galileu", "Kepler", "Newton"], correct: 1, exp: "Galileu Galilei." },
    { q: "A tendência de um corpo manter seu estado de movimento é:", opts: ["Peso", "Inércia", "Aceleração", "Força"], correct: 1, exp: "Conceito de Inércia." },
    { q: "As órbitas dos planetas são, segundo Kepler:", opts: ["Circulares", "Quadradas", "Elípticas", "Irregulares"], correct: 2, exp: "Primeira Lei de Kepler." },
    { q: "A unidade de Força no SI é:", opts: ["Joule", "Pascal", "Newton", "Watt"], correct: 2, exp: "Homenagem a Isaac Newton." },
    { q: "Arquimedes é o fundador de qual área?", opts: ["Dinâmica", "Estática", "Relatividade", "Óptica"], correct: 1, exp: "Estudo do equilíbrio dos corpos." },
    { q: "Quem propôs a teoria do Ímpeto?", opts: ["Jean Buridan", "Descartes", "Huygens", "Kepler"], correct: 0, exp: "Jean Buridan no século XIV." },
    { q: "A aceleração de um corpo é proporcional à força resultante. Qual lei é essa?", opts: ["1ª Lei", "2ª Lei", "3ª Lei", "Gravitação"], correct: 1, exp: "Princípio Fundamental da Dinâmica." },
    { q: "Quem formulou a Lei da Gravitação Universal?", opts: ["Galileu", "Einstein", "Newton", "Kepler"], correct: 2, exp: "Isaac Newton em 1687." },
    { q: "Huygens é conhecido pelo estudo de qual força?", opts: ["Magnética", "Centrípeta", "Nuclear", "Fricção"], correct: 1, exp: "Movimento circular e força centrípeta." }
];

let cur = 0, score = 0;
function renderQuiz() {
    const container = document.getElementById('quiz-container');
    const q = quizDB[cur];
    container.innerHTML = `
        <p class="text-2xl text-white font-bold mb-10 italic">"${q.q}"</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${q.opts.map((o, i) => `<button class="option-btn" onclick="checkAnswer(${i})">${o}</button>`).join('')}
        </div>
        <div id="quiz-feedback" class="hidden mt-8 p-6 rounded-2xl border-2 bg-black/40"></div>
        <button id="next-btn" onclick="nextQuestion()" class="hidden bg-green-600 px-10 py-4 mt-8 rounded-full font-bold float-right uppercase">Próxima →</button>
    `;
}

window.checkAnswer = (idx) => {
    const q = quizDB[cur], feed = document.getElementById('quiz-feedback'), btns = document.querySelectorAll('.option-btn');
    feed.classList.remove('hidden');
    btns.forEach(b => b.disabled = true);
    if(idx === q.correct) {
        btns[idx].classList.add('correct'); score++;
        document.getElementById('score-display').innerText = score;
        feed.innerHTML = `<b>CERTO!</b> ${q.exp}`;
    } else {
        btns[idx].classList.add('wrong'); btns[q.correct].classList.add('correct');
        feed.innerHTML = `<b>ERRADO.</b> ${q.exp}`;
    }
    document.getElementById('next-btn').classList.remove('hidden');
};

window.nextQuestion = () => { cur++; cur < quizDB.length ? renderQuiz() : alert('Fim do Quiz! Pontos: ' + score); };
renderQuiz();