import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

// Minimal pure-Node PNG encoder for crisp brand icons (16, 32, 180, 192, 512) + favicon.ico + logo.png
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgba) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * 4 + 1);
    raw[rowStart] = 0; // filter type 0
    rgba.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function renderIconRGBA(size) {
  const buf = Buffer.alloc(size * size * 4);
  const s = size / 64;

  const navy = [11, 42, 74, 255];
  const teal = [14, 124, 134, 255];
  const amber = [242, 160, 7, 255];
  const white = [255, 255, 255, 255];

  const blend = (dst, src, alpha) => {
    const a = alpha * (src[3] / 255);
    const inv = 1 - a;
    return [
      Math.round(dst[0] * inv + src[0] * a),
      Math.round(dst[1] * inv + src[1] * a),
      Math.round(dst[2] * inv + src[2] * a),
      Math.min(255, Math.round(dst[3] + src[3] * a * (1 - dst[3] / 255))),
    ];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = (x + 0.5) / s;
      const py = (y + 0.5) / s;

      // Rounded rect background (rx=14)
      const rx = 14;
      const cx = Math.max(rx, Math.min(64 - rx, px));
      const cy = Math.max(rx, Math.min(64 - rx, py));
      const dRect = Math.hypot(px - cx, py - cy) - rx;
      if (dRect > 0.7) continue;

      let col = [...navy];
      if (dRect > -0.7) {
        col[3] = Math.round(255 * Math.max(0, Math.min(1, 0.7 - dRect)));
      }

      // Clock ring at (30, 32), r=18, stroke=4
      const dClock = Math.abs(Math.hypot(px - 30, py - 32) - 18) - 2;
      if (dClock < 0.7) {
        const a = Math.max(0, Math.min(1, 0.7 - dClock));
        col = blend(col, teal, a);
      }

      // Clock hands: (30,20)->(30,32) and (30,32)->(37,36)
      const dHand1 = distToSegment(px, py, 30, 20, 30, 32) - 1.75;
      const dHand2 = distToSegment(px, py, 30, 32, 37, 36) - 1.75;
      const dHand = Math.min(dHand1, dHand2);
      if (dHand < 0.7) {
        const a = Math.max(0, Math.min(1, 0.7 - dHand));
        col = blend(col, white, a);
      }

      // Amber badge at (46, 46), r=11
      const dBadge = Math.hypot(px - 46, py - 46) - 11;
      if (dBadge < 0.7) {
        const a = Math.max(0, Math.min(1, 0.7 - dBadge));
        col = blend(col, amber, a);
      }

      // Checkmark inside badge: (41.5,46)->(44.5,49)->(50.5,43)
      const dChk1 = distToSegment(px, py, 41.5, 46, 44.5, 49) - 1.4;
      const dChk2 = distToSegment(px, py, 44.5, 49, 50.5, 43) - 1.4;
      const dChk = Math.min(dChk1, dChk2);
      if (dChk < 0.7) {
        const a = Math.max(0, Math.min(1, 0.7 - dChk));
        col = blend(col, navy, a);
      }

      const idx = (y * size + x) * 4;
      buf[idx] = col[0];
      buf[idx + 1] = col[1];
      buf[idx + 2] = col[2];
      buf[idx + 3] = col[3];
    }
  }
  return buf;
}

function makeICO(png32) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // ICO
  header.writeUInt16LE(1, 4); // 1 image

  const entry = Buffer.alloc(16);
  entry[0] = 32;
  entry[1] = 32;
  entry[2] = 0;
  entry[3] = 0;
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png32.length, 8);
  entry.writeUInt32LE(22, 12);

  return Buffer.concat([header, entry, png32]);
}

const outDir = path.join(process.cwd(), 'public', 'icons');
fs.mkdirSync(outDir, { recursive: true });

const sizes = [16, 32, 180, 192, 512];
let png32Buf = null;
for (const size of sizes) {
  const png = encodePNG(size, size, renderIconRGBA(size));
  fs.writeFileSync(path.join(outDir, `icon-${size}.png`), png);
  if (size === 32) png32Buf = png;
  if (size === 180) {
    fs.writeFileSync(path.join(process.cwd(), 'public', 'apple-touch-icon.png'), png);
  }
  if (size === 512) {
    fs.writeFileSync(path.join(process.cwd(), 'public', 'logo.png'), png);
  }
}

fs.writeFileSync(path.join(process.cwd(), 'public', 'favicon.ico'), makeICO(png32Buf));
console.log('Generated site icons in public/icons/, apple-touch-icon.png, logo.png, and favicon.ico');
