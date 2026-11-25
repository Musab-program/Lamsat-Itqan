const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const servicesMap = [
  {
    slug: 'shobok-fences',
    sourceDir: 'public/images/شبوك وسياجات',
    targetDir: 'public/images/services/shobok-fences',
    mainCandidate: 'Main.jpeg'
  },
  {
    slug: 'hangars-warehouses',
    sourceDir: 'public/images/هناجر',
    targetDir: 'public/images/services/hangars-warehouses',
    mainCandidate: 'Main2.jpg'
  },
  {
    slug: 'shades-canopies',
    sourceDir: 'public/images/مظلات وستائر',
    targetDir: 'public/images/services/shades-canopies',
    mainCandidate: 'Main.jpeg'
  },
  {
    slug: 'landscaping-afforestation',
    sourceDir: 'public/images/تشجير',
    targetDir: 'public/images/services/landscaping-afforestation',
    mainCandidate: 'Main1.jpg'
  },
  {
    slug: 'riprap-stone',
    sourceDir: 'public/images/حجر ربراب',
    targetDir: 'public/images/services/riprap-stone',
    mainCandidate: 'Main.jpg'
  }
];

async function optimizeServiceImages() {
  const root = path.resolve(__dirname);
  const report = [];

  for (const s of servicesMap) {
    const srcPath = path.join(root, s.sourceDir);
    const targetPath = path.join(root, s.targetDir);

    if (!fs.existsSync(srcPath)) {
      console.warn(`Source directory not found: ${srcPath}`);
      continue;
    }

    if (!fs.existsSync(targetPath)) {
      fs.mkdirSync(targetPath, { recursive: true });
    }

    const allFiles = fs.readdirSync(srcPath).filter(f => {
      const ext = path.extname(f).toLowerCase();
      return ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
    });

    // Identify main file
    let mainFile = allFiles.find(f => f.toLowerCase().startsWith('main'));
    if (!mainFile) {
      mainFile = allFiles[0];
    }

    const galleryFiles = allFiles.filter(f => f !== mainFile);

    console.log(`\nProcessing service: ${s.slug}`);
    console.log(`Main image: ${mainFile}`);
    console.log(`Gallery images count: ${galleryFiles.length}`);

    // 1. Process Main Image to main.webp
    const mainSrc = path.join(srcPath, mainFile);
    const mainTarget = path.join(targetPath, 'main.webp');
    const mainOrigStat = fs.statSync(mainSrc);

    await sharp(mainSrc)
      .resize({ width: 1200, height: 800, fit: 'cover', withoutEnlargement: true })
      .webp({ quality: 84 })
      .toFile(mainTarget);

    const mainNewStat = fs.statSync(mainTarget);
    report.push({
      service: s.slug,
      type: 'main',
      originalName: mainFile,
      newName: 'main.webp',
      originalSizeKB: (mainOrigStat.size / 1024).toFixed(1),
      newSizeKB: (mainNewStat.size / 1024).toFixed(1)
    });

    // Also keep an optimized JPEG fallback of main
    const mainJpgTarget = path.join(targetPath, 'Main.jpeg');
    await sharp(mainSrc)
      .resize({ width: 1200, height: 800, fit: 'cover', withoutEnlargement: true })
      .jpeg({ quality: 84, progressive: true })
      .toFile(mainJpgTarget);

    // 2. Process Gallery Images to gallery-XX.webp
    let idx = 1;
    for (const gFile of galleryFiles) {
      const num = String(idx).padStart(2, '0');
      const gSrc = path.join(srcPath, gFile);
      const gTargetWebp = path.join(targetPath, `gallery-${num}.webp`);
      const gOrigStat = fs.statSync(gSrc);

      await sharp(gSrc)
        .resize({ width: 1080, height: 720, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(gTargetWebp);

      const gNewStat = fs.statSync(gTargetWebp);
      report.push({
        service: s.slug,
        type: `gallery-${num}`,
        originalName: gFile,
        newName: `gallery-${num}.webp`,
        originalSizeKB: (gOrigStat.size / 1024).toFixed(1),
        newSizeKB: (gNewStat.size / 1024).toFixed(1)
      });
      idx++;
    }
  }

  console.log('\n--- Image Optimization Report Summary ---');
  let totalOrig = 0;
  let totalNew = 0;
  for (const r of report) {
    totalOrig += parseFloat(r.originalSizeKB);
    totalNew += parseFloat(r.newSizeKB);
  }
  console.log(`Total images processed: ${report.length}`);
  console.log(`Total original size: ${(totalOrig / 1024).toFixed(2)} MB`);
  console.log(`Total optimized size: ${(totalNew / 1024).toFixed(2)} MB`);
  console.log(`Savings: ${(((totalOrig - totalNew) / totalOrig) * 100).toFixed(1)}%`);

  fs.writeFileSync(path.join(root, 'optimization-report.json'), JSON.stringify(report, null, 2));
}

optimizeServiceImages().catch(err => {
  console.error('Error optimizing images:', err);
  process.exit(1);
});
