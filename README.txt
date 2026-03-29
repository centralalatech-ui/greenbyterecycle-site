# GreenByteRecycle Website

## Run locally
1. Install Node.js
2. Open a terminal in this folder
3. Run:
   npm install
   npm run dev

## Deploy to Vercel
1. Go to Vercel
2. Create a new project
3. Import or drag this folder in
4. Deploy
5. In Vercel project settings, add the domain `greenbyterecycle.com`
6. In Namecheap Advanced DNS, add:
   - A Record: Host `@` -> `76.76.21.21`
   - CNAME: Host `www` -> `cname.vercel-dns.com`

## Contact form
The contact form is already connected to:
https://formspree.io/f/xeepapza
