import type { Language } from "./language-context";

export type HomeFeatureItem = {
  title: string;
  description: string;
};

export type HowItWorksStep = {
  title: string;
  description: string;
};

export type DifferentiationPoint = {
  before: string;
  after: string;
  description: string;
};

export type AppMessages = {
  ui: {
    navHome: string;
    navDocs: string;
    navPricing: string;
    footerTagline: string;
    languageLabel: string;
    languageRu: string;
    languageEn: string;
    languageEs: string;
  };
  home: {
    badgeText: string;
    heroTitle: string;
    heroDescription: string;
    ctaGetStarted: string;
    ctaOpenDocs: string;
    ctaDemo: string;
    news: {
      title: string;
      description: string;
      githubCta: string;
      pricingCta: string;
    };
    problemTitle: string;
    problemDescription: string;
    problemPoints: string[];
    solutionTitle: string;
    solutionDescription: string;
    solutionPoints: string[];
    mainFeatures: {
      title: string;
      description: string;
      items: HomeFeatureItem[];
    };
    howItWorksTitle: string;
    howItWorksSteps: HowItWorksStep[];
    differentiationTitle: string;
    differentiationDescription: string;
    differentiationPoints: DifferentiationPoint[];
    quickBlocks: {
      quickStartTitle: string;
      quickStartDescription: string;
      openSourceTitle: string;
      openSourceDescription: string;
      docsTitle: string;
      docsDescription: string;
    };
    finalCta: {
      title: string;
      description: string;
      cta: string;
    };
  };
  pricing: {
    title: string;
    description: string;
    availableTitle: string;
    plans: { name: string; price: string; description: string; features: string[] }[];
    installCta: string;
    contactCta: string;
    plannedTitle: string;
    plannedDescription: string;
    plannedBadge: string;
    planned: { name: string; description: string }[];
    note: string;
  };
  docs: {
    title: string;
    description: string;
    openButton: string;
    sidebarTitle: string;
    onThisPage: string;
    copyAnchorLabel: string;
    copiedAnchorLabel: string;
  };
  guide: {
    notFoundTitle: string;
    notFoundDescription: string;
    backToDocs: string;
  };
  seo: {
    homeTitle: string;
    homeDescription: string;
    docsTitle: string;
    docsDescription: string;
    guideTitleSuffix: string;
    guideDescription: string;
    defaultKeywords: string;
  };
};

