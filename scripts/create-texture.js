const { createCanvas, loadImage } = require('canvas');
const fs = require('fs');
const path = require('path');

async function generateCardTexture() {
const width = 1024;
const height = 1448; // same as HTML canvas
const half = width / 2;

const canvas = createCanvas(width, height);
const ctx = canvas.getContext('2d');

try {
const profileImg = await loadImage(path.join(__dirname, '../public/assets/images/profile.jpg'));
const qrImg = await loadImage(path.join(__dirname, '../public/assets/images/qr.png'));
const frontBg = await loadImage(path.join(__dirname, '../public/assets/images/front background.jpg'));
const backBg = await loadImage(path.join(__dirname, '../public/assets/images/back background.jpg'));

text
// FRONT (LEFT HALF)
ctx.drawImage(frontBg, 0, 0, half, height);

ctx.fillStyle = '#ffffff';
ctx.textAlign = 'left';

// Name and role near top
ctx.font = 'bold 65px Arial';
ctx.fillText('Samarpit Jain', 60, 150);

ctx.font = '42px Arial';
ctx.fillText('Software Developer', 60, 220);

// Photo low so the lanyard hole is above the head
ctx.drawImage(profileImg, 40, 430, 430, 720);

// BACK (RIGHT HALF)
ctx.drawImage(backBg, half, 0, half, height);

ctx.fillStyle = '#000000';
ctx.textAlign = 'center';

ctx.font = 'bold 55px Arial';
ctx.fillText('Scan to Connect', half + half / 2, 340);

// Center QR on back
const qrSize = 420;
const qrX = half + (half - qrSize) / 2;
const qrY = 470;
ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

const buffer = canvas.toBuffer('image/png');
fs.writeFileSync(path.join(__dirname, '../public/card-texture.png'), buffer);
console.log('✅ Fixed card texture generated');
} catch (error) {
console.error('Error:', error);
}
}