// NAVEGAÇÃO
function enterSite() {
  document.getElementById("cover").classList.remove("active");
  document.getElementById("home").classList.add("active");
  window.scrollTo(0, 0);
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("open");
}

function closeMenu() {
  document.getElementById("menu").classList.remove("open");
}


// BILHETE SECRETO
let secretClicks = 0;

function closeNote() {
  document.getElementById("noteOverlay").classList.remove("show");
}


// TARÔ RIDER-WAITE-SMITH
const tarotCards = [
  {
    name: "O Sol",
    number: "XIX",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_19_Sun.jpg",
    traditional: "O Sol representa alegria, vitalidade, clareza, sucesso, confiança e autenticidade. É uma carta associada à luz que revela, ao crescimento e à liberdade de existir sem esconder quem se é.",
    personal: "Você tem uma presença que parece iluminar os lugares de um jeito muito próprio. Existe algo na sua criatividade, na sua espontaneidade e na sua maneira de enxergar as coisas que merece ser celebrado. Que você nunca sinta que precisa diminuir a própria luz para caber no mundo de alguém."
  },
  {
    name: "A Estrela",
    number: "XVII",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_17_Star.jpg",
    traditional: "A Estrela simboliza esperança, inspiração, serenidade, renovação e fé no futuro. Depois de momentos difíceis, ela representa a possibilidade de voltar a acreditar e encontrar beleza no caminho.",
    personal: "A Estrela me lembra a capacidade que você tem de inspirar. Existe beleza na maneira como você cria, pensa e encontra significado nas coisas. É como se você carregasse pequenas constelações dentro de si, mesmo quando nem percebe. Que nunca lhe faltem motivos para continuar acreditando nos seus próprios caminhos."
  },
  {
    name: "A Lua",
    number: "XVIII",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_18_Moon.jpg",
    traditional: "A Lua representa intuição, mistério, imaginação, emoções profundas e aquilo que ainda não está completamente claro. Ela fala de caminhos internos, percepções e sentimentos que nem sempre encontram explicação imediata.",
    personal: "A Lua me faz pensar em todas as camadas que existem em você. Nem tudo precisa ser explicado para ter significado. Há mundos que só aparecem quando alguém olha com atenção, e talvez uma das coisas mais interessantes em você seja justamente aquilo que não se revela de primeira. Você não é simples de traduzir — e isso também faz parte da sua beleza."
  },
  {
    name: "O Louco",
    number: "0",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_00_Fool.jpg",
    traditional: "O Louco representa liberdade, espontaneidade, novos começos, curiosidade e coragem para descobrir o desconhecido. É a carta de quem se permite viver experiências sem precisar conhecer antecipadamente cada detalhe do caminho.",
    personal: "O Louco me lembra a sua capacidade de criar mundos próprios. A arte, as ideias, as cores e essa maneira de transformar coisas simples em algo cheio de significado. Existe uma beleza especial em quem não olha para o mundo apenas como ele é, mas também como poderia ser. Que você nunca perca a curiosidade de descobrir, criar e começar de novo."
  },
  {
    name: "O Diabo",
    number: "XV",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/RWS_Tarot_15_Devil.jpg",
    traditional: "O Diabo representa magnetismo, fascínio, desejos, intensidade, contradições e o confronto com aquilo que nos prende ou nos atrai. Também convida ao autoconhecimento e à compreensão das próprias escolhas.",
    personal: `O Diabo é magnetismo. É fascínio, profundidade, desejo, personalidade e presença. É a força de quem não nasceu para ser apenas mais uma passagem na vida de alguém. É sobre aquilo que provoca, que desperta, que deixa marcas e que, de alguma maneira, transforma a forma como enxergamos determinadas coisas.
E talvez seja por isso que eu goste tanto de saber que compartilhamos esse mesmo arcano.
Duas pessoas sob o mesmo símbolo, carregando suas próprias contradições, seus próprios mistérios e uma intensidade que nem sempre encontra palavras para se explicar. Duas almas que, cada uma à sua maneira, possuem essa capacidade de sentir além da superfície.
Você tem algo que não sei explicar sem parecer que estou tentando traduzir uma obra de arte em palavras. Existe beleza na sua maneira de enxergar o mundo, na sua criatividade, na sua personalidade, na forma como a arte parece encontrar espaço em tudo aquilo que você toca. Você tem seus próprios universos, seus mistérios, suas cores e uma maneira muito sua de existir.
E eu gosto de pensar que O Diabo também representa isso em você: não uma criatura feita de sombras, mas alguém que não cabe em definições simples. Alguém que carrega luz e sombra sem deixar de ser extraordinária.
Na nossa história, gosto de pensar nesse arcano como uma representação do magnetismo que existe entre nós. Da intensidade que não precisa ser explicada a todo instante, dos olhares, dos detalhes, das lembranças que ganham significados particulares e de todas aquelas pequenas coisas que, para o restante do mundo, talvez não signifiquem absolutamente nada, mas que, para nós, carregam universos inteiros.
Existe uma interpretação muito bonita sobre O Diabo: a de que ele também nos confronta com aquilo que desejamos, com o que nos fascina e com as partes de nós que ainda estamos aprendendo a compreender. Ele não é somente aquilo que nos prende; pode ser também aquilo que nos faz perceber o quanto somos intensas, complexas e humanas.
E se existe algo que eu gostaria que você levasse desta carta, é que não vejo beleza em você apesar das suas contradições. Vejo beleza em você por ser inteira, por ter tantas camadas, por possuir um mundo particular que ninguém poderia reproduzir exatamente igual.
Talvez nosso encontro seja uma pequena tradução desse arcano: duas intensidades, dois mistérios e duas pessoas que compartilham o mesmo símbolo, mas que continuam sendo universos completamente diferentes.
Afinal, o Diabo não é apenas a carta daquilo que nos seduz. É também a carta daquilo que nos fascina a ponto de nos fazer olhar duas vezes.
E, entre tantas coisas que existem no mundo, que curioso ter encontrado em você alguém que também carrega o meu arcano.`
  }
];

