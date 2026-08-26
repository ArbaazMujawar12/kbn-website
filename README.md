# के. बी. एन. माध्यमिक आश्रमशाळा — Marathi Website

React + Vite आधारित responsive Marathi institutional website.

## मुख्य विभाग

- मुख्यपृष्ठ
- आमच्याविषयी
- प्रशासन
  - अध्यक्ष — जावेद पटेल
  - प्राचार्य — इयत्ता ८ वी ते १२ वी — इस्माईल मुजावर
  - प्राचार्य — इयत्ता १ ली ते ७ वी — रईस शेख
- परिसर
  - वर्गखोल्या
  - संगणक कक्ष
  - मुलांचे वसतिगृह
  - मुलींचे वसतिगृह
  - भोजन व्यवस्था
  - क्रीडांगण
  - पिण्याचे पाणी
  - स्वच्छतागृह व स्नानगृह
  - सुरक्षा व्यवस्था
  - वृक्षारोपण
  - मुख्य गेट व संरक्षक भिंत
- कागदपत्रे — १८ मूळ PDFs
- परिसर दालन

## मूलभूत माहिती

- ठिकाण: नागणहळ्ळी, ता. अक्कलकोट, जि. सोलापूर, महाराष्ट्र
- शिक्षण: इयत्ता १ ली ते १२ वी
- माध्यम: मराठी
- स्थापना: १९८३
- ई-मेल: kbnhighschoolnagnalli@gmail.com
- फोन: ९४२२६४८२४७

## Local development

Node.js 18.14+ आवश्यक (Node 20+ recommended).

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Netlify

`netlify.toml` मध्ये Vite साठी build command आणि `dist` publish directory आधीच दिले आहेत. `public/_redirects` React Router SPA routes साठी fallback देते.

Netlify build settings:

- Build command: `npm run build`
- Publish directory: `dist`

Git-based deployment recommended. Push the project to GitHub, import the repository into Netlify, verify the settings above, and deploy.

## Important

- `index.html` थेट Chrome मध्ये उघडू नका.
- Development साठी `npm run dev` वापरा.
- Final deployment साठी `npm run build` नंतर Netlify वर `dist` publish होईल.
- मूळ PDFs बदललेले नाहीत.
