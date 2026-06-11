(function () {
  'use strict';

  /* ─────────────────────────────────────────
     DADOS DAS PERGUNTAS
     ───────────────────────────────────────── */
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

  /* ─────────────────────────────────────────
     RESULTADOS PERSONALIZADOS
     Score: soma das perguntas 3–7 (índices 2–6), cada resposta vale 1–4
     Total possível: 5–20
     ───────────────────────────────────────── */
  var RESULTS = [
    {
      maxScore: 10,
      title: 'Você está no caminho — mas a liberdade completa ainda espera por você',
      body: 'As suas respostas mostram alguém que já tem uma caminhada com Cristo. Você conhece a graça, você sabe que é salvo. Mas ainda há momentos em que a dúvida sussurra — em que a culpa aparece mesmo depois do perdão, em que você se pergunta se deveria "ser mais" ou "fazer mais". Isso não é falta de fé. É falta de uma revelação específica: a de quem você realmente se tornou em Cristo — não o que você faz, mas o que você é. Quando essa verdade se instala, a caminhada deixa de ser um esforço e se torna uma manifestação do que já existe dentro de você.'
    },
    {
      maxScore: 16,
      title: 'Você está travando uma batalha que Cristo já venceu por você',
      body: 'As suas respostas revelam alguém que genuinamente ama a Deus, mas que carrega um peso que não era para ser seu. Você conhece o ciclo: a queda, a culpa, o perdão, o recomeço — e a repetição. Já se sentiu indigno. Já olhou para dentro e viu uma guerra. Mas aqui está a verdade que pode mudar tudo: o que você chama de "batalha interior constante" pode ser simplesmente uma mente que ainda não foi renovada com a revelação correta de quem você é. Você não está perdendo uma luta — você está lutando por algo que Cristo já conquistou e já depositou dentro de você no dia em que você nasceu de novo.'
    },
    {
      maxScore: 20,
      title: 'Você carrega hoje um peso que Cristo já removeu de você em Romanos 6',
      body: 'As suas respostas mostram com clareza: você vive sob uma condenação que o Evangelho genuíno não coloca sobre nenhum filho de Deus. O ciclo de culpa é constante. A sensação de indignidade é quase diária. Você talvez acredite que isso é "normal da vida cristã" — que todo crente sincero vive assim. Não é verdade. O que você está descrevendo é alguém que ainda não recebeu a plena revelação de Romanos 6: que o velho homem foi crucificado com Cristo, que você morreu para o pecado, que você não é mais quem era antes do novo nascimento. Isso não é fraqueza sua — é uma lacuna de revelação. E ela tem solução concreta.'
    }
  ];

  /* ─────────────────────────────────────────
     REFERÊNCIAS DO DOM
     ───────────────────────────────────────── */
  var elIntro       = document.getElementById('intro');
  var elQuiz        = document.getElementById('quiz');
  var elResult      = document.getElementById('result');
  var elVsl         = document.getElementById('vsl-section');
  var elProducts    = document.getElementById('products-section');
  var elProgress    = document.getElementById('progress');

  var elProgressText  = document.getElementById('progress-text');
  var elProgressPct   = document.getElementById('progress-pct');
  var elProgressTrack = document.getElementById('progress-track');
  var elProgressFill  = document.getElementById('progress-fill');

  var elCard          = document.getElementById('question-card');
  var elQuestionTag   = document.getElementById('question-tag');
  var elQuestionTitle = document.getElementById('question-title');
  var elOptions       = document.getElementById('options');

  var elResultTitle = document.getElementById('result-title');
  var elResultBody  = document.getElementById('result-body');

  var elVslPoster   = document.getElementById('vsl-poster');
  var elVslPlayBtn  = document.getElementById('vsl-play-btn');
  var elVslIframe   = document.getElementById('vsl-iframe');
  var elVslPostCta  = document.getElementById('vsl-post-cta');
  var elVslSkip     = document.getElementById('vsl-skip');

  /* ─────────────────────────────────────────
     ESTADO DO QUIZ
     ───────────────────────────────────────── */
  var current    = 0;
  var answers    = [];
  var advancing  = false;  // trava para impedir duplo-clique durante animação

  /* ─────────────────────────────────────────
     PROGRESSÃO
     ───────────────────────────────────────── */
  function updateProgress() {
    var step = current + 1;
    var pct  = Math.round((step / QUESTIONS.length) * 100);
    elProgressText.textContent = 'Pergunta ' + step + ' de ' + QUESTIONS.length;
    if (elProgressPct) elProgressPct.textContent = pct + '%';
    elProgressTrack.setAttribute('aria-valuenow', String(step));
    elProgressFill.style.width = pct + '%';
  }

  /* ─────────────────────────────────────────
     RENDERIZAR PERGUNTA
     ───────────────────────────────────────── */
  var LETTERS = ['A', 'B', 'C', 'D'];

  function renderQuestion() {
    var q = QUESTIONS[current];
    elQuestionTag.textContent   = q.tag + ' · ' + (current + 1) + '/' + QUESTIONS.length;
    elQuestionTitle.textContent = q.title;
    elOptions.innerHTML = '';
    advancing = false;

    q.options.forEach(function (text, i) {
      var li  = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', 'false');
      btn.innerHTML =
        '<span class="option__letter" aria-hidden="true">' + LETTERS[i] + '</span>' +
        '<span>' + text + '</span>';

      btn.addEventListener('click', function () {
        onOptionClick(btn, i);
      });

      li.appendChild(btn);
      elOptions.appendChild(li);
    });

    updateProgress();
  }

  /* ─────────────────────────────────────────
     CLIQUE NA OPÇÃO → AUTO-AVANÇO
     ───────────────────────────────────────── */
  function onOptionClick(btn, index) {
    if (advancing) return;

    answers[current] = index + 1;

    // Destaca visualmente a opção selecionada
    elOptions.querySelectorAll('.option').forEach(function (o) {
      o.classList.remove('selected');
      o.setAttribute('aria-checked', 'false');
    });
    btn.classList.add('selected');
    btn.setAttribute('aria-checked', 'true');

    advancing = true;

    // Aguarda 600ms para o usuário ver a seleção, depois avança
    setTimeout(function () {
      if (current < QUESTIONS.length - 1) {
        slideToNext();
      } else {
        finishQuiz();
      }
    }, 600);
  }

  /* ─────────────────────────────────────────
     TRANSIÇÃO ENTRE PERGUNTAS (slide)
     ───────────────────────────────────────── */
  var SLIDE_MS = 420;

  function slideToNext() {
    elCard.classList.add('slide-out');

    setTimeout(function () {
      current++;
      renderQuestion();

      elCard.classList.remove('slide-out');
      elCard.classList.add('slide-in');

      // Força reflow para a posição inicial existir antes da transição de entrada
      void elCard.offsetWidth;
      elCard.classList.remove('slide-in');
    }, SLIDE_MS);
  }

  /* ─────────────────────────────────────────
     CALCULAR SCORE DE DOR (perguntas 3–7)
     ───────────────────────────────────────── */
  function calcPainScore() {
    var score = 0;
    for (var i = 2; i <= 6; i++) {
      score += (answers[i] || 1);
    }
    return score;
  }

  /* ─────────────────────────────────────────
     FINALIZAR QUIZ → MOSTRAR RESULTADO
     ───────────────────────────────────────── */
  function finishQuiz() {
    var score = calcPainScore();
    var tier  = RESULTS[RESULTS.length - 1];
    for (var i = 0; i < RESULTS.length; i++) {
      if (score <= RESULTS[i].maxScore) {
        tier = RESULTS[i];
        break;
      }
    }

    elResultTitle.textContent = tier.title;
    elResultBody.textContent  = tier.body;

    elCard.classList.add('slide-out');

    setTimeout(function () {
      elProgress.hidden = true;
      elQuiz.hidden     = true;
      elResult.hidden   = false;
      elResult.classList.add('is-visible');
      scrollTop();
    }, SLIDE_MS);
  }

  /* ─────────────────────────────────────────
     BOTÃO "SAIBA MAIS" → MOSTRAR VSL
     ───────────────────────────────────────── */
  function showVsl() {
    elResult.hidden  = true;
    elVsl.hidden     = false;
    elVsl.classList.add('is-visible');
    scrollTop();

    // Timer de pular (40 segundos)
    setTimeout(function () {
      if (elVslSkip && !elVslPostCta.hidden === false) {
        elVslSkip.hidden = false;
      }
    }, 40000);
  }

  /* ─────────────────────────────────────────
     YOUTUBE IFRAME API
     Detecta quando o vídeo termina para exibir o CTA
     ───────────────────────────────────────── */
  var ytPlayer = null;

  // Chamada global pelo script da API do YouTube
  window.onYouTubeIframeAPIReady = function () {
    ytPlayer = new YT.Player('vsl-iframe', {
      events: {
        onStateChange: function (event) {
          // YT.PlayerState.ENDED === 0
          if (event.data === 0) {
            revealPostVslCta();
          }
        }
      }
    });
  };

  function loadYouTubeApi() {
    var tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }

  function revealPostVslCta() {
    elVslSkip.hidden    = true;
    elVslPostCta.hidden = false;
    elVslPostCta.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ─────────────────────────────────────────
     PLAY DA VSL
     ───────────────────────────────────────── */
  function activateVsl() {
    var src = elVslIframe.getAttribute('data-src');
    elVslIframe.src = src;
    elVslIframe.style.display = 'block';
    elVslPoster.style.display = 'none';
  }

  /* ─────────────────────────────────────────
     MOSTRAR PRODUTOS
     ───────────────────────────────────────── */
  function showProducts() {
    elVsl.hidden          = true;
    elProducts.hidden     = false;
    elProducts.classList.add('is-visible');
    scrollTop();
  }

  /* ─────────────────────────────────────────
     UTILITÁRIOS
     ───────────────────────────────────────── */
  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetQuiz() {
    window.location.reload();
  }

  /* ─────────────────────────────────────────
     EVENT LISTENERS
     ───────────────────────────────────────── */
  document.getElementById('start-btn').addEventListener('click', function () {
    elIntro.hidden    = false;
    elProgress.hidden = false;
    elQuiz.hidden     = false;
    elIntro.hidden    = true;
    current = 0;
    answers = [];
    renderQuestion();

    // Slide de entrada na primeira pergunta
    elCard.classList.add('slide-in');
    void elCard.offsetWidth;
    elCard.classList.remove('slide-in');
    scrollTop();
  });

  document.getElementById('saiba-mais-btn').addEventListener('click', function () {
    loadYouTubeApi();
    showVsl();
  });

  elVslPlayBtn.addEventListener('click', function () {
    activateVsl();
  });

  document.getElementById('ver-livros-btn').addEventListener('click', showProducts);

  document.getElementById('skip-btn').addEventListener('click', revealPostVslCta);

  document.getElementById('restart-btn-result').addEventListener('click', resetQuiz);
  document.getElementById('restart-btn-products').addEventListener('click', resetQuiz);

})();
