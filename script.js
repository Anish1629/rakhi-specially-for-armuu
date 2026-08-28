/* =========================================================
   1. SCENE NAVIGATION
   ========================================================= */

const scenes =
    [...document.querySelectorAll('.scene')];

const progress =
    document.getElementById('progress');

let current = 1;


function go(n) {

    current = n;

    scenes.forEach((s, i) => {

        s.classList.toggle(
            'active',
            i === n - 1
        );

    });

    progress.textContent =
        `Scene ${n} / 9`;

    window.scrollTo(0, 0);


    // Start matching game
    if (n === 6) {
        setupMatch();
    }


    // Start rakhi hunt
    if (n === 7) {
        setupHunt();
    }
}


/* =========================================================
   2. TOAST NOTIFICATION
   ========================================================= */

function toast(t) {

    const x =
        document.getElementById('toast');

    x.textContent = t;

    x.classList.add('show');

    setTimeout(() => {

        x.classList.remove('show');

    }, 1800);
}


/* =========================================================
   3. CONFETTI
   ========================================================= */

function confetti() {

    for (let i = 0; i < 45; i++) {

        let e =
            document.createElement('div');

        e.className = 'conf';

        e.textContent =
            ['🌸', '✨', '💛', '🪷', '🎉']
            [Math.floor(Math.random() * 5)];

        e.style.left =
            Math.random() * 100 + 'vw';

        e.style.animationDelay =
            Math.random() * 0.5 + 's';

        document.body.appendChild(e);


        setTimeout(() => {

            e.remove();

        }, 3200);
    }
}


/* =========================================================
   4. FALLING DECORATIONS
   ========================================================= */

for (let i = 0; i < 18; i++) {

    let p =
        document.createElement('span');

    p.className = 'petal';

    p.textContent =
        ['🌸', '🌼', '✨'][i % 3];

    p.style.left =
        Math.random() * 100 + '%';

    p.style.top =
        (-20 - Math.random() * 100) + 'px';

    p.style.animationDuration =
        (6 + Math.random() * 7) + 's';

    p.style.animationDelay =
        Math.random() * 6 + 's';

    document
        .getElementById('decor')
        .appendChild(p);
}


/* =========================================================
   5. QUIZ QUESTIONS
   =========================================================

   IMPORTANT:

   YOU = HER
   ME = YOU

   Change the questions/options here later.
   The number at the end determines the correct answer:

   0 = You
   1 = Me
   ========================================================= */

const questions = [

    [
        "Who usually apologises first after an argument?",
        ["You(arma) 😌", "Me(anish) 😭"],
        0
    ],

    [
        "Who keeps irritating the other person more? 😂",
        ["You 💀", "Me 😇"],
        1
    ],

    [
        "Who is more likely to start a random argument over something stupid?",
        ["You 😂", "Me 😭"],
        0
    ],

    [
        "Who is more likely to make the other person laugh when they're annoyed?",
        ["You 😎", "Me 😂"],
        1
    ],

    [
        "Who is more likely to break the silence first after an argument?",
        ["You 👀", "Me 😭"],
        0
    ]

];


let qi = 0;


/* =========================================================
   6. LOAD QUIZ QUESTION
   ========================================================= */

function loadQ() {

    let a = questions[qi];

    document
        .getElementById('q')
        .textContent = a[0];


    let box =
        document.getElementById('answers');

    box.innerHTML = '';


    a[1].forEach((x, i) => {

        let b =
            document.createElement('button');

        b.className = 'btn alt';

        b.textContent = x;


        b.onclick = () => {

            answer(i === a[2]);

        };


        box.appendChild(b);

    });
}


loadQ();


/* =========================================================
   7. QUIZ ANSWER CHECKING
   ========================================================= */

function answer(ok) {

    toast(
        ok
            ? 'Correct! 😎'
            : 'ik itt 😂'
    );


    qi++;


    if (qi < questions.length) {

        setTimeout(
            loadQ,
            450
        );

    } else {

        setTimeout(
            () => go(4),
            500
        );

    }
}


/* =========================================================
   8. RAKHI MATCHING GAME
   ========================================================= */

let first = null;
let lock = false;


function setupMatch() {

    let g =
        document.getElementById('matchGrid');

    g.innerHTML = '';

    first = null;

    lock = false;


    let vals = [
        '🪷',
        '🪷',
        '🌸',
        '🌸',
        '🧿',
        '🧿'
    ];


    vals.sort(
        () => Math.random() - 0.5
    );


    vals.forEach(v => {

        let b =
            document.createElement('button');

        b.className = 'tile';

        b.textContent = '❔';

        b.dataset.v = v;


        b.onclick = () => {

            flip(b);

        };


        g.appendChild(b);

    });
}


/* =========================================================
   9. MATCHING GAME — CARD FLIP
   ========================================================= */

