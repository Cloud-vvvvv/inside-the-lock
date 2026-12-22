// INSIDE THE LOCK — data + pure puzzle logic (browser global + Node require)
(function (root) {
'use strict';
const CHAPTERS = [
{ id:'padlock', name:'I · THE PADLOCK', sub:'You wake inside a padlock the size of a house. The keyhole is the door.',
  mech:'padlock', palette:{wall:'#2a1f3d',wall2:'#17102a',floor:'#3a2a1c',accent:'#ffb84d',glow:'#ffd98a',metal:'#8a6a3b'},
  clue:'SQUARE · ROOT · SQUARE', clueWhere:'engraved over the keyhole — a pattern, not the code itself',
  transform:'The shackle groans, lifts, and swings open above you.',
  props:['a boot taller than you','a key-tag the size of a door'], lore:'A tag reads: “Spares are kept where feet forget them.”',
  items:[{id:'brass-key',name:'Brass Key',icon:'⚿',where:'inside the giant boot'},{id:'tag',name:'Key Tag',icon:'✦',where:'hanging by the shackle chain'}],
  locks:[
   {id:'p1',name:'Keypad on the lock body',type:'keypad',code:'939',clue:'Three digits, one pattern, read left to right.' /* round259 panel no clue repeat */,hint:'Largest one-digit square is 9; its root is 3; repeat the square.'},
   {id:'p2',name:'Symbol tumblers',type:'sequence',symbols:['☀','★','☾','☀'],pad:['☀','☾','★','⚙'],clue:'Mural, left to right: sun, moon, star, sun. But it was carved from inside the lock — you read it backwards.',hint:'Reverse the mural: sun, star, moon, sun.'},
   {id:'p3',name:'The keyway itself',type:'item',item:'brass-key',clue:'A keyhole within the keyhole. It wants a real key.',hint:'Search the boot. Select the Brass Key, then click this lock.'}]},
{ id:'tagvault', inner:true, name:'I·b · THE KEY-TAG VAULT', sub:'Inside the padlock, a smaller lock. Inside that, every key ever lost, tagged and waiting.',
  mech:'tags', palette:{wall:'#14332e',wall2:'#081c18',floor:'#2a2118',accent:'#6fae9d',glow:'#cfe8d8',metal:'#4a7a6a'},
  clue:'SUM 19 · MIDDLE ×4', clueWhere:'stamped on the largest tag',
  transform:'The tag vault sighs open. A thousand keys chime like rain.',
  props:['walls of hanging key-tags','a ladder of spare keys'], lore:'A tag reads: “Odd tags hang. Even tags rest. Tag 4 is the exception.”',
  items:[{id:'tagkey',name:'Tag Vault Key',icon:'◆',where:'on the highest hook'},{id:'losttag',name:'Lost Tag',icon:'▲',where:'under the ladder'}],
  locks:[
   {id:'t1',name:'Tag keypad',type:'keypad',code:'289',clue:'Three tag digits: their cubes sum to 1249. The middle is four times the first; the last is one more than the middle.',hint:'First a: middle 4a must be a digit, so a is 1 or 2; only a=2 gives cubes 8+512+729=1249: 2, 8, 9.' /* round540 tag squares dedup multiply template */ /* round437 tag total dedup */},
   {id:'t2',name:'Tag hooks',type:'toggles',code:[1,0,1,1,1,0],clue:'Rule on a tag: odd hooks hang, even rest, hook 4 is the exception.',hint:'Odd 1,3,5 plus 4.'},
   {id:'t3',name:'Vault keyway',type:'item',item:'tagkey',clue:'One keyway, labelled in your handwriting. You do not remember writing it.',hint:'Use the Tag Vault Key.'}]},
{ id:'bootroom', inner:true, name:'I·c · THE BOOT ROOM', sub:'Inside the padlock, inside the boot: a cathedral of leather, laces for rigging, a heel like a cliff.',
  mech:'boot', palette:{wall:'#33200f',wall2:'#1a0f06',floor:'#2c1c0e',accent:'#e8a84d',glow:'#ffd9a0',metal:'#7a5228'},
  clue:'EVEN · ×48 · LAST = 3× FIRST', clueWhere:'punched into the heel plate as a pattern',
  transform:'The great boot tips forward and pours you out like a stone from a shoe.',
  props:['laces thick as ship rope','a heel plate the size of a door'], lore:'Chalked on the sole: “Strain follows Fibonacci: one, one, two, three, five.”',
  items:[{id:'lace',name:'Waxed Lace',icon:'●',where:'coiled by the eyelets'},{id:'heelplate',name:'Heel Plate',icon:'■',where:'leaning on the heel cliff'}],
  locks:[
   {id:'br1',name:'Heel-plate keypad',type:'keypad',code:'246',clue:'Heel plate: three rising even digits, their cubes sum to 288; the last is triple the first.' /* round600 heel cubes dedup */,hint:'First a, last 3a: cubes leave a=2, last 6, and 288-8-216=64 for the middle: 2, 4, 6.'},
   {id:'br2',name:'Eyelet strain',type:'toggles',code:[1,1,1,0,1,0],clue:'Chalk: strain follows Fibonacci. Eyelets that bear it rise; the rest rest.',hint:'Fibonacci positions up to 6 are 1, 2, 3, 5.'},
   {id:'br3',name:'Lace loop',type:'item',item:'lace',clue:'A loop at the boot’s throat waits for a lace to haul it shut.',hint:'Thread the Waxed Lace.'}]},
{ id:'safe', name:'II · THE SAFE DIAL', sub:'The next room is the inside of a bank safe. The wall behind you is one enormous dial.',
  mech:'safe', palette:{wall:'#12312e',wall2:'#081c1a',floor:'#24302c',accent:'#6fae9d',glow:'#cfe8d8',metal:'#5a7a72'},
  clue:'42 — 17 — 68 · MIRROR DIAL', clueWhere:'painted as deposit-box numbers; the dial itself is mirrored',
  transform:'The whole back wall rotates. Bolts retract with a sound like distant thunder.',
  props:['stacked deposit boxes','a pressure gauge with three needles'], lore:'A ledger page: “Pressures multiply to 42. Oil beats Steam by 4. Air is 2. Mirror dials never read straight.”',
  items:[{id:'wheel',name:'Spoke Wheel',icon:'☾',where:'leaning on the deposit boxes'},{id:'ledger',name:'Ledger Page',icon:'⚙',where:'under the gauge'}],
  locks:[
   {id:'s1',name:'The great dial',type:'dial',code:[58,83,32],clue:'Deposit boxes say 42, 17, 68 — but this dial is mirrored. What does a mirror do to a number?',hint:'100−42, 100−17, 100−68.'},
   {id:'s2',name:'Pressure sliders',type:'sliders',code:[3,7,2],labels:['Steam','Oil','Air'],clue:'Ledger: pressures multiply to 42, Oil beats Steam by 4, Air is 2.',hint:'Air 2 leaves Steam x Oil = 21 with Oil 4 higher: Steam 3, Oil 7.'},
   {id:'s3',name:'Bolt wheel hub',type:'item',item:'wheel',clue:'The hub is missing its wheel.',hint:'Take the Spoke Wheel from the boxes, select it, click the hub.'}]},
{ id:'ledgernook', inner:true, name:'II·b · THE LEDGER NOOK', sub:'A clerk lived inside the safe. His desk, his lamp, his arithmetic, all still warm.',
  mech:'ledger', palette:{wall:'#33241a',wall2:'#1c120a',floor:'#2c2114',accent:'#ffb84d',glow:'#ffd98a',metal:'#7a5a3a'},
  clue:'LEDGER p.31 · MIRROR', clueWhere:'the open ledger, page 31',
  transform:'The nook folds away like a page turning.',
  props:['a clerk’s desk','columns of patient numbers'], lore:'Margin note: “Page numbers mirror like dials. Pressures: sum 15, oil double steam, air 3.”',
  items:[{id:'stamp',name:'Brass Stamp',icon:'✦',where:'in the desk drawer'},{id:'inkpot',name:'Ink Pot',icon:'◈',where:'beside the ledger'}],
  locks:[
   {id:'n1',name:'Page dial',type:'dial',code:[69,50,50],clue:'Ledger page 31, three wheels: first is 38 more than the page; the other two are equal and multiply to 2500.',hint:'31+38=69. An equal pair multiplying to 2500 is 50 and 50.'},
   {id:'n2',name:'Desk pressures',type:'sliders',code:[4,8,3],labels:['Steam','Oil','Air'],clue:'Margin: the three pressures multiply to 96; oil is double steam; air is one below steam.',hint:'Steam x double steam x (steam-1) = 96. Steam 4 gives 4 x 8 x 3.' /* round340 ledger product dedup */},
   {id:'n3',name:'Stamp slot',type:'item',item:'stamp',clue:'A slot shaped exactly like an official stamp.',hint:'Stamp it. Bureaucracy is a lock too.'}]},
{ id:'inkwell', inner:true, name:'II·c · THE INKWELL', sub:'A clerk’s inkwell, deep as a well. The surface reflects a ceiling you have never seen.',
  mech:'inkwell', palette:{wall:'#141a33',wall2:'#080c1c',floor:'#1a1e2c',accent:'#8fb8ff',glow:'#d8e8ff',metal:'#3a4a7a'},
  clue:'DIP · WRITE · BLOT', clueWhere:'engraved around the inkwell rim',
  transform:'The ink surface stills, mirrors the dawn, and lets you climb the reflection out.',
  props:['a quill tall as a mast','blotters stacked like mattresses'], lore:'A margin floats in the ink: “Dip, write, blot — then write once more before it dries.”',
  items:[{id:'quill',name:'Giant Quill',icon:'⚿',where:'resting across the rim'},{id:'blotter',name:'Blotter',icon:'✦',where:'on the stack'}],
  locks:[
   {id:'iw1',name:'Rim ritual',type:'sequence',symbols:['dip','write','blot','write'],pad:['dip','write','blot','dry'],clue:'Rim rules: four moves. Dip first, blot between the two writes, and never let it dry.',hint:'Dip, write, blot, write — the only order obeying every rule.'},
   {id:'iw2',name:'Ink-level keypad',type:'keypad',code:'517',clue:'Three level digits: their cubes sum to 469. The last exceeds the first by 2, and the middle is the smallest digit of all.' /* round590 ink cubes dedup */,hint:'Try first digits: only 5 and 7 leave 1 for the middle cube. 125+1+343=469.'},
   {id:'iw3',name:'Quill rest',type:'item',item:'quill',clue:'A rest shaped for one enormous quill.',hint:'Lay the Giant Quill down.'}]},
{ id:'music', name:'III · THE MUSIC BOX', sub:'A cylinder of brass pins turns slowly overhead. Every pin is a note. Every note is a tooth.',
  mech:'music', palette:{wall:'#3d1630',wall2:'#220a1c',floor:'#33202a',accent:'#ff8fc7',glow:'#ffd3ea',metal:'#9a5a7a'},
  clue:'C · E · G · ?', clueWhere:'sheet-music banner, last note torn away',
  transform:'The cylinder plays one perfect chord and the lid of the world opens.',
  props:['a comb of steel teeth','a dancer frozen mid-spin'], lore:'The dancer’s base is engraved: “Pins that divide eighteen rise. The rest sleep.”',
  items:[{id:'windkey',name:'Winding Key',icon:'◆',where:'in the dancer’s outstretched hand'},{id:'dancer',name:'Porcelain Dancer',icon:'▲',where:'on her pedestal'}],
  locks:[
   {id:'m1',name:'Note keys',type:'sequence',symbols:['C','E','G','E'],pad:['C','D','E','F','G','A'],clue:'Banner: C, E, G, and a torn last note. A chord comes home to its middle note.',hint:'C major triad, then return to E.'},
   {id:'m2',name:'Cylinder pins',type:'toggles',code:[1,1,1,0,0,1],clue:'Engraving: pins that divide 18 rise; the rest sleep.',hint:'Divisors of 18 up to 6: 1, 2, 3, 6.'},
   {id:'m3',name:'Winding stem',type:'item',item:'windkey',clue:'The stem turns freely. It needs its key.',hint:'Take the Winding Key from the dancer, select it, click the stem.'}]},
{ id:'dressing', inner:true, name:'III·b · THE DANCER’S DRESSING ROOM', sub:'Mirrors, ribbons, and a music box inside the music box, playing to no one.',
  mech:'mirrors', palette:{wall:'#2e1638',wall2:'#180a20',floor:'#2c1a2a',accent:'#c79aff',glow:'#e8d8ff',metal:'#6a4a8a'},
  clue:'D · F · A · ?', clueWhere:'hummed by the mirror, last note missing',
  transform:'Every mirror shows you leaving. One of them is right.',
  props:['a wall of mirrors','ribbons in a row'], lore:'Ribbon tag: “Pins that divide 12 rise — except pin 2.”',
  items:[{id:'ribbon',name:'Silk Ribbon',icon:'●',where:'tied to the mirror'},{id:'mirror2',name:'Hand Mirror',icon:'■',where:'on the dressing table'}],
  locks:[
   {id:'d1',name:'Mirror notes',type:'sequence',symbols:['A','F','D','F'],pad:['C','D','E','F','G','A'],clue:'The mirror hums the D minor chord (D, F, A) backwards, then comes home to its middle note.',hint:'Backwards is A, F, D — then home to F.'},
   {id:'d2',name:'Ribbon pins',type:'toggles',code:[0,0,0,1,1,0],clue:'Mirror tag: spell each pin number; only even letter-counts rise.',hint:'One, two, three, six are odd counts. Four and five have four letters.'},
   {id:'d3',name:'Ribbon loop',type:'item',item:'ribbon',clue:'A loop waits for something soft to pull it.',hint:'Thread the Silk Ribbon.'}]},
{ id:'metronome', inner:true, name:'III·c · THE METRONOME ROOM', sub:'A pyramid of polished wood, its arm sweeping time into piles. It has never once been late.',
  mech:'metronome', palette:{wall:'#2c2118',wall2:'#160f08',floor:'#2a2016',accent:'#d8ae54',glow:'#ffe9b8',metal:'#7a5a34'} /* round169 metronome palette warm brass not pink */,
  clue:'ODD · RISING · SQUARES 35', clueWhere:'the tempo scale, three digits engraved',
  transform:'The arm stops dead centre. Silence, perfectly on the beat, opens the pyramid.',
  props:['tempo weights in a row','a conductor’s baton, abandoned'], lore:'Scratched on the pyramid: “The beat reads the same backwards as forwards.”',
  items:[{id:'tempoweight',name:'Tempo Weight',icon:'☾',where:'on the scale rail'},{id:'baton',name:'Baton',icon:'⚙',where:'by the pyramid base'}],
  locks:[
   {id:'mt1',name:'Tempo keypad',type:'keypad',code:'135',clue:'Tempo digits are odd and rising, equally spaced. Their product is 15.',hint:'Odd rising triples: 1, 3, 5 multiply to 15; any larger last digit overshoots.' /* round289 tempo product dedup */},
   {id:'mt2',name:'Beat pattern',type:'sequence',symbols:['tick','tock','tock','tick'],pad:['tick','tock','bell','hush'],clue:'Scratch: the four-beat pattern reads the same backwards as forwards. It starts tick, tock.',hint:'Mirror the first two beats: tock, then tick.'},
   {id:'mt3',name:'Weight rail',type:'item',item:'tempoweight',clue:'The arm’s rail is missing its sliding weight.',hint:'Slide the Tempo Weight on.'}]},
{ id:'lighthouse', name:'IV · THE LIGHTHOUSE LENS', sub:'You stand inside a lighthouse lens. The room is made of prisms, and the sea is watching.',
  mech:'lighthouse', palette:{wall:'#0e2a4a',wall2:'#06182e',floor:'#1c2c3a',accent:'#ffe066',glow:'#fff3b0',metal:'#6a86a0'},
  clue:'EST. 1887 · LIT 139 YEARS', clueWhere:'cast in iron over the lens housing',
  transform:'The lens ignites. A blade of light cuts the dark and the housing swings wide.',
  props:['a brass oil lamp','charts of a coastline that is not on any map'], lore:'A chart margin reads: “Rings to north, east, west — but a lens flips east and west. Keeper’s code: the year the light turns 139.”',
  items:[{id:'oil',name:'Oil Can',icon:'◆' /* round219 no cross icon reads as error X */,where:'beside the brass lamp'},{id:'chart',name:'Sea Chart',icon:'◈',where:'pinned by the prisms'}],
  locks:[
   {id:'l1',name:'Prism rings',type:'rings',code:[0,6,2],clue:'Chart: north, east, west. But you are inside the lens — it flips east and west.',hint:'North stays north. East becomes west, west becomes east.'},
   {id:'l2',name:'Keeper’s keypad',type:'keypad',code:'2026',clue:'Keeper’s log: ends sum to 8, middle pair sums to 2, last beats first by 4, third beats second by 2.',hint:'First+last 8 with last 4 more gives 2 and 6; middle pair sums to 2 rising by 2: 0 then 2.'},
   {id:'l3',name:'The great lamp',type:'item',item:'oil',clue:'The lamp is dry. A lens without light is just glass.',hint:'Take the Oil Can, select it, click the lamp.'}]},
{ id:'bunk', inner:true, name:'IV·b · THE KEEPER’S BUNK', sub:'A bed, a kettle, and 139 years of logbooks inside the lens.',
  mech:'bunk', palette:{wall:'#1a2a3d',wall2:'#0a1626',floor:'#222a33',accent:'#9fd8ff',glow:'#d8f2ff',metal:'#4a627a'},
  clue:'LOG YEAR · DIGITS SUM 10', clueWhere:'the last logbook entry',
  transform:'The bunk room dims. The light keeps watch without you.',
  props:['a narrow bunk','a kettle, still warm'], lore:'Log margin: “Rings south, west, north. Glass flips east and west. Code: log year plus 126.”',
  items:[{id:'logbook',name:'Logbook',icon:'⚿',where:'under the pillow'},{id:'kettle',name:'Kettle',icon:'✦',where:'on the stove'}],
  locks:[
   {id:'b1',name:'Bunk rings',type:'rings',code:[4,2,0],clue:'Log: south, west, north — through flipping glass.',hint:'South stays, west becomes east, north stays.'},
   {id:'b2',name:'Log keypad',type:'keypad',code:'2026',clue:'Log year in the 2000s: last is triple the first, middle two rise by 2, and the cubes of all four digits sum to 232.' /* round227 bunk log squares dedup */,hint:'First 2 forces last 6 (cubes 8+216); the middle rising pair must cube-sum to 8: 0 then 2.'},
   {id:'b3',name:'Logbook slot',type:'item',item:'logbook',clue:'A shelf slot the exact size of the logbook.',hint:'Shelve the Logbook. Some locks are tidiness.'}]},
{ id:'clock', name:'V · THE CLOCK ESCAPEMENT', sub:'A pendulum the size of a bridge swings through the room. Time here has teeth.',
  mech:'clock', palette:{wall:'#2e2410',wall2:'#1a1408',floor:'#2c2114',accent:'#ffc94d',glow:'#ffe9a8',metal:'#8a7038'},
  clue:'11 : 58 : 05 · TO MIDNIGHT?', clueWhere:'the frozen clock face filling the back wall',
  transform:'The escapement releases. The pendulum slows, stops, and becomes a bridge.',
  props:['gears meshing in the walls','a cuckoo door, mercifully shut'], lore:'Scratched on a gear: “Tick, tock, tick, bell.”',
  items:[{id:'gear',name:'Missing Gear',icon:'◆',where:'in the cuckoo door'},{id:'feather',name:'Cuckoo Feather',icon:'▲',where:'on the floorboards'}],
  locks:[
   {id:'c1',name:'Time dials',type:'dial',code:[0,1,55],clue:'Face frozen at 11:58:05. The dials want what is left until midnight.',hint:'From 11:58:05 to 12:00:00 is 1 minute 55 seconds.'},
   {id:'c2',name:'Pendulum chimes',type:'sequence',symbols:['tick','tock','tick','bell'],pad:['tick','tock','bell','hush'],clue:'Chimes alternate tick and tock from a tick — but midnight replaces the final chime with a bell.',hint:'Tick, tock, tick, then the bell takes the last place.'},
   {id:'c3',name:'Empty gear socket',type:'item',item:'gear',clue:'One socket in the train of gears is empty.',hint:'Open the cuckoo door, take the gear, select it, click the socket.'}]},
{ id:'cuckoo', inner:true, name:'V·b · THE CUCKOO’S NEST', sub:'Inside the clock, a nest of gears and one very punctual bird.',
  mech:'nest', palette:{wall:'#26331a',wall2:'#121c08',floor:'#2a2c1a',accent:'#a8b85e',glow:'#e4e8c2',metal:'#5a7038'},
  clue:'6 : 15 · TO NOON?', clueWhere:'the cuckoo’s own tiny clock',
  transform:'The cuckoo bows. Time, for once, lets you pass.',
  props:['a nest of brass gears','eggs that tick'], lore:'Scratched on an egg: “The call mirrors itself, bell at both ends.”',
  items:[{id:'egg',name:'Ticking Egg',icon:'●',where:'in the nest'},{id:'spring',name:'Mainspring',icon:'■',where:'coiled by the gears'}],
  locks:[
   {id:'k1',name:'Nest dials',type:'dial',code:[5,45,0],clue:'Cuckoo clock says 6:15. Dials want hours, minutes, seconds until noon.',hint:'Borrow an hour: 5 hours 45 minutes remain.'},
   {id:'k2',name:'Cuckoo calls',type:'sequence',symbols:['bell','tick','tick','bell'],pad:['tick','tock','bell','hush'],clue:'Egg scratch: the call mirrors itself, bell at both ends, and the second sound is a tick.',hint:'Mirror bell, tick — you get tick, bell.'},
   {id:'k3',name:'Egg cup',type:'item',item:'egg',clue:'An egg cup, gear-toothed, waiting.',hint:'Place the Ticking Egg.'}]},
{ id:'pendulum', inner:true, name:'V·c · THE PENDULUM PIT', sub:'Below the clock, the pendulum swings over a pit of dropped seconds. Each one ticks as it falls.',
  mech:'pendulum', palette:{wall:'#1e2a14',wall2:'#0e1608',floor:'#222a16',accent:'#aeb85e',glow:'#e8eac8',metal:'#5a7038'},
  clue:'×6000 · ×1 ×2 ×3', clueWhere:'carved on the pit rim',
  transform:'You ride the pendulum’s last swing up and out, over the pit of seconds.',
  props:['dropped seconds, still ticking','a chain thick as a wrist'], lore:'Carved deeper: “The teeth are left–right symmetric. Trust the left side.”',
  items:[{id:'counterweight',name:'Counterweight',icon:'☾',where:'chained by the pit rim'},{id:'secondhand',name:'Second Hand',icon:'⚙',where:'among the dropped seconds'}],
  locks:[
   {id:'pp1',name:'Pit dials',type:'dial',code:[10,20,30],clue:'Rim carving: three dial cubes sum to 36000; the second is double the first, the third triple the first.' /* round520 pit dials product dedup */,hint:'Cubes are x-cubed, 8x-cubed, 27x-cubed: 36x-cubed = 36000, so x is 10: 10, 20, 30.'},
   {id:'pp2',name:'Pit teeth',type:'toggles',code:[1,1,0,0,1,1],clue:'Carving: the six teeth are left–right symmetric. On the left, teeth 1 and 2 hold and tooth 3 rests.',hint:'Mirror the left side: tooth 6 mirrors 1, 5 mirrors 2, 4 mirrors 3.'},
   {id:'pp3',name:'Chain hook',type:'item',item:'counterweight',clue:'A hook waits for ballast before the swing can carry you.',hint:'Hang the Counterweight.'}]},
{ id:'vault', name:'VI · THE VAULT BOLTS', sub:'Six bolts, each thicker than you are tall, hold this room shut. They answer to numbers.',
  mech:'vault', palette:{wall:'#26262e',wall2:'#121218',floor:'#22242a',accent:'#9fd8ff',glow:'#d8f2ff',metal:'#6a7280'},
  clue:'2 · 0 · 4 · 9 · READ FROM INSIDE', clueWhere:'stencilled across the vault door — meant for people outside',
  transform:'All six bolts slide home at once. The door breathes out and opens.',
  props:['gold bars stacked like bricks','a stethoscope on a hook'], lore:'A note in the gold: “Bolt cubes sum to 755. Top beats middle by 5. Low beats middle by 3.”',
  items:[{id:'crank',name:'Bolt Crank',icon:'✦',where:'hooked beside the stethoscope'},{id:'gold',name:'Gold Bar',icon:'◈',where:'on top of the stack'}],
  locks:[
   {id:'v1',name:'Bolt-length sliders',type:'sliders',code:[8,3,6],labels:['Top bolt','Mid bolt','Low bolt'],clue:'Note: bolt cubes sum to 755; top = middle+5; low = middle+3.',hint:'Middle 3 gives 512+27+216=755; any other middle misses, so top 8, low 6.' /* round619 bolt cubes dedup */ /* round550 bolt squares dedup */},
   {id:'v2',name:'Vault keypad',type:'keypad',code:'9402',clue:'Stencil 2049 was painted for people outside. You are inside — read it backwards.',hint:'Reverse the stencil.'},
   {id:'v3',name:'Crank socket',type:'item',item:'crank',clue:'A square socket waits for a crank.',hint:'Take the Bolt Crank, select it, click the socket.'}]},
{ id:'counting', inner:true, name:'VI·b · THE GOLD COUNTING ROOM', sub:'Scales, ledgers, and gold that counts itself when no one watches.',
  mech:'scale', palette:{wall:'#33301a',wall2:'#1c1a08',floor:'#2c2a1a',accent:'#ffe066',glow:'#fff3b0',metal:'#8a7a3a'},
  clue:'SCALE 3 : 1 · TOTAL 16', clueWhere:'engraved on the great scale',
  transform:'The scales balance. The room, satisfied, opens.',
  props:['a great brass scale','stacks of counted gold'], lore:'Counting rule: “Bolts total 16. The middle is the root of the top; the low is one more than the middle.”' /* round218 counting product dedup */,
  items:[{id:'weight',name:'Brass Weight',icon:'⚿',where:'on the scale pan'},{id:'coin',name:'Old Coin',icon:'✦',where:'under the ledger'}],
  locks:[
   {id:'g1',name:'Counting sliders',type:'sliders',code:[9,3,4],labels:['Top bolt','Mid bolt','Low bolt'],clue:'Bolts total 16. The top is a square, the middle is its root, the low is one more than the middle.',hint:'Middle a gives a squared plus a plus a+1 = 16; only a=3 fits: 9, 3, 4.'},
   {id:'g2',name:'Scale keypad',type:'keypad',code:'124',clue:'Three pan digits, each double the one before; the last outweighs the first by 3.' /* round409 scale difference dedup */,hint:'Doubling digits a, 2a, 4a: last minus first is 3a = 3, so a=1: 1, 2, 4.'},
   {id:'g3',name:'Scale pan',type:'item',item:'weight',clue:'The empty pan waits for its weight.',hint:'Place the Brass Weight.'}]},
{ id:'hatch', name:'VII · THE SUBMARINE HATCH', sub:'Rivets, valves, and green water pressing on the porthole. The hatch wheel is missing.',
  mech:'hatch', palette:{wall:'#0d2b26',wall2:'#051713',floor:'#1a2a26',accent:'#5fae94',glow:'#cfe8d8',metal:'#4a6a62'},
  clue:'EVEN VALVES OPEN — EXCEPT 6 · PLUS 5', clueWhere:'painted in yellow over the valve bank',
  transform:'Pressure equalises with a hiss. The hatch swings up into daylight.',
  props:['a valve bank of six wheels','a diving helmet watching you'], lore:'Chalk by the porthole: “Rings: south, south-east, north-west. Glass flips east and west.”',
  items:[{id:'valvewheel',name:'Hatch Wheel',icon:'◆',where:'inside the diving helmet'},{id:'helmet',name:'Diving Helmet',icon:'▲',where:'on its stand'}],
  locks:[
   {id:'h1',name:'Valve bank',type:'toggles',code:[0,1,0,1,1,0],clue:'Painted rule: even valves open, except 6. Plus valve 5.',hint:'Evens are 2, 4, 6 — drop 6, add 5.'},
   {id:'h2',name:'Porthole rings',type:'rings',code:[4,5,1],clue:'Chalk: south, south-east, north-west — seen through glass that flips east and west.',hint:'South stays. South-east becomes south-west; north-west becomes north-east.'},
   {id:'h3',name:'Hatch hub',type:'item',item:'valvewheel',clue:'The hub has spokes but no wheel.',hint:'Look in the helmet. Select the wheel, click the hub.'}]},
{ id:'locker', inner:true, name:'VII·b · THE DIVING LOCKER', sub:'Helmets in a row, each one remembering a different depth.',
  mech:'helmets', palette:{wall:'#12333d',wall2:'#061c26',floor:'#1a2c33',accent:'#5ec8e0',glow:'#b8f2ff',metal:'#3a6270'},
  clue:'DEPTH 40 · VALVES PRIME', clueWhere:'painted on the locker door',
  transform:'The locker exhales. Daylight, somewhere above, gets closer.',
  props:['helmets in a row','a depth gauge'], lore:'Locker rule: “Prime-numbered valves open. Rings east, south, west; glass flips east-west.”',
  items:[{id:'gauge',name:'Depth Gauge',icon:'●',where:'hanging by the helmets'},{id:'rope',name:'Signal Rope',icon:'■',where:'coiled on a hook'}],
  locks:[
   {id:'w1',name:'Locker valves',type:'toggles',code:[0,1,1,0,1,0],clue:'Rule: prime-numbered valves open. Six valves.',hint:'Primes up to 6: 2, 3, 5.'},
   {id:'w2',name:'Locker rings',type:'rings',code:[6,4,2],clue:'Three bearings step one quarter-turn anticlockwise, starting west.',hint:'West, then south, then east.'},
   {id:'w3',name:'Gauge socket',type:'item',item:'gauge',clue:'A round socket labelled DEPTH.',hint:'Fit the Depth Gauge.'}]},
{ id:'periscope', inner:true, name:'VII·c · THE PERISCOPE', sub:'A brass tube of mirrors. Through it, the surface is always almost in reach.',
  mech:'periscope', palette:{wall:'#0f2e33',wall2:'#06181c',floor:'#1a2a2e',accent:'#6aa8a8',glow:'#d2e8e4',metal:'#3a6a6e'},
  clue:'NE · S · NW · GLASS FLIPS', clueWhere:'etched on the viewing hood',
  transform:'The periscope rises, breaks the surface, and the hatch of the sky opens.',
  props:['mirror plates in brass frames','a depth chart, water-stained'], lore:'Chart note: “Three quarter-turns raise the tube. Bearings flip in the glass.”',
  items:[{id:'lenscloth',name:'Lens Cloth',icon:'☾',where:'draped on the hood'},{id:'brasshandle',name:'Brass Handle',icon:'⚙',where:'under the chart'}],
  locks:[
   {id:'ps1',name:'Bearing rings',type:'rings',code:[7,4,1],clue:'Hood etching: north-east, south, north-west — through glass that flips east and west.',hint:'North-east flips to north-west; south stays; north-west flips to north-east.'},
   {id:'ps2',name:'Turn keypad',type:'keypad',code:'135',clue:'The tube sleeps pointing north-east and wakes pointing south, turned clockwise. Keypad wants the turn, in degrees.',hint:'North-east is 45 degrees, south is 180; clockwise from one to the other.'},
   {id:'ps3',name:'Handle socket',type:'item',item:'brasshandle',clue:'The tube will not rise without its handle.',hint:'Fit the Brass Handle.'}]},
{ id:'heart', name:'VIII · THE MASTER LOCK', sub:'Every room cut one tooth into you. You are not carrying the key. You are the key.',
  mech:'heart', palette:{wall:'#3a1020',wall2:'#20060f',floor:'#2c1420',accent:'#ff5a7a',glow:'#ffc2d1',metal:'#8a4458'},
  clue:'I · II · III · IV', clueWhere:'glowing across the heart — first answers of your first four rooms',
  transform:'The heart opens like a door. Morning is on the other side.',
  props:['eight fragment sockets','a mirror showing you, older and free'], lore:'The mirror is fogged. Someone wrote: “Padlock, safe, music, light.”',
  items:[{id:'masterkey',name:'Yourself — the Key',icon:'⚿',where:'eight teeth cut into you, room by room'},{id:'mirror',name:'Fogged Mirror',icon:'◈',where:'by the sockets'}],
  locks:[
   {id:'f1',name:'Heart keypad',type:'keypad',code:'9540',clue:'Four digits: the first answer of room I, room II, room III (notes played), room IV (first ring, as a number).',hint:'Padlock square began with 9. Mirror dial began 58, first digit 5. Music took 4 notes. North ring is position 0.'},
   {id:'f2',name:'Memory tumblers',type:'sequence',symbols:['padlock','safe','music','light'],pad:['padlock','safe','music','light','clock','vault'],clue:'The mirror remembers your first four rooms, in order.',hint:'Padlock, safe, music, light.'},
   {id:'f3',name:'The heart’s keyway',type:'item',item:'masterkey',clue:'The keyway is your exact silhouette, eight teeth and all.',hint:'Select Yourself — the Key — and click the keyway. Step in.'}]}
];
const ACHIEVEMENTS = [
 ['first-lock','First Tooth','Open your first lock'],['first-room','Shackle Up','Escape the Padlock'],
 ['dial-hand','Dial Hand','Open a dial lock'],['keypad-hand','Keypad Hand','Open a keypad lock'],
 ['no-hint-room','Clean Room','Clear a room with no hints'],['collector','Collector','Hold 6 items at once'],
 ['halfway','Halfway Out','Reach the Clock'],['musician','Musician','Escape the Music Box'],
 ['keeper','Keeper of the Light','Escape the Lighthouse'],['vault-runner','Vault Runner','Escape the Vault'],
 ['deep-breath','Deep Breath','Escape the Hatch'],['free','FREE','Open the Master Lock'],
 ['archivist-10','Archivist','Solve 10 Tumbler Archive trials'],['archivist-60','Tumbler Sage','Solve 60 archive trials'],
 ['archivist-180','Every Tumbler','Solve all 180 archive trials'],['pin-10','Pin Setter','Solve 10 tumbler pins'],['pin-30','Pin Turner','Solve 30 tumbler pins'],
 ['pin-60','Every Pin','Solve all 60 tumbler pins'],['swift','Swift Fingers','Finish in under 15 minutes']];

// Tumbler pins: 3 hand-made puzzles per scene (60 total), each a deduction, never a copied code.
// NOT side content: pin i is the tumbler that feeds lock i of the same room. Setting a pin
// drops its tumbler, lights a beam to its lock, and etches a FRAGMENT of that lock's clue
// into the room (shown in the lock panel) — never the working, never the answer (round15
// anti-spoiler: the full method stays behind the player's own 3-level hint button).
// One chain of six per room: 3 pins + 3 locks, main and pin as one.
// [name, type, code, clue, hint, padOrLabels?]
const PINS={
padlock:[['Shackle digits','keypad','462','Three shackle digits: first is double the last, middle is triple the last, and together they make four dozen when multiplied.','First and middle are 2x and 3x the last, so 6 times its cube is 48; the last is 2.'],
 ['Bootprint pins','toggles',[1,1,1,0,1,1],'Prints land on pins that divide 6, plus pin 5.','Divisors 1,2,3,6 — plus 5.'],
 ['Mural mirror','sequence',['☾','★','★','☾'],'The mural pattern reads the same backwards. Night comes first, then a star.','Mirror night, star: star, night.']],
tagvault:[['Tag digits','keypad','284','Three tag digits: the last doubles the first, the middle doubles the last, and all three multiply to 64.' /* round151 dedup sum template */,'Digits are a, 4a, 2a; product 8a cubed = 64, so a=2.'],
 ['Non-prime hooks','toggles',[1,0,0,1,0,1],'Hooks that are not prime hang. Remember: 1 is not prime.','Non-primes up to 6: 1, 4, 6.'],
 ['Key ring order','sequence',['⚙','☀','☾','⚙'],'Gear opens and closes the ring; sun before moon between them.','Gear, sun, moon, gear.'] /* round68 mirror repeat swapped */],
bootroom:[['Sole digits','keypad','941','Three sole digits multiply to 36. The middle is four times the last; the first beats the middle by five.' /* round277 boot product dedup */,'Last 2 would make middle 8 and first 13, impossible. Last 1: middle 4, first 9, product 36.'],
 ['Lace symmetry','toggles',[1,0,1,1,0,1],'The lace pattern is left–right symmetric. Eyelets 1 and 3 bear strain; eyelet 2 rests.','Mirror the left: 6 and 4 bear, 5 rests.'],
 ['Heel clock','dial',[1,39,30],'The heel clock says 10:20:30. Dials want hours, minutes, seconds until noon.','Borrow: 1 hour, 39 minutes, 30 seconds.']],
safe:[['Box digits','keypad','278','Three digits: their cubes sum to 863. The last is the cube of the first; the middle is one less than the last.' /* round610 box cubes dedup */,'First 2 cubes to 8; middle 7; cubes 8+343+512=863.'] /* round310 box product dedup */,
 ['Gauge balance','sliders',[3,7,4],'Oil is one more than twice steam; air is steam plus one; all three multiply to 84.' /* round387 gauge product dedup */ /* round250 gauge squares dedup */,'Steam x gives x(2x+1)(x+1)=84; only x=3 fits whole gauges: steam 3, oil 7, air 4.',['Steam','Oil','Air']],
 ['Square dials','dial',[36,49,64],'Three dials are consecutive squares, rising; the middle root is one past the first, and together they make 149.' /* round320 square dials dedup */,'6²+7²+8² = 36+49+64 = 149.']],
ledgernook:[['Halving margin','keypad','842','Margin digits halve at every step, starting from the largest even digit.','8 halves to 4, halves to 2.'],
 ['Ink balance','sliders',[4,5,8],'Oil is one more than steam; air is double steam; all three multiply to 160.' /* round490 ink product dedup */,'Steam x gives x(x+1)(2x)=160, so steam 4, oil 5, air 8.',['Steam','Oil','Air']],
 ['Prime stars','sequence',['★','★','★','☾'],'A star sits at position 1 and at every prime position; a moon sits elsewhere. Four places.','Stars at 1, 2, 3; moon at 4.']],
inkwell:[['DIP letters','keypad','496','Rim word DIP. Take each letter’s place in the alphabet and keep only the units digit.','D=4, I=9, P=16 so 6.'],
 ['Triangular quills','toggles',[1,0,1,0,0,1],'Quills at triangular-number positions stand: 1, then 1+2, then 1+2+3.','Quills 1, 3, 6.'],
 ['Cube dials','dial',[8,27,64],'Ink drops triple in size: three consecutive cubes, rising.','2³, 3³, 4³ — 8, 27, 64.']],
music:[['Encore notes','sequence',['C','G','E','G'],'Encore leaps: home to top, fall to the middle, leap back to the top of the C chord.','C, G, E, G.',['C','D','E','F','G','A']],
 ['Power pins','toggles',[1,1,0,1,0,0],'Pins at powers of two rise.','1, 2, 4 — the next power is beyond the cylinder.'],
 ['Interval mark','keypad','435','Count semitones up the C chord and home: C to E, E to G, then G up to the next C.','C–E is 4, E–G is 3, G–C is 5.']],
dressing:[['Mirror encore','sequence',['A','D','F','A'],'The mirror rotates the D minor chord: start on top, wrap to home, then middle, then top again.','A, D, F, A.',['C','D','E','F','G','A']],
 ['Ribbon sequence','toggles',[1,1,1,0,1,0],'Ribbon pins rise where each number is the sum of the two before it, starting 1, 2.','1, 2, 3, 5 — each the sum of the two before.'],
 ['Bottle digits','keypad','345','Three digits form a right triangle: shortest side 3, hypotenuse 5. Read short to long.','3-4-5: the middle side is the square root of 25-9.']],
metronome:[['Prime beats','sequence',['tock','tick','tick','tock'],'Four beats: tick only on prime-numbered beats, tock elsewhere.','Primes are beats 2 and 3.',['tick','tock','bell','hush']],
 ['To midnight','dial',[0,13,0],'The metronome clock says 11:47. Dials want hours, minutes, seconds to midnight.','13 minutes remain.'],
 ['Square weights','toggles',[1,0,0,1,0,0],'Square-numbered weight pins carry the load.','Pins 1 and 4.']],
lighthouse:[['Flipped beam','rings',[7,5,3],'Bearings north-east, south-east, south-west — seen through the flipping lens.','East and west swap: NW, SW, SE.'],
 ['Flash sequence','keypad','30','The lamp flashed 2, 6, 12, 20 times. The gaps grow by two each time. How many flashes next?','Gaps 4, 6, 8 — next gap 10.'],
 ['Chart pattern','sequence',['★','☀','★','☾'],'Stars take the odd places. The even places are day, then night.','Star, sun, star, moon.']],
bunk:[['Log digits','keypad','974','Three digits multiply to 252. Each step down grows by one, and the first drop is 2.' /* round457 bunk product dedup */,'Drops of 2 then 3: a(a-2)(a-5)=252 only fits a=9: 9, 7, 4.'],
 ['Kettle balance','sliders',[2,6,3],'The sheet weighs triple the blanket; the pillow is one more than the blanket; all three multiply to 36.' /* round466 kettle bunk weights dedup no steam oil repeat */,'Blanket x gives x by 3x by x+1 = 36, so blanket 2, sheet 6, pillow 3.' /* round370 kettle ratio dedup */,['Blanket','Sheet','Pillow']] /* round47 dup pressure pin swapped */,
 ['Bunk bearings','rings',[1,3,5],'Three diagonal bearings step clockwise, starting north-east.','NE, then SE, then SW — each a quarter-turn clockwise.']],
clock:[['Letter chimes','sequence',['bell','bell','bell','tick'],'Four chimes: spell the chime number; odd letter-counts ring the bell.','One, two and three are odd counts; four is even.',['tick','tock','bell','hush']],
 ['To midnight','dial',[0,21,30],'Face frozen at 11:38:30. Dials want what is left until midnight.','Borrow: 21 minutes 30 seconds.'],
 ['Gear teeth','toggles',[1,0,1,1,1,1],'Teeth that divide 12, except tooth 2, plus tooth 5.','1, 3, 4, 5, 6.']],
cuckoo:[['Shell digits','keypad','369','Three shell digits rise by the same step, the last is triple the first, and their product is 162.' /* round681 shell product dedup, marker leak out of clue */,'Equal steps, last triple first: a, 2a, 3a; product 6a-cubed=162, so a=3: 3, 6, 9.'],
 ['Call pattern','sequence',['tock','tick','tock','bell'],'Calls alternate tock, tick, tock — but the final call is always replaced by the bell.','Alternate, then swap the last for bell.',['tick','tock','bell','hush']],
 ['Warm eggs','toggles',[1,1,0,1,0,1],'Eggs one less than a prime number are warm.','Primes 2,3,5,7 minus one: 1,2,4,6.']],
pendulum:[['Arc digits','keypad','936','Three arc digits multiply to 162. The first is a square, the middle is its root, the last is double the middle.' /* round329 arc product dedup */,'Square 9, root 3, double 6 — product 162.'],
 ['Bob balance','sliders',[6,3,6],'Top and low match. The middle is half of either. All three are multiples of 3, none is 0 or 9.','Top is a multiple of 6 under 9, so 6; middle 3, low 6.' /* round117 dedup sum template */,['Top','Mid','Low']],
 ['Chain bearings','rings',[5,1,7],'South-east, north-west, north-east — through flipping glass.','Flip east–west each time: SW, NE, NW.']],
vault:[['GOLD letters','keypad','7524','Stencil word GOLD. Alphabet places, units digits only, in order.','G=7, O=15, L=12, D=4.'],
 ['Gold balance','sliders',[7,5,2],'Bolts multiply to 70. Top and middle are consecutive primes; the low is the only even prime.' /* round270 gold balance product dedup */,'Even prime 2; 70/2=35=7x5, consecutive primes.',['Top bolt','Mid bolt','Low bolt']],
 ['Bolt wheels','dial',[51,80,50],'Low wheel is a multiple of 25 under 60; top beats low by one, middle beats low by 30, and low doubled beats middle by 20.' /* round349 bolt wheels dedup */,'Doubled low minus middle is low minus 30, set to 20 gives low 50, top 51, middle 80.']],
counting:[['Coin digits','keypad','1248','Four coin digits: the first is one, and each next is one more than all before it together.','1, then 2, then 4, then 8 — each outgrows the pile before it by one.'],
 ['Odd-letter pans','toggles',[1,1,1,0,0,1],'Pans whose number, spelled out, has an odd count of letters hang.','One, two, three, six — 3 letters each.'],
 ['Prime dials','dial',[29,31,37],'Three consecutive primes multiply to 33263. The first two are twins.' /* round380 prime dials product dedup */,'33263 = 29 x 31 x 37; 29 and 31 differ by two.']],
hatch:[['Depth mark','keypad','80','Four depth marks double each time and total 150 fathoms. The pin wants the deepest mark.','Marks are x,2x,4x,8x summing to 15x=150, so x=10 and the deepest is 80.'],
 ['Valve rule','toggles',[1,0,1,0,0,1],'Odd valves open, except valve 5; plus valve 6.','Valves 1, 3, 6.'],
 ['Porthole bearings','rings',[7,6,5],'Three bearings step one compass point anticlockwise each time, ending south-west.','Backwards: west, then north-west — so NW, W, SW.']],
locker:[['Helmet watch','sequence',['☀','☾','⚙','☀'],'Sun stands both watches; night then gear between them.','Sun, moon, gear, sun.'] /* round68 mirror repeat swapped */,
 ['Rope steps','sliders',[4,6,8],'Three rope lengths are consecutive even numbers, shortest first, multiplying to 192.','4, 6, 8 multiply to 192; neighbours miss.' /* round117 consecutive evens */,['First','Second','Third']],
 ['Gauge system','dial',[14,28,48],'First two gauges multiply to 392. The second doubles the first; the third is six more than the first two together.','2x*x=392, so x=14: 14, 28, 48.']],
periscope:[['Sweep bearings','rings',[6,0,2],'Three bearings, each a quarter-turn clockwise from the last, ending east. Work backwards.','Backwards from east: north before it, west before that.'],
 ['Valve memory','keypad','245','Recall the hatch valve bank: which valves stood open, in rising order?','Open valves were 2, 4 and 5.'],
 ['Lens pins','toggles',[1,0,1,0,0,1],'Lens pins engage at triangular counts: rows of 1, then 2 more, then 3 more.','1, 3, 6 — each row adds one more.']],
heart:[['Teeth sum','keypad','18','Add the four digits the heart keypad will ask for — the first answers of rooms I, II, III and IV.','9+5+4+0.'],
 ['Rooms backwards','sequence',['light','music','safe','padlock'],'Your first four rooms, remembered backwards.','Light, music, safe, padlock.',['padlock','safe','music','light']],
 ['Fibonacci heartbeat','toggles',[1,1,1,0,1,0],'The heart beats on Fibonacci-numbered beats. Six beats, counting from 1.','Beats 1, 2, 3, 5 — each the sum of the two before.'] /* round121 dedup prime toggles */]};
for(const c of CHAPTERS){
 for(const l of c.locks)l.etch=l.clue.split(/\s+/).slice(0,4).join(' ')+' …';
 c.pins=(PINS[c.id]||[]).map((a,i)=>({id:c.id+'-pin'+i,name:a[0],type:a[1],
 code:a[2],symbols:a[1]==='sequence'?a[2]:undefined,clue:a[3],hint:a[4],
 pad:a[5]&&a[1]==='sequence'?a[5]:undefined,labels:a[5]&&a[1]==='sliders'?a[5]:undefined,
 link:i,feeds:c.locks[i].name,
 reveal:'The pin drops. A beam of lamplight runs to '+c.locks[i].name+', and a fragment of its clue is etched under the tumbler: “'+c.locks[i].etch+'” The working is yours.'}));
 for(const pin of c.pins)if(pin.type==='sequence'&&!pin.pad)
  pin.pad=[...new Set([...pin.symbols,'☀','☾','★','⚙'])].slice(0,4)}

// Tumbler Archive: 180 deterministic micro-locks (60 keypad / 60 dial / 60 sequence)
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function archiveTrial(i){
  const r=rng(987654321+i*2654435761), type=['keypad','dial','sequence'][i%3], tier=1+Math.floor(i/60);
  if(type==='keypad'){const len=3+tier;let code='';for(let k=0;k<len;k++)code+=Math.floor(r()*10);
    return{id:i,type,tier,code,clue:'Archive plate '+ (i+1) +' is scratched: '+code.split('').join(' · ')}}
  if(type==='dial'){const code=[0,0,0].map(()=>Math.floor(r()*100));
    return{id:i,type,tier,code,clue:'Archive dial '+(i+1)+' is etched: '+code.join(' — ')}}
  const pad=['☀','☾','★','⚙','♥','♦'],len=3+tier,symbols=[];
  for(let k=0;k<len;k++)symbols.push(pad[Math.floor(r()*pad.length)]);
  return{id:i,type,tier,code:symbols,pad,clue:'Archive mural '+(i+1)+': '+symbols.join(' ')}}
const ARCHIVE_COUNT=180;
function checkLock(lock,attempt){
  if(!lock||attempt==null)return false;
  if(lock.type==='keypad')return String(attempt)===lock.code;
  if(lock.type==='item')return attempt===lock.item;
  if(Array.isArray(lock.code)&&Array.isArray(attempt))
    return lock.code.length===attempt.length&&lock.code.every((v,i)=>v===attempt[i]);
  if(lock.type==='sequence'&&Array.isArray(attempt))
    return lock.symbols.length===attempt.length&&lock.symbols.every((v,i)=>v===attempt[i]);
  return false}
function checkArchive(trial,attempt){
  if(trial.type==='keypad')return String(attempt)===trial.code;
  return Array.isArray(attempt)&&trial.code.length===attempt.length&&trial.code.every((v,i)=>v===attempt[i])}
function hotspotsFor(ch){ // 15 clickable zones per room, positions in 1280x720 design space
  return [
   {id:'clue',x:640,y:92,r:140,label:'The clue in plain sight',text:'“'+ch.clue+'” — '+ch.clueWhere+'.'},
   {id:'mech',x:640,y:360,r:190,label:ch.name.split('· ')[1],text:ch.sub},
   {id:'lock0',x:300,y:520,r:62,label:ch.locks[0].name,lock:0},
   {id:'lock1',x:560,y:625,r:62,label:ch.locks[1].name,lock:1},
   {id:'lock2',x:820,y:520,r:62,label:ch.locks[2].name,lock:2},
   {id:'item0',x:235,y:520,r:70,label:ch.items[0].name,item:0,text:'You found the '+ch.items[0].name+' '+ch.items[0].where+'.'},
   {id:'item1',x:1045,y:520,r:70,label:ch.items[1].name,item:1,text:'You found the '+ch.items[1].name+' '+ch.items[1].where+'. '+ch.lore},
   {id:'prop0',x:235,y:330,r:80,label:ch.props[0],text:'You examine '+ch.props[0]+'. '+ch.lore},
   {id:'prop1',x:1045,y:330,r:80,label:ch.props[1],text:'You examine '+ch.props[1]+'. Nothing moves — yet.'},
   {id:'lamp',x:640,y:70,r:55,label:'The hanging lamp',text:'The lamp sways. Your shadow is the only other prisoner.'},
   {id:'grate',x:640,y:645,r:80,label:'Floor grate',text:'Through the grate: more mechanism, all the way down.'},
   {id:'pin0',x:560,y:204,r:36,label:ch.pins[0].name,pin:0},
   {id:'pin1',x:640,y:204,r:36,label:ch.pins[1].name,pin:1},
   {id:'pin2',x:720,y:204,r:36,label:ch.pins[2].name,pin:2},
   {id:'door',x:640,y:360,r:95,label:'The way out',text:'Sealed by three locks. Open all three and the room itself will move.'}]}
function grade(seconds,hints){const score=seconds+hints*120;
  return score<600?'S':score<1200?'A':score<2100?'B':'C'}
function ending(seconds,hints,fragments){
  const g=grade(seconds,hints);
  if(g==='S'||g==='A')return{grade:g,title:'THE MASTER KEY ENDING',text:'You step out holding the key that was also the prison. Somewhere, a locksmith feels a disturbance and smiles.'};
  if(fragments>=8)return{grade:g,title:'THE DAWN ENDING',text:'Morning, ordinary and enormous. Behind you the great lock clicks shut, politely, like it was never a cage.'};
  return{grade:g,title:'STILL TICKING',text:'You are out. But at night, faintly, you can hear tumblers turning — and you know the way back in.'}}
const api={CHAPTERS,ACHIEVEMENTS,ARCHIVE_COUNT,archiveTrial,checkLock,checkArchive,hotspotsFor,grade,ending};
if(typeof module!=='undefined'&&module.exports)module.exports=api; else root.LOCK=api;
})(typeof window!=='undefined'?window:globalThis);
