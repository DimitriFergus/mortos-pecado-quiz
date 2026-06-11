(function () {
  'use strict';

  var QUESTIONS = [
    {
      tag: 'Identidade',
      title: 'Como você se identifica hoje como cristão?',
      options: [
        'Sou filho de Deus — tenho plena certeza disso',
        'Me sinto "pecador salvo pela graça"',
        'Não sei ao certo qual é minha identidade espiritual',
        'Me sinto distante de Deus ultimamente'
      ]
    },
    {
      tag: 'Consciência',
      title: 'Com que frequência você sente culpa ou condenação por erros?',
      options: [
        'Raramente — vivo em paz com Deus',
        'Às vezes, mas supero rápido',
        'Frequentemente — é algo que pesa',
        'É quase diário. A condenação não me larga'
      ]
    },
    {
      tag: 'Segurança',
      title: 'Você acredita que sua salvação pode ser perdida quando peca?',
      options: [
        'Não. Tenho plena segurança em Cristo',
        'Tenho algumas dúvidas sobre isso',
        'Fico muito inseguro toda vez que peco',
        'Sim, vivo com medo constante de perdê-la'
      ]
    },
    {
      tag: 'O Ciclo',
      title: 'Você vive o ciclo: pecar → culpa profunda → pedir perdão → repetir?',
      options: [
        'Esse ciclo ficou para trás na minha vida',
        'Raramente caio nesse padrão',
        'Frequentemente, e me sinto envergonhado disso',
        'Esse é o meu dia a dia. Nunca termina'
      ]
    },
    {
      tag: 'A Batalha',
      title: 'Você sente que há duas naturezas brigando dentro de você?',
      options: [
        'Não — vivo em paz com quem sou em Cristo',
        'Às vezes essa sensação aparece',
        'Sim, é uma batalha constante dentro de mim',
        'Sim, e estou completamente exausto dessa luta'
      ]
    },
    {
      tag: 'Indignidade',
      title: 'Você já se paralisou por sentir que não era digno de ser usado por Deus?',
      options: [
        'Não — sirvo com confiança e alegria',
        'Às vezes hesito por isso',
        'Várias vezes deixei de agir por me sentir indigno',
        'Com frequência. O sentimento de indignidade me domina'
      ]
    },
    {
      tag: 'Tempo Perdido',
      title: 'Quanto tempo da sua vida você passou vivendo abaixo do que Deus já te deu?',
      options: [
        'Pouco tempo — aprendi cedo a caminhar em liberdade',
        'Alguns meses, talvez um ano',
        'Entre 3 e 10 anos da minha vida',
        'Mais de 10 anos... e ainda estou preso nisso hoje'
      ]
    },
    {
      tag: 'A Decisão',
      title: 'Se uma única verdade bíblica pudesse libertar você dessa luta de uma vez por todas — você estaria pronto para recebê-la hoje?',
      options: [
        'Sim, completamente pronto. Preciso disso agora',
        'Sim, mas quero entender melhor antes',
        'Tenho curiosidade, mas ainda tenho dúvidas',
        'Não sei se isso é possível para mim'
      ]
    }
  ];

  var RESULTS = [
    {
      max: 10,
      title: 'Você está no caminho certo — mas há profundezas em Cristo que ainda esperam por você.',
      subtitle: 'Este livro vai afinar o que você já sabe e levar sua identidade em Cristo a um nível que poucos cristãos alcançam.'
    },
    {
      max: 16,
      title: 'Você sente que algo não está completamente certo. E tem razão.',
      subtitle: 'Existe uma verdade bíblica que vai preencher essa lacuna — e ela muda tudo a partir do momento em que você a recebe.'
    },
    {
      max: 20,
      title: 'Você carrega um peso que Cristo já tirou de você.',
      subtitle: 'Você não deveria estar vivendo assim. A liberdade não está longe — está a uma verdade de distância. Este livro é para você.'
    }
  ];

  var LETTERS = ['A', 'B', 'C', 'D'];
  var SLIDE_MS = 450;

  var intro       = document.getElementById('intro');
  var quiz        = document.getElementById('quiz');
  var result      = document.getElementById('result');
  var progress    = document.getElementById('progress');
  var progressText = document.getElementById('progress-text');
  var progressPct  = document.getElementById('progress-pct');
  var progressTrack = document.getElementById('progress-track');
  var progressFill  = document.getElementById('progress-fill');
  var card         = document.getElementById('question-card');
  var questionTag  = document.getElementById('question-tag');
  var questionTitle = document.getElementById('question-title');
  var optionsList  = document.getElementById('options');
  var nextBtn      = document.getElementById('next-btn');
  var startBtn     = document.getElementById('start-btn');
  var restartBtn   = document.getElementById('restart-btn');
  var resultTitle   = document.getElementById('result-title');
  var resultSubtitle = document.getElementById('result-subtitle');

  var current = 0;
  var answers = [];

  function updateProgress() {
    var step = current + 1;
    var pct  = Math.round((step / QUESTIONS.length) * 100);
    progressText.textContent = 'Pergunta ' + step + ' de ' + QUESTIONS.length;
    if (progressPct) progressPct.textContent = pct + '%';
    progressTrack.setAttribute('aria-valuenow', String(step));
    progressFill.style.width = pct + '%';
  }

  function renderQuestion() {
    var q = QUESTIONS[current];
    questionTag.textContent = q.tag + ' · ' + (current + 1) + '/' + QUESTIONS.length;
    questionTitle.textContent = q.title;
    nextBtn.hidden = true;
    nextBtn.textContent = current === QUESTIONS.length - 1 ? 'Ver Meu Resultado' : 'Próxima Pergunta';
    optionsList.innerHTML = '';

    q.options.forEach(function (text, i) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.innerHTML = '<span class="option__letter">' + LETTERS[i] + '</span><span>' + text + '</span>';
      btn.addEventListener('click', function () {
        selectOption(btn, i);
      });
      li.appendChild(btn);
      optionsList.appendChild(li);
    });

    updateProgress();
  }

  function selectOption(btn, index) {
    answers[current] = index + 1;
    var selected = optionsList.querySelector('.option.selected');
    if (selected) selected.classList.remove('selected');
    btn.classList.add('selected');

    if (nextBtn.hidden) {
      setTimeout(function () {
        nextBtn.hidden = false;
      }, 500);
    }
  }

  function slideToNext() {
    card.classList.add('slide-out');

    setTimeout(function () {
      current++;
      renderQuestion();
      card.classList.remove('slide-out');
      card.classList.add('slide-in');

      // força o reflow para a posição inicial valer antes da transição de entrada
      void card.offsetWidth;
      card.classList.remove('slide-in');
    }, SLIDE_MS);
  }

  function painScore() {
    // perguntas 3 a 7 (índices 2 a 6) medem o nível de dor
    var score = 0;
    for (var i = 2; i <= 6; i++) score += answers[i];
    return score;
  }

  function showResult() {
    var score = painScore();
    var tier = RESULTS[0];
    for (var i = 0; i < RESULTS.length; i++) {
      if (score <= RESULTS[i].max) {
        tier = RESULTS[i];
        break;
      }
    }

    resultTitle.textContent = tier.title;
    resultSubtitle.textContent = tier.subtitle;

    card.classList.add('slide-out');
    setTimeout(function () {
      quiz.hidden = true;
      progress.hidden = true;
      result.hidden = false;
      result.classList.add('is-visible');
      window.scrollTo(0, 0);
    }, SLIDE_MS);
  }

  startBtn.addEventListener('click', function () {
    intro.hidden = true;
    progress.hidden = false;
    quiz.hidden = false;
    current = 0;
    answers = [];
    renderQuestion();

    card.classList.add('slide-in');
    void card.offsetWidth;
    card.classList.remove('slide-in');
    window.scrollTo({ top: 0 });
  });

  nextBtn.addEventListener('click', function () {
    if (current === QUESTIONS.length - 1) {
      showResult();
    } else {
      slideToNext();
    }
  });

  restartBtn.addEventListener('click', function () {
    window.location.reload();
  });
})();
