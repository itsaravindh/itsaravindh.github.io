// let menus =[
//     {
//         title:"home",
//         href:"#home",
//         icon:'<i class="fa-solid fa-house"></i>'
//     },
//     {
//         title:"education",
//         href:"#education",
//         icon:'<i class="fa-solid fa-graduation-cap"></i>'
//     },
//     {
//         title:"skills",
//         href:"#skills",
//         icon:'<i class="fa-solid fa-code"></i>'
//     },
//     {
//         title:"projects",
//         href:"#projects",
//         icon:'<i class="fa-solid fa-laptop-code"></i>'
//     },
//     {
//         title:"achivements",
//         href:"#achivements",
//         icon:'<i class="fa-regular fa-star"></i>'
//     }
// ];

// let education =[
//     {
//         icon:"fa-graduation-cap",
//         title:"PG",
//         degree:"Master of Computer Science",
//         institute:"bishop heber college (autonomous)",
//         location:"tiruchirappalli",
//         duration:"2024-2026",
//         score:"GPA : 7.9",
//     },
//     {
//         icon:"fa-building-columns",
//         title:"UG",
//         degree:"Bachelor of Computer Science",
//         institute:"government arts college (autonomous)",
//         location:"kumbakonam",
//         duration:"2021-2024",
//         score:"GPA : 8.3",
//     },
//     {
//         icon:"fa-book-open",
//         title:"HSC",
//         degree:"Higher Secondary School",
//         institute:"fatima matric hr sec school",
//         location:"jayankondam",
//         duration:"2019-2021",
//         score:"percentage : 86",
//     },
//     {
//         icon:"fa-school",
//         title:"SSLC",
//         degree:"Secondary School",
//         institute:"fatima matric hr sec school",
//         location:"jayankondam",
//         duration:"2018-2019",
//         score:"percentage : 78.2",
//     }
// ];

// let pgmlangs =[
//     {
//         icon:'<i class="fa-brands fa-html5 text-orange-500 mr-2"></i>',
//         title:"HTML"
//     },
//     {
//         icon:'<i class="fa-brands fa-css3-alt text-blue-500 mr-2"></i>',
//         title:"CSS"
//     },
//     {
//         icon:'<i class="fa-brands fa-js text-yellow-400 mr-2"></i>',
//         title:"Java Script"
//     },
//     {
//         icon:'<i class="fa-brands fa-php text-indigo-600"></i>',
//         title:"PHP"
//     },
//     {
//         icon:'<i class="fa-brands fa-java text-red-600 mr-2"></i>',
//         title:"Java"
//     },
// ];

// let database =[
//     {
//         icon:'<i class="fa-solid fa-database text-green-600 mr-2"></i>',
//         title:"MongoDB"
//     },
//     {
//         icon:'<i class="fa-solid fa-database text-blue-600 mr-2"></i>',
//         title:"SQL"
//     },
//     {
//         icon:'<i class="fa-solid fa-database text-orange-500 mr-2"></i>',
//         title:"MySQL"
//     },
    
// ];

// let library =[
//     {
//         icon:'<i class="fa-brands fa-react text-cyan-400 mr-2"></i>',
//         title:"React.js"
//     }
//     ,
//     {
//         icon:'<i class="fa-brands fa-node-js text-green-600 mr-2"></i>',
//         title:"Node.js"
//     },
//     {
//         icon:'<i class="fa-solid fa-server text-gray-700 mr-2"></i>',
//         title:"Express.js"
//     },
//     {
//         icon:'<i class="fa-solid fa-leaf text-green-500 mr-2"></i>',
//         title:"Spring Boot"
//     },
//     {
//         icon:'<i class="fa-solid fa-wind text-sky-400 mr-2"></i>',
//         title:"TailwindCSS"
//     }
// ];

