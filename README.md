# INSIDE THE LOCK — you are the key

**20 scenes · 120 hand-made puzzles · 300 hotspots · 2070 tests**

Most escape rooms put locks on doors. This one puts you *inside* the lock. Each of the 8 mechanism rooms you escape cuts one brass tooth into your silhouette — visible on your body in every frame, 0/8 → 8/8. The final keyway is your exact shape. You do not carry the key out. You step into the heart-shaped Master Lock yourself.

**Play:** mouse + keyboard · 3-level hints · save/resume · dawn timer · S–C grade · 3 endings · offline, no external assets.

![Inside a giant padlock: clue in plain sight, keypad open, three chained locks, keyhole door leaking dawn, brass teeth down your side](screenshots/1-padlock.jpg)

## The rule

- **Clues in plain sight, never the answer.** Every clue is engraved huge and needs working: mirrored dial, pressure equations, digit rules, time *remaining*, backwards stencil, flipped compass, differences, letter positions, chord intervals.
- **One chain of six per room.** 3 tumbler pins above the mechanism, each feeding the lock below it. Set a pin: its tumbler drops, a beam of lamplight runs to its lock, and a fragment of that lock's clue is etched into the room — never the working. The method stays behind your own hint button.
- **Nested locks.** Between them sit 12 inner chambers, no two drawn alike.
- **The lock remembers you.** Wrong attempts counted, room shakes, hints escalate, dawn countdown runs.
- **Finale is recall.** The heart keypad takes the first answers of your first four rooms; the last lock opens only when you select *Yourself — the Key*.

![The safe-dial room: the whole back wall is one mirrored dial, deposit-box clue in plain sight, tumbler pins above, one tooth already cut into you](screenshots/2-safe-dial.jpg)

## Depth (countable in code)

- **20 scenes** — 8 mechanism rooms (padlock, safe dial, music box, lighthouse lens, clock escapement, vault bolts, submarine hatch, Master Lock heart) + 12 nested inner chambers, unique mechanism art each
- **120 hand-made puzzles** — 60 chained locks + 60 tumbler pins wired into the same chain, 7 types: keypads, dials, sequences, sliders, toggles, rings, item locks
- **300 hotspots · 40 items · 19 achievements · 3 endings**
- **Tumbler Archive** — 180 *generated* micro-locks, honestly labelled, separate from the 120 above

![Inside the lighthouse lens: EST. 1887 cast over the housing, keeper's keypad mid-answer, prism rings open, three teeth cut into you](screenshots/3-lighthouse.jpg)

## Presentation

- **True 3D WebGL room** in one warm-metal palette (no external assets): perspective walls, tiled floor, vault arch, turning gears, depth-tested giant lock — shackle, pins and chained locks move in 3D as you solve, camera parallaxes with your cursor. Painted clues ride as a transparent layer; no WebGL = full 2D fallback
- You stand in every frame: hood to the door, eight true key-bit teeth off a brass shaft down your side — pale uncut, solid bright cut, matching the heart keyway; key-shaped shadow on the floor
- Screenshots: real renders (`?shot=1..4`), readable at 320px

![The Master Lock: a beating heart-shaped lock, all three locks open, eight brass teeth cut into you, morning on the other side](screenshots/4-heart.jpg)

Built for the make.fun escape-room bounty. Tests: `node test.mjs` — 2070 checks: full playthroughs, solutions/wrong attempts, pin wiring/fragments, archive, screenshots, README.
