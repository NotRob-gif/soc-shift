import { person } from './people.js';

export const names = {
  lab: 'Cyber Lab',
  court: 'Courtyard',
  library: 'Library',
  help: 'IT Help Desk',
};
const exit = ['exit', 'Courtyard', 400, 420];
const maps = {
  lab: {
    limits: [161, 198, 639, 433],
    objects: [
      exit,
      ['prof', 'Prof. Vega', 335, 248, 1],
      ['mail', 'Mail console', 622, 284, null, 689, 253],
      ['archive', 'Study PC', 169, 279, null, 111, 250],
      ['soc', 'SOC console', 428, 204, null, 426, 122],
      ['pat', 'Pat', 217, 353, 6],
    ],
  },
  court: {
    limits: [66, 252, 734, 444],
    objects: [
      ['library', 'Library', 145, 254, null, 145, 191],
      ['help', 'IT Help Desk', 400, 254, null, 400, 191],
      ['lab', 'Cyber Lab', 656, 254, null, 656, 191],
      ['maya', 'Maya', 514, 340, 2],
      ['jo', 'Jo', 271, 315, 5],
      ['ben', 'Ben', 214, 274, 6],
      ['park', 'Dr. Park', 305, 407, 1],
    ],
  },
  library: {
    limits: [280, 190, 514, 436],
    objects: [
      exit,
      ['leon', 'Leon', 477, 303, 3],
      ['logs', 'Library PC', 282, 255, null, 159, 222],
      ['librarian', 'Ms. Lin', 378, 200, 5],
    ],
  },
  help: {
    limits: [202, 246, 650, 432],
    objects: [
      exit,
      ['it', 'Sam • IT', 375, 256, 4],
      ['kiosk', 'Security kiosk', 647, 290, null, 714, 245],
      ['dev', 'Dev', 242, 343, 3],
    ],
  },
};
// Routes are sampled on a 5-unit lattice. The same collision predicate
// is used for keyboard input and for every step of a planned route.
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function open(room, x, y) {
  const {
    limits: [l, t, r, b],
    objects,
  } = maps[room];
  if (x < l || x > r || y < t || y > b) return false;
  if (room === 'court') {
    if (y > 291 && (x < 229 || x > 571)) return false;
    if (((x - 400) / 90) ** 2 + ((y - 340) / 68) ** 2 < 1) return false;
  } else if (y > 408 && (x < 362 || x > 438)) return false;
  return !objects.some(
    ([, , ox, oy, who]) => who && Math.hypot(x - ox, (y - oy) * 1.5) < 28,
  );
}
function route(room, from, to) {
  const node = { x: Math.round(from.x / 5) * 5, y: Math.round(from.y / 5) * 5 };
  const queue = [node],
    seen = new Set();
  let best = node;
  for (let n = 0; n < queue.length; n++) {
    const now = queue[n];
    if (distance(now, to) < distance(best, to)) best = now;
    if (distance(best, to) < 4) break;
    for (const [u, v] of [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ]) {
      const x = now.x + u * 5,
        y = now.y + v * 5,
        key = x * 1000 + y;
      if (!seen.has(key) && open(room, x, y)) {
        seen.add(key);
        queue.push({ x, y, prev: now });
      }
    }
  }
  const result = [];
  for (let p = best; p.prev; p = p.prev) result.push(p);
  return result;
}
export function campus({ active, interact, nearby, goal, ready }) {
  let scene,
    state,
    hero,
    pet,
    targets = [],
    path = [],
    destination,
    trail = [],
    face = 0,
    flip = false,
    lastNear,
    keys = {};
  const container = document.getElementById('world');
  function preload() {
    for (const room in maps) this.load.image(room, 'assets/' + room + '.png');
    this.load.image('pets', 'assets/partners.png');
  }
  function create() {
    scene = this;
    this.textures.get('pets').add('wolf', 0, 0, 0, 739, 724);
    this.textures.get('pets').add('fox', 0, 755, 0, 670, 724);
    this.textures.get('pets').add('bird', 0, 1450, 0, 722, 724);
    this.input.on('pointerdown', (pointer) => {
      if (!active()) return;
      const point = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const obj = targets.find(
        (o) =>
          Math.hypot(point.x - o.mx, point.y - o.my + (o.who ? 26 : 0)) < 33,
      );
      go(obj || point);
    });
    ready();
  }
  function actor(x, y, texture, frame) {
    const shadow = scene.add.ellipse(x, y, 40, 11, 0x271733, 0.38);
    const img = scene.add.image(x, y, texture, frame).setOrigin(0.5, 1);
    img.shadow = shadow;
    return img;
  }
  function show(data) {
    state = data;
    stop();
    face = 0;
    flip = false;
    trail = [];
    scene.children.removeAll(true);
    scene.add.image(0, 0, data.room).setOrigin(0).setDisplaySize(800, 450);
    targets = maps[data.room].objects.map(
      ([id, label, x, y, who, mx = x, my = y]) => {
        const o = {
          id,
          label,
          x,
          y,
          who,
          mx,
          my,
          el: document.createElement('button'),
        };
        if (who) o.actor = actor(x, y, person(scene, who)).setScale(1.74);
        o.el.className = 'marker';
        o.el.textContent = label;
        o.el.onclick = () => go(o);
        document.getElementById('markers').append(o.el);
        return o;
      },
    );
    hero = actor(data.x, data.y, person(scene, 0)).setScale(1.85);
    if (data.pet != null) {
      pet = actor(
        data.x - 37,
        data.y,
        'pets',
        ['wolf', 'fox', 'bird'][data.pet],
      ).setDisplaySize(52, 49);
      pet.py = data.y;
    } else pet = null;
    scene.cameras.main.fadeIn(320, 15, 20, 45);
    refresh();
  }
  function refresh() {
    lastNear = undefined;
    targets.forEach((o) => o.el.classList.toggle('objective', goal() === o.id));
  }
  function go(obj) {
    if (!active()) return;
    path = route(state.room, hero, obj);
    destination = obj.id ? obj : null;
  }
  function stop() {
    keys = {};
    path = [];
    destination = null;
  }
  function near() {
    return targets
      .filter((o) => distance(hero, o) < 57)
      .sort((a, b) => distance(hero, a) - distance(hero, b))[0];
  }
  function perform(o) {
    stop();
    interact(o.id);
  }
  function update(time, dt) {
    if (!hero || container.hidden) return;
    const before = { x: hero.x, y: hero.y };
    let dx = +!!keys.right - !!keys.left,
      dy = +!!keys.down - !!keys.up;
    let speed = Math.min(dt, 40) * 0.152;
    if (dx || dy) {
      path = [];
      destination = null;
      speed /= Math.hypot(dx, dy);
      if (open(state.room, hero.x + dx * speed, hero.y)) hero.x += dx * speed;
      if (open(state.room, hero.x, hero.y + dy * speed)) hero.y += dy * speed;
    } else {
      while (path.length && speed > 0) {
        const point = path.at(-1),
          d = distance(hero, point);
        if (d <= speed) {
          hero.setPosition(point.x, point.y);
          path.pop();
          speed -= d;
        } else {
          hero.x += ((point.x - hero.x) * speed) / d;
          hero.y += ((point.y - hero.y) * speed) / d;
          break;
        }
      }
      if (destination && (!path.length || distance(hero, destination) < 40)) {
        const obj = destination;
        destination = null;
        if (distance(hero, obj) < 57) return perform(obj);
      }
    }
    const moving = distance(before, hero) > 0.01;
    if (moving) {
      state.x = hero.x;
      state.y = hero.y;
      dx = hero.x - before.x;
      dy = hero.y - before.y;
      face = Math.abs(dx) > Math.abs(dy) ? 2 : dy < 0 ? 1 : 0;
      flip = face === 2 && dx < 0;
      if (!trail.length || distance(before, trail.at(-1)) > 3)
        trail.push(before);
      while (trail.length > 1 && distance(hero, trail[1]) > 43) trail.shift();
      if (trail.length > 30) trail.shift();
    }
    const stride = moving
      ? [1, 0, 2, 0][Math.floor(time / 102) % 4]
      : time % 3600 < 130
        ? 3
        : 0;
    hero
      .setTexture(person(this, 0, face, stride))
      .setFlipX(flip)
      .setDepth(hero.y);
    hero.shadow.setPosition(hero.x, hero.y);
    if (pet) {
      if (trail.length && distance(hero, pet) > 40) {
        const p = trail[0];
        pet.x += (p.x - pet.x) * Math.min(0.25, dt / 90);
        pet.py += (p.y - pet.py) * Math.min(0.25, dt / 90);
      }
      pet.y =
        pet.py +
        (state.pet === 2 ? -18 : 0) +
        Math.sin(time / (moving ? 70 : 260)) * (state.pet === 2 ? 5 : 2);
      pet.setFlipX(hero.x < pet.x).setDepth(pet.py - 0.5);
      pet.shadow.setPosition(pet.x, pet.py);
    }
    const cam = this.cameras.main,
      w = cam.width,
      h = cam.height;
    const zoom = Math.max(w / 800, h / 450);
    const cx = Phaser.Math.Clamp(hero.x, w / zoom / 2, 800 - w / zoom / 2);
    const cy = Phaser.Math.Clamp(hero.y - 65, h / zoom / 2, 450 - h / zoom / 2);
    cam.setZoom(zoom).centerOn(cx, cy);
    for (const o of targets) {
      if (o.actor) {
        o.actor.setTexture(
          person(this, o.who, 0, (time + o.x * 13) % 4100 < 120 ? 3 : 0),
        );
        o.actor.y = o.y + Math.round(Math.sin(time / 460 + o.x));
        o.actor.setDepth(o.y);
      }
      const left = (o.mx - cx) * zoom + w / 2,
        top = (o.my - cy - (o.who ? 72 : 11)) * zoom + h / 2;
      o.el.style.left = Math.round(left) + 'px';
      o.el.style.top = Math.round(top) + 'px';
    }
    const current = near() || null;
    if (active() && current !== lastNear) {
      nearby(current);
      lastNear = current;
    }
  }
  window.addEventListener('blur', stop);
  const engine = new Phaser.Game({
    parent: container,
    type: Phaser.CANVAS,
    pixelArt: true,
    banner: false,
    audio: { noAudio: true },
    scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
    fps: { target: 60 },
    backgroundColor: '#141f40',
    scene: { preload, create, update },
  });
  return {
    show,
    refresh,
    stop,
    engine,
    key: (k, v) => (keys[k] = v),
    use: () => near() && perform(near()),
    guide: () => go(targets.find((o) => o.id === goal())),
  };
}
