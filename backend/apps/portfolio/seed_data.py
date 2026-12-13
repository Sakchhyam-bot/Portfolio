"""Initial content, collected from the previous sakchhyam.live site and the public
GitHub repositories. Loaded with `python manage.py seed_portfolio`.

Nothing here is invented: where a fact was not available (institution, dates, email,
resume) the field is left empty and can be filled in from the admin.
"""

GITHUB = "https://github.com/SakchhyamRupakheti"

PROFILE = {
    "full_name": "Sakchhyam Rupakheti",
    "headline": "Computer Science student building backend systems with Python and Django.",
    "intro": (
        "I'm a BSc CSIT student in Kathmandu. I build REST APIs and web applications with "
        "Django, and I like knowing how the software underneath actually works, from memory "
        "management in C to authentication flows and database queries."
    ),
    "focus": "Backend development: REST API design, JWT authentication, PostgreSQL and Docker.",
    "location": "Kathmandu, Nepal",
    "availability": "open",
    "availability_note": "Internships and junior developer roles",
    "about_lead": "A developer who actually reads the docs.",
    "about": (
        "I'm a Computer Science and IT student in Kathmandu with a genuine curiosity about how "
        "software works, from memory management in C to building REST APIs with Django.\n\n"
        "My coursework covers data structures, algorithms, applied statistics and computer "
        "architecture. Alongside it I have been working through backend development one project "
        "at a time: first Django's models, views and templates, then REST APIs with Django REST "
        "Framework, token-based authentication, PostgreSQL, and running applications in Docker "
        "containers.\n\n"
        "Most of what I publish on GitHub is small and focused. Each repository exists because I "
        "wanted to understand one thing properly: how a serializer validates input, what is "
        "actually inside a JWT, how a Django app reaches PostgreSQL from inside a container. "
        "Larger projects such as TaskFlow API and EduNepal AI are where those pieces come together."
    ),
    "goals": (
        "Right now I'm most interested in backend development: clean API design, JWT "
        "authentication, containerization with Docker, and making things hold up in production.\n\n"
        "I'm looking for an internship or junior developer role where I can work on a real "
        "codebase, have my code reviewed, and keep learning from more experienced engineers."
    ),
    "email": "",  # not published on the previous site
    "meta_description": (
        "Sakchhyam Rupakheti is a BSc CSIT student and backend-focused developer in Kathmandu, "
        "Nepal, working with Python, Django, REST APIs, PostgreSQL and Docker."
    ),
}

SOCIALS = [
    ("github", "SakchhyamRupakheti", GITHUB),
    ("linkedin", "Sakchhyam Rupakheti", "https://www.linkedin.com/in/sakchhyam-rupakheti-b32947326/"),
    ("instagram", "@__sakchhyam__", "https://www.instagram.com/__sakchhyam__/"),
    ("whatsapp", "+977 9861846432", "https://wa.me/9779861846432"),
]

