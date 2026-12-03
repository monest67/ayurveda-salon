# finish.ps1 — запускайте из корня проекта
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force -Path public/images | Out-Null

# 1) Раскладываем фото по каноническим путям
$photos = @{
  'ayurveda-atmosphere.webp'   = 'public/images/ayurveda-atmosphere.webp'
  'shirodhara-treatment.webp'  = 'public/images/shirodhara-treatment.webp'
  'herbal-massage-ritual.webp' = 'public/images/herbal-massage-ritual.webp'
}
foreach ($k in $photos.Keys) {
  if (-not (Test-Path $photos[$k])) {
    $f = Get-ChildItem -Path . -Recurse -File -Filter $k -ErrorAction SilentlyContinue |
      Where-Object { $_.FullName -notmatch 'node_modules' } | Select-Object -First 1
    if ($f) { Move-Item -Force $f.FullName $photos[$k] }
    else { Write-Host "НЕТ ФОТО: $k — скопируйте вложение в public/images/" -ForegroundColor Yellow }
  }
}

# 2) Гарантированно рабочие корневые файлы (перезаписываются эталонами)
$files = @{}

$files['package.json'] = @'
{
  "name": "ayurveda-art-of-balance",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview",
    "check:images": "node scripts/check-images.mjs"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "~5.6.2",
    "vite": "^5.4.11"
  }
}
'@

$files['tsconfig.json'] = @'
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
'@

$files['vite.config.ts'] = @'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5173 }
})
'@

$files['index.html'] = @'
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>AYURVEDA — The Art of Balance | Аюрведический массаж и SPA-ритуалы</title>
    <meta name="description" content="Аюрведический массаж и ритуалы: Абхьянга, Широдхара, массаж с травяными мешочками, массаж головы и плеч, Падабхьянга. Натуральные масла, спокойная атмосфера и простая запись на процедуру." />
    <meta name="theme-color" content="#243B2E" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="ru_RU" />
    <meta property="og:title" content="AYURVEDA — The Art of Balance" />
    <meta property="og:description" content="Искусство замедлиться. Аюрведические массажи и ритуалы с натуральными маслами." />
    <meta property="og:image" content="/images/ayurveda-atmosphere.webp" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preload" as="image" href="/images/ayurveda-atmosphere.webp" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <noscript>Для работы сайта включите JavaScript в настройках браузера.</noscript>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
'@

$files['public/favicon.svg'] = @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#243B2E"/>
  <path d="M46 18C32 18 20 28 18 46c18-2 28-14 28-28Z" fill="none" stroke="#B6A071" stroke-width="2.5"/>
  <path d="M20 44C28 36 36 28 44 20" fill="none" stroke="#B6A071" stroke-width="2"/>
</svg>
'@

foreach ($path in $files.Keys) {
  [System.IO.File]::WriteAllText((Join-Path (Get-Location) $path), $files[$path])
}

Write-Host "Готово. Дальше: npm install, затем npm run dev (порт 5173)." -ForegroundColor Green