import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Mail, Github, Linkedin, Send, Globe, ChevronDown, ExternalLink } from 'lucide-react';
import * as THREE from 'three';

const Portfolio = () => {
  const [language, setLanguage] = useState('ru');
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const canvasRef = useRef(null);

  // Тексты для мультиязычности
  const translations = {
    ru: {
      nav: { about: 'О себе', skills: 'Навыки', projects: 'Проекты', achievements: 'Достижения', contact: 'Контакты' },
      hero: {
        title: 'Sharipov Akhror',
        subtitle: 'Системный мыслитель | Odoo 19 | AI Enthusiast',
        cta1: 'Связаться со мной',
        cta2: 'Мои проекты'
      },
      about: {
        title: 'О себе',
        description: 'Я изучаю Odoo и AI, увлекаюсь системным мышлением и проектированием процессов. Цель — помогать бизнесам становиться лучше и создавать работающие системы.',
        languages: 'Языки',
        langs: ['Узбекский (Родной)', 'Русский (Свободно)', 'Английский (B2)'],
        interests: 'Интересы',
        hobby: 'Люблю играть в шахматы ♟'
      },
      skills: {
        title: 'Навыки',
        tools: 'Инструменты',
        abilities: 'Способности',
        learning: 'В процессе изучения'
      },
      projects: {
        title: 'Проекты',
        role: 'Роль',
        tools: 'Инструменты',
        results: 'Результаты'
      },
      achievements: {
        title: 'Достижения',
        coming: 'Скоро здесь появятся сертификаты'
      },
      contact: {
        title: 'Контакты',
        subtitle: 'Готов обсудить ваш проект',
        name: 'Имя',
        email: 'Email',
        message: 'Сообщение',
        send: 'Отправить'
      },
      mission: {
        title: 'Миссия',
        text: 'Моя цель — помогать бизнесам работать эффективно, используя AI и Odoo для системного улучшения процессов.'
      }
    },
    en: {
      nav: { about: 'About', skills: 'Skills', projects: 'Projects', achievements: 'Achievements', contact: 'Contact' },
      hero: {
        title: 'Sharipov Akhror',
        subtitle: 'Systems Thinker | Odoo 19 | AI Enthusiast',
        cta1: 'Contact Me',
        cta2: 'My Projects'
      },
      about: {
        title: 'About',
        description: 'I study Odoo and AI, passionate about systems thinking and process design. My goal is to help businesses improve and create working systems.',
        languages: 'Languages',
        langs: ['Uzbek (Native)', 'Russian (Fluent)', 'English (B2)'],
        interests: 'Interests',
        hobby: 'Love playing chess ♟'
      },
      skills: {
        title: 'Skills',
        tools: 'Tools',
        abilities: 'Abilities',
        learning: 'Currently Learning'
      },
      projects: {
        title: 'Projects',
        role: 'Role',
        tools: 'Tools',
        results: 'Results'
      },
      achievements: {
        title: 'Achievements',
        coming: 'Certificates coming soon'
      },
      contact: {
        title: 'Contact',
        subtitle: 'Ready to discuss your project',
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send'
      },
      mission: {
        title: 'Mission',
        text: 'My goal is to help businesses operate efficiently using AI and Odoo for systematic process improvement.'
      }
    },
    uz: {
      nav: { about: 'Men haqimda', skills: 'Mahorat', projects: 'Loyihalar', achievements: 'Yutuqlar', contact: 'Aloqa' },
      hero: {
        title: 'Sharipov Akhror',
        subtitle: 'Tizimli fikrlovchi | Odoo 19 | AI Enthusiast',
        cta1: 'Bog\'lanish',
        cta2: 'Loyihalarim'
      },
      about: {
        title: 'Men haqimda',
        description: 'Men Odoo va AIni o\'rganyapman, tizimli fikrlash va jarayonlarni loyihalashga qiziqaman. Maqsadim - biznesga yaxshi ishlashga yordam berish va ishlaydigan tizimlarni yaratish.',
        languages: 'Tillar',
        langs: ['O\'zbek (Ona tili)', 'Rus (Ozod)', 'Ingliz (B2)'],
        interests: 'Qiziqishlar',
        hobby: 'Shaxmat o\'ynashni yaxshi ko\'raman ♟'
      },
      skills: {
        title: 'Mahorat',
        tools: 'Vositalar',
        abilities: 'Qobiliyatlar',
        learning: 'O\'rganish jarayonida'
      },
      projects: {
        title: 'Loyihalar',
        role: 'Rol',
        tools: 'Vositalar',
        results: 'Natijalar'
      },
      achievements: {
        title: 'Yutuqlar',
        coming: 'Sertifikatlar tez orada'
      },
      contact: {
        title: 'Aloqa',
        subtitle: 'Loyihangizni muhokama qilishga tayyorman',
        name: 'Ism',
        email: 'Email',
        message: 'Xabar',
        send: 'Yuborish'
      },
      mission: {
        title: 'Missiya',
        text: 'Mening maqsadim - AI va Odoo yordamida jarayonlarni tizimli yaxshilash orqali biznesga samarali ishlashga yordam berish.'
      }
    }
  };

  const t = translations[language];

  // Three.js интерактивный фон
  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 5;

    // Создаем геометрию частиц
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1500;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 15;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.015,
      color: '#3b82f6',
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Анимация
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      
      particlesMesh.rotation.y += 0.0005;
      particlesMesh.rotation.x = mouseY * 0.1;
      particlesMesh.rotation.y += mouseX * 0.001;
      
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  // Данные навыков
  const skillsData = {
    tools: [
      { name: 'VS Code', level: 90, desc: 'Основной редактор кода' },
      { name: 'AI Tools', level: 85, desc: 'ChatGPT, Claude, Midjourney' },
      { name: 'Excel', level: 80, desc: 'Анализ данных и расчёты' },
      { name: 'Figma', level: 75, desc: 'UI/UX дизайн' },
      { name: 'Odoo', level: 70, desc: 'ERP система' }
    ],
    abilities: [
      { name: 'Проектирование', level: 88, desc: 'Создание структур и процессов' },
      { name: 'Системное мышление', level: 92, desc: 'Комплексный подход' },
      { name: 'Расчёты и математика', level: 85, desc: 'Аналитика и оптимизация' },
      { name: 'Визуализация процессов', level: 80, desc: 'Схемы и диаграммы' }
    ],
    learning: [
      { name: 'Odoo 19', level: 65, desc: 'Разработка модулей' },
      { name: 'AI / LLM', level: 70, desc: 'Языковые модели и автоматизация' }
    ]
  };

  // Данные проектов
  const projectsData = [
    {
      name: 'UNO Mebel',
      description: 'Завод по распилу и кромке сырья для мебельного производства',
      role: 'Оптимизация процессов производства',
      tools: ['Excel', 'Проектирование', 'Системный анализ'],
      results: 'Увеличение эффективности на 25%',
      metrics: { orders: '150+', efficiency: '+25%' }
    },
    {
      name: 'Birja',
      description: 'Платформа закупки и перепродажи для государственных учреждений',
      role: 'Разработка системы закупок',
      tools: ['Excel', 'AI', 'Автоматизация'],
      results: 'Оптимизация цепочки поставок',
      metrics: { deals: '200+', time: '-40%' }
    },
    {
      name: 'Gazelle',
      description: 'Производство кожаных изделий (кошельки, сумки)',
      role: 'Управление производством',
      tools: ['Odoo', 'Excel', 'Проектирование'],
      results: 'Автоматизация учёта',
      metrics: { products: '500+', automation: '80%' }
    }
  ];

  // Scroll handling
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMenuOpen(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Спасибо, ${formData.name}! Сообщение отправлено.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 text-slate-900 relative overflow-x-hidden">
      {/* Three.js Canvas Background */}
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full -z-10 opacity-40" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-xl z-50 border-b border-slate-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent tracking-tight">
            SA
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['about', 'skills', 'projects', 'achievements', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`text-sm font-medium transition-all duration-300 hover:text-blue-600 ${
                  activeSection === item ? 'text-blue-600' : 'text-slate-600'
                }`}
              >
                {t.nav[item]}
              </button>
            ))}
          </div>

          {/* Language Switcher */}
          <div className="hidden md:flex items-center gap-2">
            {['ru', 'en', 'uz'].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-300 ${
                  language === lang
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                    : 'bg-slate-200/50 text-slate-600 hover:bg-slate-300/50'
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-slate-700">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
            <div className="px-6 py-4 flex flex-col gap-4">
              {['about', 'skills', 'projects', 'achievements', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-left text-slate-600 hover:text-blue-600 font-medium"
                >
                  {t.nav[item]}
                </button>
              ))}
              <div className="flex gap-2 pt-2">
                {['ru', 'en', 'uz'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${
                      language === lang ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-5xl mx-auto text-center animate-fade-in">
          {/* Placeholder для фото */}
          <div className="w-40 h-40 mx-auto mb-8 rounded-full bg-gradient-to-br from-blue-400 via-violet-400 to-blue-500 shadow-2xl shadow-blue-500/30 flex items-center justify-center text-white text-5xl font-bold animate-float">
            SA
          </div>

          <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tight bg-gradient-to-r from-slate-900 via-blue-900 to-violet-900 bg-clip-text text-transparent animate-slide-up">
            {t.hero.title}
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 mb-12 font-light tracking-wide animate-slide-up-delay">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay-2">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 hover:scale-105 transition-all duration-300"
            >
              {t.hero.cta1}
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-white/80 backdrop-blur text-blue-600 rounded-xl font-semibold border-2 border-blue-200 hover:border-blue-400 hover:scale-105 transition-all duration-300"
            >
              {t.hero.cta2}
            </button>
          </div>

          <div className="mt-16 animate-bounce">
            <ChevronDown size={32} className="mx-auto text-slate-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-black mb-12 text-center bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            {t.about.title}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                {t.about.description}
              </p>
              
              <div className="mb-6">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Globe size={16} />
                  {t.about.languages}
                </h3>
                <ul className="space-y-2">
                  {t.about.langs.map((lang, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-700">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      {lang}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">
                  {t.about.interests}
                </h3>
                <p className="text-lg text-slate-700">{t.about.hobby}</p>
              </div>
            </div>

            {/* Mission Block */}
            <div className="bg-gradient-to-br from-blue-600 to-violet-600 rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-4">{t.mission.title}</h3>
              <p className="text-lg leading-relaxed opacity-95">
                {t.mission.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-white/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black mb-16 text-center bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            {t.skills.title}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Tools */}
            <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500">
              <h3 className="text-2xl font-bold mb-6 text-blue-600">{t.skills.tools}</h3>
              <div className="space-y-4">
                {skillsData.tools.map((skill, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-slate-800">{skill.name}</span>
                      <span className="text-sm text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Abilities */}
            <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500">
              <h3 className="text-2xl font-bold mb-6 text-violet-600">{t.skills.abilities}</h3>
              <div className="space-y-4">
                {skillsData.abilities.map((skill, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-slate-800">{skill.name}</span>
                      <span className="text-sm text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning */}
            <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500">
              <h3 className="text-2xl font-bold mb-6 text-indigo-600">{t.skills.learning}</h3>
              <div className="space-y-4">
                {skillsData.learning.map((skill, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-slate-800">{skill.name}</span>
                      <span className="text-sm text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black mb-16 text-center bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            {t.projects.title}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {projectsData.map((project, idx) => (
              <div
                key={idx}
                className="group bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              >
                {/* Placeholder для логотипа */}
                <div className="w-full h-40 bg-gradient-to-br from-blue-400 to-violet-500 rounded-2xl mb-6 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                  {project.name.substring(0, 2)}
                </div>

                <h3 className="text-2xl font-bold mb-3 text-slate-900">{project.name}</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">{project.description}</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {t.projects.role}:
                    </span>
                    <p className="text-sm text-slate-700 mt-1">{project.role}</p>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      {t.projects.tools}:
                    </span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.tools.map((tool, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {t.projects.results}:
                  </span>
                  <p className="text-sm text-slate-700 font-semibold mt-1">{project.results}</p>
                  <div className="flex gap-4 mt-3">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-lg font-bold text-blue-600">{value}</div>
                        <div className="text-xs text-slate-500">{key}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-lg transition-all">
                    Подробнее <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-24 px-6 bg-white/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-black mb-16 text-center bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            {t.achievements.title}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {['Odoo 19', 'IELTS', 'SAT'].map((cert, idx) => (
              <div
                key={idx}
                className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border-2 border-dashed border-slate-300 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 flex flex-col items-center justify-center text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full mb-4 flex items-center justify-center text-3xl">
                  🏆
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">{cert}</h3>
                <p className="text-sm text-slate-500">{t.achievements.coming}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-black mb-6 text-center bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            {t.contact.title}
          </h2>
          <p className="text-xl text-center text-slate-600 mb-12">{t.contact.subtitle}</p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Mail className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="font-semibold text-slate-800">your.email@example.com</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-violet-100 rounded-full flex items-center justify-center">
                    <Linkedin className="text-violet-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">LinkedIn</p>
                    <p className="font-semibold text-slate-800">linkedin.com/in/yourprofile</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                    <Send className="text-indigo-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Telegram</p>
                    <p className="font-semibold text-slate-800">@yourusername</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="bg-white/60 backdrop-blur-xl rounded-3xl p-8 border border-slate-200/50 shadow-xl">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    {t.contact.name}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-white/50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    {t.contact.email}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-white/50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    {t.contact.message}
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none resize-none bg-white/50"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl font-semibold shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {t.contact.send} <Send size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-white/50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-slate-600">
            © 2026 Sharipov Akhror. Built with React & Three.js
          </p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
              <Github size={20} />
            </a>
            <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </footer>

      {/* Custom CSS Animations */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }

        .animate-slide-up-delay {
          animation: slide-up 0.8s ease-out 0.2s both;
        }

        .animate-slide-up-delay-2 {
          animation: slide-up 0.8s ease-out 0.4s both;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        @media (max-width: 768px) {
          .text-8xl { font-size: 3rem; }
          .text-6xl { font-size: 2.5rem; }
          .text-5xl { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
};

export default Portfolio