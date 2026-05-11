scene.onHitWall(SpriteKind.Food, function (sprite, location) {
    sprite.destroy(effects.spray, 100)
    info.changeLifeBy(-1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.destroy(effects.spray, 200)
    if (info.score() == 25) {
        game.over(true)
    }
})
let Burger: Sprite = null
game.splash("Burger Game", "Good Luck")
tiles.setCurrentTilemap(tilemap`level1`)
let Metaman = sprites.create(img`
    .........ccc............
    .........cccccccc.......
    ......cc..cc55555cc.....
    ......cccc555555555c....
    ......ccb55555555555c...
    ...cc..b55555ff155555c..
    ...cccb5555555ff55d55c..
    ....ccb55555d55555555c..
    .....b55555d5555d5555c..
    ..cc.b555ddd55555bbbbc..
    ..cccd55ddddd5555d555c..
    ...ccdd5dbdddbbbd555c...
    ....bdddb555bbbbbccc....
    ..cccdddb555cbbbbbbc....
    ...ccddddb555cbbbbbbc...
    ....cdddddb555cbbbbbc...
    ...ccddddddb55cbbbbbcc..
    ..ccbddddd55bcbbbbbbcc..
    ccdddddddd5555bbbbbbc...
    cdddddddbdd555bbbbbc....
    .ccddddbbbdd55cbbccc....
    ...cccbbcbddddccdddcc...
    ......cccdd555dcccccc...
    ........cccccccc........
    `, SpriteKind.Player)
controller.moveSprite(Metaman, 100, 0)
Metaman.setPosition(80, 105)
info.setScore(0)
info.setLife(5)
game.onUpdateInterval(1000, function () {
    Burger = sprites.create(img`
        . . . . c c c b b b b b . . . . 
        . . c c b 4 4 4 4 4 4 b b b . . 
        . c c 4 4 4 4 4 5 4 4 4 4 b c . 
        . e 4 4 4 4 4 4 4 4 4 5 4 4 e . 
        e b 4 5 4 4 5 4 4 4 4 4 4 4 b c 
        e b 4 4 4 4 4 4 4 4 4 4 5 4 4 e 
        e b b 4 4 4 4 4 4 4 4 4 4 4 b e 
        . e b 4 4 4 4 4 5 4 4 4 4 b e . 
        8 7 e e b 4 4 4 4 4 4 b e e 6 8 
        8 7 2 e e e e e e e e e e 2 7 8 
        e 6 6 2 2 2 2 2 2 2 2 2 2 6 c e 
        e c 6 7 6 6 7 7 7 6 6 7 6 c c e 
        e b e 8 8 c c 8 8 c c c 8 e b e 
        e e b e c c e e e e e c e b e e 
        . e e b b 4 4 4 4 4 4 4 4 e e . 
        . . . c c c c c e e e e e . . . 
        `, SpriteKind.Food)
    Burger.setPosition(randint(0, 160), 0)
    Burger.setVelocity(0, 15)
})