// let tools =[
//     {
//         icon:'<i class="fa-brands fa-git-alt text-red-500 mr-2"></i>',
//         title:"git"
//     },
//     {
//         icon:'<i class="fa-brands fa-github text-black mr-2"></i>',
//         title:"Git-Hub"
//     },
//     {
//         icon:'<i class="fa-brands fa-figma text-pink-500 mr-2"></i>',
//         title:"Figma"
//     },
//     {
//         icon:'<i class="fa-solid fa-code text-blue-500 mr-2"></i>',
//         title:"VS Code"
//     },
//     {
//         icon:'<i class="fa-solid fa-server text-orange-600 mr-2"></i>',
//         title:"xampp"
//     }
// ]
// let project =[];

// let achievements =[];

// let contact =[
//     {
//         label: "Phone",
//         icon:'<i class="fa-solid fa-phone"></i>',
//         title:"+91 9363302574",
//         href:""
//     },
//     {
//         label: "Mail",
//         icon:'<i class="fa-solid fa-envelope"></i>',
//         title:"taravindh1801@gmail.com",
//         href:""
//     },
//     {
//         label: "LinkedIn",
//         icon:'<i class="fa-brands fa-linkedin-in"></i>',
//         title:"https://www.linkedin.com/in/aravindh1801",
//         href:"https://www.linkedin.com/in/aravindh1801"
//     },
//     {
//         label:"Git-Hub",
//         icon:'<i class="fa-brands fa-github"></i>',
//         title:"https://github.com/itsaravindh",
//         href:"https://github.com/itsaravindh"
//     },
// ];

// let skill = document.querySelector('.skill');

// const menuBtn = document.getElementById("menuBtn");
// const mobileMenu = document.getElementById("mobileMenu");
// const icon = menuBtn.querySelector("i");
// const menu = document.querySelector('.mobilemenus');
// menus.map((i,k)=>
// {
//     let a = document.createElement('a');
//     a.innerHTML=i.icon+i.title;
//     a.href=i.href;        
//     a.className='flex gap-1 capitalize items-center mobile-link hover:text-blue-600'
//     menu.append(a);
// })

// menuBtn.addEventListener("click", () => {
//     mobileMenu.classList.toggle("hidden");

//     if (mobileMenu.classList.contains("hidden")) {
//         icon.classList.remove("fa-xmark");
//         icon.classList.add("fa-bars");
//     } else {
//         icon.classList.remove("fa-bars");
//         icon.classList.add("fa-xmark");
//     }
// });

// document.querySelectorAll(".mobile-link").forEach(link => {
//     link.addEventListener("click", () => {
//         mobileMenu.classList.add("hidden");
//         icon.classList.remove("fa-xmark");
//         icon.classList.add("fa-bars");
//     });
// });

// function menusRender()
// {
//     let menu = document.querySelector('.menus');
//     menus.map((i,k)=>
//     {
//         let a = document.createElement('a');
//         a.innerHTML=i.icon+i.title;
//         a.href=i.href;
//         a.className='flex gap-1 items-center hover:text-blue-600 transition';
//         menu.append(a);
//     })
// }
// menusRender();

// function educationRender()
// {
//     let edu = document.querySelector('.education');
//     let tem = document.getElementById('template');

//     education.map((i,j)=>
//     {
//         let clone = tem.content.cloneNode(true);
//         clone.querySelector('.title').textContent=i.title;
//         clone.querySelector('.degree').textContent=i.degree;
//         clone.querySelector('.institute').textContent=i.institute;
//         clone.querySelector('.location').textContent=i.location;
//         clone.querySelector('.duration').textContent=i.duration;
//         clone.querySelector('.score').textContent=i.score;
//         clone.querySelector('.iconedu').classList.add(i.icon);
//         edu.appendChild(clone);
//     })
// }
// educationRender();

// function skilRender()
// {
//     let pgmlang = document.querySelector('.pgmlang');
//     let frmlib = document.querySelector('.frmlib');
//     let db = document.querySelector('.db');
//     let tool = document.querySelector('.tools');

