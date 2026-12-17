let o: Position = null
player.onChat("G", function () {
    for (let index = 0; index < 3; index++) {
        agent.setSlot(1)
        agent.place(FORWARD)
        agent.move(LEFT, 1)
    }
    agent.turn(LEFT_TURN)
    agent.move(BACK, 1)
    for (let index = 0; index < 4; index++) {
        agent.setSlot(1)
        agent.place(FORWARD)
        agent.move(LEFT, 1)
    }
    agent.turn(LEFT_TURN)
    agent.move(BACK, 1)
    for (let index = 0; index < 3; index++) {
        agent.setSlot(1)
        agent.place(FORWARD)
        agent.move(LEFT, 1)
    }
    agent.move(BACK, 1)
    agent.setSlot(1)
    agent.place(FORWARD)
    agent.move(BACK, 1)
    agent.setSlot(1)
    agent.place(FORWARD)
    agent.move(RIGHT, 1)
    agent.setSlot(1)
    agent.place(FORWARD)
})
function at (o: Position, x: number, y: number, z: number) {
    return world(o.getValue(Axis.X) + x, o.getValue(Axis.Y) + y, o.getValue(Axis.Z) + z)
}
player.onChat("Flower", function () {
    for (let index = 0; index < 10; index++) {
        agent.move(FORWARD, 1)
        if (agent.inspectBlock(DOWN) == GRASS) {
            agent.setSlot(2)
            agent.place(FORWARD)
        } else {
            agent.setSlot(3)
            agent.place(FORWARD)
        }
    }
})
player.onChat("Bridge", function () {
    for (let index = 0; index < 7; index++) {
        agent.move(FORWARD, 1)
        if (agent.inspectBlock(DOWN) == GRASS) {
            agent.move(FORWARD, 1)
        } else {
            agent.setSlot(1)
            agent.place(DOWN)
        }
    }
})
player.onChat("Lava", function () {
    for (let index = 0; index < 7; index++) {
        agent.move(FORWARD, 1)
        if (agent.inspectBlock(DOWN) == REDSTONE_BLOCK) {
            player.say("LAVA!")
        } else {
            player.say("SAFE!")
        }
    }
    agent.turn(LEFT_TURN)
    agent.move(FORWARD, 1)
    agent.turn(LEFT_TURN)
    for (let index = 0; index < 7; index++) {
        agent.move(FORWARD, 1)
        if (agent.inspectBlock(DOWN) == REDSTONE_BLOCK) {
            player.say("LAVA!")
        } else {
            player.say("SAFE!")
        }
    }
    agent.turn(RIGHT_TURN)
    agent.move(FORWARD, 1)
    agent.turn(RIGHT_TURN)
    for (let index = 0; index < 7; index++) {
        agent.move(FORWARD, 1)
        if (agent.inspectBlock(DOWN) == REDSTONE_BLOCK) {
            player.say("LAVA!")
        } else {
            player.say("SAFE!")
        }
    }
})
player.onChat("Wood", function () {
    for (let index = 0; index < 10; index++) {
        agent.move(FORWARD, 1)
        if (agent.detect(AgentDetection.Block, FORWARD)) {
            agent.destroy(FORWARD)
        }
    }
})
player.onChat("tp", function () {
    agent.teleportToPlayer()
})
player.onChat("castle", function () {
    // байрлалыг нэг удаа хадгална
    o = player.position()
    blocks.fill(
    STONE_BRICKS,
    at(o, 2, 0, 2),
    at(o, 12, 5, 12),
    FillOperation.Replace
    )
    blocks.fill(
    AIR,
    at(o, 3, 0, 3),
    at(o, 11, 5, 11),
    FillOperation.Replace
    )
    blocks.fill(
    PLANKS_OAK,
    at(o, 3, -1, 3),
    at(o, 11, -1, 11),
    FillOperation.Replace
    )
    blocks.fill(
    COBBLESTONE,
    at(o, 1, 0, 1),
    at(o, 3, 8, 3),
    FillOperation.Replace
    )
    blocks.fill(
    COBBLESTONE,
    at(o, 11, 0, 1),
    at(o, 13, 8, 3),
    FillOperation.Replace
    )
    blocks.fill(
    COBBLESTONE,
    at(o, 1, 0, 11),
    at(o, 3, 8, 13),
    FillOperation.Replace
    )
    blocks.fill(
    COBBLESTONE,
    at(o, 11, 0, 11),
    at(o, 13, 8, 13),
    FillOperation.Replace
    )
    blocks.fill(
    AIR,
    at(o, 6, 0, 2),
    at(o, 8, 2, 2),
    FillOperation.Replace
    )
    for (let i = 0; i <= 10; i += 2) {
        blocks.place(STONE_BRICKS, at(o, 2 + i, 6, 2))
        blocks.place(STONE_BRICKS, at(o, 2 + i, 6, 12))
        blocks.place(STONE_BRICKS, at(o, 2, 6, 2 + i))
        blocks.place(STONE_BRICKS, at(o, 12, 6, 2 + i))
    }
})

// ===== Багш эдгээр тоог өөрчилж болно =====
let CITY_SIZE = 100      // хашааны хэмжээ
let TOWER_HEIGHT = 10    // цамхгийн өндөр
let WORD = "ӨРГӨӨ"       // самбар дээрх үг