SKILLS = [
    ("Programming Languages", "Languages I write and study in.", ["Python", "C", "C++", "JavaScript"]),
    ("Backend", "Where most of my project work happens.",
     ["Django", "Django REST Framework", "REST APIs", "JWT Authentication"]),
    ("Frontend", "Enough to build an interface for the APIs I write.",
     ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"]),
    ("Database", "Modelling data and querying it through the ORM and SQL.", ["PostgreSQL", "SQL", "SQLite"]),
    ("Tools", "Version control and containers.", ["Git", "GitHub", "Docker", "Docker Compose"]),
    ("Computer Science", "Fundamentals from my degree.",
     ["Data Structures and Algorithms", "Computer Architecture", "Applied Statistics"]),
]

TIMELINE = [
    # kind, title, organization, period, description
    ("education", "BSc CSIT (Computer Science and Information Technology)", "", "",
     "Undergraduate degree in Kathmandu. Coursework includes data structures and algorithms, "
     "applied statistics and computer architecture."),
    ("milestone", "TaskFlow API", "", "Oct 2026",
     "A task management REST API with JWT login, per-user data, filtering, search and pagination."),
    ("milestone", "JWT authentication, twice", "", "May – Jun 2026",
     "Implemented token login by hand with PyJWT, then again with DRF SimpleJWT to compare the two."),
    ("milestone", "Coursera courses in AI and machine learning", "", "Apr – May 2026",
     "Completed AI Fundamentals (Google), Supervised Machine Learning (DeepLearning.AI and Stanford) "
     "and Fundamentals of Deep Learning (Whizlabs)."),
    ("milestone", "First REST API and PostgreSQL in Docker", "", "Dec 2025",
     "Built a CRUD API with Django REST Framework and a book store running on PostgreSQL with Docker Compose."),
    ("milestone", "Started with Django", "", "Nov 2025",
     "Worked through templates, models and the ORM, a blog with user accounts, and a first Dockerfile."),
    ("milestone", "First public project", "", "Jun 2025",
     "Published a Python voice assistant on GitHub."),
]

PROJECTS = [
    {
        "slug": "edunepal-ai",
        "title": "EduNepal AI",
        "category": "ai_ml",
        "is_featured": True,
        "order": 1,
        "summary": (
            "AI-powered study and career assistant for TU, NEB and +2 students, with a bilingual "
            "Q&A chatbot, an exam readiness predictor and a syllabus assistant."
        ),
        "overview": (
            "EduNepal AI is a full-stack study and career assistant for students in Nepal's TU, "
            "NEB and +2 programmes. It combines a question-answering chatbot, a machine learning "
            "model that estimates exam readiness, a syllabus assistant, and a readiness score for "
            "careers and studying abroad."
        ),
        "problem": (
            "Students preparing for TU and NEB exams work from scattered notes and syllabi, and "
            "most study tools are English-only and not built around the local curriculum."
        ),
        "implementation": (
            "A React and Tailwind CSS frontend talks to a Django REST Framework API backed by "
            "PostgreSQL. The chatbot answers in English and Nepali through Gemini. The syllabus "
            "assistant uses retrieval-augmented generation: syllabus documents are indexed in "
            "ChromaDB and retrieved with LangChain to ground each answer. The exam readiness "
            "predictor uses scikit-learn models (Random Forest and Logistic Regression). The "
            "application is deployed on Render."
        ),
        "features": [
            "Study Q&A chatbot in English and Nepali (Gemini)",
            "Exam readiness predictor (Random Forest and Logistic Regression)",
            "Syllabus assistant using RAG with LangChain and ChromaDB",
            "Career and study-abroad readiness scoring",
        ],
        "technologies": [
            "Django REST Framework", "React", "Tailwind CSS", "Gemini AI", "LangChain",
            "ChromaDB", "scikit-learn", "PostgreSQL", "Render",
        ],
        "github_url": "",  # the previous site linked only to the GitHub profile; no public repository
        "live_url": "https://edunepal-frontend-a9q5.onrender.com",
    },
    {
        "slug": "taskflow-api",
        "title": "TaskFlow API",
        "category": "backend",
        "period": "Oct 2026",
        "is_featured": True,
        "order": 2,
        "summary": (
            "Task management REST API with JWT login, per-user task ownership, filtering, search, "
            "ordering and pagination."
        ),
        "overview": (
            "TaskFlow is a REST API for personal task tracking. Users register, log in with a "
            "JWT, and manage their own tasks through list and detail endpoints. Nobody can read "
            "or change another user's tasks."
        ),
        "problem": (
            "A task API is small enough to finish but touches most of what a real backend needs: "
            "authentication, ownership rules, input validation, query filtering and pagination."
        ),
        "implementation": (
            "Built with Django REST Framework using function-based views. Authentication uses "
            "SimpleJWT with token and refresh endpoints, and IsAuthenticated is the default "
            "permission, so only registration is public. Every query is scoped to request.user, "
            "which means a task belonging to someone else returns 404 instead of leaking its "
            "existence. The list endpoint reads status, search and ordering from the query string "
            "and returns paginated results. Serializers validate titles and run Django's password "
            "validators during registration."
        ),
        "features": [
            "Registration with Django's password validation",
            "JWT access and refresh tokens (SimpleJWT)",
            "Tasks scoped to their owner on every endpoint",
            "Filter by status, search by title, order by creation date",
            "Page-number pagination",
            "Full CRUD with GET, POST, PUT, PATCH and DELETE and correct status codes",
        ],
        "challenges": (
            "Owner is a read-only serializer field that the view sets from the authenticated "
            "user, so a client cannot create tasks on someone else's behalf. The project "
            "currently runs on SQLite; moving it to PostgreSQL and adding automated tests are the "
            "next steps."
        ),
        "technologies": ["Python", "Django", "Django REST Framework", "SimpleJWT", "SQLite"],
        "github_url": f"{GITHUB}/TaskFlow-API",
        "code_excerpt_path": "tasks/views.py",
        "code_excerpt": '''@api_view(["GET", "POST"])
def task_list(request):
    if request.method == "GET":
        tasks = Task.objects.filter(owner=request.user)

        task_status = request.query_params.get("status")
        if task_status:
            tasks = tasks.filter(status=task_status)

        search = request.query_params.get("search")
        if search:
            tasks = tasks.filter(title__icontains=search)

        paginator = PageNumberPagination()
        paginator.page_size = 5
        page = paginator.paginate_queryset(tasks, request)
        serializer = TaskSerializer(page, many=True)
        return paginator.get_paginated_response(serializer.data)''',
    },
    {
        "slug": "jwt-authentication",
        "title": "JWT Authentication",
        "category": "backend",
        "period": "May 2026",
        "is_featured": True,
        "order": 3,
        "summary": (
            "Register and login API that issues JSON Web Tokens by hand with PyJWT, on top of a "
            "custom email-based user model."
        ),
        "overview": (
            "A small authentication service written to understand what a JWT library does. "
            "Instead of using a ready-made package, the login view builds the token payload, "
            "signs it and returns it."
        ),
        "problem": (
            "Libraries such as SimpleJWT hide the token lifecycle. Writing the flow manually "
            "makes the payload, expiry and signature explicit."
        ),
        "implementation": (
            "A custom user model extends AbstractBaseUser and logs in with email instead of a "
            "username. Registration goes through a DRF serializer that keeps the password "
            "write-only. The login view checks the password hash, builds a payload with the user "
            "id, issued-at time and a 12-hour expiry, signs it with HS256 using PyJWT, and returns "
            "it both in the response body and as an HttpOnly cookie. CORS is enabled with "
            "django-cors-headers so a separate frontend can call the API."
        ),
        "features": [
            "Custom user model with email login",
            "Register and login endpoints (DRF APIView)",
            "HS256 tokens with a 12-hour expiry, signed with PyJWT",
            "Token delivered as an HttpOnly cookie",
            "CORS support for a separate frontend",
        ],
        "challenges": (
            "This is a learning project and the signing key is a constant in the code. A deployed "
            "version would read it from the environment and add token refresh, which is what the "
            "SimpleJWT demo and TaskFlow API do."
        ),
        "technologies": ["Python", "Django", "Django REST Framework", "PyJWT", "django-cors-headers", "SQLite"],
        "github_url": f"{GITHUB}/JSON-web-token",
        "code_excerpt_path": "users/views.py",
        "code_excerpt": '''payload = {
    'id': user.id,
    'exp': datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=12),
    'iat': datetime.datetime.now(datetime.timezone.utc)
}

token = jwt.encode(payload, 'secret', algorithm='HS256')

response = Response()
response.set_cookie(key='jwt', value=token, httponly=True)
response.data = {'jwt': token}
return response''',
    },
    {
        "slug": "book-store",
        "title": "Book Store",
        "category": "web",
        "period": "Dec 2025",
        "is_featured": True,
        "order": 4,
        "summary": (
            "Django book store running on PostgreSQL in Docker, with a custom user model and "
            "email-based sign-up through django-allauth."
        ),
        "overview": (
            "A server-rendered book store with book list and detail pages and a complete account "
            "flow. It is the first project where the whole stack, application and database, runs "
            "in containers."
        ),
        "implementation": (
            "Docker Compose starts two services: the Django application and a PostgreSQL 15 "
            "database with a named volume. Settings such as the secret key, debug flag and "
            "database URL come from environment variables. Books use UUID primary keys so URLs do "
            "not expose sequential ids. Accounts use a custom user model and django-allauth "
            "configured for email login without usernames, with forms rendered by crispy-forms "
            "and Bootstrap 5."
        ),
        "features": [
            "Book list and detail pages with class-based views",
            "PostgreSQL database in Docker Compose",
            "Custom user model with email sign-up, login and logout (django-allauth)",
            "UUID primary keys for books",
            "Configuration through environment variables",
        ],
        "technologies": [
            "Python", "Django", "PostgreSQL", "Docker", "Docker Compose", "django-allauth", "Bootstrap 5",
        ],
        "github_url": f"{GITHUB}/Book-Store",
    },
    {
        "slug": "portfolio",
        "title": "Portfolio Website and API",
        "category": "web",
        "order": 5,
        "summary": (
            "This website: a React frontend on a Django REST Framework API, with content, contact "
            "messages and uploads managed from an admin."
        ),
        "overview": (
            "The site you are reading. Projects, certificates, skills and profile text are stored "
            "in PostgreSQL and served through a REST API, so the content can be updated without "
            "editing code."
        ),
        "implementation": (
            "The frontend is a React application built with Vite, Tailwind CSS and React Router. "
            "The backend is a Django project split into apps for the profile, projects, "
            "certificates, contact and accounts. The contact form posts to a rate-limited API "
            "endpoint that validates input, stores the message and can send an email "
            "notification. A JWT-protected inbox lets the site owner read messages, and Django "
            "Admin handles the rest of the content."
        ),
        "features": [
            "REST API for profile, projects and certificates",
            "Contact form with validation, rate limiting and a spam honeypot",
            "JWT-protected message inbox",
            "Content managed through Django Admin",
            "Dark and light themes",
        ],
        "technologies": [
            "React", "Tailwind CSS", "Django", "Django REST Framework", "PostgreSQL", "JWT", "Docker",
        ],
        "github_url": "https://github.com/Sakchhyam-bot/Portfolio",
        "live_url": "https://sakchhyam.live/",
    },
    {
        "slug": "drf-student-api",
        "title": "Django REST Framework API",
        "category": "backend",
        "period": "Dec 2025",
        "order": 6,
        "summary": (
            "CRUD API for student records built with DRF function-based views and a serializer "
            "with custom validation rules."
        ),
        "overview": (
            "A first REST API: endpoints to list, create, update and delete student records, "
            "returning JSON instead of rendered templates."
        ),
        "implementation": (
            "Views use the @api_view decorator, one per operation. A ModelSerializer handles "
            "conversion between model instances and JSON and adds object-level validation: age "
            "must be at least 18 and names may not contain digits. Updates are partial, so a "
            "client can send only the fields that changed."
        ),
        "features": [
            "List, create, update and delete endpoints",
            "ModelSerializer with custom validate() rules",
            "Partial updates",
        ],
        "technologies": ["Python", "Django", "Django REST Framework", "SQLite"],
        "github_url": f"{GITHUB}/Django_restframework",
        "code_excerpt_path": "core/home/serializers.py",
        "code_excerpt": '''def validate(self, data):
    if data['age'] < 18:
        raise serializers.ValidationError({'error': 'age cannot be less than 18'})

    if data['name']:
        for n in data['name']:
            if n.isdigit():
                raise serializers.ValidationError({'error': 'name cannot be in number'})
    return data''',
    },
    {
        "slug": "simplejwt-demo",
        "title": "SimpleJWT Demo",
        "category": "backend",
        "period": "Jun 2026",
        "order": 7,
        "summary": (
            "Minimal DRF project showing a public endpoint next to one protected by SimpleJWT "
            "token authentication."
        ),
        "overview": (
            "The same idea as the hand-written JWT project, this time using the standard "
            "library. Two endpoints make the difference visible: one open to anyone, one that "
            "requires a valid access token and greets the authenticated user."
        ),
        "implementation": (
            "Function-based views with @permission_classes: AllowAny for the public route and "
            "IsAuthenticated for the protected one, which reads the user from the verified token."
        ),
        "features": ["Public and protected endpoints", "Token authentication with SimpleJWT"],
        "technologies": ["Python", "Django", "Django REST Framework", "SimpleJWT"],
        "github_url": f"{GITHUB}/JWT_Generator",
    },
    {
        "slug": "blog-platform",
        "title": "Blog Platform",
        "category": "web",
        "period": "Nov 2025",
        "order": 8,
        "summary": (
            "Django blog with user sign-up and login, where posts can be created and edited "
            "through generic class-based views."
        ),
        "overview": (
            "A server-rendered blog: a list of posts, a page for each post, and forms to write "
            "and edit them. Visitors can create an account and log in."
        ),
        "implementation": (
            "Posts are a Django model with a foreign key to the author. The pages are built from "
            "generic class-based views (ListView, DetailView, CreateView and UpdateView) with "
            "templates that extend a shared base layout. Sign-up uses Django's UserCreationForm "
            "and login uses the built-in authentication views."
        ),
        "features": [
            "Post list and detail pages",
            "Create and edit forms",
            "User sign-up, login and logout",
            "Template inheritance",
        ],
        "technologies": ["Python", "Django", "HTML", "CSS", "SQLite"],
        "github_url": f"{GITHUB}/BLOG",
    },
    {
        "slug": "docker-setup",
        "title": "Docker Setup",
        "category": "other",
        "period": "Nov 2025",
        "order": 9,
        "summary": "Minimal Django project containerized with a Dockerfile and Docker Compose.",
        "overview": (
            "A starting point for running Django in a container, kept deliberately small so the "
            "Docker parts are easy to read."
        ),
        "implementation": (
            "The Dockerfile starts from a slim Python image, sets the usual Python environment "
            "variables, installs requirements and copies the project. Docker Compose builds the "
            "image, maps port 8000 and mounts the source directory so code changes show up "
            "without rebuilding."
        ),
        "features": ["Dockerfile on a slim Python base image", "Docker Compose service with a bind mount"],
        "technologies": ["Docker", "Docker Compose", "Python", "Django"],
        "github_url": f"{GITHUB}/Docker-Setup",
    },
    {
        "slug": "voice-assistant",
        "title": "Voice Assistant",
        "category": "ai_ml",
        "period": "Jun 2025",
        "order": 10,
        "summary": (
            "Python voice assistant that wakes on a keyword, runs spoken commands and passes "
            "everything else to an OpenAI model."
        ),
        "overview": (
            "Jarvis is a desktop voice assistant. It listens for its wake word, then opens "
            "websites, plays songs from a small music library, reads news headlines aloud, or "
            "answers a general question."
        ),
        "implementation": (
            "The SpeechRecognition library captures microphone audio and converts it to text, "
            "and pyttsx3 speaks the replies. Known commands are matched in a simple dispatcher; "
            "headlines come from a news API over HTTP; anything unrecognised is sent to an OpenAI "
            "chat model and the answer is read back."
        ),
        "features": [
            "Wake word activation",
            "Opens websites and plays music by voice",
            "Reads top news headlines",
            "Falls back to an OpenAI model for general questions",
        ],
        "technologies": ["Python", "SpeechRecognition", "pyttsx3", "OpenAI API", "Requests"],
        "github_url": f"{GITHUB}/Voice-Assistant",
    },
    {
        "slug": "django-database",
        "title": "Django Database",
        "category": "web",
        "period": "Nov 2025",
        "order": 11,
        "summary": "Message board app covering Django models, migrations and ORM queries.",
        "overview": (
            "A foundation project: a Post model stored in the database and listed on the home "
            "page through a ListView."
        ),
        "technologies": ["Python", "Django", "ORM", "SQLite"],
        "github_url": f"{GITHUB}/Django-database",
    },
    {
        "slug": "django-static-template-demo",
        "title": "Django Static Template Demo",
        "category": "web",
        "period": "Dec 2025",
        "order": 12,
        "summary": "Demonstrates static file serving and templates in a Django app.",
        "overview": "A single Django app that renders a template and serves its own stylesheet from the static directory.",
        "technologies": ["Python", "Django", "HTML", "CSS"],
        "github_url": f"{GITHUB}/django-static-template-demo",
    },
    {
        "slug": "django-basic",
        "title": "Django Basics",
        "category": "web",
        "period": "Nov 2025",
        "order": 13,
        "summary": "Home and about pages built with TemplateView and a shared base template.",
        "overview": "The first Django project in the series: URL routing, class-based template views and template inheritance.",
        "technologies": ["Python", "Django", "HTML"],
        "github_url": f"{GITHUB}/django-basic",
    },
]

CERTIFICATES = [
    {
        "title": "Fundamentals of Deep Learning",
        "issuer": "Whizlabs",
        "platform": "Coursera",
        "issued_on": "2026-05-19",
        "category": "ai_ml",
        "credential_id": "SHI56MTG849E",
        "verify_url": "https://coursera.org/share/beda5321bda3a12dfa50ad813ff49a34",
        "image": "cert-deep-learning.webp",
    },
    {
        "title": "Supervised Machine Learning: Regression and Classification",
        "issuer": "DeepLearning.AI and Stanford University",
        "platform": "Coursera",
        "issued_on": "2026-05-02",
        "category": "ai_ml",
        "credential_id": "NVSZ9AHNSR5U",
        "verify_url": "https://coursera.org/share/68f766417da6d0e46055f68e97d799ac",
        "image": "cert-supervised-ml.webp",
    },
    {
        "title": "AI Fundamentals",
        "issuer": "Google",
        "platform": "Coursera",
        "issued_on": "2026-04-27",
        "category": "ai_ml",
        "credential_id": "VYIEVXW5GO5H",
        "verify_url": "https://coursera.org/share/00f8f155cf6e82e9b0f7c261c317d4e8",
        "image": "cert-ai-fundamentals.webp",
    },
]