//     pgmlangs.map((i,j)=>
//     {
//         let span = document.createElement('span');
//         span.innerHTML=i.icon+i.title;
//         span.className='skill';
//         pgmlang.append(span);
//     })
//     library.map((i,j)=>
//     {
//         let span = document.createElement('span');
//         span.innerHTML=i.icon+i.title;
//         span.className='skill';
//         frmlib.append(span);
//     })
//     database.map((i,j)=>
//     {
//         let span = document.querySelector('span');
//         span.innerHTML=i.icon+""+i.title;
//         span.className='skill';
//         db.append(span);
//     })
//     tools.forEach((i,k)=>
//     {
//         let span = document.createElement('span');
//         span.innerHTML=i.icon+i.title;
//         span.className='skill';
//         tool.append(span);
//     })
    
// }
// skilRender();

// function contactRender()
// {
//     let info = document.getElementById('cinfo');
//     let temp = document.getElementById('contactTemplate');
//     contact.map((i,k)=>
//     {
//         let clone = temp.content.cloneNode(true);
//         clone.querySelector(".label").innerHTML = i.label;
//         clone.querySelector(".icon").innerHTML=i.icon;
//         const link = clone.querySelector(".value");
//         link.textContent = i.title;
//         link.href = i.href;

//     if (i.label !== "Phone") {
//         link.target = "_blank";
//     }

//     info.appendChild(clone);
//     })
// }
// contactRender();

const menus = [
    {
        title:"home",
        href:"#home"
    },
    {
        title:"education",
        href:"#education"
    },
    {
        title:"skills",
        href:"#skills"
    },     
    {
        title:"projects",
        href:"#projects"
    },
    {
        title:"achievements",
        href:"#achievements"
    },
    {
        title:"contact",
        href:"#contact"
    }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               
]

const education =[
    {
        icon:"fa-graduation-cap",
        degree:"Master of Computer Science",
        institute:"bishop heber college (autonomous)",
        location:"tiruchirappalli",
        duration:"2024–2026",
        score:"GPA : 7.9",
    },
    {
        icon:"fa-building-columns",
        degree:"Bachelor of Computer Science",
        institute:"government arts college (autonomous)",
        location:"kumbakonam",
        duration:"2021–2024",
        score:"GPA : 8.3",
    },
    {
        icon:"fa-book-open",
        degree:"Higher Secondary School",
        institute:"fatima matric hr sec school",
        location:"jayankondam",
        duration:"2019–2021",
        score:"score : 86%",
    },
    {
        icon:"fa-school",
        degree:"Secondary School",
        institute:"fatima matric hr sec school",
        location:"jayankondam",
        duration:"2018–2019",
        score:"score : 78%",
    }
]

const skills = [
    {
        category:"frontend",
        titleicon:`<i data-lucide="code" class="w-5 h-5 text-primary"></i>`,
        skill:[
            {
                title:"HTML",
                icon:"./Files/images/html.png",
                alt:"html logo"
            },
            {
                title:"CSS",
                icon:"./Files/images/css.png",
                alt:"css logo"
            },
            {
                title:"JavaScript",
                icon:"./Files/images/js.png",
                alt:"javascript logo"
            },
            {
                title:"React.js",
                icon:"./Files/images/react.png",
                alt:"react.js logo"
            },
            {
                title:"Tailwind CSS",
                icon:"./Files/images/tailwindcss.png",
                alt:"tailwindcss logo"
            },
            ]
    },
    {
        category:"backend",
        titleicon:`<i data-lucide="server" class="w-5 h-5 text-indigoCustom"></i>`,
        skill:[
            {
                title:"Node.js",
                icon:"./Files/images/node.png",
                alt:"node.js logo"
            },
            {
                title:"Express.js",
                icon:"./Files/images/express.png",
                alt:"express.js logo"
            },
            {
                title:"Java",
                icon:"./Files/images/java.png",
                alt:"java logo"
            },
            {
                title:"PHP",
                icon:"./Files/images/php.png",
                alt:"php logo"
            },
            {
                title:"Spring Boot",
                icon:"./Files/images/springboot.png",
                alt:"springboot logo"
            }
            ]
    },
    {
        category:"database",
        titleicon:`<i data-lucide="database" class="w-5 h-5 text-violetCustom"></i>`,
        skill:[
            {
                title:"MongoDB",
                icon:"./Files/images/mongodb.png",
                alt:"mongodb logo"
            },
            {
                title:"MySQL",
                icon:"./Files/images/mysql.png",
                alt:"mysql logo"
            },
            {
                title:"PostgreSQL",
                icon:"./Files/images/postgresql.png",
                alt:"postgresql logo"
            }
            ]
    },
    {
        category:"tools",
        titleicon:`<i data-lucide="wrench" class="w-5 h-5 text-emerald-500"></i>`,
        skill:[
            {
                title:"Git-Hub",
                icon:"./Files/images/figma.png",
                alt:"github logo"
            },
            {
                title:"Eclipse",
                icon:"./Files/images/vscode.png",
                alt:"eclipse logo"
            },
            {
                title:"VS Code",
                icon:"./Files/images/vscode.png",
                alt:"vs-code logo"
            },
            {
                title:"Figma",
                icon:"./Files/images/figma.png",
                alt:"figma logo"
            }
            ]
    }

]