function openTarot(index) {
  const card = tarotCards[index];
  const reading = document.getElementById("tarotReading");

  document.getElementById("tarotReadingContent").innerHTML = `
    <p class="eyebrow">ARCANO ${card.number}</p>
    <h3>${card.name}</h3>
    <h4>SIGNIFICADO TRADICIONAL</h4>
    <p>${card.traditional}</p>
    <h4>UMA INTERPRETAÇÃO PESSOAL</h4>
    <p>${card.personal}</p>
  `;

  reading.classList.remove("hidden");
  reading.scrollIntoView({ behavior: "smooth", block: "center" });
}

function closeTarot() {
  document.getElementById("tarotReading").classList.add("hidden");
}


// GALERIA
const galleryCaptions = [
  "Seus olhos verdes parecem guardar um pedaço de alguma paisagem que nem o mundo inteiro conseguiria reproduzir. Há coisas que a gente olha; os seus olhos, a gente contempla.",

  "Há algo de extraordinário em você. Como se uma deusa tivesse decidido experimentar a vida humana, mas esquecido de disfarçar a própria grandeza.",

  "Seu cabelo vermelho parece carregar a coragem das coisas que nasceram para não passar despercebidas. É como se até as cores tivessem escolhido uma forma de existir em você.",

  "Você me lembra uma brisa de verão: dessas que chegam sem pedir licença, mudam a temperatura de tudo e deixam uma sensação boa mesmo depois de irem embora.",

  "Se existisse uma definição para musa, talvez seu retrato estivesse entre as primeiras páginas. Não por parecer uma obra de arte, mas por ter essa capacidade de fazer a arte parecer insuficiente.",

  "Você é um delírio na maré. Uma dessas raridades que parecem ter sido inventadas pela imaginação de alguém e, ainda assim, existem de verdade.",

  "Tem alguma coisa na sua presença que lembra poesia sem precisar de rima. Talvez seja o jeito de olhar, de criar, de ocupar o mundo. Talvez seja simplesmente você.",

  "Se reunissem todas as formas de beleza que existem, ainda faltaria alguma coisa para explicar a sua. Porque você não é uma combinação de detalhes bonitos: é uma existência inteira."
];

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("show");
}


// MINI-JOGO: CAÇA ÀS ESTRELAS
let score = 0;
let timeLeft = 20;
let gameInterval = null;
let spawnInterval = null;
let gameRunning = false;