function flip(b) {

    if (
        lock ||
        b === first ||
        b.textContent !== '❔'
    ) {
        return;
    }


    b.textContent = b.dataset.v;


    if (!first) {

        first = b;

        return;

    }


    if (
        first.dataset.v === b.dataset.v
    ) {

        first.disabled = true;
        b.disabled = true;

        first = null;


        if (
            [...document.querySelectorAll('.tile')]
            .every(x => x.textContent !== '❔')
        ) {

            toast(
                'Match complete! 🎉'
            );


            setTimeout(
                () => go(7),
                800
            );

        }

    } else {

        lock = true;


        setTimeout(() => {

            first.textContent = '❔';

            b.textContent = '❔';

            first = null;

            lock = false;

        }, 650);

    }
}


/* =========================================================
   10. FIND THE SPECIAL RAKHI GAME
   ========================================================= */

let tries = 5;
let huntTimer;
let timeLeft = 20;


function setupHunt() {

    const area =
        document.getElementById('hunt');
    const replayButton =
    document.getElementById('replayHunt');

    area.innerHTML = '';

    replayButton.style.display = 'none';


    clearInterval(huntTimer);

    tries = 5;
    timeLeft = 20;


    document.getElementById('huntTries').textContent =
        '❤️❤️❤️❤️❤️';

    document.getElementById('huntTimer').textContent =
        '20s';

    document.getElementById('huntHint').textContent =
        'You have 5 tries. Look carefully! 👀';


    /*
       20 rakhis are created.
       Only ONE is special.
    */

    const totalRakhis = 5;

    const special =
        Math.floor(Math.random() * totalRakhis);


    for (let i = 0; i < totalRakhis; i++) {

        const b =
            document.createElement('button');

        b.className = 'rakhiBtn';

        /*
           Every rakhi looks almost identical.
           The special one has a subtle difference.
        */

        b.textContent =
            i === special
                ? '🪢'
                : '🪢';


        /*
           Random position
        */

        b.style.left =
            (3 + Math.random() * 90) + '%';

        b.style.top =
            (3 + Math.random() * 88) + '%';


        /*
           Random tiny rotation
        */

        b.style.transform =
            `rotate(${Math.random() * 30 - 15}deg)`;


        if (i === special) {

            b.classList.add('special');

        }


        b.onclick = () => {

            /* ==============================
               CORRECT RAKHI
               ============================== */

            if (i === special) {

                clearInterval(huntTimer);

                b.style.transform =
                    'scale(1.5)';

                confetti();

                toast(
                    'YOU FOUND THE SPECIAL RAKHI! 🪢✨'
                );

                setTimeout(
                    () => go(8),
                    900
                );

                return;
            }


            /* ==============================
               WRONG RAKHI
               ============================== */

            tries--;

            b.classList.add('wrong');


            document.getElementById('huntTries').textContent =
                '❤️'.repeat(tries) +
                '🖤'.repeat(5 - tries);


            if (tries > 0) {

    document.getElementById('huntHint').textContent =
        `Nope! Look carefully... ${tries} tries left 👀`;

} else {

    clearInterval(huntTimer);

    document.getElementById('huntHint').textContent =
        'The special rakhi escaped! 😭';

    document.getElementById('replayHunt').style.display =
        'inline-block';
}
        };


        area.appendChild(b);
    }


    /* =====================================================
       TIMER
       ===================================================== */

    huntTimer = setInterval(() => {

        timeLeft--;

        document.getElementById('huntTimer').textContent =
            `${timeLeft}s`;


        if (timeLeft <= 0) {

    clearInterval(huntTimer);

    document.getElementById('huntHint').textContent =
        "Time's up! The rakhi escaped! 😭";

    document.getElementById('replayHunt').style.display =
        'inline-block';
}

    }, 1000);
}

/* =========================================================
   11. BACKGROUND MUSIC
   ========================================================= */

const bgMusic = document.getElementById('bgMusic');

function startMusic() {
    bgMusic.volume = 0.35;

    // Start the song from 30 seconds
    bgMusic.currentTime = 30;

    bgMusic.play();
}

/* =========================================================
   12. FINAL LETTER — TYPING EFFECT
   ========================================================= */

function typeLetter() {

    let text =
`Dear Kuchuu Puchuuu,

No matter how much we argue, tease each other, or fight over the dumbest things, I’m really so muchh lucky to have you.

Thank you for all the laughs, the chaos, and the memories, also being the best person I know.

Keep being exactly who you are.

Happy Raksha Bandhan! 🪢

— Your Deor ❤️`;


    let out =
        document.getElementById('typed');

    out.textContent = '';


    let i = 0;


    let timer =
        setInterval(() => {

            out.textContent +=
                text[i++] || '';


            if (i > text.length) {

                clearInterval(timer);

            }

        }, 28);
}