export const messages: Record<Language, AppMessages> = {
  ru: {
    ui: {
      navHome: "Главная",
      navDocs: "Docs",
      navPricing: "Тарифы",
      footerTagline: "Верифицированное качество. Понятные выводы.",
      languageLabel: "Язык",
      languageRu: "RU",
      languageEn: "EN",
      languageEs: "ES",
    },
    home: {
      badgeText: "Теперь open source",
      heroTitle: "Поймите свои тесты. Разберите падения. Сохраните историю каждого запуска.",
      heroDescription: "Veriqorn — open source платформа для результатов тестов, которую вы разворачиваете у себя: запуски, отчёты, история и дашборды.",
      ctaGetStarted: "Начать",
      ctaOpenDocs: "Документация",
      ctaDemo: "Посмотреть демо",
      news: {
        title: "Veriqorn теперь open source",
        description: "Весь продукт опубликован на GitHub под Apache-2.0: сервер, веб-интерфейс, база знаний и AI-функции. Разворачивайте у себя и пользуйтесь всеми возможностями бесплатно, без ограничений по проектам, пользователям и прогонам.",
        githubCta: "Код на GitHub",
        pricingCta: "Что платно",
      },
      problemTitle: "Результаты тестов — это шум. Контекст теряется.",
      problemDescription: "Большинство команд тонут в результатах тестов, не понимая что пошло не так и почему. Знания теряются между запусками.",
      problemPoints: [
        "Падения трудно понять без ручного разбора логов",
        "История тестов есть, но никто не связывает факты между запусками",
        "Знания о причинах падений живут в головах людей, а не в инструментах",
        "Решения о приоритетах основаны на интуиции, а не на данных",
      ],
      solutionTitle: "От результатов — к пониманию",
      solutionDescription: "Veriqorn хранит каждый запуск с шагами, вложениями, трейсами и историей и показывает это в одном месте.",
      solutionPoints: [
        "Превращает результаты Allure в запуски, по которым удобно ходить",
        "Хранит историю и повторы каждого теста",
        "Показывает тренды на дашбордах проекта",
        "Объясняет падения с доказательствами с помощью AI",
      ],
      mainFeatures: {
        title: "Ключевые возможности",
        description: "Всё это есть в открытом коде и настраивается в веб-интерфейсе. Для AI-функций подключите свою модель: локальную или провайдера с вашим ключом.",
        items: [
          {
            title: "Запуски и результаты",
            description: "Импортируйте результаты Allure и смотрите сьюты, шаги, вложения и трейсы.",
          },
          {
            title: "История и дашборды",
            description: "История теста, повторы и метрики проекта на дашборде.",
          },
          {
            title: "Перезапуски и уведомления",
            description: "Перезапускайте выбранные тесты через свой CI и получайте уведомления в Slack, по webhook или email.",
          },
          {
            title: "AI-анализ падений",
            description: "Гипотезы о причинах с доказательствами из исходников, истории, Sentry, Kibana и Grafana прямо в упавшем тесте.",
          },
          {
            title: "База знаний",
            description: "Отдельный сайт со статьями о вашем проекте, написанными по его исходникам, и чатом по ним.",
          },
          {
            title: "Покрытие тестами",
            description: "Список функций строится из исходников проекта и сопоставляется с вашими тестами.",
          },
          {
            title: "Поиск по исходникам и MCP",
            description: "Индексация локальных директорий и Git-репозиториев и доступ к ним из IDE по MCP.",
          },
          {
            title: "Self-hosted и расширяемость",
            description: "Разворачивается на вашем сервере, исходный код открыт, есть SDK расширений.",
          },
        ],
      },
      howItWorksTitle: "Как это работает",
      howItWorksSteps: [
        {
          title: "Сбор результатов",
          description: "CI/CD загружает результаты тестов через API.",
        },
        {
          title: "Структурирование",
          description: "Результаты складываются в запуски, сьюты и историю тестов.",
        },
        {
          title: "Разбор падений",
          description: "Шаги, вложения и трейсы под рукой; AI с вашей моделью — по желанию.",
        },
        {
          title: "Передача команде",
          description: "Дашборды и уведомления.",
        },
      ],
      differentiationTitle: "Больше, чем один отчёт",
      differentiationDescription: "Отчёт показывает один прогон. Veriqorn связывает прогоны между собой.",
      differentiationPoints: [
        {
          before: "Отчёты",
          after: "Контекст",
          description: "Шаги, вложения, трейсы и история в одном месте.",
        },
        {
          before: "История",
          after: "Закономерности",
          description: "Видно, как тест вёл себя от запуска к запуску.",
        },
        {
          before: "Данные",
          after: "Знания",
          description: "Проиндексируйте исходники, чтобы модель опиралась на них при объяснении падения.",
        },
      ],
      quickBlocks: {
        quickStartTitle: "Быстрый старт",
        quickStartDescription: "Разверните через Docker Compose и начните принимать результаты.",
        openSourceTitle: "Open source",
        openSourceDescription: "Исходный код и установочные файлы опубликованы на GitHub.",
        docsTitle: "Документация",
        docsDescription: "Технические гайды по установке, настройке и интеграции.",
      },
      finalCta: {
        title: "Готовы понять свои тесты?",
        description: "Установите Veriqorn на своём сервере и загрузите первые результаты.",
        cta: "Начать",
      },
    },
    pricing: {
      title: "Тарифы",
      description: "Veriqorn — open source: когда вы разворачиваете его сами, все функции бесплатны. Платными могут быть только наши услуги по внедрению и сопровождению.",
      availableTitle: "Доступно сейчас",
      plans: [
        {
          name: "Self-hosted",
          price: "$0",
          description: "Вы устанавливаете и обслуживаете сами. Вопросы — на GitHub.",
          features: [
            "Все функции, включая AI, базу знаний и покрытие",
            "Без ограничений по проектам, пользователям и прогонам",
            "Открытый исходный код, Apache-2.0",
            "Платите только за свою инфраструктуру и выбранные внешние сервисы",
          ],
        },
        {
          name: "Пилот",
          price: "По запросу",
          description: "За две недели проверяем пользу на ваших падениях.",
          features: [
            "Один проект и один CI с Allure",
            "Один источник контекста, например Sentry",
            "Локальная модель или ваш ключ провайдера",
            "Короткое обучение и отчёт с замерами",
          ],
        },
        {
          name: "Enterprise Support",
          price: "По запросу",
          description: "Годовое сопровождение вашей установки.",
          features: [
            "Помощь при обновлениях",
            "Консультации инженеров",
            "Время реакции, согласованное в договоре",
            "Продукт тот же, что и в открытом коде",
          ],
        },
      ],
      installCta: "Установить",
      contactCta: "Написать нам",
      plannedTitle: "Планируется",
      plannedDescription: "Этих услуг пока нет. Self-hosted работает без них.",
      plannedBadge: "Планируется",
      planned: [
        {
          name: "Managed Private",
          description: "Мы обслуживаем установку в вашем контуре. Инфраструктуру оплачиваете вы.",
        },
        {
          name: "Cloud",
          description: "Мы размещаем Veriqorn и отвечаем за обновления, мониторинг и восстановление.",
        },
        {
          name: "Veriqorn AI",
          description: "Управляемый доступ к моделям с бюджетом и учётом расхода, в том числе из self-hosted.",
        },
        {
          name: "Проектные работы",
          description: "Миграция, коннектор, обучение или согласованная открытая доработка по смете.",
        },
      ],
      note: "Объём и стоимость платных услуг согласуются индивидуально. Это не публичная оферта.",
    },
    docs: {
      title: "Docs для разработчиков",
      description:
        "Техническая документация по установке, настройке и интеграции Veriqorn.",
      openButton: "Открыть",
      sidebarTitle: "Содержание docs",
      onThisPage: "На этой странице",
      copyAnchorLabel: "Скопировать ссылку на раздел",
      copiedAnchorLabel: "Ссылка скопирована",
    },
    guide: {
      notFoundTitle: "Документ не найден",
      notFoundDescription: "Возможно, файл был переименован или удалён.",
      backToDocs: "Назад к docs",
    },
    seo: {
      homeTitle: "Veriqorn — open source платформа для результатов тестов",
      homeDescription:
        "Open source платформа для результатов тестов на вашем сервере: запуски, история, дашборды, AI-анализ падений, база знаний и покрытие.",
      docsTitle: "Veriqorn Docs — Руководства для разработчиков",
      docsDescription:
        "Техническая документация Veriqorn: установка, настройка AI, индексация репозиториев и evidence connectors.",
      guideTitleSuffix: "— Veriqorn Docs",
      guideDescription:
        "Пошаговое руководство по настройке и запуску Veriqorn.",
      defaultKeywords:
        "veriqorn, test intelligence, анализ падений, аналитика тестов, quality reasoning, инструменты разработчика",
    },
  },
  en: {
    ui: {
      navHome: "Home",
      navDocs: "Docs",
      navPricing: "Pricing",
      footerTagline: "Verified quality. Clear reasoning.",
      languageLabel: "Language",
      languageRu: "RU",
      languageEn: "EN",
      languageEs: "ES",
    },
    home: {
      badgeText: "Now open source",
      heroTitle: "Understand your tests. Work through failures. Keep the history of every run.",
      heroDescription: "Veriqorn is an open-source, self-hosted platform for test results: runs, reports, history, and dashboards.",
      ctaGetStarted: "Get started",
      ctaOpenDocs: "Read the docs",
      ctaDemo: "View demo",
      news: {
        title: "Veriqorn is now open source",
        description: "The whole product is on GitHub under Apache-2.0: the server, the web interface, the knowledge base, and the AI features. Run it yourself and use everything for free, with no limits on projects, users, or runs.",
        githubCta: "Code on GitHub",
        pricingCta: "What is paid",
      },
      problemTitle: "Test results are noise. Context is missing.",
      problemDescription: "Most teams drown in test output without understanding what went wrong or why. The knowledge disappears between runs.",
      problemPoints: [
        "Failures are hard to understand without digging through logs manually",
        "Test history exists, but nobody connects the dots across runs",
        "Knowledge about why tests fail lives in people's heads, not in your tools",
        "Decisions about what to fix next are based on gut feeling, not data",
      ],
      solutionTitle: "From results to understanding",
      solutionDescription: "Veriqorn keeps every run with its steps, attachments, traces, and history, and shows them in one place.",
      solutionPoints: [
        "Turns Allure results into runs you can browse",
        "Keeps the history and retries of each test",
        "Shows trends on project dashboards",
        "Explains failures with evidence using AI",
      ],
      mainFeatures: {
        title: "Core capabilities",
        description: "All of this is in the open-source code and is set up in the web interface. For the AI features, connect your own model: a local one or a provider with your key.",
        items: [
          {
            title: "Runs and results",
            description: "Import Allure results and browse suites, steps, attachments, and traces.",
          },
          {
            title: "History and dashboards",
            description: "Test history, retries, and project metrics on the dashboard.",
          },
          {
            title: "Reruns and notifications",
            description: "Rerun selected tests through your CI and get Slack, webhook, or email notifications.",
          },
          {
            title: "AI failure analysis",
            description: "Root-cause hypotheses with evidence from sources, history, Sentry, Kibana, and Grafana, right in the failed test.",
          },
          {
            title: "Knowledge base",
            description: "A separate site with articles about your project, written from its sources, and a chat over them.",
          },
          {
            title: "Test coverage",
            description: "A list of functions built from your project's sources and matched against your tests.",
          },
          {
            title: "Source search and MCP",
            description: "Index local directories and Git repositories and query them from your IDE over MCP.",
          },
          {
            title: "Self-hosted and extensible",
            description: "Runs on your server, the source code is public, and there is an extension SDK.",
          },
        ],
      },
      howItWorksTitle: "How it works",
      howItWorksSteps: [
        {
          title: "Collect results",
          description: "Your CI/CD uploads test results through the API.",
        },
        {
          title: "Structure",
          description: "Results become runs, suites, and test history.",
        },
        {
          title: "Investigate",
          description: "Steps, attachments, and traces at hand; AI with your own model is optional.",
        },
        {
          title: "Share",
          description: "Dashboards and notifications.",
        },
      ],
      differentiationTitle: "More than a single report",
      differentiationDescription: "A report shows one run. Veriqorn connects runs with each other.",
      differentiationPoints: [
        {
          before: "Reports",
          after: "Context",
          description: "Steps, attachments, traces, and history in one place.",
        },
        {
          before: "History",
          after: "Patterns",
          description: "See how a test behaved from run to run.",
        },
        {
          before: "Data",
          after: "Knowledge",
          description: "Index your sources so the model can use them when it explains a failure.",
        },
      ],
      quickBlocks: {
        quickStartTitle: "Quick start",
        quickStartDescription: "Deploy with Docker Compose and start ingesting results.",
        openSourceTitle: "Open source",
        openSourceDescription: "The source code and install files are public on GitHub.",
        docsTitle: "Documentation",
        docsDescription: "Technical guides for setup, configuration, and integration.",
      },
      finalCta: {
        title: "Ready to understand your tests?",
        description: "Install Veriqorn on your own server and upload your first results.",
        cta: "Get started",
      },
    },
    pricing: {
      title: "Pricing",
      description: "Veriqorn is open source: when you run it yourself, every feature is free. Only our help with adoption and support is paid.",
      availableTitle: "Available now",
      plans: [
        {
          name: "Self-hosted",
          price: "$0",
          description: "You install and operate it. Questions go to GitHub.",
          features: [
            "Every feature, including AI, the knowledge base, and coverage",
            "No limits on projects, users, or runs",
            "Open source, Apache-2.0",
            "You pay only for your infrastructure and the external services you choose",
          ],
        },
        {
          name: "Pilot",
          price: "On request",
          description: "Two weeks to check the value on your own failures.",
          features: [
            "One project and one CI with Allure",
            "One source of context, for example Sentry",
            "A local model or your provider key",
            "A short training and a report with measurements",
          ],
        },
        {
          name: "Enterprise Support",
          price: "On request",
          description: "Yearly support of your installation.",
          features: [
            "Help with updates",
            "Advice from engineers",
            "A response time agreed in the contract",
            "The same product as the open-source code",
          ],
        },
      ],
      installCta: "Install",
      contactCta: "Contact us",
      plannedTitle: "Planned",
      plannedDescription: "These services do not exist yet. Self-hosted works without them.",
      plannedBadge: "Planned",
      planned: [
        {
          name: "Managed Private",
          description: "We operate the installation inside your perimeter. You pay for the infrastructure.",
        },
        {
          name: "Cloud",
          description: "We host Veriqorn and take care of updates, monitoring, and recovery.",
        },
        {
          name: "Veriqorn AI",
          description: "Managed access to models with a budget and usage records, also from self-hosted.",
        },
        {
          name: "Project work",
          description: "Migration, a connector, training, or an agreed open-source change, quoted per task.",
        },
      ],
      note: "The scope and price of paid services are agreed individually. This is not a public offer.",
    },
    docs: {
      title: "Developer Docs",
      description:
        "Technical documentation for Veriqorn setup, configuration, and integration.",
      openButton: "Open",
      sidebarTitle: "Docs navigation",
      onThisPage: "On this page",
      copyAnchorLabel: "Copy section link",
      copiedAnchorLabel: "Section link copied",
    },
    guide: {
      notFoundTitle: "Document not found",
      notFoundDescription: "The file may have been renamed or removed.",
      backToDocs: "Back to docs",
    },
    seo: {
      homeTitle: "Veriqorn — open-source test intelligence",
      homeDescription:
        "Open-source, self-hosted platform for test results: runs, history, dashboards, AI failure analysis, a knowledge base, and coverage.",
      docsTitle: "Veriqorn Docs — Developer guides",
      docsDescription:
        "Technical documentation for Veriqorn: setup, AI configuration, repository indexing, and evidence connectors.",
      guideTitleSuffix: "— Veriqorn Docs",
      guideDescription:
        "Step-by-step guide for configuring and running Veriqorn.",
      defaultKeywords:
        "veriqorn, test intelligence, failure reasoning, test analytics, quality reasoning, developer tools",
    },
  },
  es: {
    ui: {
      navHome: "Inicio",
      navDocs: "Docs",
      navPricing: "Precios",
      footerTagline: "Calidad verificada. Razonamiento claro.",
      languageLabel: "Idioma",
      languageRu: "RU",
      languageEn: "EN",
      languageEs: "ES",
    },
    home: {
      badgeText: "Ahora de código abierto",
      heroTitle: "Comprenda sus tests. Investigue los fallos. Conserve el historial de cada ejecución.",
      heroDescription: "Veriqorn es una plataforma de código abierto y self-hosted para resultados de pruebas: ejecuciones, informes, historial y paneles.",
      ctaGetStarted: "Empezar",
      ctaOpenDocs: "Leer la documentación",
      ctaDemo: "Ver demo",
      news: {
        title: "Veriqorn ahora es de código abierto",
        description: "Todo el producto está en GitHub bajo Apache-2.0: el servidor, la interfaz web, la base de conocimiento y las funciones de IA. Instálelo usted mismo y use todo gratis, sin límites de proyectos, usuarios ni ejecuciones.",
        githubCta: "Código en GitHub",
        pricingCta: "Qué es de pago",
      },
      problemTitle: "Los resultados de tests son ruido. Falta contexto.",
      problemDescription: "La mayoría de los equipos se ahogan en resultados sin entender qué falló ni por qué. El conocimiento se pierde entre ejecuciones.",
      problemPoints: [
        "Es difícil entender los fallos sin revisar logs a mano",
        "El historial existe, pero nadie conecta los hechos entre ejecuciones",
        "El conocimiento sobre por qué fallan los tests vive en las personas, no en las herramientas",
        "Las prioridades se deciden por intuición, no por datos",
      ],
      solutionTitle: "De los resultados a la comprensión",
      solutionDescription: "Veriqorn guarda cada ejecución con sus pasos, adjuntos, trazas e historial y lo muestra en un solo lugar.",
      solutionPoints: [
        "Convierte resultados de Allure en ejecuciones navegables",
        "Conserva el historial y los reintentos de cada test",
        "Muestra tendencias en los paneles del proyecto",
        "Explica fallos con evidencia usando IA",
      ],
      mainFeatures: {
        title: "Capacidades principales",
        description: "Todo esto está en el código abierto y se configura en la interfaz web. Para las funciones de IA, conecte su propio modelo: uno local o un proveedor con su clave.",
        items: [
          {
            title: "Ejecuciones y resultados",
            description: "Importe resultados de Allure y explore suites, pasos, adjuntos y trazas.",
          },
          {
            title: "Historial y paneles",
            description: "Historial de cada test, reintentos y métricas del proyecto en el panel.",
          },
          {
            title: "Reejecución y notificaciones",
            description: "Reejecute tests seleccionados con su CI y reciba avisos por Slack, webhook o correo.",
          },
          {
            title: "Análisis de fallos con IA",
            description: "Hipótesis de causa raíz con evidencia del código, el historial, Sentry, Kibana y Grafana, en el propio test fallido.",
          },
          {
            title: "Base de conocimiento",
            description: "Un sitio aparte con artículos sobre su proyecto, escritos a partir de su código, y un chat sobre ellos.",
          },
          {
            title: "Cobertura de tests",
            description: "Una lista de funciones construida a partir del código del proyecto y comparada con sus tests.",
          },
          {
            title: "Búsqueda en el código y MCP",
            description: "Indexe directorios locales y repositorios Git y consúltelos desde el IDE por MCP.",
          },
          {
            title: "Self-hosted y extensible",
            description: "Se ejecuta en su servidor, el código es público y hay un SDK de extensiones.",
          },
        ],
      },
      howItWorksTitle: "Cómo funciona",
      howItWorksSteps: [
        {
          title: "Recoger resultados",
          description: "Su CI/CD sube los resultados mediante la API.",
        },
        {
          title: "Estructurar",
          description: "Los resultados se organizan en ejecuciones, suites e historial.",
        },
        {
          title: "Investigar",
          description: "Pasos, adjuntos y trazas a mano; la IA con su propio modelo es opcional.",
        },
        {
          title: "Compartir",
          description: "Paneles y notificaciones.",
        },
      ],
      differentiationTitle: "Más que un solo informe",
      differentiationDescription: "Un informe muestra una ejecución. Veriqorn conecta las ejecuciones entre sí.",
      differentiationPoints: [
        {
          before: "Informes",
          after: "Contexto",
          description: "Pasos, adjuntos, trazas e historial en un solo lugar.",
        },
        {
          before: "Historial",
          after: "Patrones",
          description: "Vea cómo se ha comportado un test de una ejecución a otra.",
        },
        {
          before: "Datos",
          after: "Conocimiento",
          description: "Indexe su código para que el modelo lo use al explicar un fallo.",
        },
      ],
      quickBlocks: {
        quickStartTitle: "Inicio rápido",
        quickStartDescription: "Despliegue con Docker Compose y empiece a recibir resultados.",
        openSourceTitle: "Open source",
        openSourceDescription: "El código fuente y los archivos de instalación son públicos en GitHub.",
        docsTitle: "Documentación",
        docsDescription: "Guías técnicas de instalación, configuración e integración.",
      },
      finalCta: {
        title: "¿Listo para comprender sus tests?",
        description: "Instale Veriqorn en su propio servidor y suba los primeros resultados.",
        cta: "Empezar",
      },
    },
    pricing: {
      title: "Precios",
      description: "Veriqorn es de código abierto: si lo instala usted mismo, todas las funciones son gratis. Solo son de pago nuestros servicios de adopción y soporte.",
      availableTitle: "Disponible ahora",
      plans: [
        {
          name: "Self-hosted",
          price: "$0",
          description: "Usted lo instala y lo mantiene. Las preguntas, en GitHub.",
          features: [
            "Todas las funciones, incluidas la IA, la base de conocimiento y la cobertura",
            "Sin límites de proyectos, usuarios ni ejecuciones",
            "Código abierto, Apache-2.0",
            "Solo paga su infraestructura y los servicios externos que elija",
          ],
        },
        {
          name: "Piloto",
          price: "A consultar",
          description: "Dos semanas para comprobar el valor en sus propios fallos.",
          features: [
            "Un proyecto y un CI con Allure",
            "Una fuente de contexto, por ejemplo Sentry",
            "Un modelo local o su clave de proveedor",
            "Una breve formación y un informe con mediciones",
          ],
        },
        {
          name: "Enterprise Support",
          price: "A consultar",
          description: "Soporte anual de su instalación.",
          features: [
            "Ayuda con las actualizaciones",
            "Consultas con ingenieros",
            "Tiempo de respuesta acordado en el contrato",
            "El mismo producto que el código abierto",
          ],
        },
      ],
      installCta: "Instalar",
      contactCta: "Escríbanos",
      plannedTitle: "Planificado",
      plannedDescription: "Estos servicios aún no existen. Self-hosted funciona sin ellos.",
      plannedBadge: "Planificado",
      planned: [
        {
          name: "Managed Private",
          description: "Operamos la instalación dentro de su red. Usted paga la infraestructura.",
        },
        {
          name: "Cloud",
          description: "Alojamos Veriqorn y nos ocupamos de actualizaciones, monitorización y recuperación.",
        },
        {
          name: "Veriqorn AI",
          description: "Acceso gestionado a modelos con presupuesto y registro de consumo, también desde self-hosted.",
        },
        {
          name: "Proyectos a medida",
          description: "Migración, un conector, formación o un cambio de código abierto acordado, con presupuesto.",
        },
      ],
      note: "El alcance y el precio de los servicios de pago se acuerdan en cada caso. No es una oferta pública.",
    },
    docs: {
      title: "Docs para desarrolladores",
      description:
        "Documentación técnica para la instalación, configuración e integración de Veriqorn.",
      openButton: "Abrir",
      sidebarTitle: "Navegación de docs",
      onThisPage: "En esta página",
      copyAnchorLabel: "Copiar enlace de sección",
      copiedAnchorLabel: "Enlace de sección copiado",
    },
    guide: {
      notFoundTitle: "Documento no encontrado",
      notFoundDescription:
        "Es posible que el archivo haya sido renombrado o eliminado.",
      backToDocs: "Volver a docs",
    },
    seo: {
      homeTitle: "Veriqorn — test intelligence de código abierto",
      homeDescription:
        "Plataforma de código abierto y self-hosted para resultados de pruebas: ejecuciones, historial, paneles, análisis de fallos con IA, base de conocimiento y cobertura.",
      docsTitle: "Veriqorn Docs — Guías para desarrolladores",
      docsDescription:
        "Documentación técnica de Veriqorn: instalación, configuración de IA, indexación de repositorios y conectores de evidencia.",
      guideTitleSuffix: "— Veriqorn Docs",
      guideDescription:
        "Guía paso a paso para configurar y ejecutar Veriqorn.",
      defaultKeywords:
        "veriqorn, test intelligence, razonamiento de fallos, analítica de tests, quality reasoning, herramientas para desarrolladores",
    },
  },
};
