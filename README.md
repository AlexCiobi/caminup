# CăminUP

> 🏁 **Finalists, Start Your StartUP 2026** at Politehnica University of Bucharest (team code SYSUPE015CA). Built in a single day, from idea to a live product.

**Live: [caminup.vercel.app](https://caminup.vercel.app)**

![CăminUP](public/img/hero_h.jpg)

The challenge was the HIPOLITECH Foundation campaign *„Un loc în cămin poate schimba un destin!”*: raise support for the new Politehnica Bucharest student dorm from graduates and companies. In one day, our team of four built the campaign: the financial model, the strategy, the poster, the pitch, and this web app.

## What the app does

- **For graduates** (`/absolventi`): why a dorm place changes a student's path, and how to give back
- **For companies** (`/companii`): sponsorship packages and what a company gets in return
- **Simulator** (`/simulator`): the 6-month campaign financial model; change the assumptions and see the net funds raised, with input checks
- **The project and FAQ** (`/proiect`, `/intrebari`)
- 3D props (react-three-fiber), an animated journey made with Remotion, and a dorm film rendered on our own GPU

## Stack

Next.js 16, React, Tailwind CSS 4, react-three-fiber, Remotion, deployed on Vercel.

## Repository

```
src/app/          pages
src/components/   UI, 3D props, Remotion journey, simulator and sponsor tools
src/lib/data.ts   campaign numbers
livrabile/        what we handed in: prototype PDF with test cases, QR code, first single-file version
```

Run locally: `npm install && npm run dev`, then open http://localhost:3000.
