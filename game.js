const config = {
    type: Phaser.AUTO,
    width: window.innerWidth,
    height: window.innerHeight * 0.8,
    backgroundColor: 0x87cefa,
    parent: 'game-container',
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

let score = 0;
let scoreText;
let circles;

const game = new Phaser.Game(config);

function preload() {
    // لا حاجة لتحميل صور، سنرسم دوائر مباشرة
}

function create() {
    circles = this.add.group();

    scoreText = this.add.text(16, 16, 'النقاط: 0', { fontSize: '32px', fill: '#000' });

    // إنشاء دوائر كل 1.5 ثانية
    this.time.addEvent({
        delay: 1500,
        callback: spawnCircle,
        callbackScope: this,
        loop: true
    });
}

function spawnCircle() {
    const x = Phaser.Math.Between(50, config.width - 50);
    const y = Phaser.Math.Between(50, config.height - 50);

    let circle = this.add.circle(x, y, 30, 0xff0000);
    circles.add(circle);

    circle.setInteractive();
    circle.on('pointerdown', () => {
        score += 1;
        scoreText.setText('النقاط: ' + score);
        circle.destroy();
    });

    // اختفاء الدائرة بعد 2 ثانية إذا لم يتم النقر عليها
    this.time.addEvent({
        delay: 2000,
        callback: () => circle.destroy()
    });
}

function update() {
    // يمكن إضافة ميزات لاحقًا، مثل الحركة أو المستويات
}
