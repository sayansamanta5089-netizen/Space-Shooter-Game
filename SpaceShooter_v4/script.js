const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let player;
let bullets;
let enemies;
let score;
let lives;
let level;
let highScore;
let gameOver;

function init() {

    player = {
        x: 390,
        y: 480,
        w: 120,
        h: 120
    };

    bullets = [];
    enemies = [];

    score = 0;
    lives = 3;
    level = 1;
    gameOver = false;

    highScore =
        parseInt(
            localStorage.getItem("ss_high")
        ) || 0;

    spawnWave();
}

function getSpeed() {

    const d =
        document.getElementById(
            'difficulty'
        ).value;

    if (d === 'easy')
        return 0.3;

    if (d === 'medium')
        return 0.6;

    return 1;
}

function spawnWave() {

    for (let i = 0; i < 5 + level; i++) {

        enemies.push({
            x: Math.random() * 700,
            y: -Math.random() * 500,
            w: 140,
            h: 140,
            s: getSpeed()
        });
    }
}

document.addEventListener(
    'keydown',
    e => {

        if (gameOver) return;

        if (e.key === 'ArrowLeft')
            player.x -= 25;

        if (e.key === 'ArrowRight')
            player.x += 25;

        if (e.key === ' ') {

            bullets.push({
                x: player.x + 30,
                y: player.y,
                w: 80,
                h: 80
            });
        }
    }
);

function update() {

    if (gameOver)
        return;

    for (
        let i = bullets.length - 1;
        i >= 0;
        i--
    ) {

        bullets[i].y -= 15;

        if (
            bullets[i].y < -100
        ) {
            bullets.splice(i, 1);
        }
    }

    for (
        let ei = enemies.length - 1;
        ei >= 0;
        ei--
    ) {

        let e = enemies[ei];

        e.y += e.s;

        // PLAYER TOUCHES ENEMY

        if (
            player.x < e.x + e.w &&
            player.x + player.w > e.x &&
            player.y < e.y + e.h &&
            player.y + player.h > e.y
        ) {

            enemies.splice(
                ei,
                1
            );

            score += 10;

            if (
                score > highScore
            ) {
                highScore = score;

                localStorage.setItem(
                    "ss_high",
                    highScore
                );
            }

            continue;
        }

        // ENEMY REACHES BOTTOM

        if (
            e.y > canvas.height
        ) {

            enemies.splice(
                ei,
                1
            );

            lives--;

            continue;
        }

        // BULLET COLLISION

        for (
            let bi =
                bullets.length - 1;
            bi >= 0;
            bi--
        ) {

            let b =
                bullets[bi];

            if (

                b.x < e.x + e.w &&

                b.x + b.w > e.x &&

                b.y < e.y + e.h &&

                b.y + b.h > e.y

            ) {

                enemies.splice(
                    ei,
                    1
                );

                bullets.splice(
                    bi,
                    1
                );

                score += 10;

                if (
                    score >
                    highScore
                ) {

                    highScore =
                        score;

                    localStorage.setItem(
                        "ss_high",
                        highScore
                    );
                }

                break;
            }
        }
    }

    if (
        enemies.length === 0
    ) {

        level++;

        spawnWave();
    }

    if (
        lives <= 0
    ) {

        gameOver = true;
    }
}

function draw() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    // PLAYER

    ctx.fillStyle =
        'cyan';

    ctx.fillRect(
        player.x,
        player.y,
        player.w,
        player.h
    );

    // BULLETS

    ctx.fillStyle =
        'yellow';

    bullets.forEach(
        b => {

            ctx.fillRect(
                b.x,
                b.y,
                b.w,
                b.h
            );
        }
    );

    // ENEMIES

    ctx.fillStyle =
        'red';

    enemies.forEach(
        e => {

            ctx.fillRect(
                e.x,
                e.y,
                e.w,
                e.h
            );
        }
    );

    ctx.fillStyle =
        'white';

    ctx.font =
        '36px Arial';

    ctx.fillText(
        'Score: ' + score,
        20,
        40
    );

    ctx.fillText(
        'Lives: ' + lives,
        20,
        90
    );

    ctx.fillText(
        'High Score: ' +
        highScore,
        560,
        40
    );

    ctx.fillText(
        'Level: ' +
        level,
        560,
        90
    );

    if (
        gameOver
    ) {

        ctx.font =
            '60px Arial';

        ctx.fillText(
            'GAME OVER',
            220,
            300
        );
    }
}

function loop() {

    update();

    draw();

    requestAnimationFrame(
        loop
    );
}

document
.getElementById(
    'restart'
)
.onclick = init;

init();

loop();