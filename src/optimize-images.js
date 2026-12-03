import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ASSETS_DIR = path.join(__dirname, '..', 'public', 'fotos');
const BACKUP_DIR = path.join(ASSETS_DIR, 'originals');

const CONFIG = {
  quality: 82,
  effort: 6,
  maxWidth: 1920,
  maxHeight: 1080,
};

const images = [
  'besouro.jpg',
  'aranha.jpg',
  'mantis-macro.jpg',
  'pacoca.jpg',
  'lady-night.jpg',
  'mantis-campo.jpg',
  'lagarta.jpg',
  'campo.jpg',
  'escamas.jpg',
];

async function optimizeImages() {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });

  let originalTotal = 0;
  let optimizedTotal = 0;

  console.log('\n🌿 ECOIMAGE OPTIMIZER\n');

  for (const filename of images) {
    const inputPath = path.join(ASSETS_DIR, filename);
    const outputPath = path.join(
      ASSETS_DIR,
      filename.replace(/\.(jpg|jpeg)$/i, '.webp')
    );
    const backupPath = path.join(BACKUP_DIR, filename);

    if (!fs.existsSync(inputPath)) {
      console.log(`⚠️ Arquivo não encontrado: ${filename}`);
      continue;
    }

    try {
      const originalSize = fs.statSync(inputPath).size;

      if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(inputPath, backupPath);
      }

      await sharp(inputPath)
        .rotate()
        .resize({
          width: CONFIG.maxWidth,
          height: CONFIG.maxHeight,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({
          quality: CONFIG.quality,
          effort: CONFIG.effort,
        })
        .toFile(outputPath);

      const optimizedSize = fs.statSync(outputPath).size;
      const savings = (
        (1 - optimizedSize / originalSize) * 100
      ).toFixed(1);

      originalTotal += originalSize;
      optimizedTotal += optimizedSize;

      console.log(`✅ ${filename}`);
      console.log(`   Original: ${(originalSize / 1024).toFixed(1)} KB`);
      console.log(`   WebP: ${(optimizedSize / 1024).toFixed(1)} KB`);
      console.log(`   Economia: ${savings}%\n`);

    } catch (error) {
      console.error(`❌ Erro em ${filename}:`, error.message);
    }
  }

  const totalSavings = originalTotal
    ? ((1 - optimizedTotal / originalTotal) * 100).toFixed(1)
    : 0;

  console.log('🌱 RESULTADO FINAL');
  console.log(`Original: ${(originalTotal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Otimizado: ${(optimizedTotal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Economia: ${totalSavings}%`);
  console.log('\n💚 Menos bytes, menos CO₂!\n');
}

optimizeImages();