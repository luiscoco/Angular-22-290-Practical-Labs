import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
await mkdir('public/images', { recursive: true });
for (const key of ['course', 'lesson'])
  for (const width of [384, 768, 1536])
    await sharp('tools/assets/course-source.png')
      .resize(width, Math.round((width * 2) / 3), { fit: 'contain', background: '#ffffff' })
      .webp({ quality: 85 })
      .toFile(`public/images/${key}-${width}.webp`);
console.log('Prepared six real responsive WebP assets.');
