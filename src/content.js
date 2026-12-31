export const projects = [
  {
    id:'map', number:'01', name:'MapMyTree', kind:'Mobile application', date:'2026',
    summary:'A mobile platform for an NGO to track planted trees and verify donations using GPS and QR codes.',
    detail:'Built a Flutter application that connects tree records to physical locations. QR identification, geolocation and offline synchronization support field workflows when connectivity is limited.',
    stack:['Flutter','Dart','Firebase','PostgreSQL'],
    link:'https://github.com/codewithharshit17/MapMyTree'
  },
  {
    id:'jarvis', number:'02', name:'J.A.R.V.I.S.', kind:'Personal AI operating system', date:'Ongoing',
    summary:'A multi-agent AI operating system bringing voice, vision, memory and language models together.',
    detail:'An ongoing personal AI operating system exploring multi-agent orchestration. The project combines a web interface with a FastAPI backend, voice and computer vision capabilities, and persistent memory.',
    stack:['Next.js','FastAPI','GPT-4o','Mistral','Redis','PostgreSQL','Pinecone'],
    link:'https://github.com/codewithharshit17/J.A.R.V.I.S'
  },
  {
    id:'store', number:'03', name:'PMS', kind:'E-commerce platform', date:'2026',
    summary:'A full-stack stationery storefront with product management, orders, inventory and sales insights.',
    detail:'Built and deployed a stationery store with a customer storefront and an administrative dashboard. The application handles product and inventory management, payments, cash on delivery and transactional emails.',
    stack:['Next.js','TypeScript','Prisma','Supabase','Razorpay','Resend','Vercel']
  }
];

export const experience = [
  {date:'Jul 2026', title:'Workshop Speaker', org:'CSI VESIT · Design in Motion', text:'Led a two-day 3D web development masterclass with 125+ live participants and 170+ registrations. Taught Framer Motion, GSAP ScrollTrigger and interactive canvas animation.'},
  {date:'2026', title:'Open Source Contributor', org:'GirlScript Summer of Code', text:'Contributed to open-source projects through issue resolution, code reviews and pull requests.'},
  {date:'May – Jun 2025', title:'Frontend Developer Intern', org:'EnergiXpert Pvt. Ltd. · Mumbai', text:'Developed responsive interfaces with HTML, CSS and JavaScript. Integrated REST APIs and collaborated with backend teams on dynamic data rendering.'}
];

export const achievements = [
  'National-level hackathon finalist · Velora 2.0, MIT Alandi, Pune',
  'Smart India Hackathon 2025 · Internal round qualifier',
  'Google Solution Challenge · Participant',
  'Bharatiya Antariksha Hackathon (ISRO) · Participant',
  'Techfest IIT Bombay · Campus Ambassador'
];

export const skillGroups = [
  {name:'AI & ML', items:['NLP','TF-IDF','Text classification','Supervised learning','GPT-4o','Mistral 7B','Gemma','OpenCV','MediaPipe']},
  {name:'Data', items:['Python','SQL','Pandas','NumPy','Matplotlib','Scikit-learn','PostgreSQL','Supabase']},
  {name:'Development', items:['Java','Dart','JavaScript','TypeScript','HTML & CSS','React','Next.js','Flutter','FastAPI','REST APIs']},
  {name:'Tools & motion', items:['Git','GitHub','Firebase','GSAP','Framer Motion','Claude Code','Google AI Studio']}
];
