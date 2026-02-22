const MECANICA_DADOS = {
    introducao: {
        titulo: "Evolução Histórica da Mecânica",
        audio: "audio/introducao.mp3",
        texto: "A Mecânica é o alicerce fundamental da Física, dedicada ao estudo do movimento e do equilíbrio dos corpos sob a ação de forças. Ela permite calcular desde a trajetória de um projétil até a órbita de satélites, sendo essencial para a engenharia e a compreensão das leis que governam a matéria no espaço-tempo."
    },
    cientistas: [
        { ano: "350 a.C.", nome: "Aristóteles", desc: "Pioneiro na teoria do movimento, acreditava que forças mantinham o movimento e que corpos buscavam seu lugar natural.", file: "aristoteles" },
        { ano: "250 a.C.", nome: "Arquimedes", desc: "Pai da estática, formulou as leis das alavancas e o princípio do empuxo, unindo matemática e física experimental.", file: "arquimedes" },
        { ano: "1340", nome: "Jean Buridan", desc: "Propôs a teoria do ímpeto, precursora da inércia, sugerindo que o movimento continua sem necessidade de força constante.", file: "buridan" },
        { ano: "1610", nome: "Galileu Galilei", desc: "Fundador da mecânica moderna, provou a queda igual dos corpos e a trajetória parabólica de projéteis com rigor experimental.", file: "galileu" },
        { ano: "1619", nome: "Johannes Kepler", desc: "Estabeleceu as três leis do movimento planetário, descrevendo órbitas elípticas e a variação de velocidade dos astros.", file: "kepler" },
        { ano: "1637", nome: "René Descartes", desc: "Introduziu as coordenadas cartesianas e leis matemáticas universais para o movimento, preparando o caminho para a cinemática.", file: "descartes" },
        { ano: "1673", nome: "Christiaan Huygens", desc: "Estudou força centrípeta, colisões elásticas e criou o relógio de pêndulo, refinando a medição do tempo e do movimento.", file: "huygens" },
        { ano: "1687", nome: "Isaac Newton", desc: "Unificou a mecânica terrestre e celeste com suas três leis e a gravitação universal, criando a base da física clássica.", file: "newton" }
    ],
    quiz: [
        { q: "Qual lei afirma que 'A toda ação corresponde uma reação'?", opts: ["1ª Lei de Newton", "2ª Lei de Newton", "3ª Lei de Newton", "Lei da Inércia"], correct: 2, exp: "Terceira Lei: forças ocorrem em pares." },
        { q: "Quem provou que todos os corpos caem com a mesma aceleração no vácuo?", opts: ["Aristóteles", "Galileu", "Kepler", "Descartes"], correct: 1, exp: "Galileu refutou a ideia aristotélica." },
        { q: "A tendência de um corpo manter seu estado de repouso ou movimento é:", opts: ["Peso", "Inércia", "Aceleração", "Empuxo"], correct: 1, exp: "Isso é definido pela Primeira Lei de Newton." },
        { q: "As órbitas dos planetas são, segundo Kepler:", opts: ["Circulares", "Quadradas", "Elípticas", "Irregulares"], correct: 2, exp: "Primeira Lei de Kepler: órbitas elípticas." },
        { q: "A unidade de Força no SI (Newton) equivale a:", opts: ["kg.m/s", "kg/m²", "kg.m/s²", "m/s²"], correct: 2, exp: "F = m.a, logo kg vezes aceleração." },
        { q: "Arquimedes é famoso por estudar:", opts: ["Luz", "Empuxo e Alavancas", "Eletricidade", "Som"], correct: 1, exp: "Pai da estática e hidrostática." },
        { q: "Quem propôs a 'Teoria do Ímpeto' na Idade Média?", opts: ["Newton", "Jean Buridan", "Huygens", "Boyle"], correct: 1, exp: "Buridan foi o elo entre Aristóteles e Galileu." },
        { q: "Força centrípeta atua em qual movimento?", opts: ["Retilíneo", "Circular", "Parado", "Queda livre"], correct: 1, exp: "Huygens estudou essa força que aponta ao centro." },
        { q: "Um projétil lançado descreve uma trajetória:", opts: ["Reta", "Circular", "Parabólica", "Senoidal"], correct: 2, exp: "Galileu provou ser uma parábola." },
        { q: "A Segunda Lei de Newton define Força como:", opts: ["m / a", "m + a", "m * a", "a / m"], correct: 2, exp: "Força é o produto da massa pela aceleração." }
    ]
};