function startGame() {
  clearInterval(gameInterval);
  clearInterval(spawnInterval);

  score = 0;
  timeLeft = 20;
  gameRunning = true;

  document.getElementById("score").textContent = score;
  document.getElementById("timer").textContent = timeLeft;
  document.getElementById("gameMessage").textContent = "";
  document.getElementById("gameStart").textContent = "JOGANDO...";

  const board = document.getElementById("gameBoard");
  board.querySelectorAll(".game-star").forEach(star => star.remove());

  spawnStar();
  spawnInterval = setInterval(spawnStar, 650);

  gameInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function spawnStar() {
  if (!gameRunning) return;

  const board = document.getElementById("gameBoard");
  const star = document.createElement("button");

  star.className = "game-star";
  star.textContent = "✦";
  star.style.left = (5 + Math.random() * 85) + "%";
  star.style.top = (5 + Math.random() * 80) + "%";

  star.addEventListener("click", () => {
    if (!gameRunning) return;

    score++;
    document.getElementById("score").textContent = score;
    star.remove();
  });

  board.appendChild(star);

  setTimeout(() => star.remove(), 1300);
}

function endGame() {
  gameRunning = false;

  clearInterval(gameInterval);
  clearInterval(spawnInterval);

  document.getElementById("gameBoard")
    .querySelectorAll(".game-star")
    .forEach(star => star.remove());

  document.getElementById("gameMessage").textContent =
    `Você encontrou ${score} estrelas! ✦`;

  document.getElementById("gameStart").textContent = "JOGAR NOVAMENTE";
}


// PLAYLIST
const tracks = [
  "OA4H6nICVao",
  "Ts5ZiojkOe4",
  "CZyCDQ0BMxM",
  "6SsYNFYLLAU",
  "MHyswX2M82s",
  "TQ5DUv_ZwRg",
  "O7x2xxKhCTc",
  "46w_wj1hXac",
  "KVCt7ZZHjg0",
  "5-IuKbb75l0"
];

function playTrack(id, index, selectedItem) {
  document.querySelectorAll(".music-item")
    .forEach(item => item.classList.remove("active"));

  selectedItem.classList.add("active");

  const musicPlayer = document.getElementById("musicPlayer");

  musicPlayer.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0"
      title="Vídeo ${index + 1} da playlist RED VELVET"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowfullscreen>
    </iframe>
  `;

  document.getElementById("vinyl").classList.add("playing");
}


// INICIALIZAÇÃO
function initializeSite() {

  // BILHETE SECRETO
  const secretTrigger = document.getElementById("secretTrigger");

  if (secretTrigger) {
    secretTrigger.addEventListener("click", () => {
      secretClicks++;

      if (secretClicks === 2) {
        document.getElementById("noteOverlay").classList.add("show");
        secretClicks = 0;
      }
    });
  }


  // CARTAS DE TARÔ
  const tarotGrid = document.getElementById("tarotGrid");

  if (tarotGrid) {
    tarotGrid.innerHTML = "";

    tarotCards.forEach((card, index) => {
      const button = document.createElement("button");

      button.className = "tarot-card";
      button.innerHTML = `
        <img src="${card.image}" alt="${card.name} — carta Rider-Waite-Smith">
        <span>${card.name}</span>
        <small>${card.number}</small>
      `;

      button.addEventListener("click", () => openTarot(index));
      tarotGrid.appendChild(button);
    });
  }


  // GALERIA
  document.querySelectorAll(".photo-gallery img").forEach((photo, index) => {

    if (photo.parentElement.classList.contains("gallery-item")) return;

    const caption = document.createElement("p");
    caption.className = "gallery-caption";
    caption.textContent = galleryCaptions[index] || "Um detalhe que merece ser lembrado.";

    const wrapper = document.createElement("div");
    wrapper.className = "gallery-item";

    photo.parentNode.insertBefore(wrapper, photo);
    wrapper.appendChild(photo);
    wrapper.appendChild(caption);

    photo.addEventListener("click", () => {
      document.getElementById("lightboxImage").src = photo.src;
      document.getElementById("lightbox").classList.add("show");
    });
  });


  // PLAYLIST
  const musicList = document.getElementById("musicList");

  if (musicList) {
    musicList.innerHTML = "";

    tracks.forEach((id, index) => {
      const item = document.createElement("button");

      item.className = "music-item";

      item.innerHTML = `
        <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg"
             alt="Miniatura do vídeo ${index + 1}">

        <span class="track-info">
          <strong id="track-title-${index}">Carregando título...</strong>
          <small>FAIXA ${String(index + 1).padStart(2, "0")} · YOUTUBE</small>
        </span>

        <span>▶</span>
      `;

      item.addEventListener("click", () => playTrack(id, index, item));
      musicList.appendChild(item);

      fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent("https://www.youtube.com/watch?v=" + id)}&format=json`
      )
        .then(response => {
          if (!response.ok) throw new Error("Título indisponível");
          return response.json();
        })
        .then(data => {
          const title = document.getElementById(`track-title-${index}`);
          if (title) title.textContent = data.title;
        })
        .catch(() => {
          const title = document.getElementById(`track-title-${index}`);
          if (title) {
            title.textContent =
              `Faixa ${String(index + 1).padStart(2, "0")} · título no YouTube`;
          }
        });
    });
  }
}


// ESPERA O HTML CARREGAR
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeSite);
} else {
  initializeSite();
}