function menuBarRender()
{
  const navbar = document.querySelector('.navbar');
  menus.forEach((e,i)=>
  {
    const a = document.createElement('a');
    a.href=e.href;
    a.textContent=e.title;
    a.className='nav-link';
    navbar.appendChild(a);
  })
  const mobilenavbar = document.querySelector('.mobilenavbar');
  menus.forEach((e,i)=>
  {
    const a = document.createElement('a');
    a.href=e.href;
    a.textContent=e.title;
    a.className='mobile-nav-link';
    mobilenavbar.appendChild(a);
  })
  
}
menuBarRender();

function educationRender()
{
    const educationcard = document.querySelector('.educationcard');
    education.forEach((e,i)=>
    {
        const div = document.createElement('div');
        div.innerHTML=`
                    <div class="glass-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 reveal-up">
                    <div class="flex items-center gap-4">
                        <div class="icon-wrapper flex-shrink-0"><i class="fa-solid ${e.icon} w-5 h-5 text-indigoCustom"></i></div>
                        <div>
                            <h3 class="text-xl font-bold">${e.degree}</h3>
                            <p class="text-lightSecondary dark:text-darkSecondary text-sm font-medium capitalize">${e.institute}</p>
                            <p class="text-lightSecondary dark:text-darkSecondary text-sm font-medium capitalize">${e.location}</p>
                        </div>
                    </div>
                    <div class="flex flex-col gap-4">
                        <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold whitespace-nowrap">${e.duration}</span>
                    <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold whitespace-nowrap">${e.score}</span>
                    </div>
                </div>`
        educationcard.appendChild(div);
    })
}
educationRender();

function skillRender() {
    const skillcard = document.querySelector('.skillcard');

    skills.forEach((e, i) => {
        const div = document.createElement('div');

        div.className = "h-full";

        div.innerHTML = `
            <div class="skill-category-card reveal-up h-full min-h-[280px] flex flex-col">
                <h3 class="skill-category-title flex items-center capitalize mb-5">
                    ${e.titleicon + e.category}
                </h3>

                <div class="space-y-3 flex-1">
                    ${e.skill.map(s => `
                        <div class="skill-item">
                            <div class="flex items-center gap-3">
                                <img src="${s.icon}" alt="${s.alt}" class="h-6 w-6"/>
                                <span>${s.title}</span>
                            </div>
                            <span class="skill-level">90%</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        skillcard.appendChild(div);
    });
}