// Үсгийн зураг (Ө, Р, Г)
const LETTERS = "ӨРГ"
const GLYPHS: string[][] = [
    [".###.", "#...#", "#####", "#...#", ".###."],
    ["####.", "#...#", "####.", "#....", "#...."],
    ["#####", "#....", "#....", "#....", "#...."]
]

player.onChat("city", function () {
    const N = CITY_SIZE
    const last = N - 1
    const r1 = Math.idiv(N, 3)
    const r2 = Math.idiv(N * 2, 3)
    const p = player.position()
    const ox = p.getValue(Axis.X) + 5
    const oy = p.getValue(Axis.Y)
    const oz = p.getValue(Axis.Z) + 10

    // 1. Хашаа
    blocks.fill(PLANKS_OAK, world(ox, oy, oz), world(ox + last, oy + 1, oz), FillOperation.Replace)
    blocks.fill(PLANKS_OAK, world(ox, oy, oz + last), world(ox + last, oy + 1, oz + last), FillOperation.Replace)
    blocks.fill(PLANKS_OAK, world(ox, oy, oz), world(ox, oy + 1, oz + last), FillOperation.Replace)
    blocks.fill(PLANKS_OAK, world(ox + last, oy, oz), world(ox + last, oy + 1, oz + last), FillOperation.Replace)

    // 2. 4 зам + хашаан дээрх хаалганууд
    const roads = [r1, r2]
    for (let i = 0; i < 2; i++) {
        const r = roads[i]
        blocks.fill(COBBLESTONE, world(ox, oy - 1, oz + r - 1), world(ox + last, oy - 1, oz + r + 1), FillOperation.Replace)
        blocks.fill(COBBLESTONE, world(ox + r - 1, oy - 1, oz), world(ox + r + 1, oy - 1, oz + last), FillOperation.Replace)
        blocks.fill(AIR, world(ox + r - 1, oy, oz), world(ox + r + 1, oy + 1, oz), FillOperation.Replace)
        blocks.fill(AIR, world(ox + r - 1, oy, oz + last), world(ox + r + 1, oy + 1, oz + last), FillOperation.Replace)
        blocks.fill(AIR, world(ox, oy, oz + r - 1), world(ox, oy + 1, oz + r + 1), FillOperation.Replace)
        blocks.fill(AIR, world(ox + last, oy, oz + r - 1), world(ox + last, oy + 1, oz + r + 1), FillOperation.Replace)
    }

    // 3. 8 байшин
    const a = Math.idiv(r1, 2)
    const b = Math.idiv(N, 2)
    const c = Math.idiv(r2 + N, 2)
    const hx = [a, b, c, a, c, a, b, c]
    const hz = [a, a, a, b, b, c, c, c]
    const hs = [8, 5, 6, 7, 4, 6, 5, 7]
    for (let i = 0; i < 8; i++) {
        const size = hs[i]
        let h = 4
        if (size >= 6) h = 7
        const x0 = ox + hx[i] - Math.idiv(size, 2)
        const z0 = oz + hz[i] - Math.idiv(size, 2)
        const x1 = x0 + size - 1
        const z1 = z0 + size - 1
        blocks.fill(STONE_BRICKS, world(x0, oy, z0), world(x1, oy + h - 1, z1), FillOperation.Replace)
        blocks.fill(AIR, world(x0 + 1, oy, z0 + 1), world(x1 - 1, oy + h - 1, z1 - 1), FillOperation.Replace)
        blocks.fill(PLANKS_OAK, world(x0, oy + h, z0), world(x1, oy + h, z1), FillOperation.Replace)
        blocks.fill(AIR, world(ox + hx[i], oy, z0), world(ox + hx[i], oy + 1, z0), FillOperation.Replace)
        if (h > 4) {
            blocks.fill(PLANKS_OAK, world(x0 + 1, oy + 3, z0 + 1), world(x1 - 1, oy + 3, z1 - 1), FillOperation.Replace)
        }
    }

    // 4. 4 булангийн цамхаг
    for (let i = 0; i < 4; i++) {
        let x = 0
        let z = 0
        if (i == 1 || i == 2) x = last
        if (i >= 2) z = last
        blocks.fill(COBBLESTONE, world(ox + x - 1, oy, oz + z - 1), world(ox + x + 1, oy + TOWER_HEIGHT - 1, oz + z + 1), FillOperation.Replace)
    }

    // 5. Үсэгтэй самбар
    for (let n = 0; n < WORD.length; n++) {
        const k = LETTERS.indexOf(WORD.charAt(n))
        if (k >= 0) {
            const baseX = (WORD.length - 1 - n) * 6
            for (let row = 0; row < 5; row++) {
                for (let col = 0; col < 5; col++) {
                    if (GLYPHS[k][row].charAt(col) == "#") {
                        blocks.place(PLANKS_OAK, world(ox + baseX + 4 - col, oy + 4 - row, oz - 5))
                    }
                }
            }
        }
    }

    // 6. Төвийн пирамид (зөвхөн агент)
    for (let L = 0; L < 4; L++) {
        const s = 7 - 2 * L
        agent.setItem(STONE_BRICKS, 64, 1)
        agent.setSlot(1)
        for (let row = 0; row < s; row++) {
            agent.teleport(world(ox + b - 3 + L, oy + L + 1, oz + b - 3 + L + row), CompassDirection.East)
            for (let k = 0; k < s; k++) {
                agent.place(SixDirection.Down)
                if (k < s - 1) agent.move(SixDirection.Forward, 1)
            }
        }
    }

    player.say("Хот бэлэн боллоо!")
})