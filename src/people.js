// 28 x 38 pixel character layers. Independent strides, blinks and facing.
const styles = [
  // hair, highlights, skin, shadow, jacket, edge, trim
  ['#201c38', '#543346', '#ffbd80', '#ce6351', '#243663', '#416197', '#ff8729'],
  ['#7b7892', '#fff5dd', '#d68c62', '#924137', '#fff4e3', '#9ec1d7', '#2399a2'],
  ['#58213e', '#c34842', '#ffbd80', '#cc6154', '#329b8e', '#75edbb', '#ffd43a'],
  ['#24192c', '#753d39', '#a45e46', '#672f39', '#e55b31', '#ff963b', '#fff5c4'],
  ['#31223a', '#905464', '#edaa71', '#c66b5b', '#37569e', '#509dd9', '#fff7e5'],
  ['#81302a', '#eea134', '#ffcb99', '#d16d59', '#8a48a3', '#e28ccc', '#fff7dd'],
  ['#1d2036', '#4b3d4c', '#b56c48', '#72323a', '#207299', '#4ce1eb', '#ffb624'],
];
export function person(scene, index, face = 0, frame = 0) {
  const name = 'person-' + [index, face, frame].join('-');
  if (scene.textures.exists(name)) return name;
  const tex = scene.textures.createCanvas(name, 28, 38),
    ctx = tex.context;
  const [hair, light, skin, shade, shirt, edge, trim] = styles[index];
  const ink = '#16132e',
    up = face === 1,
    side = face === 2;
  const lift = frame === 1 || frame === 2 ? 1 : 0;
  function r(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function block(x, y, w, h, color) {
    r(x + 1, y, w - 2, h, ink);
    r(x, y + 1, w, h - 2, ink);
    r(x + 1, y + 1, w - 2, h - 2, color);
  }
  for (let j = 0; j < 2; j++) {
    let x = 7 + j * 7 + (side ? (j ? 1 : -1) * (lift ? 1 : -2) : 0),
      y = frame === j + 1 ? 27 : 29;
    block(x, y, 7, 9, '#354069');
    r(x + 1, y + 4, 5, 3, ink);
    r(x + 1, y + 6, 5, 1, '#faf2cf');
  }
  ctx.translate(0, -lift);
  if (index === 2 || index === 5) block(3, 10, 22, 17, hair);
  block(6, 19, 16, index === 1 ? 14 : 12, shirt);
  r(8, 28, 12, 2, index === 1 ? edge : ink);
  r(13, 23, 2, 6, trim);
  for (let x of [4, 19]) {
    block(x, 21, 5, 9, shirt);
    r(x + 1, 23, 3, 2, edge);
    r(x + 1, 27, 3, 2, skin);
  }
  if (index === 0 || index === 3) block(5, 18, 18, 6, trim);
  if ((up || side) && index !== 1) {
    const a = side ? 2 : 7;
    block(a, 20, side ? 7 : 14, 11, '#98462e');
    r(a + 1, 22, side ? 5 : 12, 3, '#ec9743');
    block(a + (side ? 1 : 4), 23, 5, 6, '#27deff');
  }
  block(3, 5, 22, 14, hair);
  block(5, 3, 18, 18, up ? hair : shade);
  block(8, 1, 12, 6, hair);
  r(6, 5, 16, 10, hair);
  if (!up) {
    let x = side ? 12 : 6;
    r(x, 10, side ? 11 : 16, 8, skin);
    r(x + 2, 18, side ? 7 : 12, 2, skin);
    r(x, 10, side ? 11 : 16, 2, shade);
    block(side ? 9 : 3, 13, 4, 5, skin);
    if (!side) block(21, 13, 4, 5, skin);
    for (let e of side ? [19] : [8, 17]) {
      if (index === 1 || index === 4) {
        block(e - 2, 12, 7, 5, '#b9eeff');
        r(12, 13, 4, 1, ink);
      }
      r(e, frame === 3 ? 15 : 13, 3, frame === 3 ? 1 : 4, ink);
      if (frame !== 3) r(e, 13, 1, 1, 'white');
      r(e - 1, 17, 3, 1, shade);
    }
    r(side ? 21 : 13, 18, 2, 1, shade);
    r(5, 6, 18, 4, hair);
    r(5, 9, 3, 5, hair);
    r(8, 9, 3, 2, hair);
    r(11, 8, 4, 4, hair);
    r(15, 8, 2, 3, hair);
    if (!side) r(20, 8, 3, 6, hair);
  }
  if (index === 0 || index === 3) {
    r(4, 3, 7, 3, ink);
    r(6, 4, 6, 3, hair);
    r(14, 0, 3, 3, ink);
    r(20, 2, 3, 4, ink);
    r(18, 4, 4, 3, hair);
    r(2, 8, 3, 2, ink);
  } else if (index === 2) {
    block(1, 3, 7, 8, hair);
    r(4, 4, 4, 2, trim);
  }
  r(8, 4, 6, 2, light);
  r(6, 6, 4, 2, light);
  r(15, 5, 4, 1, light);
  if (index === 1) r(6, 7, 16, 3, light);
  if (index === 6) {
    block(4, 2, 19, 7, shirt);
    block(5, 7, 21, 4, edge);
    r(13, 4, 3, 3, trim);
  }
  tex.refresh();
  return name;
}
