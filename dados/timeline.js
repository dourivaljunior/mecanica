document.addEventListener("DOMContentLoaded", () => {
    const root = document.getElementById("timeline-root");

    eletroDados.cientistas.forEach(c => {
        const div = document.createElement("div");
        div.className = "reveal timeline-card";
        div.innerHTML = `
            <h3>${c.nome}</h3>
            <p>${c.desc}</p>
        `;
        root.appendChild(div);
    });
});
