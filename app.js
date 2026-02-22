const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configure Handlebars engine
app.engine(
  'hbs',
  engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),

    // Custom Handlebars helpers
    helpers: {
      // Helper: returns current year (used in footer)
      currentYear() {
        return new Date().getFullYear();
      },

      // extracts initials from a full name (e.g. "Hok Limheng" -> "HL")
      initials(fullName) {
        if (typeof fullName !== 'string') return '';
        return fullName
          .split(' ')
          .map((part) => part[0])
          .join('');
      },

      // calculates skill bar width percentage label
      skillLevel(level) {
        const levels = {
          beginner: '30%',
          intermediate: '60%',
          advanced: '85%',
          expert: '100%',
        };
        return levels[level] || '50%';
      },

      // capitalizes first letter of a string
      capitalize(str) {
        if (typeof str !== 'string') return str;
        return str.charAt(0).toUpperCase() + str.slice(1);
      },

      // returns true if array has items (used with {{#if}})
      hasItems(arr) {
        return Array.isArray(arr) && arr.length > 0;
      },

      // formats a date range (e.g. "2020 - Present")
      dateRange(start, end) {
        return `${start} – ${end || 'Present'}`;
      },

      // checks equality (used with {{#ifEq}})
      ifEq(a, b, options) {
        return a === b ? options.fn(this) : options.inverse(this);
      },
    },
  })
);

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, images)
app.use(express.static(path.join(__dirname, 'public')));

// ── Resume data (render context) ────────────────────────────────────────────
const resumeData = {
  // Personal info
  name: 'Hok Limheng',
  photo: '/profile_me.jpg',
  title: 'Full-Stack Web Developer',
  email: '2022292hok@aupp.edu.kh',
  phone: '+855 97 607 6677',
  location: 'Phnom Penh, Cambodia',
  github: 'github.com/HokLimheng',
  linkedin: 'linkedin.com/in/hoklimheng',
  // About / summary
  summary:
    'Passionate full-stack web developer with experience building modern, responsive web applications. Currently pursuing a degree at the American University of Phnom Penh (AUPP), with a focus on backend development and cloud technologies.',

  // Is the applicant open to work?
  openToWork: true,

  // Skills grouped by category
  skillGroups: [
    {
      category: 'Frontend',
      skills: [
        { name: 'HTML & CSS', level: 'expert' },
        { name: 'JavaScript', level: 'advanced' },
        { name: 'React.js', level: 'intermediate' },
        { name: 'Vue .js', level: 'beginner' },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js', level: 'advanced' },
        { name: 'Express.js', level: 'advanced' },
        { name: 'REST APIs', level: 'advanced' },
        { name: 'Flask', level: 'beginner' },
        { name: 'PHP', level: 'beginner' },
      ],
    },
    {
      category: 'Database',
      skills: [
        { name: 'MongoDB', level: 'intermediate' },
        { name: 'PostgreSQL', level: 'intermediate' },
        { name: 'MySQL', level: 'beginner' },
      ],
    },
    {
      category: 'Tools & DevOps',
      skills: [
        { name: 'Git & GitHub', level: 'advanced' },
        { name: 'Docker', level: 'beginner' },
        { name: 'Linux', level: 'intermediate' },
      ],
    },
  ],

  // Work experience
  experience: [
    {
      role: 'Web Application Developer',
      company: 'American University of Phnom Penh',
      location: 'Phnom Penh, Cambodia',
      start: '2024',
      end: null, // null = Present
      current: true,
      highlights: [
        'Maintained the school system and currently developing a request engine for institution-wide use',
        'Collaborated in a team of 6 to successfully achieve project objectives.',
      ],
    },
    {
      role: 'Web Developer',
      company: 'Ministry of Post and TeleCommunication',
      location: 'Remote',
      start: '2022',
      end: '2023',
      current: false,
      highlights: [
        'Developed a machine translation platform using HTML, CSS, JavaScript for the frontend, and Node.js (Express.js) with Flask (Python) for the backend, including API design and UI development, and successfully launched it for public use.',
      ],
    },
  ],

  // Education
  education: [
    {
      degree: 'Bachelor of Information Technology ',
      institution: 'American University of Phnom Penh (AUPP)',
      location: 'Phnom Penh, Cambodia',
      start: '2022',
      end: null,
      current: true,
      gpa: '3.6',
    },
    {
      degree: 'Bachelor of Computer Science ',
      institution: 'Fort Hays State University (FHSU)',
      location: 'Hays, Kansas, USA',
      start: '2022',
      end: null,
      current: true,
      gpa: null,
    },
  ],

  // Projects
  projects: [
    {
      name: 'Request Engine',
      description:
        'A web-based request management system for AUPP staff and students, featuring role-based access control, request tracking, and email notifications.',
      tech: ['Vue Js', 'Laravel', 'PostgreSQL'],
    },
    {
      name: 'ScreenWise',
      description:
        'A web application that ranks CVs based on various criteria, helping recruiters find the best candidates.',
      tech: ['Vue Js', 'Flask', 'MySQL'],
    },
    {
      name: 'Translate Kh',
      description:
        'A web application for Khmer-English translation, featuring a user-friendly interface and real-time translation capabilities.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Flask'],
    },
  ],

  // Languages spoken
  languages: [
    { language: 'Khmer', proficiency: 'Native' },
    { language: 'English', proficiency: 'Fluent' },
  ],


};

// ── Routes ───────────────────────────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.render('index', {
    ...resumeData,
    pageTitle: `${resumeData.name} — Resume`,
  });
});

app.listen(PORT, () => {
  console.log(`Resume app running at http://localhost:${PORT}`);
});
