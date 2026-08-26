# Netlify वर वेबसाइट Deploy करण्याची सविस्तर पद्धत

ही वेबसाइट **React + Vite** वर आहे. Netlify साठी या project मध्ये आवश्यक `netlify.toml` आणि `public/_redirects` आधीच दिले आहेत.

Netlify च्या सध्याच्या Vite configuration नुसार Build command `npm run build` आणि Publish directory `dist` ठेवणे योग्य आहे. React SPA routes साठी `index.html` fallback आवश्यक आहे; या project मध्ये `_redirects` त्यासाठी आधीच आहे.

## पर्याय 1 — GitHub + Netlify (Recommended)

हा पर्याय भविष्यात website update करण्यासाठी सर्वात सोपा आहे.

### Step 1 — Node.js तपासा

VS Code Terminal मध्ये:

```bash
node -v
npm -v
```

Node.js 20+ recommended.

### Step 2 — Website locally चालवा

Project folder मध्ये:

```bash
npm install
npm run dev
```

Chrome मध्ये Vite ने दिलेला `http://localhost:5173/` URL उघडा.

### Step 3 — Production build तपासा

```bash
npm run build
```

यशस्वी झाल्यावर project मध्ये `dist` folder तयार होईल.

Preview साठी:

```bash
npm run preview
```

### Step 4 — Git install आहे का ते तपासा

```bash
git --version
```

नसेल तर Git install करा.

### Step 5 — GitHub वर repository तयार करा

1. GitHub मध्ये login करा.
2. **New repository** निवडा.
3. Repository नाव उदाहरणार्थ:

```text
kbn-marathi-website
```

4. Repository तयार करा.

### Step 6 — Project GitHub वर push करा

VS Code Terminal मध्ये project root मध्ये:

```bash
git init
git add .
git commit -m "Initial KBN Marathi website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

`YOUR_GITHUB_REPOSITORY_URL` ऐवजी तुमच्या repository ची URL वापरा.

### Step 7 — Netlify account

Netlify वर login करा.

**Add new project → Import an existing project** निवडा.

### Step 8 — GitHub connect करा

GitHub निवडा आणि Netlify ला repository access द्या.

`kbn-marathi-website` repository निवडा.

### Step 9 — Build settings तपासा

हे values ठेवा:

```text
Build command:
npm run build

Publish directory:
dist
```

Project मध्ये `netlify.toml` असल्यामुळे Netlify हे values detect करू शकते.

### Step 10 — Deploy

**Deploy site** क्लिक करा.

Netlify:

```text
GitHub
   ↓
Install dependencies
   ↓
npm run build
   ↓
dist
   ↓
Netlify CDN
   ↓
Live website
```

Build पूर्ण झाल्यावर Netlify तुम्हाला `.netlify.app` URL देईल.

### Step 11 — Future updates

नंतर website मध्ये बदल केल्यावर:

```bash
git add .
git commit -m "Update website"
git push
```

Netlify GitHub मधून नवीन commit घेऊन पुन्हा build/deploy करेल.

---

## पर्याय 2 — Netlify वर project folder Drag & Drop

GitHub वापरायचा नसेल तर हा सोपा पर्याय आहे.

### Step 1

Local project मध्ये:

```bash
npm install
npm run build
```

### Step 2

`dist` folder तयार होईल.

### Step 3

Netlify Dashboard मध्ये:

**Add new project → Deploy manually**

नंतर `dist` folder drag & drop करा.

Netlify च्या manual deployment पद्धतीने local output folder deploy करता येतो.

### महत्त्वाचे

प्रत्येक update नंतर:

```bash
npm run build
```

करून नवीन `dist` folder पुन्हा deploy करावा लागेल.

म्हणून दीर्घकाळासाठी **GitHub + Netlify** अधिक चांगले आहे.

---

## पर्याय 3 — Netlify CLI

जर terminal मधून deploy करायचे असेल:

```bash
npm install netlify-cli -g
```

नंतर project folder मध्ये:

```bash
netlify login
netlify init
```

आणि deployment साठी:

```bash
netlify deploy --prod
```

CLI setup मध्ये Build command `npm run build` आणि publish directory `dist` निवडा.

---

## React Router साठी महत्त्वाचे

या website मध्ये React Router वापरले आहे. उदाहरणार्थ:

```text
/
/about
/administration
/campus
/documents
/gallery
```

जर visitor थेट `/campus` किंवा `/documents` URL उघडला, तर Netlify ने `index.html` serve करणे आवश्यक आहे.

या project मध्ये:

```text
public/_redirects
```

मध्ये:

```text
/* /index.html 200
```

आधीच दिले आहे.

म्हणून manual redirect configuration वेगळी करण्याची गरज नाही.

---

## Custom Domain जोडणे

Website आधी Netlify च्या URL वर तपासा.

नंतर Netlify मध्ये:

**Project → Domain management → Add a domain**

उदा.:

```text
www.your-school-domain.in
```

त्यानंतर Netlify तुम्हाला DNS records दाखवेल.

तुमच्या domain registrar मध्ये ते DNS records configure करा.

Netlify HTTPS/SSL configuration देखील domain setup चा भाग म्हणून देते.

---

## Deployment नंतर तपासणी

Live website उघडल्यानंतर खालील प्रत्येक URL तपासा:

```text
/
/about
/administration
/campus
/documents
/gallery
```

विशेषतः browser मध्ये direct URL paste करून तपासा.

### Documents

प्रत्येक PDF:

- View
- Download

काम करते का ते तपासा.

### Gallery

- Filters
- Image opening
- Lightbox
- Mobile view

तपासा.

### Mobile

Chrome DevTools → Device Toolbar वापरून:

```text
320px
375px
390px
430px
768px
1024px
1280px
```

तपासा.

---

## Performance तपासणी

Deployment नंतर Chrome DevTools / Lighthouse वापरा.

विशेषतः:

- Performance
- Accessibility
- Best Practices
- SEO

तपासा.

Homepage वर सर्व 18 PDFs एकाच वेळी load होणार नाहीत. Images lazy-load केल्या आहेत आणि gallery साठी optimized images वापरल्या आहेत.

---

## Security / documents note

`public/documents` मधील PDFs public website assets आहेत. त्यामुळे ते website वर उपलब्ध असतील.

जर भविष्यात कोणतेही document **फक्त authorized users साठी** ठेवायचे असेल, तर ते `public` मध्ये ठेवू नये. त्यासाठी private object storage + authentication/signed URLs सारखी वेगळी architecture आवश्यक असेल.
