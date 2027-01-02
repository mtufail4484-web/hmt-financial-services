"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";

export default function HMTFinancialServices() {

  const [clients, setClients] = useState(0);
  const [projects, setProjects] = useState(0);
  const [reports, setReports] = useState(0);
  const [selectedService, setSelectedService] = useState("");
  const [language, setLanguage] = useState("English");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    country: "",
    service: "",
    requirements: "",
  });
  const [showPopup, setShowPopup] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {

    let c = 0;
    let p = 0;
    let r = 0;

    const interval = setInterval(() => {

      if (c < 100) {
        c++;
        setClients(c);
      }

      if (p < 250) {
        p += 2;
        setProjects(p);
      }

      if (r < 500) {
        r += 5;
        setReports(r);
      }

    }, 20);

    return () => clearInterval(interval);

  }, []);

  useEffect(() => {
    if (selectedService && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      setFormData(prev => ({...prev, service: selectedService}));
    }
  }, [selectedService]);

  function handleBookService(serviceTitle) {
    setSelectedService(serviceTitle);
  }

  function handleFormChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    
    // Validate all required fields
    if (!formData.name || !formData.email || !formData.phone || !formData.business || !formData.country || !formData.service || !formData.requirements) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {

  setShowPopup(true);



} else {
        alert('Error sending email: ' + (result.error || 'Unknown error'));
        console.error('API error:', result);
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit form. Please try again.');
    }
  }

  function closePopup() {
  setShowPopup(false);

  setFormData({
    name: "",
    email: "",
    phone: "",
    business: "",
    country: "",
    service: "",
    requirements: "",
  });

  setSelectedService("");
}

  const services = [
    {
      title: "Bookkeeping Services",
      desc: "Professional bookkeeping and daily transaction recording for accurate financial records, general ledgers, and business tax compliance.",
      image: "/bookkeeping.webp",
      badge: "💼 Financial Service",
      cta: "📝 Book Bookkeeping Service",
    },
    {
      title: "Financial Reporting",
      desc: "Comprehensive balance sheets, P&L income statements, cash flow statements, and executive financial reports for key decision makers.",
      image: "/financial Report.webp",
      badge: "📈 Reporting & Audits",
      cta: "📄 Request Financial Report",
    },
    {
      title: "Excel Automation Systems",
      desc: "Custom automated Excel dashboards, financial macros, inventory management, automated billing, and custom reporting templates.",
      image: "/Excel Automation.webp",
      badge: "⚡ Business Automation",
      cta: "📊 Request Excel System",
    },
    {
      title: "Bank Reconciliation",
      desc: "Accurate bank statement reconciliation to match accounting ledgers, identify discrepancies, and ensure cash flow integrity.",
      image: "/Bank Reconciliation.webp",
      badge: "🔍 Audit & Integrity",
      cta: "🏦 Reconcile Accounts",
    },
    {
      title: "Receivable & Payable Management",
      desc: "Efficient tracking and management of customer receivables and vendor payables to optimize working capital and cash flow.",
      image: "/Recceivable and payable.webp",
      badge: "💵 Cash Flow Management",
      cta: "💰 Manage Receivables",
    },
    {
      title: "Payroll Management",
      desc: "Reliable staff salary calculations, tax deductions, overtime handling, direct disbursements, and monthly payslip generation.",
      image: "/Pay Roll Management.webp",
      badge: "👥 HR & Payroll",
      cta: "📜 Setup Payroll System",
    },
    {
      title: "ERP Management & Systems",
      desc: "End-to-end ERP accounting system setup, module configuration, inventory synchronization, and enterprise workflow support.",
      image: "/ERP Management.webp",
      badge: "🏢 Enterprise Systems",
      cta: "⚙️ Setup ERP System",
    },
    {
      title: "Financial Data Entry",
      desc: "Fast, accurate, and secure financial data entry, invoice processing, receipt scanning, and database digitizing.",
      image: "/Data Entry.webp",
      badge: "⌨️ Data Processing",
      cta: "📥 Order Data Entry",
    },
    {
      title: "Digital Business Solutions",
      desc: "Professional website design, mobile apps, e-commerce solutions, UI/UX, SEO optimization, and complete online branding.",
      image: "/Digital Solution.webp",
      badge: "🌐 Web & Tech Solutions",
      cta: "💻 Request Web Solution",
    },
  ];

  const businessTypes = [
    "Retail",
    "Manufacturing",
    "Services",
    "E-commerce",
    "Consultancy",
    "Finance",
    "Technology",
    "Healthcare",
    "Hospitality",
    "Education",
    "Construction",
    "Other",
  ];

  const countries = [
    "Afghanistan",
    "Albania",
    "Algeria",
    "Andorra",
    "Angola",
    "Argentina",
    "Armenia",
    "Australia",
    "Austria",
    "Azerbaijan",
    "Bahamas",
    "Bahrain",
    "Bangladesh",
    "Barbados",
    "Belarus",
    "Belgium",
    "Belize",
    "Benin",
    "Bhutan",
    "Bolivia",
    "Bosnia and Herzegovina",
    "Botswana",
    "Brazil",
    "Brunei",
    "Bulgaria",
    "Burkina Faso",
    "Burundi",
    "Cambodia",
    "Cameroon",
    "Canada",
    "Cape Verde",
    "Central African Republic",
    "Chad",
    "Chile",
    "China",
    "Colombia",
    "Comoros",
    "Congo (Brazzaville)",
    "Congo (Kinshasa)",
    "Costa Rica",
    "Croatia",
    "Cuba",
    "Cyprus",
    "Czech Republic",
    "Denmark",
    "Djibouti",
    "Dominica",
    "Dominican Republic",
    "Ecuador",
    "Egypt",
    "El Salvador",
    "Equatorial Guinea",
    "Eritrea",
    "Estonia",
    "Eswatini",
    "Ethiopia",
    "Fiji",
    "Finland",
    "France",
    "Gabon",
    "Gambia",
    "Georgia",
    "Germany",
    "Ghana",
    "Greece",
    "Grenada",
    "Guatemala",
    "Guinea",
    "Guinea-Bissau",
    "Guyana",
    "Haiti",
    "Honduras",
    "Hungary",
    "Iceland",
    "India",
    "Indonesia",
    "Iran",
    "Iraq",
    "Ireland",
    "Israel",
    "Italy",
    "Jamaica",
    "Japan",
    "Jordan",
    "Kazakhstan",
    "Kenya",
    "Kiribati",
    "Kuwait",
    "Kyrgyzstan",
    "Laos",
    "Latvia",
    "Lebanon",
    "Lesotho",
    "Liberia",
    "Libya",
    "Liechtenstein",
    "Lithuania",
    "Luxembourg",
    "Madagascar",
    "Malawi",
    "Malaysia",
    "Maldives",
    "Mali",
    "Malta",
    "Marshall Islands",
    "Mauritania",
    "Mauritius",
    "Mexico",
    "Micronesia",
    "Moldova",
    "Monaco",
    "Mongolia",
    "Montenegro",
    "Morocco",
    "Mozambique",
    "Myanmar",
    "Namibia",
    "Nauru",
    "Nepal",
    "Netherlands",
    "New Zealand",
    "Nicaragua",
    "Niger",
    "Nigeria",
    "North Korea",
    "North Macedonia",
    "Norway",
    "Oman",
    "Pakistan",
    "Palau",
    "Panama",
    "Papua New Guinea",
    "Paraguay",
    "Peru",
    "Philippines",
    "Poland",
    "Portugal",
    "Qatar",
    "Romania",
    "Russia",
    "Rwanda",
    "Saint Kitts and Nevis",
    "Saint Lucia",
    "Saint Vincent and the Grenadines",
    "Samoa",
    "San Marino",
    "Sao Tome and Principe",
    "Saudi Arabia",
    "Senegal",
    "Serbia",
    "Seychelles",
    "Sierra Leone",
    "Singapore",
    "Slovakia",
    "Slovenia",
    "Solomon Islands",
    "Somalia",
    "South Africa",
    "South Korea",
    "South Sudan",
    "Spain",
    "Sri Lanka",
    "Sudan",
    "Suriname",
    "Sweden",
    "Switzerland",
    "Syria",
    "Taiwan",
    "Tajikistan",
    "Tanzania",
    "Thailand",
    "Timor-Leste",
    "Togo",
    "Tonga",
    "Trinidad and Tobago",
    "Tunisia",
    "Turkey",
    "Turkmenistan",
    "Tuvalu",
    "Uganda",
    "Ukraine",
    "United Arab Emirates",
    "United Kingdom",
    "United States",
    "Uruguay",
    "Uzbekistan",
    "Vanuatu",
    "Vatican City",
    "Venezuela",
    "Vietnam",
    "Yemen",
    "Zambia",
    "Zimbabwe",
  ];

  const languages = [
    "English",
    "Spanish",
    "French",
    "Urdu",
    "Arabic",
  ];

  const translations = {
    English: {
      home: "Home",
      services: "Services",
      about: "About",
      consultancy: "Consultancy",
      contact: "Contact",
      bookConsultancy: "Book Consultancy",
      ourServices: "Our Services",
      servicesDescription: "Professional financial solutions for your business.",
      aboutLabel: "About HMT",
      aboutHeading: "Trusted Financial Experts",
      aboutText1: "HMT Financial Services provides bookkeeping, ERP management, payroll handling, reporting and consultancy solutions.",
      aboutText2: "We help businesses stay organized, compliant and growth focused through modern financial systems.",
      consultancyRequest: "Consultancy Request",
      consultancyHeading: "Book Consultancy",
      consultancyCopy: "Share your requirements and our financial experts will reach out with a customised plan that fits your business.",
      formHeading: "Let’s shape your financial future.",
      formCopy: "Complete the form and we’ll get back to you with a practical, secure financial solution designed for your needs.",
      selectBusinessType: "Select Business Type",
      selectCountry: "Select Country",
      selectService: "Select a Service",
      describeRequirements: "Describe Your Requirements",
      submitRequest: "Submit Consultancy Request",
      quickSupport: "Quick Support",
      needAssistance: "Need assistance now?",
      supportText: "Our expert team is ready to help with bookkeeping, payroll, ERP, reporting and automation for growing businesses.",
      serviceBadge: "Service",
      bookThisService: "Book This Service",
      processLabel: "How it Works",
      processHeading: "A simple process to start your financial journey",
      processCopy: "From planning to delivery, our financial services are structured for clarity and confidence.",
      processStep1: "Discovery & Planning",
      processStep1Desc: "We assess your business, goals and existing financial systems.",
      processStep2: "Setup & Implementation",
      processStep2Desc: "We deploy accurate bookkeeping, reconciliation and reporting systems.",
      processStep3: "Review & Support",
      processStep3Desc: "You get ongoing reports, updates and expert support.",
      testimonialLabel: "Client Success",
      testimonialHeading: "Trusted by growing businesses",
      faqLabel: "Frequently Asked Questions",
      faqHeading: "Answers that help you decide",
      faqCopy: "Everything you need to know before you request consultancy or financial services.",
      testimonial1: "HMT's financial services helped us streamline our operations and improve our SEO-driven marketing results. Professional and reliable team.",
      testimonial2: "We now have clear cash flow visibility and reliable payroll support. Highly recommended.",
      testimonial3: "The consultancy process was organized, professional and very helpful for our business planning.",
      faq1Question: "How soon can I start?",
      faq1Answer: "You can get started as soon as we review your requirements and agree on a plan.",
      faq2Question: "Do you support small businesses?",
      faq2Answer: "Yes, we work with startups, SMEs and growing companies across multiple industries.",
      faq3Question: "Is my financial data safe?",
      faq3Answer: "Absolutely. We follow strict confidentiality and secure reporting practices.",
      faq4Question: "Do you offer ongoing support?",
      faq4Answer: "Yes, we provide continued support, regular updates and follow-up consultancy.",
      contactHeading: "Ready to grow with better finance",
      contactCopy: "Get in touch today for a free consultation and tailored financial support.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      whatsappCTA: "Chat on WhatsApp",
      language: "Language",
    },
    Spanish: {
      home: "Inicio",
      services: "Servicios",
      about: "Acerca de",
      consultancy: "Consultoría",
      contact: "Contacto",
      bookConsultancy: "Reservar Consultoría",
      ourServices: "Nuestros Servicios",
      servicesDescription: "Soluciones financieras profesionales para su negocio.",
      aboutLabel: "Acerca de HMT",
      aboutHeading: "Expertos financieros de confianza",
      aboutText1: "HMT Financial Services proporciona servicios de contabilidad, gestión ERP, nómina, informes y consultoría.",
      aboutText2: "Ayudamos a las empresas a mantenerse organizadas, conformes y enfocadas en el crecimiento a través de sistemas financieros modernos.",
      consultancyRequest: "Solicitud de Consultoría",
      consultancyHeading: "Reservar Consultoría",
      consultancyCopy: "Comparta sus requisitos y nuestros expertos financieros se comunicarán con un plan personalizado que se adapte a su negocio.",
      formHeading: "Demos forma a su futuro financiero.",
      formCopy: "Complete el formulario y nos pondremos en contacto con una solución financiera práctica y segura diseñada para sus necesidades.",
      selectBusinessType: "Seleccione tipo de negocio",
      selectCountry: "Seleccione país",
      selectService: "Seleccione un servicio",
      describeRequirements: "Describa sus requisitos",
      submitRequest: "Enviar solicitud de consultoría",
      quickSupport: "Soporte rápido",
      needAssistance: "¿Necesita ayuda ahora?",
      supportText: "Nuestro equipo experto está listo para ayudar con contabilidad, nómina, ERP, informes y automatización para empresas en crecimiento.",
      serviceBadge: "Servicio",
      bookThisService: "Reservar este servicio",
      processLabel: "Cómo funciona",
      processHeading: "Un proceso simple para iniciar su camino financiero",
      processCopy: "Desde la planificación hasta la entrega, nuestros servicios financieros están estructurados para claridad y confianza.",
      processStep1: "Descubrimiento y planificación",
      processStep1Desc: "Evaluamos su negocio, objetivos y sistemas financieros existentes.",
      processStep2: "Configuración e implementación",
      processStep2Desc: "Implementamos sistemas precisos de contabilidad, conciliación e informes.",
      processStep3: "Revisión y soporte",
      processStep3Desc: "Recibe informes continuos, actualizaciones y soporte experto.",
      testimonialLabel: "Éxitos de clientes",
      testimonialHeading: "Confiado por empresas en crecimiento",
      faqLabel: "Preguntas frecuentes",
      faqHeading: "Respuestas que te ayudan a decidir",
      faqCopy: "Todo lo que necesita saber antes de solicitar consultoría o servicios financieros.",
      testimonial1: "Los servicios financieros de HMT nos ayudaron a optimizar nuestras operaciones y mejorar nuestros resultados de marketing impulsados por SEO. Equipo profesional y confiable.",
      testimonial2: "Ahora tenemos una visibilidad clara del flujo de efectivo y soporte confiable para nómina. Muy recomendado.",
      testimonial3: "El proceso de consultoría fue organizado, profesional y muy útil para nuestra planificación empresarial.",
      faq1Question: "¿Qué tan pronto puedo comenzar?",
      faq1Answer: "Puede comenzar tan pronto como revisemos sus requisitos y acordemos un plan.",
      faq2Question: "¿Apoyan a pequeñas empresas?",
      faq2Answer: "Sí, trabajamos con startups, pymes y empresas en crecimiento en múltiples industrias.",
      faq3Question: "¿Mi información financiera está segura?",
      faq3Answer: "Absolutamente. Seguimos prácticas estrictas de confidencialidad e informes seguros.",
      faq4Question: "¿Ofrecen soporte continuo?",
      faq4Answer: "Sí, brindamos soporte continuo, actualizaciones regulares y consultoría de seguimiento.",
      contactHeading: "Listo para crecer con mejores finanzas",
      contactCopy: "Póngase en contacto hoy para una consulta gratuita y apoyo financiero personalizado.",
      emailLabel: "Correo electrónico",
      phoneLabel: "Teléfono",
      whatsappCTA: "Chatear en WhatsApp",
      language: "Idioma",
    },
    French: {
      home: "Accueil",
      services: "Services",
      about: "À propos",
      consultancy: "Conseil",
      contact: "Contact",
      bookConsultancy: "Réserver une consultation",
      ourServices: "Nos Services",
      servicesDescription: "Solutions financières professionnelles pour votre entreprise.",
      aboutLabel: "À propos de HMT",
      aboutHeading: "Experts financiers de confiance",
      aboutText1: "HMT Financial Services fournit des services de tenue de livres, de gestion ERP, de paie, de rapports et de conseil.",
      aboutText2: "Nous aidons les entreprises à rester organisées, conformes et axées sur la croissance grâce à des systèmes financiers modernes.",
      consultancyRequest: "Demande de conseil",
      consultancyHeading: "Réserver une consultation",
      consultancyCopy: "Partagez vos besoins et nos experts financiers vous contacteront avec un plan personnalisé adapté à votre entreprise.",
      formHeading: "Façonnons votre avenir financier.",
      formCopy: "Remplissez le formulaire et nous vous répondrons avec une solution financière pratique et sécurisée conçue pour vos besoins.",
      selectBusinessType: "Sélectionnez le type d'entreprise",
      selectCountry: "Sélectionnez un pays",
      selectService: "Sélectionnez un service",
      describeRequirements: "Décrivez vos exigences",
      submitRequest: "Envoyer la demande de conseil",
      quickSupport: "Support rapide",
      needAssistance: "Besoin d'aide maintenant ?",
      supportText: "Notre équipe d'experts est prête à aider avec la comptabilité, la paie, l'ERP, les rapports et l'automatisation pour les entreprises en croissance.",
      serviceBadge: "Service",
      bookThisService: "Réservez ce service",
      processLabel: "Comment ça marche",
      processHeading: "Un processus simple pour démarrer votre parcours financier",
      processCopy: "De la planification à la livraison, nos services financiers sont structurés pour la clarté et la confiance.",
      processStep1: "Découverte et planification",
      processStep2: "Configuration et mise en œuvre",
      processStep2Desc: "Nous déployons des systèmes précis de comptabilité, de rapprochement et de reporting.",
      processStep1Desc: "Nous évaluons votre entreprise, vos objectifs et vos systèmes financiers existants.",
      processStep3: "Révision et assistance",
      processStep3Desc: "Vous recevez des rapports continus, des mises à jour et un support expert.",
      testimonialLabel: "Succès des clients",
      testimonialHeading: "Adopté par des entreprises en croissance",
      faqLabel: "Questions fréquentes",
      faqHeading: "Des réponses pour vous aider à décider",
      faqCopy: "Tout ce que vous devez savoir avant de demander une consultation ou des services financiers.",
      testimonial1: "Les services financiers de HMT nous ont aidés à rationaliser nos opérations et à améliorer nos résultats de marketing axés sur le référencement. Équipe professionnelle et fiable.",
      testimonial2: "Nous avons maintenant une visibilité claire de la trésorerie et un support fiable de la paie. Fortement recommandé.",
      testimonial3: "Le processus de consultation était organisé, professionnel et très utile pour notre planification commerciale.",
      faq1Question: "Quand puis-je commencer ?",
      faq1Answer: "Vous pouvez commencer dès que nous examinons vos exigences et convenons d'un plan.",
      faq2Question: "Soutenez-vous les petites entreprises ?",
      faq2Answer: "Oui, nous travaillons avec des startups, des PME et des entreprises en croissance dans plusieurs secteurs.",
      faq3Question: "Mes données financières sont-elles sécurisées ?",
      faq3Answer: "Absolument. Nous suivons des pratiques strictes de confidentialité et de reporting sécurisé.",
      faq4Question: "Offrez-vous un support continu ?",
      faq4Answer: "Oui, nous fournissons un support continu, des mises à jour régulières et une consultation de suivi.",
      contactHeading: "Prêt à grandir avec de meilleures finances",
      contactCopy: "Contactez-nous dès aujourd'hui pour une consultation gratuite et un soutien financier personnalisé.",
      emailLabel: "E-mail",
      phoneLabel: "Téléphone",
      whatsappCTA: "Discuter sur WhatsApp",
      language: "Langue",
    },
    Urdu: {
      home: "ہوم",
      services: "خدمات",
      about: "ہمارے بارے میں",
      consultancy: "مشاورت",
      contact: "رابطہ",
      bookConsultancy: "مشاورت بک کریں",
      ourServices: "ہماری خدمات",
      servicesDescription: "آپ کے کاروبار کے لیے پیشہ ورانہ مالی حل۔",
      aboutLabel: "HMT کے بارے میں",
      aboutHeading: "قابل اعتماد مالی ماہرین",
      aboutText1: "HMT Financial Services کتابت، ERP مینجمنٹ، پے رول، رپورٹنگ اور مشاورت کے حل فراہم کرتا ہے۔",
      aboutText2: "ہم جدید مالی نظام کے ذریعے کاروبار کو منظم، مطابق اور ترقی پر مرکوز رکھنے میں مدد کرتے ہیں۔",
      consultancyRequest: "مشاورت کی درخواست",
      consultancyHeading: "مشاورت بک کریں",
      consultancyCopy: "اپنی ضروریات شیئر کریں اور ہمارے مالی ماہرین آپ کے کاروبار کے مطابق منصوبہ لے کر رابطہ کریں گے۔",
      formHeading: "آئیے آپ کے مالی مستقبل کو تشکیل دیں۔",
      formCopy: "فارم مکمل کریں اور ہم آپ کی ضروریات کے مطابق ایک عملی، محفوظ مالی حل کے ساتھ رابطہ کریں گے۔",
      selectBusinessType: "کاروبار کی قسم منتخب کریں",
      selectCountry: "ملک منتخب کریں",
      selectService: "ایک خدمت منتخب کریں",
      describeRequirements: "اپنی ضروریات بیان کریں",
      submitRequest: "مشاورت کی درخواست جمع کریں",
      quickSupport: "جلدی مدد",
      needAssistance: "اب مدد درکار ہے؟",
      supportText: "ہماری ماہر ٹیم بڑھتے کاروباروں کے لیے کتابت، پے رول، ERP، رپورٹنگ اور آٹومیشن میں مدد کے لیے تیار ہے۔",
      serviceBadge: "سروس",
      bookThisService: "اس سروس کو بک کریں",
      processLabel: "یہ کیسے کام کرتا ہے",
      processHeading: "اپنے مالی سفر کو شروع کرنے کا آسان طریقہ",
      processCopy: "منصوبہ بندی سے لے کر فراہمی تک، ہماری مالی خدمات وضاحت اور اعتماد کے لیے ترتیب دی گئی ہیں۔",
      processStep1: "دریافت اور منصوبہ بندی",
      processStep1Desc: "ہم آپ کے کاروبار، اہداف اور موجودہ مالی نظام کا جائزہ لیتے ہیں۔",
      processStep2: "سیٹ اپ اور نفاذ",
      processStep2Desc: "ہم دقیق کتابت، مصالحت اور رپورٹنگ سسٹم نافذ کرتے ہیں۔",
      processStep3: "جائزہ اور حمایت",
      processStep3Desc: "آپ کو جاری رپورٹس، اپڈیٹس اور ماہر سپورٹ ملتی ہے۔",
      testimonialLabel: "کلائنٹ کی کامیابیاں",
      testimonialHeading: "بڑھتے کاروباروں کا اعتماد",
      faqLabel: "اکثر پوچھے گئے سوالات",
      faqHeading: "جوابات جو آپ کو فیصلہ کرنے میں مدد دیتے ہیں",
      faqCopy: "مشاورت یا مالی خدمات کی درخواست کرنے سے پہلے آپ کو جو کچھ جاننے کی ضرورت ہے۔",
      testimonial1: "HMT کی مالی خدمات نے ہماری کارروائیوں کو ہموار کرنے اور ہمارے SEO سے چلنے والے مارکیٹنگ کے نتائج کو بہتر بنانے میں مدد کی۔ پیشہ ورانہ اور قابل بھروسہ ٹیم۔",
      testimonial2: "اب ہمارے پاس واضح کیش فلو نظر ہے اور پے رول کے لیے قابل بھروسہ سپورٹ ہے۔ انتہائی سفارش شدہ۔",
      testimonial3: "مشاورت کا عمل منظم، پیشہ ورانہ اور ہمارے کاروباری منصوبہ بندی کے لیے بہت مددگار تھا۔",
      faq1Question: "میں کتنی جلدی شروع کر سکتا ہوں؟",
      faq1Answer: "آپ جیسے ہی ہم آپ کی ضروریات کا جائزہ لیتے ہیں اور منصوبہ طے کرتے ہیں شروع کر سکتے ہیں۔",
      faq2Question: "کیا آپ چھوٹے کاروباروں کی حمایت کرتے ہیں؟",
      faq2Answer: "ہاں، ہم سٹارٹ اپس، SMEs اور متعدد صنعتوں میں بڑھتی کمپنیوں کے ساتھ کام کرتے ہیں۔",
      faq3Question: "کیا میرا مالی ڈیٹا محفوظ ہے؟",
      faq3Answer: "بالکل۔ ہم سخت رازداری اور محفوظ رپورٹنگ کے طریقوں پر عمل کرتے ہیں۔",
      faq4Question: "کیا آپ جاری سپورٹ فراہم کرتے ہیں؟",
      faq4Answer: "ہاں، ہم جاری سپورٹ، باقاعدہ اپڈیٹس اور فالو اپ مشاورت فراہم کرتے ہیں۔",
      contactHeading: "بہتر مالیات کے ساتھ بڑھنے کے لیے تیار",
      contactCopy: "آج ہی رابطہ کریں ایک مفت مشاورت اور حسب ضرورت مالی حمایت کے لیے۔",
      emailLabel: "ای میل",
      phoneLabel: "فون",
      whatsappCTA: "واٹس ایپ پر چیٹ کریں",
      language: "زبان",
    },
    Arabic: {
      home: "الصفحة الرئيسية",
      services: "الخدمات",
      about: "من نحن",
      consultancy: "الاستشارات",
      contact: "اتصل",
      bookConsultancy: "احجز استشارة",
      ourServices: "خدماتنا",
      servicesDescription: "حلول مالية احترافية لعملك.",
      aboutLabel: "حول HMT",
      aboutHeading: "خبراء ماليون موثوقون",
      aboutText1: "توفر HMT Financial Services خدمات مسك الدفاتر وإدارة ERP والرواتب والتقارير والاستشارات.",
      aboutText2: "نساعد الشركات على البقاء منظمة ومتوافقة ومركزة على النمو من خلال أنظمة مالية حديثة.",
      consultancyRequest: "طلب استشارة",
      consultancyHeading: "احجز استشارة",
      consultancyCopy: "شارك متطلباتك وسيتواصل خبراؤنا الماليون مع خطة مخصصة تناسب عملك.",
      formHeading: "لنُشكّل مستقبلك المالي.",
      formCopy: "أكمل النموذج وسنعود إليك بحل مالي عملي وآمن مصمم لاحتياجاتك.",
      selectBusinessType: "اختر نوع العمل",
      selectCountry: "اختر الدولة",
      selectService: "اختر خدمة",
      describeRequirements: "وصف متطلباتك",
      submitRequest: "إرسال طلب الاستشارة",
      quickSupport: "دعم سريع",
      needAssistance: "هل تحتاج مساعدة الآن؟",
      supportText: "فريقنا المختص جاهز لمساعدتك في مسك الدفاتر والرواتب وERP والتقارير والأتمتة للشركات النامية.",
      serviceBadge: "الخدمة",
      bookThisService: "احجز هذه الخدمة",
      processLabel: "كيف نعمل",
      processHeading: "عملية بسيطة لبدء مسارك المالي",
      processCopy: "من التخطيط إلى التسليم، خدماتنا المالية منضبطة للوضوح والثقة.",
      processStep1: "الاكتشاف والتخطيط",
      processStep1Desc: "نقوم بتقييم عملك وأهدافك وأنظمةك المالية الحالية.",
      processStep2: "الإعداد والتنفيذ",
      processStep2Desc: "نقوم بنشر أنظمة محاسبة ومطابقة وتقارير دقيقة.",
      processStep3: "المراجعة والدعم",
      processStep3Desc: "تحصل على تقارير مستمرة وتحديثات ودعم خبراء.",
      testimonialLabel: "نجاحات العملاء",
      testimonialHeading: "موثوق به من قبل الشركات النامية",
      faqLabel: "الأسئلة الشائعة",
      faqHeading: "إجابات تساعدك على اتخاذ القرار",
      faqCopy: "كل ما تحتاج لمعرفته قبل طلب الاستشارة أو الخدمات المالية.",
      testimonial1: "ساعدتنا خدمات HMT المالية في تبسيط عملياتنا وتحسين نتائج التسويق المدفوع بالكلمات الرئيسية. فريق محترف وموثوق.",
      testimonial2: "الآن لدينا رؤية واضحة للتدفق النقدي ودعم موثوق للرواتب. موصى به بشدة.",
      testimonial3: "كان عملية الاستشارة منظمة ومهنية ومفيدة للغاية لتخطيط أعمالنا.",
      faq1Question: "كم بسرعة يمكنني البدء؟",
      faq1Answer: "يمكنك البدء بمجرد مراجعة متطلباتك والاتفاق على خطة.",
      faq2Question: "هل تدعمون الشركات الصغيرة؟",
      faq2Answer: "نعم، نعمل مع الشركات الناشئة والشركات الصغيرة والمتوسطة والشركات النامية في عدة قطاعات.",
      faq3Question: "هل بياناتي المالية آمنة؟",
      faq3Answer: "بالتأكيد. نتبع ممارسات صارمة للسرية والتقارير الآمنة.",
      faq4Question: "هل تقدمون دعمًا مستمرًا؟",
      faq4Answer: "نعم، نقدم دعمًا مستمرًا وتحديثات منتظمة واستشارات متابعة.",
      contactHeading: "جاهز للنمو بتمويل أفضل",
      contactCopy: "تواصل اليوم للحصول على استشارة مجانية ودعم مالي مخصص.",
      emailLabel: "البريد الإلكتروني",
      phoneLabel: "الهاتف",
      whatsappCTA: "الدردشة على WhatsApp",
      language: "اللغة",
    },
  };

  const t = (key) => translations[language]?.[key] ?? key;

  const featureItems = [
    {
      label: "You Can Trust",
      subtitle: "Accuracy",
      color: "from-rose-400 to-red-600",
      icon: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    },
    {
      label: "We Ensure",
      subtitle: "Confidentiality",
      color: "from-sky-400 to-blue-600",
      icon: '<circle cx="12" cy="16" r="1"/><rect x="3" y="10" width="18" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',
    },
    {
      label: "We Support",
      subtitle: "Growth",
      color: "from-emerald-400 to-green-600",
      icon: '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    },
    {
      label: "We Deliver",
      subtitle: "Success",
      color: "from-amber-300 to-orange-500",
      icon: '<path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2"/><path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2"/><path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/>',
    },
    {
      label: "100+ Happy Clients",
      subtitle: "Trusted by",
      color: "from-fuchsia-400 to-purple-600",
      icon: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
    },
    {
      label: "250+ Projects Delivered",
      subtitle: "Completed",
      color: "from-orange-400 to-rose-600",
      icon: '<path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"/><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/>',
    },
    {
      label: "500+ Financial Reports",
      subtitle: "Reports",
      color: "from-cyan-400 to-teal-600",
      icon: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M8 18v-1"/><path d="M12 18v-6"/><path d="M16 18v-3"/>',
    },
    {
      label: "Accurate Reports, Smart Decisions",
      subtitle: "Accuracy",
      color: "from-yellow-300 to-amber-500",
      icon: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    },
    {
      label: "On Time. Every Report.",
      subtitle: "Timing",
      color: "from-indigo-400 to-violet-600",
      icon: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M6.38 18.7 4 21"/><path d="M17.64 18.67 20 21"/>',
    },
    {
      label: "Professional Team. Proven Results.",
      subtitle: "Expertise",
      color: "from-pink-400 to-rose-600",
      icon: '<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
    },
  ];

  const processSteps = [
    { icon: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z", title: "processStep1", desc: "processStep1Desc" },
    { icon: "M12 7V3m0 0l4 4m-4-4L8 7M5 12h14M5 12a7 7 0 0 0 14 0", title: "processStep2", desc: "processStep2Desc" },
    { icon: "M12 12l4 4m0-4l-4 4M12 2v4m0 12v4M4 12H8m8 0h4", title: "processStep3", desc: "processStep3Desc" },
  ];

  const testimonials = [
    { quote: "testimonial1", name: "M. Noman", role: "SEO at Bin Muhammad Tech" },
    { quote: "testimonial2", name: "Bilal K.", role: "Business Manager" },
    { quote: "testimonial3", name: "Sara N.", role: "Finance Head" },
  ];

  const faqs = [
    { q: "faq1Question", a: "faq1Answer" },
    { q: "faq2Question", a: "faq2Answer" },
    { q: "faq3Question", a: "faq3Answer" },
    { q: "faq4Question", a: "faq4Answer" },
  ];

  return (

    <div dir={language === "Arabic" ? "rtl" : "ltr"} className="bg-slate-50 text-slate-800 overflow-hidden">

      {/* Navbar */}
      <header className="bg-black/70 backdrop-blur-md sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">

          {/* Logo */}
          <div className="bg-white/90 rounded-xl px-2 py-1 shadow-xl backdrop-blur-sm">

            <img
              src="/logo.webp"
              alt="HMT Logo"
              className="h-10 w-auto object-contain"
            />

          </div>

          {/* Menu */}
          <nav className="hidden md:flex gap-8 text-white font-semibold text-lg">

            <a href="#home" className="hover:text-yellow-400 transition">
              {t("home")}
            </a>

            <a href="#services" className="hover:text-yellow-400 transition">
              {t("services")}
            </a>

            <a href="#about" className="hover:text-yellow-400 transition">
              {t("about")}
            </a>

            <a href="#consultancy" className="hover:text-yellow-400 transition">
              {t("consultancy")}
            </a>

            <a href="#contact" className="hover:text-yellow-400 transition">
              {t("contact")}
            </a>

          </nav>

          <div className="hidden md:flex items-center gap-3 text-white">
            <label className="sr-only" htmlFor="language-select">{t("language")}</label>
            <select
              id="language-select"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="rounded-2xl bg-slate-900/80 border border-white/20 px-4 py-2 text-sm text-white outline-none transition focus:border-yellow-400"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang} className="bg-slate-900 text-white">
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden grid h-11 w-11 place-items-center rounded-lg border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              {mobileMenuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-black/90 px-6 py-5 text-white shadow-2xl">
            <nav className="flex flex-col gap-4 text-base font-semibold">
              <a href="#home" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-yellow-400">
                {t("home")}
              </a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-yellow-400">
                {t("services")}
              </a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-yellow-400">
                {t("about")}
              </a>
              <a href="#consultancy" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-yellow-400">
                {t("consultancy")}
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-yellow-400">
                {t("contact")}
              </a>
            </nav>

            <div className="mt-5 border-t border-white/10 pt-5">
              <label className="sr-only" htmlFor="mobile-language-select">{t("language")}</label>
              <select
                id="mobile-language-select"
                value={language}
                onChange={(event) => {
                  setLanguage(event.target.value);
                  setMobileMenuOpen(false);
                }}
                className="w-full rounded-lg bg-slate-900/90 border border-white/20 px-4 py-3 text-sm text-white outline-none transition focus:border-yellow-400"
              >
                {languages.map((lang) => (
                  <option key={lang} value={lang} className="bg-slate-900 text-white">
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

      </header>

      {/* Top feature bar */}
      <section className="bg-gradient-to-r from-[#02132b] via-[#092652] to-[#02132b] py-3.5 border-y border-amber-500/40 shadow-2xl overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="feature-marquee overflow-hidden">
            <div className="feature-track flex items-center gap-5">
              {[...featureItems, ...featureItems].map((item, index) => (
                <div
                  key={`${item.label}-${index}`}
                  className="flex min-w-[270px] items-center gap-3.5 rounded-3xl border border-amber-400/30 bg-slate-900/80 py-2 pl-2 pr-6 shadow-lg shadow-black/40 backdrop-blur-md hover:border-amber-400 hover:bg-slate-900 transition-all duration-300 transform hover:scale-105 shrink-0 cursor-pointer"
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg shadow-black/40 ring-1 ring-inset ring-white/40`}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-7 w-7" dangerouslySetInnerHTML={{ __html: item.icon }} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-amber-300 truncate">{item.subtitle}</p>
                    <p className="text-xs font-bold leading-tight text-white truncate">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section
        id="home"
        className="relative bg-[#06142e] md:flex md:min-h-[calc(100vh-4rem)] md:items-center"
      >

        {/* Background Image */}
        <img
          src="/hero.webp"
          alt="Hero"
          fetchPriority="high"
          decoding="async"
          className="block h-auto w-full md:absolute md:inset-0 md:h-full md:object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 hidden bg-black/40 md:block"></div>

        {/* Buttons Only */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

          <div className="max-w-xl py-6 md:mt-56 md:py-0">

            <div className="flex flex-wrap gap-5">

              <a
                href="#consultancy"
                className="bg-yellow-400 text-black px-8 py-4 rounded-2xl font-black hover:scale-105 transition duration-300 shadow-2xl"
              >
                {t("bookConsultancy")}
              </a>

              <a
                href="#services"
                className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-black transition duration-300"
              >
                {t("ourServices")}
              </a>

            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
              <a href="#our-work" className="inline-flex items-center gap-2 rounded-full bg-black/45 px-4 py-2 ring-1 ring-white/20 backdrop-blur transition hover:bg-black/60">
                <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                Our live projects:
              </a>
              <a href="https://quranlighthouse.com" target="_blank" rel="noopener noreferrer" className="rounded-full bg-emerald-600/90 px-4 py-2 ring-1 ring-emerald-300/40 transition hover:bg-emerald-500">
                Quran Lighthouse ↗
              </a>
              <a href="https://oreva.online" target="_blank" rel="noopener noreferrer" className="rounded-full bg-amber-500/90 px-4 py-2 text-[#071739] ring-1 ring-amber-200/40 transition hover:bg-amber-400">
                ORÉVA ↗
              </a>
              <a href="https://loyaar.pk" target="_blank" rel="noopener noreferrer" className="rounded-full bg-lime-600/90 px-4 py-2 ring-1 ring-lime-300/40 transition hover:bg-lime-500">
                LO YAAR .PK ↗
              </a>
            </div>

          </div>

        </div>

      </section>

      {/* Stats */}
      <section className="py-20 bg-white">

        <div className="mx-auto mb-12 max-w-4xl px-6 text-center">
          <h1 className="text-3xl font-black leading-tight text-[#071739] md:text-5xl">HMT Financial &amp; Digital Services</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Bookkeeping, financial reports, Excel automation, ERP, and digital solutions such as websites and apps, by Muhammad Tufail. Students learn free with HMT Success Academy.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-8 text-white shadow-2xl transition hover:-translate-y-1 hover:shadow-slate-400/20">
            <div className="absolute -left-10 top-1/4 h-32 w-32 rounded-full bg-yellow-400/20 blur-3xl"></div>
            <div className="absolute right-6 top-6 h-20 w-20 rounded-full border border-white/10 bg-white/5"></div>
            <div className="relative flex items-center justify-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-yellow-300/15 text-yellow-300 shadow-lg shadow-yellow-300/10">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                  <path d="M12 2L4.5 5.5v6c0 5.25 3.75 10 7.5 11.5 3.75-1.5 7.5-6.25 7.5-11.5v-6L12 2zm0 2.1l5.5 2.45v5.95c0 4.29-3.01 8.36-5.5 9.85-2.49-1.49-5.5-5.56-5.5-9.85V7.45L12 4.1zM10 11.5l1.5 1.5 4-4 1.06 1.06L11.5 15 9 12.5 10 11.5z" />
                </svg>
              </span>
              <div className="text-left">
                <h2 className="text-4xl font-black text-yellow-300">
                  {clients}+
                </h2>
                <p className="text-base font-semibold text-slate-200">
                  Happy Clients
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-emerald-950 via-slate-900 to-blue-950 p-8 text-white shadow-2xl transition hover:-translate-y-1 hover:shadow-slate-400/20">
            <div className="absolute -right-10 bottom-8 h-32 w-32 rounded-full bg-cyan-400/15 blur-3xl"></div>
            <div className="absolute left-6 top-8 h-20 w-20 rounded-full border border-white/10 bg-white/5"></div>
            <div className="relative flex items-center justify-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan-300/15 text-cyan-300 shadow-lg shadow-cyan-300/10">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                  <path d="M4 17h3v-7H4v7zm5 0h3V7H9v10zm5 0h3v-4h-3v4zm5 0h3v-9h-3v9z" />
                </svg>
              </span>
              <div className="text-left">
                <h2 className="text-4xl font-black text-cyan-300">
                  {projects}+
                </h2>
                <p className="text-base font-semibold text-slate-200">
                  Projects Completed
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-violet-950 via-slate-900 to-indigo-950 p-8 text-white shadow-2xl transition hover:-translate-y-1 hover:shadow-slate-400/20">
            <div className="absolute -left-10 bottom-10 h-28 w-28 rounded-full bg-fuchsia-400/15 blur-3xl"></div>
            <div className="absolute right-8 top-10 h-20 w-20 rounded-full border border-white/10 bg-white/5"></div>
            <div className="relative flex items-center justify-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-fuchsia-300/15 text-fuchsia-300 shadow-lg shadow-fuchsia-300/10">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                  <path d="M9 3h6a1 1 0 0 1 1 1v1H8V4a1 1 0 0 1 1-1zm9 3H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1zm-1 12H7V8h10v10zm-5-8a4 4 0 1 0 4 4 4 4 0 0 0-4-4zm0 6a2 2 0 1 1 2-2 2 2 0 0 1-2 2z" />
                </svg>
              </span>
              <div className="text-left">
                <h2 className="text-4xl font-black text-fuchsia-300">
                  {reports}+
                </h2>
                <p className="text-base font-semibold text-slate-200">
                  Financial Reports
                </p>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* Our Work — live projects */}
      <section id="our-work" className="relative overflow-hidden bg-[#071739] py-16 text-white md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl"></div>
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-300">Our work</p>
            <h2 className="mt-3 text-3xl font-black leading-tight md:text-5xl">Real projects. Live today. Open them yourself.</h2>
            <p className="mt-4 text-base text-slate-300 md:text-lg">
              We don&apos;t just talk about quality. Here are websites and software we built that real businesses and students use every day.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {[
              {
                name: "Quran Lighthouse Academy",
                url: "https://quranlighthouse.com",
                host: "quranlighthouse.com",
                shot: "/work/quran.webp",
                type: "Online Quran academy",
                accent: "from-emerald-500 to-teal-600",
                chip: "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30",
                points: ["Course pages for Qaida, Nazra, Tajweed and Hifz", "Free-trial booking and WhatsApp contact", "Parent portal, Islamic tools and installable web app", "Language selector for students worldwide"],
              },
              {
                name: "ORÉVA Jewelry Boutique",
                url: "https://oreva.online",
                host: "oreva.online",
                shot: "/work/oreva.webp",
                type: "Luxury e-commerce store",
                accent: "from-amber-400 to-yellow-600",
                chip: "bg-amber-400/15 text-amber-300 ring-amber-400/30",
                points: ["Elegant boutique with collections and new arrivals", "Product search, wishlist and shopping cart", "WhatsApp concierge for quick orders", "Fast, mobile-first luxury design"],
              },
              {
                name: "LO YAAR .PK",
                url: "https://loyaar.pk",
                host: "loyaar.pk",
                shot: "/work/loyaar.webp",
                type: "Online store, Lahore",
                accent: "from-lime-500 to-emerald-700",
                chip: "bg-lime-400/15 text-lime-300 ring-lime-400/30",
                points: ["Shop by department: home, kitchen, beauty, electronics and more", "Product search, wishlist, shopping bag and rewards", "Under Rs. 500 deals section", "WhatsApp chat for availability and orders"],
              },
            ].map((p) => (
              <article key={p.host} className="group flex flex-col overflow-hidden rounded-3xl bg-white/[0.04] ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.07] hover:ring-amber-300/40">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="block p-4 pb-0 sm:p-6 sm:pb-0" aria-label={`Open ${p.name} website`}>
                  <div className="overflow-hidden rounded-t-2xl bg-slate-900 shadow-2xl ring-1 ring-white/10">
                    <div className="flex items-center gap-2 border-b border-white/10 bg-slate-800/90 px-4 py-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400"></span>
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-300"></span>
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
                      <span className="ml-3 flex-1 truncate rounded-md bg-slate-900/80 px-3 py-1 text-[11px] font-semibold text-slate-400">🔒 {p.host}</span>
                    </div>
                    <img src={p.shot} alt={`${p.name} home page`} width={1200} height={750} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" />
                  </div>
                </a>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <span className={`w-fit rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wide ring-1 ${p.chip}`}>{p.type}</span>
                  <h3 className="mt-3 text-2xl font-black">{p.name}</h3>
                  <ul className="mt-4 grid gap-2.5 text-sm text-slate-300">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className={`mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-gradient-to-br ${p.accent} text-[11px] font-black text-white`}>✓</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-black text-[#071739] transition hover:bg-amber-300">
                    Visit live website <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: "✍️", title: "HMT Urdu Writer", text: "Free Android app: write Urdu, edit PDFs, make book covers and Excel sheets", href: "/urdu-writer", cta: "Download the app" },
              { icon: "🏫", title: "HMT School & Madrasa Manager", text: "Complete management software for schools and madrasas", href: "/madrasa-manager", cta: "See the software" },
              { icon: "🧾", title: "HMT POS", text: "Free shop app: bills, barcode, stock, udhaar and daily profit", href: "/pos", cta: "Download the app" },
              { icon: "🥛", title: "HMT Doodh", text: "Free Urdu app for milk shops: deliveries, monthly bills and stock", href: "/doodh", cta: "Download the app" },
              { icon: "🧵", title: "HMT Darzi", text: "Free Urdu app for tailors: measurements, orders and delivery dates", href: "/darzi", cta: "Download the app" },
              { icon: "🔧", title: "HMT Repair", text: "Free Urdu app for repair shops: job slips, parts and warranty", href: "/repair", cta: "Download the app" },
              { icon: "🧾", title: "HMT Qist", text: "Free Urdu app for instalment shops: dues, late accounts, receipts", href: "/qist", cta: "Download the app" },
              { icon: "🏠", title: "HMT Ghar", text: "Free Urdu home register: milk, maid, expenses and electricity", href: "/ghar", cta: "Download the app" },
              { icon: "📒", title: "HMT Tuition", text: "Free Urdu app for tuition centres: fees, attendance, tests and parent reports", href: "/tuition", cta: "Download the app" },
              { icon: "🤝", title: "HMT Committee", text: "Free Urdu app for committee (BC) holders: instalments, draw and payouts", href: "/committee", cta: "Download the app" },
              { icon: "🗂️", title: "HMT Unzipper", text: "Free Android app: open ZIP files and take out only what you need", href: "/unzipper", cta: "Download the app" },
              { icon: "🛢️", title: "Gas Khata", text: "Urdu app for LPG shops: sales, cylinders, ledgers and profit", href: "/gas-khata", cta: "Try it for 5 days" },
              { icon: "🌹", title: "HMT Khushboo", text: "Attar and perfume shops: tola and ml, mixing, bills, khata and profit", href: "/khushboo", cta: "Try it for 2 days" },
              { icon: "🍲", title: "HMT Catering", text: "Caterers and pakwan centres: bookings, degs, ration, khata and profit", href: "/catering", cta: "Try it for 2 days" },
              { icon: "📝", title: "HMT Test Preparation", text: "KP teaching tests: 69 past papers, lessons and Urdu explanations", href: "/test-prep", cta: "Try it for 2 days" },
              { icon: "🧮", title: "HMT Calculator", text: "Free shop calculator: every entry on screen, bills, cash count and profit", href: "/calculator", cta: "Open the calculator" },
              { icon: "🎓", title: "HMT Student Portal", text: "Online courses, mock tests and student ID cards", href: "/portal", cta: "Open portal" },
              { icon: "✅", title: "Verified certificates", text: "Every certificate we issue can be checked online", href: "/verify", cta: "Verify a certificate" },
              { icon: "💬", title: "Talk to the founder", text: "Muhammad Tufail answers on WhatsApp: 0342-2981356", href: "https://wa.me/923422981356", cta: "Chat on WhatsApp", external: true },
            ].map((c) => (
              <a key={c.title} href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 transition hover:bg-white/[0.08] hover:ring-amber-300/40">
                <span className="text-2xl" aria-hidden="true">{c.icon}</span>
                <h3 className="mt-2 font-black">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{c.text}</p>
                <span className="mt-3 inline-block text-sm font-bold text-amber-300 group-hover:text-amber-200">{c.cta} →</span>
              </a>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/apps" className="mb-5 block font-bold text-amber-300 underline underline-offset-4 hover:text-amber-200">See all HMT apps on one page</Link>
            <a href="#consultancy" className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-300 to-yellow-500 px-8 py-4 font-black text-[#071739] shadow-xl shadow-amber-500/20 transition hover:scale-105">
              Want a website or software like this? Let&apos;s talk
            </a>
          </div>
        </div>
      </section>

      {/* HMT School & Madrasa Manager */}
      <section id="madrasa-manager" className="bg-[#073d27] py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-[#e8b94a]">New software by HMT</p>
            <h2 className="mt-2 text-3xl font-black md:text-5xl">HMT School &amp; Madrasa Manager</h2>
            <p dir="rtl" className="mt-3 text-2xl leading-[1.9] text-[#e8b94a] md:text-3xl" style={{ fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" }}>
              اسکول اور مدرسے کا پورا نظام — ایک ہی ایپ میں
            </p>
            <p className="mt-3 max-w-2xl text-lg text-emerald-50">
              Admissions, attendance, Hifz record, exams, result cards and exam papers, fees and old dues, salaries, campuses, transport, hostel and library. Urdu and English, on computer and mobile, without internet.
            </p>
            <ul className="mt-5 grid max-w-2xl gap-2 text-sm font-semibold sm:grid-cols-2">
              {["Hifz sabaq, sabqi & manzil record", "Fee vouchers & WhatsApp reminders", "Colour result cards & datesheets", "Many computers & phones, no internet", "NEW: Paper Maker — Wifaq & board papers", "Arabic texts of 36 books + Quran built in"].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 flex-none place-items-center rounded-full bg-[#e8b94a] text-xs font-black text-[#073d27]">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/madrasa-manager" className="rounded-2xl bg-[#e8b94a] px-7 py-3.5 font-black text-[#073d27] shadow-xl transition hover:scale-105">
                See all features
              </Link>
              <Link href="/madrasa-manager#paper-maker" className="rounded-2xl border-2 border-[#e8b94a] px-7 py-3.5 font-bold text-[#e8b94a] transition hover:bg-[#e8b94a] hover:text-[#073d27]">
                New: Paper Maker
              </Link>
              <a href={"https://wa.me/923422981356?text=" + encodeURIComponent("Assalam o Alaikum, I want the 5-day free trial of HMT School & Madrasa Manager.")} target="_blank" rel="noopener noreferrer" className="rounded-2xl border-2 border-white px-7 py-3.5 font-bold transition hover:bg-white hover:text-[#073d27]">
                5-day free trial
              </a>
            </div>
          </div>
          <Link href="/madrasa-manager" className="mx-auto block w-full max-w-xs">
            <img src="/madrasa-manager/HMT-post-2.png" alt="HMT School & Madrasa Manager — one app for the whole institution" width={1080} height={1350} loading="lazy" className="h-auto w-full rounded-3xl shadow-2xl ring-1 ring-white/10 transition hover:-translate-y-1" />
          </Link>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="py-24 bg-slate-100"
      >

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-black text-[#071739] mb-4">
              {t("ourServices")}
            </h2>

            <p className="text-lg text-slate-600">
              {t("servicesDescription")}
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                onClick={() => handleBookService(service.title)}
                className="group relative cursor-pointer overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-slate-900 via-slate-900 to-[#03142e] text-white border border-slate-800 shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-amber-400/60 hover:shadow-amber-500/20"
                title={`Click picture or card to request ${service.title}`}
              >
                {/* Glowing Animated Top Border */}
                <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-amber-400 to-indigo-600 group-hover:from-amber-400 group-hover:to-yellow-400 transition-all duration-500" />

                {/* Service Picture Container - Click Redirects Immediately to Form */}
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBookService(service.title);
                  }}
                  className="overflow-hidden relative h-56 w-full bg-slate-950 flex items-center justify-center p-4 cursor-pointer"
                >
                  <img
                    src={service.image} loading="lazy" decoding="async"
                    alt={service.title}
                    className="h-full w-full object-contain transition-all duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Active Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-black shadow-lg backdrop-blur-md bg-slate-900/90 text-amber-300 border border-amber-500/40">
                      {service.badge || "Paid Service"}
                    </span>
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-7 space-y-4">
                  <h3 className="text-xl font-black text-white tracking-tight group-hover:text-amber-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed min-h-[50px]">
                    {service.desc}
                  </p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBookService(service.title);
                    }}
                    className="w-full rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-black text-sm py-3.5 px-4 shadow-xl shadow-amber-500/20 transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-amber-400/40 transform group-hover:scale-[1.02]"
                  >
                    <span>{service.cta || t("bookThisService")}</span>
                    <span className="text-base font-bold">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </section>

      {/* Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-yellow-400 font-semibold mb-4">
            {t("processLabel")}
          </p>
          <h2 className="text-5xl font-black text-[#071739]">
            {t("processHeading")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            {t("processCopy")}
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid gap-8 md:grid-cols-3">
          {processSteps.map((step, index) => (
            <div key={index} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 text-left shadow-2xl transition hover:-translate-y-1">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-yellow-400/10 text-yellow-500 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
                  <path d={step.icon} />
                </svg>
              </span>
              <h3 className="mt-6 text-2xl font-black text-slate-950">
                {t(step.title)}
              </h3>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {t(step.desc)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials - Hidden for now */}
      {/*
      <section className="py-24 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-yellow-400 font-semibold mb-4">
            {t("testimonialLabel")}
          </p>
          <h2 className="text-5xl font-black text-[#071739]">
            {t("testimonialHeading")}
          </h2>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <div key={index} className="rounded-[2rem] bg-white p-8 shadow-2xl">
              <p className="text-slate-600 leading-relaxed">
                “{t(item.quote)}”
              </p>
              <div className="mt-8">
                <p className="text-lg font-semibold text-slate-950">{item.name}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      */}

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-yellow-400 font-semibold mb-4">
            {t("faqLabel")}
          </p>
          <h2 className="text-5xl font-black text-[#071739]">
            {t("faqHeading")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            {t("faqCopy")}
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid gap-4">
          {faqs.map((item, index) => (
            <details key={index} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
              <summary className="cursor-pointer text-xl font-semibold text-slate-950 list-none">
                {t(item.q)}
              </summary>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {t(item.a)}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="py-24 bg-white"
      >

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

          <div>

            <img
              src="/about.webp" loading="lazy" decoding="async"
              alt="About"
              className="rounded-3xl shadow-2xl"
            />

          </div>

          <div>

            <p className="uppercase tracking-[6px] text-yellow-500 font-bold mb-4">
              {t("aboutLabel")}
            </p>

            <h2 className="text-5xl font-black text-[#071739] mb-6">
              {t("aboutHeading")}
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              {t("aboutText1")}
            </p>

            <p className="text-lg text-slate-600 leading-relaxed">
              {t("aboutText2")}
            </p>

          </div>

        </div>

      </section>

      {/* Consultancy Form */}
      <section
        id="consultancy"
        className="py-24 bg-[#071739] text-white"
      >

        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center mb-16">

            <p className="uppercase tracking-[0.3em] text-yellow-400 font-semibold mb-4">
              {t("consultancyRequest")}
            </p>

            <h2 className="text-5xl font-black mb-5">
              {t("consultancyHeading")}
            </h2>

            <p className="mx-auto max-w-2xl text-lg text-slate-300">
              {t("consultancyCopy")}
            </p>

          </div>

          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-start">

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">

              <div className="mb-8 rounded-[2rem] bg-gradient-to-r from-yellow-400/20 via-white/10 to-slate-200/10 p-6 shadow-inner">
                <h3 className="text-3xl font-black text-white mb-3">
                  {t("formHeading")}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {t("formCopy")}
                </p>
              </div>

              <form ref={formRef} className="grid gap-6" onSubmit={handleSubmit}>
                <label className="sr-only" htmlFor="consult-name">Your Name</label>
                <input
                  id="consult-name"
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-3xl border border-white/15 bg-slate-950/80 px-5 py-4 text-slate-100 shadow-lg shadow-black/10 outline-none transition focus:border-yellow-400 focus:bg-slate-900"
                />

                <label className="sr-only" htmlFor="consult-email">Your Email</label>
                <input
                  id="consult-email"
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-3xl border border-white/15 bg-slate-950/80 px-5 py-4 text-slate-100 shadow-lg shadow-black/10 outline-none transition focus:border-yellow-400 focus:bg-slate-900"
                />

                <label className="sr-only" htmlFor="consult-phone">Phone Number</label>
                <input
                  id="consult-phone"
                  name="phone"
                  type="text"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-3xl border border-white/15 bg-slate-950/80 px-5 py-4 text-slate-100 shadow-lg shadow-black/10 outline-none transition focus:border-yellow-400 focus:bg-slate-900"
                />

                <label className="sr-only" htmlFor="consult-business">Business Type</label>
                <select
                  id="consult-business"
                  name="business"
                  value={formData.business}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-3xl border border-white/15 bg-slate-950/80 px-5 py-4 text-slate-100 shadow-lg shadow-black/10 outline-none transition focus:border-yellow-400 focus:bg-slate-900"
                >
                  <option value="">{t("selectBusinessType")}</option>
                  {businessTypes.map((type, index) => (
                    <option key={index} value={type}>
                      {type}
                    </option>
                  ))}
                </select>

                <label className="sr-only" htmlFor="consult-country">Country</label>
                <select
                  id="consult-country"
                  name="country"
                  value={formData.country}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-3xl border border-white/15 bg-slate-950/80 px-5 py-4 text-slate-100 shadow-lg shadow-black/10 outline-none transition focus:border-yellow-400 focus:bg-slate-900"
                >
                  <option value="">{t("selectCountry")}</option>
                  {countries.map((country, index) => (
                    <option key={index} value={country}>
                      {country}
                    </option>
                  ))}
                </select>

                <label className="sr-only" htmlFor="consult-service">Service Required</label>
                <select
                  id="consult-service"
                  name="service"
                  value={formData.service}
                  onChange={handleFormChange}
                  required
                  className="w-full rounded-3xl border border-white/15 bg-slate-950/80 px-5 py-4 text-slate-100 shadow-lg shadow-black/10 outline-none transition focus:border-yellow-400 focus:bg-slate-900"
                >
                  <option value="">{t("selectService")}</option>
                  {services.map((service, index) => (
                    <option key={index} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>

                <label className="sr-only" htmlFor="consult-details">Describe Your Requirements</label>
                <textarea
                  id="consult-details"
                  name="requirements"
                  rows="6"
                  placeholder={t("describeRequirements")}
                  value={formData.requirements}
                  onChange={handleFormChange}
                  className="w-full rounded-3xl border border-white/15 bg-slate-950/80 px-5 py-4 text-slate-100 shadow-lg shadow-black/10 outline-none transition focus:border-yellow-400 focus:bg-slate-900"
                ></textarea>

                <button
                  type="submit"
                  className="w-full rounded-3xl bg-yellow-400 px-6 py-4 text-base font-black uppercase tracking-[0.08em] text-black shadow-2xl shadow-yellow-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-yellow-500"
                >
                  {t("submitRequest")}
                </button>
              </form>

            </div>

            <aside className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-8 shadow-2xl">
              <div className="space-y-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-yellow-400 font-semibold mb-3">
                    {t("quickSupport")}
                  </p>
                  <h3 className="text-3xl font-black text-white">
                    {t("needAssistance")}
                  </h3>
                  <p className="mt-4 text-slate-300 leading-relaxed">
                    {t("supportText")}
                  </p>
                </div>

                <div className="grid gap-4">
                  <div className="rounded-3xl bg-white/5 p-5">
                    <p className="text-sm text-slate-400">Response time</p>
                    <p className="mt-2 text-xl font-semibold text-white">Within 24 hours</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-5">
                    <p className="text-sm text-slate-400">Personalised plan</p>
                    <p className="mt-2 text-xl font-semibold text-white">Tailored business support</p>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-5">
                    <p className="text-sm text-slate-400">Trusted service</p>
                    <p className="mt-2 text-xl font-semibold text-white">Secure, accurate financial advice</p>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 text-slate-300">
                  <p className="font-semibold text-white">Tip</p>
                  <p className="mt-2 text-sm leading-relaxed">
                    Click any service card above to auto-fill the “Services Needed” field before submitting your request.
                  </p>
                </div>
              </div>
            </aside>

          </div>

        </div>

      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-20 bg-black text-white"
      >

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-black mb-6">
            {t("contactHeading")}
          </h2>

          <p className="text-lg text-slate-300 mb-10">
            {t("contactCopy")}
          </p>

          <div className="flex flex-col gap-6 text-lg">

            <p>
              📧 {t("emailLabel")}: m.tufail4484@gmail.com
            </p>

            <p>
              📱 {t("phoneLabel")}: +92 342 2981356
            </p>

            <a
              href="https://wa.me/923422981356"
              className="bg-yellow-400 text-black px-8 py-4 rounded-2xl font-black inline-block hover:scale-105 transition duration-300"
            >
              {t("whatsappCTA")}
            </a>

          </div>

        </div>

      </section>

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8">
          <div className="w-full max-w-2xl rounded-[2rem] border border-white/10 bg-slate-950 px-8 py-10 shadow-2xl shadow-black/40">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-yellow-400 font-semibold mb-3">
                  Request Sent
                </p>
                <h2 className="text-4xl font-black text-white mb-4">
                  Thank you, {formData.name || "Customer"}!
                </h2>
                <p className="text-slate-300 text-lg leading-relaxed">
                  Your request for <span className="font-semibold text-yellow-300">{formData.service || "Consultancy"}</span> has been received. Our team will contact you shortly to confirm the details.
                </p>
              </div>
              <button
                type="button"
                onClick={closePopup}
                className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Close
              </button>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-sm text-slate-400">Requested service</p>
                <p className="mt-2 text-lg font-semibold text-white">{formData.service || "Not provided"}</p>
              </div>
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-sm text-slate-400">Name</p>
                <p className="mt-2 text-lg font-semibold text-white">{formData.name || "Not provided"}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/923422981356"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-4 rounded-full shadow-2xl text-lg font-bold hover:scale-110 transition duration-300 z-50"
      >
        WhatsApp
      </a>

    </div>

  );

}