skillRender();
// Database of Projects for Modal Rendering
const projectsData = {
    1: {
        img:"./Files/images/e-commerce.png",
        title: "E-Commerce Website",
        description: "A full-featured e-commerce platform allowing users to browse products, filter by category, manage cart contents, and proceed through checkout.",
        features: [
            "User authentication with encrypted credentials",
            "Dynamic product catalog with keyword search and price filters",
            "Interactive cart state management",
            "Order summary calculation with taxation and discounts"
        ],
        technologies: ["React Js", "CSS3", "Tailwind CSS"],
        challenges: "Ensuring state synchronization between client cart actions and real-time backend inventory numbers.",
        solutions: "Implemented RESTful validation middleware to check stock availability prior to final checkout submission.",
        github: "https://github.com/itsaravindh/shopsphere",
        demo: "https://itsaravindh.github.io/shopsphere/"
    },
    2: {
    img:"./Files/images/emi.png",
    title: "EMI Calculator",
    description: "A responsive and user-friendly EMI Calculator application built with React to calculate monthly loan installments and understand loan repayment details.",

    features: [
        "Calculate monthly EMI based on loan amount, interest rate, and tenure",
        "Real-time EMI calculation when input values change",
        "Display total interest payable and total repayment amount",
        "Interactive loan input fields with validation",
        "Visual breakdown of principal and interest using charts",
        "Responsive design for desktop, tablet, and mobile devices"
    ],

    technologies: [
        "HTML5",
        "CSS3",
        "JavaScript ES6+",
        "React.js",
    ],

    challenges: "Implementing accurate EMI calculations and dynamically updating loan repayment details whenever users modify input values.",

    solutions: "Implemented the standard EMI formula using React state management to calculate monthly installments, total interest, and total repayment dynamically with input validation.",

    github: "https://github.com/itsaravindh/EMI-React",
    demo: "https://itsaravindh.github.io/EMI-React"
},
    3: {
        img:"./Files/images/taskmanager.png",
        title: "Task Management App",
        description: "An intuitive task management tool designed to track everyday routines, priority items, and completion statuses.",
        features: [
            "Interactive task Creation and Editing",
            "Status filtering (Pending, In Progress, Completed)",
            "Local storage state backup"
        ],
        technologies: ["HTML5", "CSS3", "JavaScript ES6+"],
        challenges: "Persisting task updates cleanly without a full backend service.",
        solutions: "Utilized browser LocalStorage serialization with unique key generation algorithms.",
        github: "https://github.com/itsaravindh/todo-manager",
        demo: "https://itsaravindh.github.io/todo-manager"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // 1. Theme Toggle Logic (Light / Dark Mode Persistence)
    const themeToggles = [document.getElementById('theme-toggle'), document.getElementById('theme-toggle-mobile')];
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlElement.classList.add('dark');
    } else {
        htmlElement.classList.remove('dark');
    }

    themeToggles.forEach(toggle => {
        if (!toggle) return;
        toggle.addEventListener('click', () => {
            if (htmlElement.classList.contains('dark')) {
                htmlElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
            } else {
                htmlElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    });

    // 2. Responsive Mobile Navigation Menu
    const menuBtn = document.getElementById('menu-btn');
    const menuCloseBtn = document.getElementById('menu-close-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMobileMenu = (show) => {
        if (show) {
            mobileMenu.classList.remove('hidden');
        } else {
            mobileMenu.classList.add('hidden');
        }
    };

    if (menuBtn) menuBtn.addEventListener('click', () => toggleMobileMenu(true));
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', () => toggleMobileMenu(false));
    mobileNavLinks.forEach(link => link.addEventListener('click', () => toggleMobileMenu(false)));

    // 3. Scroll Reveal Animation using IntersectionObserver
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

    // 4. Active Navigation Indicator on Scroll & Navbar Glass Shrink
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY;

        // Back To Top Visibility
        if (scrollPosition > 400) {
            backToTopBtn.classList.remove('opacity-0', 'invisible');
            backToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            backToTopBtn.classList.add('opacity-0', 'invisible');
            backToTopBtn.classList.remove('opacity-100', 'visible');
        }

        // Active Section
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 6. Project Details Modal Window
    const modal = document.getElementById('project-modal');
    const modalContent = document.getElementById('modal-content');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const detailBtns = document.querySelectorAll('.btn-details');

    const openModal = (projectId) => {
        const data = projectsData[projectId];
        if (!data) return;

        modalBody.innerHTML = `
            <img src="${data.image}" alt="${data.title}" class="w-full h-56 sm:h-64 object-cover rounded-xl mb-6" onerror="this.src='https://via.placeholder.com/600x400/1E293B/F8FAFC?text=${encodeURIComponent(data.title)}'">
            <h3 class="text-2xl font-bold mb-3">${data.title}</h3>
            <p class="text-lightSecondary dark:text-darkSecondary text-sm mb-6 leading-relaxed">${data.description}</p>
            
            <div class="mb-6">
                <h4 class="font-bold text-sm mb-2 text-primary">Key Features</h4>
                <ul class="list-disc list-inside text-sm space-y-1 text-lightSecondary dark:text-darkSecondary">
                    ${data.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>

            <div class="mb-6">
                <h4 class="font-bold text-sm mb-2 text-primary">Technologies Used</h4>
                <div class="flex flex-wrap gap-2">
                    ${data.technologies.map(t => `<span class="badge">${t}</span>`).join('')}
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-sm">
                <div class="p-4 rounded-xl bg-slate-100 dark:bg-darkSurface">
                    <h5 class="font-bold text-xs uppercase text-indigoCustom mb-1">Challenge</h5>
                    <p class="text-xs text-lightSecondary dark:text-darkSecondary">${data.challenges}</p>
                </div>
                <div class="p-4 rounded-xl bg-slate-100 dark:bg-darkSurface">
                    <h5 class="font-bold text-xs uppercase text-emerald-500 mb-1">Solution</h5>
                    <p class="text-xs text-lightSecondary dark:text-darkSecondary">${data.solutions}</p>
                </div>
            </div>

            <div class="flex gap-4 pt-2">
                <a href="${data.github}" target="_blank" class="btn-primary flex-1 text-center text-sm py-2.5">GitHub Repository</a>
                <a href="${data.demo}" target="_blank" class="btn-outline flex-1 text-center text-sm py-2.5">Live Demo</a>
            </div>
        `;

        modal.classList.remove('opacity-0', 'pointer-events-none');
        modalContent.classList.remove('scale-95');
        modalContent.classList.add('scale-100');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.add('opacity-0', 'pointer-events-none');
        modalContent.classList.remove('scale-100');
        modalContent.classList.add('scale-95');
        document.body.style.overflow = 'auto';
    };

    detailBtns.forEach(btn => {
        btn.addEventListener('click', () => openModal(btn.getAttribute('data-project')));
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('opacity-0')) {
            closeModal();
        }
    });

    // 7. Client-side Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');

            // Helper Error Functions
            const setError = (element, msg) => {
                const errorSpan = document.getElementById(`${element.id}-error`);
                if (errorSpan) errorSpan.textContent = msg;
                element.classList.add('border-rose-500');
                isValid = false;
            };

            const clearError = (element) => {
                const errorSpan = document.getElementById(`${element.id}-error`);
                if (errorSpan) errorSpan.textContent = '';
                element.classList.remove('border-rose-500');
            };

            // Validations
            if (!name.value.trim()) setError(name, 'Name is required');
            else clearError(name);

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) setError(email, 'Email is required');
            else if (!emailRegex.test(email.value.trim())) setError(email, 'Please enter a valid email');
            else clearError(email);

            if (!subject.value.trim()) setError(subject, 'Subject is required');
            else clearError(subject);

            if (!message.value.trim()) setError(message, 'Message is required');
            else clearError(message);

            if (isValid) {
                formStatus.className = "p-4 rounded-xl text-sm font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20";
                formStatus.textContent = "Thank you! Your message has been sent successfully.";
                formStatus.classList.remove('hidden');

                contactForm.reset();
                setTimeout(() => formStatus.classList.add('hidden'), 5000);
            }
        });
    }
});

