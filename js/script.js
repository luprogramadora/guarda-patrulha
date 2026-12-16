
// ========================================
// GUARDA PATRULHA
// Versão 1.8.1
// Correção estrutural e auditoria visual
// ========================================

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    console.log("GUARDA PATRULHA | Versão 1.8.1");

    // ====================================
    // 01. ELEMENTOS DO CABEÇALHO
    // ====================================

    const header = document.getElementById("header");
    const nav = document.getElementById("nav");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");
    const mobileMedia = window.matchMedia("(max-width: 1024px)");

    let scrollScheduled = false;

    // ====================================
    // 02. ALTURA DINÂMICA DO CABEÇALHO
    // ====================================

    function updateHeaderHeight() {

        if (!header) return;

        document.documentElement.style.setProperty(
            "--header-height",
            `${header.offsetHeight}px`
        );

    }

    updateHeaderHeight();

    if (header && "ResizeObserver" in window) {

        const headerObserver = new ResizeObserver(
            updateHeaderHeight
        );

        headerObserver.observe(header);

    }

    // ====================================
    // 03. ABRIR MENU MOBILE
    // ====================================

    function openMenu() {

        if (!nav || !menuToggle || !mobileMedia.matches) return;

        nav.classList.add("open");
        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Fechar menu");

    }

    // ====================================
    // 04. FECHAR MENU MOBILE
    // ====================================

    function closeMenu(restoreFocus = false) {

        if (!nav || !menuToggle) return;

        nav.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");

        if (restoreFocus && mobileMedia.matches) {

            menuToggle.focus();

        }

    }

    // ====================================
    // 05. BOTÃO DO MENU
    // ====================================

    if (menuToggle && nav) {

        menuToggle.addEventListener("click", () => {

            const isOpen = nav.classList.contains("open");

            if (isOpen) {

                closeMenu();

            } else {

                openMenu();

            }

        });

    }

    // ====================================
    // 06. FECHAR AO CLICAR EM UM LINK
    // ====================================

    if (nav) {

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                closeMenu();

            });

        });

    }

    // ====================================
    // 07. FECHAR AO CLICAR FORA
    // ====================================

    document.addEventListener("click", event => {

        if (!nav || !menuToggle) return;

        if (!nav.classList.contains("open")) return;

        const clickedInsideMenu = nav.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            closeMenu();

        }

    });

    // ====================================
    // 08. FECHAR COM A TECLA ESC
    // ====================================

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            nav &&
            nav.classList.contains("open")
        ) {

            closeMenu(true);

        }

    });

    // ====================================
    // 09. EFEITO AO ROLAR A PÁGINA
    // ====================================

    function updateHeaderScroll() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 30
        );

    }

    // ====================================
    // 10. SEÇÃO ATIVA NO MENU
    // ====================================

    function updateActiveLink() {

        if (!sections.length) return;

        const headerHeight = header
            ? header.offsetHeight
            : 100;

        const scrollPosition =
            window.scrollY + headerHeight + 40;

        let currentSection = "inicio";

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top +
                window.scrollY;

            if (scrollPosition >= sectionTop) {

                currentSection = section.id;

            }

        });

        const pageBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 10;

        if (pageBottom) {

            currentSection = "contato";

        }

        navLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                `#${currentSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    // ====================================
    // 11. CONTROLE DE ROLAGEM
    // ====================================

    function handleScroll() {

        if (scrollScheduled) return;

        scrollScheduled = true;

        window.requestAnimationFrame(() => {

            updateHeaderScroll();
            updateActiveLink();

            scrollScheduled = false;

        });

    }

    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );

    // ====================================
    // 12. REDIMENSIONAMENTO DA TELA
    // ====================================

    window.addEventListener("resize", () => {

        updateHeaderHeight();

        if (!mobileMedia.matches) {

            closeMenu();

        }

        handleScroll();

    });

    // ====================================
    // 13. ATUALIZAÇÃO AUTOMÁTICA DO ANO
    // ====================================

    const currentYear = document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }

    // ====================================
    // 14. INICIALIZAÇÃO DO CABEÇALHO
    // ====================================

    updateHeaderScroll();
    updateActiveLink();

    console.log("Cabeçalho profissional carregado!");
    console.log("Menu mobile inicializado!");
    console.log("Navegação inteligente inicializada!");

    // ====================================
    // 15. VERIFICAÇÃO DO BANNER PREMIUM
    // ====================================

    const heroBanner = document.querySelector(".hero");
    const heroBackground = document.querySelector(".hero-background");

    if (heroBanner && heroBackground) {

        const backgroundImage =
            getComputedStyle(heroBackground).backgroundImage;

        const imageMatch = backgroundImage.match(
            /url\(["']?(.*?)["']?\)/
        );

        if (imageMatch) {

            const bannerImage = new Image();

            bannerImage.onload = () => {

                console.log("Fotografia do banner carregada!");

            };

            bannerImage.onerror = () => {

                console.warn(
                    "Fotografia do banner não encontrada. " +
                    "Verifique assets/img/banner-principal.webp"
                );

            };

            bannerImage.src = imageMatch[1];

        }

        console.log("Banner principal premium inicializado!");

    }

    // ====================================
    // 16. VERIFICAÇÃO DA LOGO OFICIAL
    // ====================================

    const officialLogo = document.querySelector(".brand-logo");

    if (officialLogo) {

        function logoLoaded() {

            console.log("Logo oficial carregada com sucesso!");

        }

        function logoError() {

            console.warn(
                "Logo oficial não encontrada. " +
                "Verifique assets/img/logo-oficial.png"
            );

        }

        if (officialLogo.complete) {

            if (officialLogo.naturalWidth > 0) {

                logoLoaded();

            } else {

                logoError();

            }

        } else {

            officialLogo.addEventListener(
                "load",
                logoLoaded,
                { once: true }
            );

            officialLogo.addEventListener(
                "error",
                logoError,
                { once: true }
            );

        }

    }

    // ====================================
    // 17. VERIFICAÇÃO DO FAVICON
    // ====================================

    const favicon = document.querySelector('link[rel="icon"]');

    if (favicon) {

        const faviconImage = new Image();

        faviconImage.onload = () => {

            console.log("Arquivo do favicon oficial carregado!");

        };

        faviconImage.onerror = () => {

            console.warn(
                "Favicon não encontrado. " +
                "Verifique assets/img/logo-oficial.png"
            );

        };

        faviconImage.src = favicon.href;

    } else {

        console.warn("Favicon não configurado no HTML.");

    }

    // ====================================
    // 18. VERIFICAÇÃO DO RODAPÉ OFICIAL
    // ====================================

    const footerInstitutional =
        document.querySelector(".footer-main");

    const footerOfficialLogo =
        document.querySelector(".footer-logo");

    if (footerInstitutional) {

        console.log("Rodapé institucional inicializado!");

    }

    if (footerOfficialLogo) {

        function footerLogoLoaded() {

            console.log("Logo oficial do rodapé carregada!");

        }

        function footerLogoError() {

            console.warn("Erro ao carregar a logo do rodapé.");

        }

        if (footerOfficialLogo.complete) {

            if (footerOfficialLogo.naturalWidth > 0) {

                footerLogoLoaded();

            } else {

                footerLogoError();

            }

        } else {

            footerOfficialLogo.addEventListener(
                "load",
                footerLogoLoaded,
                { once: true }
            );

            footerOfficialLogo.addEventListener(
                "error",
                footerLogoError,
                { once: true }
            );

        }

    }

    // ====================================
    // 19. APRESENTAÇÃO INSTITUCIONAL
    // ====================================

    const institutionalSection =
        document.querySelector("#sobre");

    const institutionalPhoto =
        document.querySelector(".about-photo");

    if (institutionalSection) {

        console.log("Apresentação institucional inicializada!");

    }

    if (institutionalPhoto) {

        function institutionalPhotoLoaded() {

            console.log("Fotografia institucional carregada!");

            console.log(
                "Dimensões da fotografia:",
                institutionalPhoto.naturalWidth +
                " x " +
                institutionalPhoto.naturalHeight
            );

        }

        function institutionalPhotoError() {

            console.warn(
                "Fotografia institucional não encontrada. " +
                "Verifique assets/img/foto-institucional.webp ou .jpg"
            );

        }

        if (institutionalPhoto.complete) {

            if (institutionalPhoto.naturalWidth > 0) {

                institutionalPhotoLoaded();

            } else {

                institutionalPhotoError();

            }

        } else {

            institutionalPhoto.addEventListener(
                "load",
                institutionalPhotoLoaded,
                { once: true }
            );

            institutionalPhoto.addEventListener(
                "error",
                institutionalPhotoError,
                { once: true }
            );

        }

    }

    const institutionalFeatures =
        document.querySelectorAll(".about-feature");

    console.log(
        "Diferenciais institucionais:",
        institutionalFeatures.length
    );

    // ====================================
    // 20. AUDITORIA DAS IMAGENS OTIMIZADAS
    // ====================================

    function auditOptimizedImages() {

        const optimizedBanner =
            document.querySelector(".hero-background");

        const optimizedInstitutional =
            document.querySelector(".about-photo");

        const bannerPreload =
            document.querySelector(
                'link[rel="preload"][as="image"]'
            );

        console.group(
            "GUARDA PATRULHA | Auditoria de imagens"
        );

        if (optimizedBanner) {

            const background =
                getComputedStyle(optimizedBanner).backgroundImage;

            console.log(
                "Banner utiliza WebP:",
                background.includes(".webp")
            );

        }

        if (optimizedInstitutional) {

            const currentImage =
                optimizedInstitutional.currentSrc;

            console.log(
                "Fotografia institucional utiliza WebP:",
                currentImage.includes(".webp")
            );

            console.log(
                "Fotografia institucional carregada:",
                optimizedInstitutional.complete &&
                optimizedInstitutional.naturalWidth > 0
            );

            console.log(
                "Carregamento lazy:",
                optimizedInstitutional.loading === "lazy"
            );

        }

        console.log(
            "Pré-carregamento do banner:",
            Boolean(
                bannerPreload &&
                bannerPreload.href.includes("banner-principal.webp")
            )
        );

        console.groupEnd();

    }

    window.addEventListener(
        "load",
        auditOptimizedImages,
        { once: true }
    );

    if (institutionalPhoto) {

        institutionalPhoto.addEventListener(
            "load",
            auditOptimizedImages,
            { once: true }
        );

    }

    console.log("Auditoria de imagens inicializada!");

    // ====================================
    // 21. AUDITORIA VISUAL E RESPONSIVIDADE
    // ====================================

    function auditSiteVisual() {

        console.group(
            "GUARDA PATRULHA | Auditoria visual"
        );

        const results = [];

        function addResult(name, approved) {

            results.push({

                teste: name,

                resultado: approved
                    ? "APROVADO"
                    : "REVISAR",

                approved: approved

            });

        }

        // 21.1 ELEMENTOS PRINCIPAIS

        const requiredElements = [

            ["Cabeçalho", "#header"],
            ["Logo do cabeçalho", ".brand-logo"],
            ["Menu principal", "#nav"],
            ["Botão menu mobile", "#menu-toggle"],
            ["Banner principal", "#inicio"],
            ["Fotografia do banner", ".hero-background"],
            ["Seção Sobre nós", "#sobre"],
            ["Fotografia institucional", ".about-photo"],
            ["Diferenciais institucionais", ".about-features"],
            ["Rodapé institucional", "#footer"],
            ["Logo do rodapé", ".footer-logo"],
            ["Favicon", 'link[rel="icon"]']

        ];

        requiredElements.forEach(([name, selector]) => {

            addResult(
                name,
                Boolean(document.querySelector(selector))
            );

        });

        // 21.2 DIFERENCIAIS INSTITUCIONAIS

        addResult(
            "Quatro diferenciais institucionais",
            document.querySelectorAll(".about-feature").length === 4
        );

        // 21.3 IMAGENS CARREGADAS

        const allImages = [
            ...document.querySelectorAll("img")
        ];

        const brokenImages = allImages.filter(img =>

            img.complete &&
            img.naturalWidth === 0

        );

        const pendingImages = allImages.filter(img =>

            !img.complete

        );

        addResult(
            "Nenhuma imagem com falha detectada",
            brokenImages.length === 0
        );

        console.log(
            "Imagens aguardando carregamento:",
            pendingImages.length
        );

        if (brokenImages.length > 0) {

            console.warn(
                "Imagens com falha:",
                brokenImages
            );

        }

        // 21.4 TEXTOS ALTERNATIVOS

        addResult(
            "Todas as imagens possuem atributo alt",
            allImages.every(img => img.hasAttribute("alt"))
        );

        // 21.5 IDS DUPLICADOS

        const allIds = [
            ...document.querySelectorAll("[id]")
        ].map(element => element.id);

        const duplicateIds = allIds.filter(

            (id, index) =>
                allIds.indexOf(id) !== index

        );

        addResult(
            "Nenhum ID duplicado",
            duplicateIds.length === 0
        );

        if (duplicateIds.length > 0) {

            console.warn(
                "IDs duplicados:",
                [...new Set(duplicateIds)]
            );

        }

        // 21.6 LINKS INTERNOS

        const internalLinks = [
            ...document.querySelectorAll('a[href^="#"]')
        ];

        const invalidLinks = internalLinks.filter(link => {

            const target = link.getAttribute("href");

            if (target === "#") return false;

            return !document.getElementById(
                target.substring(1)
            );

        });

        addResult(
            "Links internos possuem destinos válidos",
            invalidLinks.length === 0
        );

        if (invalidLinks.length > 0) {

            console.warn(
                "Links internos inválidos:",
                invalidLinks
            );

        }

        // 21.7 ROLAGEM HORIZONTAL

        const viewportWidth =
            document.documentElement.clientWidth;

        const pageWidth =
            document.documentElement.scrollWidth;

        addResult(
            "Nenhuma rolagem horizontal",
            pageWidth <= viewportWidth + 1
        );

        // 21.8 IMAGENS WEBP

        const banner =
            document.querySelector(".hero-background");

        const institutional =
            document.querySelector(".about-photo");

        addResult(
            "Banner utiliza WebP",
            Boolean(
                banner &&
                getComputedStyle(banner)
                    .backgroundImage.includes(".webp")
            )
        );

        addResult(
            "Fotografia institucional utiliza WebP",
            Boolean(
                institutional &&
                institutional.currentSrc.includes(".webp")
            )
        );

        // 21.9 RESULTADO FINAL

        const approved = results.filter(

            item => item.approved

        ).length;

        console.table(

            results.map(({ teste, resultado }) => ({

                teste,
                resultado

            }))

        );

        console.log(
            "Largura da tela:",
            viewportWidth + "px"
        );

        console.log(
            "Largura da página:",
            pageWidth + "px"
        );

        console.log(
            "Resultado da auditoria:",
            approved + "/" + results.length
        );

        console.groupEnd();

        return {

            approved,
            total: results.length,
            results

        };

    }

    // ====================================
    // 22. DISPONIBILIZAR AUDITORIAS
    // ====================================

    window.auditGuardaPatrulha = auditSiteVisual;

    if (document.readyState === "complete") {

        auditSiteVisual();

    } else {

        window.addEventListener(
            "load",
            auditSiteVisual,
            { once: true }
        );

    }

    console.log("Auditoria visual inicializada!");
    
    // ====================================
    // 24. ESTRUTURA DOS SERVIÇOS
    // Versão 1.7.1
    // ====================================

    function auditServicesStructure() {

        const servicesSection =
            document.querySelector("#servicos");

        const serviceCards = [

            ...document.querySelectorAll(
                "#servicos .service-card"
            )

        ];

        const serviceTypes = serviceCards.map(
            card => card.dataset.service
        );

        const results = [

            {
                teste: "Seção de serviços encontrada",
                approved: Boolean(servicesSection)
            },

            {
                teste: "Seis cards de serviços",
                approved: serviceCards.length === 6
            },

            {
                teste: "Seis categorias diferentes",
                approved:
                    serviceTypes.length === 6 &&
                    serviceTypes.every(Boolean) &&
                    new Set(serviceTypes).size === 6
            },

            {
                teste: "Todos possuem título",
                approved:
                    serviceCards.length === 6 &&
                    serviceCards.every(card =>
                        card.querySelector("h3")
                    )
            },

            {
                teste: "Todos possuem descrição",
                approved:
                    serviceCards.length === 6 &&
                    serviceCards.every(card =>
                        card.querySelector(
                            ".service-card-content p"
                        )
                    )
            },

            {
                teste: "Todos possuem três diferenciais",
                approved:
                    serviceCards.length === 6 &&
                    serviceCards.every(card =>
                        card.querySelectorAll(
                            ".service-features li"
                        ).length === 3
                    )
            },

            {
                teste: "Todos possuem numeração",
                approved:
                    serviceCards.length === 6 &&
                    serviceCards.every((card, index) =>
                        card.querySelector(
                            ".service-number"
                        )?.textContent.trim() ===
                        String(index + 1).padStart(2, "0")
                    )
            },

            {
                teste: "Todos possuem botão de orçamento",
                approved:
                    serviceCards.length === 6 &&
                    serviceCards.every(card =>
                        card.querySelector(
                            '.service-link[href="#orcamento"]'
                        )
                    )
            },

            {
                teste: "Destino do orçamento existe",
                approved:
                    Boolean(
                        document.getElementById("orcamento")
                    )
            },

            {
                teste: "Chamada comercial encontrada",
                approved:
                    Boolean(
                        document.querySelector(
                            ".services-cta"
                        )
                    )
            },

            {
                teste: "Botão da chamada comercial",
                approved:
                    Boolean(
                        document.querySelector(
                            '.services-cta-button[href="#orcamento"]'
                        )
                    )
            },

            {
                teste: "Nenhuma rolagem horizontal",
                approved:
                    document.documentElement.scrollWidth <=
                    document.documentElement.clientWidth + 1
            }

        ];

        const approved = results.filter(
            item => item.approved
        ).length;

        console.group(
            "GUARDA PATRULHA | Auditoria dos serviços"
        );

        console.table(

            results.map(item => ({

                teste: item.teste,

                resultado: item.approved
                    ? "APROVADO"
                    : "REVISAR"

            }))

        );

        console.log(
            "Resultado da auditoria dos serviços:",
            approved + "/" + results.length
        );

        console.groupEnd();

        return {

            approved,

            total: results.length,

            results

        };

    }

    // Disponibilizar comando no console

    window.auditServicos = auditServicesStructure;

    // Executar auditoria inicial

    if (document.readyState === "complete") {

        auditServicesStructure();

    } else {

        window.addEventListener(
            "load",
            auditServicesStructure,
            { once: true }
        );

    }

    console.log(
        "Estrutura profissional dos serviços inicializada!"
    );

    console.log(
        "Serviços disponíveis:",
        document.querySelectorAll(
            "#servicos .service-card"
        ).length
    );
    

    // ====================================
    // 23. FINALIZAÇÃO
    // ====================================

    console.log("Site carregado com sucesso!");

    console.log(
        "GUARDA PATRULHA | Inicialização concluída!"
    );

});

// ========================================
// FIM DO SCRIPT
// GUARDA PATRULHA | Versão 1.6.6.1

// ========================================


// ============================================
// 25. ÍCONES PERSONALIZADOS DOS SERVIÇOS
// GUARDA PATRULHA | Versão 1.7.2
// ============================================

(function () {

    "use strict";


    // ========================================
    // 25.1 BIBLIOTECA DE ÍCONES SVG
    // ========================================

    const serviceIcons = {


        // ÍCONE 01 - RONDA RESIDENCIAL

        residencial: `

            <path d="
                M4 22
                24 5
                44 22
                M10 18
                V42
                H38
                V18
                M19 42
                V31
                H29
                V42
            "/>

            <path
                d="
                    M24 14
                    32 18
                    V24
                    C32 29 24 33 24 33
                    S16 29 16 24
                    V18
                    Z
                "
                fill="#242424"
            />

            <path d="
                m20 23
                3 3
                5 -6
            "/>

        `,


        // ÍCONE 02 - RONDA COMERCIAL

        comercial: `

            <path d="
                M8 19
                V42
                H40
                V19
            "/>

            <path d="
                M5 19
                10 7
                H38
                L43 19
            "/>

            <path d="
                M5 19
                Q10 29 15 19
                Q19 29 24 19
                Q29 29 33 19
                Q38 29 43 19
            "/>

            <path d="
                M15 7 V19
                M24 7 V19
                M33 7 V19
            "/>

            <path d="
                M15 30
                H25
                V36
                H15
                Z
            "/>

            <path d="
                M31 30
                V42
            "/>

        `,


        // ÍCONE 03 - RONDA NOTURNA

        noturna: `

            <path d="
                M31 5
                A19 19 0 1 0 43 32
                A17 17 0 0 1 31 5
                Z
            "/>

            <path d="
                M36 9 V19
                M31 14 H41
            "/>

            <path d="
                M42 3 V9
                M39 6 H45
            "/>

            <path d="
                M11 31
                17 26
                23 31
            "/>

        `,


        // ÍCONE 04 - RONDA RURAL

        rural: `

            <path d="
                M3 42
                H45
            "/>

            <path d="
                M5 34
                14 24
                H26
                L35 34
            "/>

            <path d="
                M9 30
                V42
                H31
                V30
            "/>

            <path d="
                M16 42
                V34
                H24
                V42
            "/>

            <path d="
                M36 30
                V42
            "/>

            <path d="
                M28 30
                36 18
                44 30
                Z
            "/>

            <path d="
                M30 20
                36 9
                42 20
            "/>

        `,


        // ÍCONE 05 - MONITORAMENTO DE ALARMES

        alarmes: `

            <path d="
                M9 36
                H39
                V42
                H9
                Z
            "/>

            <path d="
                M14 36
                V25
                A10 10 0 0 1 34 25
                V36
            "/>

            <path d="
                M24 4 V10
                M5 12 11 17
                M43 12 37 17
                M2 26 H8
                M40 26 H46
            "/>

            <path d="
                M19 27
                25 21
                23 29
                29 25
            "/>

        `,


        // ÍCONE 06 - ATENDIMENTO 24 HORAS

        atendimento: `

            <path d="
                M24 4
                41 11
                V24
                C41 36 24 44 24 44
                S7 36 7 24
                V11
                Z
            "/>

            <circle
                cx="24"
                cy="23"
                r="11"
            />

            <path d="
                M24 15
                V23
                L30 27
            "/>

        `

    };


    // ========================================
    // 25.2 CRIAR ÍCONES
    // ========================================

    function createServiceIcons() {

        const cards = document.querySelectorAll(

            "#servicos .service-card"

        );

        let inserted = 0;


        cards.forEach(card => {

            const serviceType =
                card.dataset.service;

            const iconContent =
                serviceIcons[serviceType];

            const header =
                card.querySelector(
                    ".service-card-header"
                );

            const category =
                card.querySelector(
                    ".service-category"
                );


            // Verificar estrutura

            if (
                !iconContent ||
                !header ||
                !category
            ) {

                console.warn(

                    "Estrutura de ícone incompleta:",

                    serviceType

                );

                return;

            }


            // Impedir ícones duplicados

            if (
                card.querySelector(".service-icon")
            ) {

                return;

            }


            // Criar grupo de identificação

            const identity =
                document.createElement("div");

            identity.className =
                "service-card-identity";


            // Criar moldura

            const icon =
                document.createElement("div");

            icon.className = "service-icon";

            icon.dataset.icon = serviceType;

            icon.setAttribute(
                "aria-hidden",
                "true"
            );


            // Inserir SVG

            icon.innerHTML = `

                <svg

                    xmlns="http://www.w3.org/2000/svg"

                    viewBox="0 0 48 48"

                    fill="none"

                    stroke="currentColor"

                    stroke-width="1.8"

                    stroke-linecap="round"

                    stroke-linejoin="round"

                    aria-hidden="true"

                    focusable="false"

                >

                    ${iconContent}

                </svg>

            `;


            // Inserir grupo no cabeçalho

            header.insertBefore(

                identity,

                category

            );


            // Organizar ícone e categoria

            identity.appendChild(icon);

            identity.appendChild(category);

            inserted++;

        });


        console.log(

            "Ícones personalizados inseridos:",

            inserted

        );

    }


    // ========================================
    // 25.3 AUDITORIA DOS ÍCONES
    // ========================================

    function auditServiceIcons() {

        const cards = [

            ...document.querySelectorAll(
                "#servicos .service-card"
            )

        ];

        const icons = [

            ...document.querySelectorAll(
                "#servicos .service-icon"
            )

        ];

        const svgElements = [

            ...document.querySelectorAll(
                "#servicos .service-icon svg"
            )

        ];

        const iconTypes = icons.map(

            icon => icon.dataset.icon

        );


        const results = [

            {

                teste: "Seis cards disponíveis",

                approved: cards.length === 6

            },

            {

                teste: "Seis ícones personalizados",

                approved: icons.length === 6

            },

            {

                teste: "Seis desenhos SVG",

                approved: svgElements.length === 6

            },

            {

                teste: "Seis ícones diferentes",

                approved:

                    iconTypes.length === 6 &&

                    iconTypes.every(Boolean) &&

                    new Set(iconTypes).size === 6

            },

            {

                teste: "Ícone residencial",

                approved: Boolean(

                    document.querySelector(
                        '[data-service="residencial"] ' +
                        '[data-icon="residencial"] svg'
                    )

                )

            },

            {

                teste: "Ícone comercial",

                approved: Boolean(

                    document.querySelector(
                        '[data-service="comercial"] ' +
                        '[data-icon="comercial"] svg'
                    )

                )

            },

            {

                teste: "Ícone noturno",

                approved: Boolean(

                    document.querySelector(
                        '[data-service="noturna"] ' +
                        '[data-icon="noturna"] svg'
                    )

                )

            },

            {

                teste: "Ícone rural",

                approved: Boolean(

                    document.querySelector(
                        '[data-service="rural"] ' +
                        '[data-icon="rural"] svg'
                    )

                )

            },

            {

                teste: "Ícone de alarmes",

                approved: Boolean(

                    document.querySelector(
                        '[data-service="alarmes"] ' +
                        '[data-icon="alarmes"] svg'
                    )

                )

            },

            {

                teste: "Ícone atendimento 24h",

                approved: Boolean(

                    document.querySelector(
                        '[data-service="atendimento"] ' +
                        '[data-icon="atendimento"] svg'
                    )

                )

            },

            {

                teste: "Nenhum ícone duplicado",

                approved:

                    cards.length === 6 &&

                    cards.every(card =>

                        card.querySelectorAll(
                            ".service-icon"
                        ).length === 1

                    )

            },

            {

                teste: "SVG com proporção correta",

                approved:

                    svgElements.length === 6 &&

                    svgElements.every(svg =>

                        svg.getAttribute("viewBox") ===
                        "0 0 48 48"

                    )

            },

            {

                teste: "Ícones com dimensões visíveis",

                approved:

                    icons.length === 6 &&

                    icons.every(icon => {

                        const rect =
                            icon.getBoundingClientRect();

                        return (

                            rect.width > 0 &&

                            rect.height > 0

                        );

                    })

            },

            {

                teste: "Acessibilidade dos ícones",

                approved:

                    icons.length === 6 &&

                    icons.every(icon =>

                        icon.getAttribute(
                            "aria-hidden"
                        ) === "true"

                    )

            },

            {

                teste: "Categorias preservadas",

                approved:

                    cards.length === 6 &&

                    cards.every(card =>

                        card.querySelector(
                            ".service-card-identity " +
                            ".service-category"
                        )

                    )

            },

            {

                teste: "Numeração preservada",

                approved:

                    cards.length === 6 &&

                    cards.every((card, index) =>

                        card.querySelector(
                            ".service-number"
                        )?.textContent.trim() ===

                        String(index + 1)
                            .padStart(2, "0")

                    )

            },

            {

                teste: "Botões de orçamento preservados",

                approved:

                    cards.length === 6 &&

                    cards.every(card =>

                        card.querySelector(
                            '.service-link[href="#orcamento"]'
                        )

                    )

            },

            {

                teste: "Nenhuma rolagem horizontal",

                approved:

                    document.documentElement.scrollWidth <=

                    document.documentElement.clientWidth + 1

            }

        ];


        const approved = results.filter(

            item => item.approved

        ).length;


        console.group(

            "GUARDA PATRULHA | Auditoria dos ícones"

        );


        console.table(

            results.map(item => ({

                teste: item.teste,

                resultado: item.approved

                    ? "APROVADO"

                    : "REVISAR"

            }))

        );


        console.log(

            "Resultado da auditoria dos ícones:",

            approved + "/" + results.length

        );


        console.groupEnd();


        return {

            approved,

            total: results.length,

            results

        };

    }


    // ========================================
    // 25.4 INICIALIZAÇÃO
    // ========================================

    function initServiceIcons() {

        createServiceIcons();


        // Comandos disponíveis no console

        window.auditIcones =
            auditServiceIcons;

        window.recriarIconesServicos =
            createServiceIcons;


        console.log(

            "GUARDA PATRULHA | Ícones 1.7.2"

        );

        console.log(

            "Ícones personalizados inicializados!"

        );


        if (
            document.readyState === "complete"
        ) {

            auditServiceIcons();

        } else {

            window.addEventListener(

                "load",

                auditServiceIcons,

                { once: true }

            );

        }

    }


    // ========================================
    // 25.5 CARREGAMENTO SEGURO
    // ========================================

    if (
        document.readyState === "loading"
    ) {

        document.addEventListener(

            "DOMContentLoaded",

            initServiceIcons,

            { once: true }

        );

    } else {

        initServiceIcons();

    }

})();


// ============================================
// FIM DOS ÍCONES PERSONALIZADOS
// GUARDA PATRULHA | 1.7.2
// ============================================
 
// ============================================
// 26. AUDITORIA DO ACABAMENTO METÁLICO
// GUARDA PATRULHA | Versão 1.7.3
// ============================================

(function () {

    "use strict";


    // ========================================
    // 26.1 AUDITORIA PREMIUM
    // ========================================

    function auditAcabamentoMetalico() {

        const section =
            document.querySelector("#servicos");

        const cards = [

            ...document.querySelectorAll(
                "#servicos .service-card"
            )

        ];

        const icons = [

            ...document.querySelectorAll(
                "#servicos .service-icon"
            )

        ];

        const buttons = [

            ...document.querySelectorAll(
                "#servicos .service-link"
            )

        ];

        const numbers = [

            ...document.querySelectorAll(
                "#servicos .service-number"
            )

        ];

        const categories = [

            ...document.querySelectorAll(
                "#servicos .service-category"
            )

        ];

        const dividers = [

            ...document.querySelectorAll(
                "#servicos .service-divider"
            )

        ];

        const cta =
            document.querySelector(".services-cta");


        // ====================================
        // 26.2 FUNÇÕES AUXILIARES
        // ====================================

        function hasGradient(element, pseudo = null) {

            if (!element) return false;

            return getComputedStyle(
                element,
                pseudo
            ).backgroundImage.includes("gradient");

        }


        function hasShadow(element) {

            if (!element) return false;

            return getComputedStyle(
                element
            ).boxShadow !== "none";

        }


        function allSix(elements, condition) {

            return (

                elements.length === 6 &&

                elements.every(condition)

            );

        }


        function hasMetalCorner(element, pseudo) {

            if (!element) return false;

            const style =
                getComputedStyle(element, pseudo);

            return (

                style.content !== "none" &&

                parseFloat(style.width) > 0 &&

                parseFloat(style.height) > 0 &&

                style.pointerEvents === "none"

            );

        }


        // ====================================
        // 26.3 TESTES AUTOMÁTICOS
        // ====================================

        const results = [

            {

                teste: "Seção premium encontrada",

                approved: Boolean(section)

            },

            {

                teste: "Seis cards preservados",

                approved: cards.length === 6

            },

            {

                teste: "Fundo premium aplicado",

                approved: hasGradient(section)

            },

            {

                teste: "Textura da seção aplicada",

                approved:
                    hasGradient(section, "::before")

            },

            {

                teste: "Gradientes metálicos dos cards",

                approved:
                    allSix(cards, card =>
                        hasGradient(card)
                    )

            },

            {

                teste: "Bordas metálicas dos cards",

                approved:
                    allSix(cards, card => {

                        const style =
                            getComputedStyle(card);

                        return (

                            parseFloat(
                                style.borderTopWidth
                            ) > 0 &&

                            style.backgroundImage
                                .includes("gradient") &&

                            style.backgroundClip
                                .includes("border-box")

                        );

                    })

            },

            {

                teste: "Textura de aço escovado",

                approved:
                    allSix(cards, card =>

                        getComputedStyle(
                            card,
                            "::before"
                        ).backgroundImage.includes(
                            "repeating-linear-gradient"
                        )

                    )

            },

            {

                teste: "Iluminação dos cards",

                approved:
                    allSix(cards, card =>

                        getComputedStyle(
                            card,
                            "::after"
                        ).backgroundImage.includes(
                            "radial-gradient"
                        )

                    )

            },

            {

                teste: "Sombras dos cards",

                approved:
                    allSix(cards, hasShadow)

            },

            {

                teste: "Cantos metálicos superiores",

                approved:
                    allSix(cards, card => {

                        const header =
                            card.querySelector(
                                ".service-card-header"
                            );

                        return (

                            hasMetalCorner(
                                header,
                                "::before"
                            ) &&

                            hasMetalCorner(
                                header,
                                "::after"
                            )

                        );

                    })

            },

            {

                teste: "Cantos metálicos inferiores",

                approved:
                    allSix(cards, card => {

                        const footer =
                            card.querySelector(
                                ".service-card-footer"
                            );

                        return (

                            hasMetalCorner(
                                footer,
                                "::before"
                            ) &&

                            hasMetalCorner(
                                footer,
                                "::after"
                            )

                        );

                    })

            },

            {

                teste: "Molduras premium dos ícones",

                approved:
                    allSix(icons, icon =>

                        hasGradient(icon) &&

                        hasShadow(icon)

                    )

            },

            {

                teste: "Brilho dos desenhos SVG",

                approved:
                    allSix(icons, icon => {

                        const svg =
                            icon.querySelector("svg");

                        return Boolean(

                            svg &&

                            getComputedStyle(svg)
                                .filter.includes(
                                    "drop-shadow"
                                )

                        );

                    })

            },

            {

                teste: "Numeração cromada",

                approved:
                    allSix(numbers, number =>
                        hasGradient(number)
                    )

            },

            {

                teste: "Categorias metálicas",

                approved:
                    allSix(categories, category =>
                        hasGradient(category)
                    )

            },

            {

                teste: "Divisores cromados",

                approved:
                    allSix(dividers, divider =>
                        hasGradient(divider)
                    )

            },

            {

                teste: "Seis botões metálicos",

                approved:
                    allSix(buttons, button =>

                        hasGradient(button) &&

                        hasShadow(button)

                    )

            },

            {

                teste: "Reflexos dos botões",

                approved:
                    allSix(buttons, button =>
                        hasGradient(
                            button,
                            "::before"
                        )
                    )

            },

            {

                teste: "Botões com altura adequada",

                approved:
                    allSix(buttons, button =>

                        button
                            .getBoundingClientRect()
                            .height >= 44

                    )

            },

            {

                teste: "Chamada comercial premium",

                approved:

                    hasGradient(cta) &&

                    hasShadow(cta)

            },

            {

                teste: "Links de orçamento preservados",

                approved:
                    allSix(buttons, button =>

                        button.getAttribute("href") ===
                        "#orcamento"

                    ) &&

                    Boolean(
                        document.getElementById(
                            "orcamento"
                        )
                    )

            },

            {

                teste: "Nenhuma rolagem horizontal",

                approved:

                    document.documentElement
                        .scrollWidth <=

                    document.documentElement
                        .clientWidth + 1

            }

        ];


        // ====================================
        // 26.4 RESULTADO
        // ====================================

        const approved = results.filter(

            item => item.approved

        ).length;


        console.group(

            "GUARDA PATRULHA | " +
            "Auditoria do acabamento metálico"

        );


        console.table(

            results.map(item => ({

                teste: item.teste,

                resultado: item.approved

                    ? "APROVADO"

                    : "REVISAR"

            }))

        );


        console.log(

            "Resultado do acabamento metálico:",

            approved + "/" + results.length

        );


        console.log(

            "Largura da tela:",

            document.documentElement.clientWidth

        );


        console.groupEnd();


        return {

            approved,

            total: results.length,

            results

        };

    }


    // ========================================
    // 26.5 INICIALIZAÇÃO
    // ========================================

    function initMetallicServices() {

        window.auditMetalico =
            auditAcabamentoMetalico;

        console.log(

            "GUARDA PATRULHA | " +
            "Acabamento metálico 1.7.3"

        );

        console.log(

            "Auditoria do acabamento " +
            "metálico inicializada!"

        );

        if (document.readyState === "complete") {

            auditAcabamentoMetalico();

        } else {

            window.addEventListener(

                "load",

                auditAcabamentoMetalico,

                { once: true }

            );

        }

    }


    // ========================================
    // 26.6 CARREGAMENTO SEGURO
    // ========================================

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initMetallicServices,

            { once: true }

        );

    } else {

        initMetallicServices();

    }

})();



// ============================================
// FIM DO ACABAMENTO METÁLICO
// GUARDA PATRULHA | Versão 1.7.3
// ============================================


// ============================================
// 27. ANIMAÇÕES INTERATIVAS DOS SERVIÇOS
// GUARDA PATRULHA | Versão 1.7.4
// ============================================

(function () {

    "use strict";


    // ========================================
    // 27.1 CONFIGURAÇÕES
    // ========================================

    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    );

    const animationState = {

        initialized: false,

        observer: null,

        touchEnabled: false,

        revealEnabled: false,

        touchCards: new WeakSet(),

        timers: new Map(),

        animationRuns: 0

    };


    // ========================================
    // 27.2 ELEMENTOS DOS SERVIÇOS
    // ========================================

    function getServiceCards() {

        return [

            ...document.querySelectorAll(
                "#servicos .service-card"
            )

        ];

    }


    function getRevealElements() {

        return [

            ...document.querySelectorAll(

                "#servicos .service-card, " +

                "#servicos .services-cta"

            )

        ];

    }


    // ========================================
    // 27.3 LIMPAR ANIMAÇÃO DE ENTRADA
    // ========================================

    function clearReveal(element) {

        element.classList.remove(

            "is-revealing"

        );

        const timer =

            animationState.timers.get(element);

        if (timer !== undefined) {

            clearTimeout(timer);

            animationState.timers.delete(

                element

            );

        }

    }


    // ========================================
    // 27.4 EXECUTAR ANIMAÇÃO DE ENTRADA
    // ========================================

    function revealElement(element, force = false) {

        if (!element) return false;


        // Impedir repetição durante a rolagem

        if (

            element.dataset.revealed === "true" &&

            !force

        ) {

            return false;

        }


        clearReveal(element);

        element.dataset.revealed = "true";


        // Respeitar movimento reduzido

        if (reducedMotion.matches) {

            return false;

        }


        // Reiniciar animação quando necessário

        if (force) {

            void element.offsetWidth;

        }


        element.classList.add(

            "is-revealing"

        );

        animationState.animationRuns++;


        // Limpeza de segurança

        const timer = setTimeout(() => {

            clearReveal(element);

        }, 1200);


        animationState.timers.set(

            element,

            timer

        );

        return true;

    }


    // ========================================
    // 27.5 PREPARAR ENTRADA PROGRESSIVA
    // ========================================

    function initServiceReveal() {

        const elements = getRevealElements();


        // Definir pequenos atrasos

        elements.forEach((element, index) => {

            const delay = Math.min(

                (index % 3) * 80,

                160

            );

            element.style.setProperty(

                "--service-delay",

                delay + "ms"

            );


            element.addEventListener(

                "animationend",

                event => {

                    if (

                        event.target === element &&

                        event.animationName ===
                            "serviceReveal"

                    ) {

                        clearReveal(element);

                    }

                }

            );

        });


        // Sem animações quando solicitado

        if (reducedMotion.matches) {

            elements.forEach(element => {

                element.dataset.revealed = "true";

            });

            return;

        }


        // Compatibilidade com navegadores antigos

        if (

            !("IntersectionObserver" in window)

        ) {

            elements.forEach(element => {

                element.dataset.revealed = "true";

            });

            console.log(

                "Entrada progressiva indisponível. " +

                "Cards mantidos visíveis."

            );

            return;

        }


        // Observar entrada dos cards na tela

        animationState.observer =

            new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting) {

                            return;

                        }

                        revealElement(entry.target);

                        animationState.observer
                            ?.unobserve(entry.target);

                    });

                },

                {

                    threshold: 0.08,

                    rootMargin: "0px 0px -15px 0px"

                }

            );


        elements.forEach(element => {

            animationState.observer.observe(

                element

            );

        });


        animationState.revealEnabled = true;

        console.log(

            "Entrada progressiva inicializada!"

        );

    }


    // ========================================
    // 27.6 INTERAÇÃO COM TELAS DE TOQUE
    // ========================================

    function initServiceTouch() {

        const cards = getServiceCards();


        cards.forEach(card => {

            if (

                animationState.touchCards.has(card)

            ) {

                return;

            }


            let touchTimer = null;


            function clearTouch() {

                card.classList.remove(

                    "is-touching"

                );

                if (touchTimer !== null) {

                    clearTimeout(touchTimer);

                    touchTimer = null;

                }

            }


            // Início do toque

            card.addEventListener(

                "pointerdown",

                event => {

                    if (

                        event.pointerType !== "touch" &&

                        event.pointerType !== "pen"

                    ) {

                        return;

                    }

                    if (reducedMotion.matches) {

                        return;

                    }

                    clearTouch();

                    card.classList.add(

                        "is-touching"

                    );


                    // Segurança contra efeito preso

                    touchTimer = setTimeout(

                        clearTouch,

                        700

                    );

                },

                { passive: true }

            );


            // Finalização do toque

            card.addEventListener(

                "pointerup",

                clearTouch,

                { passive: true }

            );


            // Cancelamento durante rolagem

            card.addEventListener(

                "pointercancel",

                clearTouch,

                { passive: true }

            );


            card.addEventListener(

                "pointerleave",

                clearTouch,

                { passive: true }

            );


            card.addEventListener(

                "lostpointercapture",

                clearTouch

            );


            animationState.touchCards.add(card);

        });


        animationState.touchEnabled =

            cards.length > 0 &&

            cards.every(card =>

                animationState.touchCards.has(card)

            );


        console.log(

            "Interações mobile inicializadas!"

        );

    }


    // ========================================
    // 27.7 ACESSIBILIDADE DINÂMICA
    // ========================================

    function handleMotionPreference() {

        if (!reducedMotion.matches) {

            return;

        }


        animationState.observer?.disconnect();

        animationState.observer = null;

        animationState.revealEnabled = false;


        getRevealElements().forEach(element => {

            clearReveal(element);

            element.classList.remove(

                "is-touching"

            );

            element.dataset.revealed = "true";

        });


        console.log(

            "Movimento reduzido ativado. " +

            "Animações de entrada desativadas."

        );

    }


    // ========================================
    // 27.8 TESTE MANUAL DAS ANIMAÇÕES
    // ========================================

    function replayServiceAnimations() {

        if (reducedMotion.matches) {

            console.log(

                "Animações desativadas pela " +

                "preferência de acessibilidade."

            );

            return 0;

        }


        const elements = getRevealElements();

        let total = 0;


        elements.forEach(element => {

            animationState.observer
                ?.unobserve(element);

            if (revealElement(element, true)) {

                total++;

            }

        });


        console.log(

            "Animações reproduzidas:",

            total

        );

        return total;

    }


    // ========================================
    // 27.9 AUDITORIA DAS ANIMAÇÕES
    // ========================================

    function auditServiceAnimations() {

        const cards = getServiceCards();

        const elements = getRevealElements();

        const icons = [

            ...document.querySelectorAll(
                "#servicos .service-icon"
            )

        ];

        const svgElements = [

            ...document.querySelectorAll(
                "#servicos .service-icon svg"
            )

        ];

        const numbers = [

            ...document.querySelectorAll(
                "#servicos .service-number"
            )

        ];

        const categories = [

            ...document.querySelectorAll(
                "#servicos .service-category"
            )

        ];

        const dividers = [

            ...document.querySelectorAll(
                "#servicos .service-divider"
            )

        ];

        const buttons = [

            ...document.querySelectorAll(
                "#servicos .service-link"
            )

        ];

        const arrows = [

            ...document.querySelectorAll(
                "#servicos .service-link span"
            )

        ];

        const cta = document.querySelector(

            "#servicos .services-cta"

        );


        // ====================================
        // FUNÇÕES AUXILIARES
        // ====================================

        function hasTransition(element) {

            if (!element) return false;

            const durations =

                getComputedStyle(element)

                    .transitionDuration

                    .split(",");


            const active = durations.some(

                duration =>

                    parseFloat(duration) > 0

            );


            return reducedMotion.matches

                ? !active

                : active;

        }


        function allSix(items, condition) {

            return (

                items.length === 6 &&

                items.every(condition)

            );

        }


        function hasShine(element) {

            if (!element) return false;

            const style = getComputedStyle(

                element,

                "::before"

            );

            return style.backgroundImage

                .includes("gradient");

        }


        // ====================================
        // TESTES
        // ====================================

        const results = [

            {

                teste: "Módulo inicializado",

                approved:
                    animationState.initialized

            },

            {

                teste: "Seis cards preservados",

                approved: cards.length === 6

            },

            {

                teste: "Transições dos cards",

                approved:
                    allSix(cards, hasTransition)

            },

            {

                teste: "Transições dos ícones",

                approved:
                    allSix(icons, hasTransition)

            },

            {

                teste: "Transições dos SVGs",

                approved:
                    allSix(
                        svgElements,
                        hasTransition
                    )

            },

            {

                teste: "Transições da numeração",

                approved:
                    allSix(
                        numbers,
                        hasTransition
                    )

            },

            {

                teste: "Transições das categorias",

                approved:
                    allSix(
                        categories,
                        hasTransition
                    )

            },

            {

                teste: "Transições dos divisores",

                approved:
                    allSix(
                        dividers,
                        hasTransition
                    )

            },

            {

                teste: "Transições dos botões",

                approved:
                    allSix(
                        buttons,
                        hasTransition
                    )

            },

            {

                teste: "Transições das setas",

                approved:
                    allSix(
                        arrows,
                        hasTransition
                    )

            },

            {

                teste: "Reflexos metálicos configurados",

                approved:
                    allSix(buttons, hasShine)

            },

            {

                teste: "Sete elementos de entrada",

                approved:
                    elements.length === 7

            },

            {

                teste: "Atrasos progressivos definidos",

                approved:

                    elements.length === 7 &&

                    elements.every(element =>

                        element.style

                            .getPropertyValue(
                                "--service-delay"
                            )

                            .trim() !== ""

                    )

            },

            {

                teste: "Entrada progressiva ou fallback",

                approved:

                    animationState.revealEnabled ||

                    elements.every(element =>

                        element.dataset.revealed ===
                            "true"

                    )

            },

            {

                teste: "Interação mobile inicializada",

                approved:
                    animationState.touchEnabled

            },

            {

                teste: "Seis cards preparados para toque",

                approved:

                    allSix(cards, card =>

                        animationState.touchCards

                            .has(card)

                    )

            },

            {

                teste: "Chamada comercial preservada",

                approved: Boolean(cta)

            },

            {

                teste: "Transição da chamada comercial",

                approved: hasTransition(cta)

            },

            {

                teste: "Preferência de movimento respeitada",

                approved:

                    !reducedMotion.matches ||

                    elements.every(element =>

                        getComputedStyle(element)

                            .animationName === "none"

                    )

            },

            {

                teste: "Comando de reprodução disponível",

                approved:

                    typeof window.replayAnimacoes ===
                        "function"

            },

            {

                teste: "Links de orçamento preservados",

                approved:

                    allSix(buttons, button =>

                        button.getAttribute("href") ===
                            "#orcamento"

                    ) &&

                    Boolean(

                        document.getElementById(
                            "orcamento"
                        )

                    )

            },

            {

                teste: "Nenhuma rolagem horizontal",

                approved:

                    document.documentElement
                        .scrollWidth <=

                    document.documentElement
                        .clientWidth + 1

            }

        ];


        // ====================================
        // RESULTADO DA AUDITORIA
        // ====================================

        const approved = results.filter(

            item => item.approved

        ).length;


        console.group(

            "GUARDA PATRULHA | " +

            "Auditoria das animações"

        );


        console.table(

            results.map(item => ({

                teste: item.teste,

                resultado: item.approved

                    ? "APROVADO"

                    : "REVISAR"

            }))

        );


        console.log(

            "Resultado das animações:",

            approved + "/" + results.length

        );


        console.log(

            "Movimento reduzido:",

            reducedMotion.matches

                ? "ATIVADO"

                : "DESATIVADO"

        );


        console.log(

            "Animações executadas:",

            animationState.animationRuns

        );


        console.groupEnd();


        return {

            approved,

            total: results.length,

            results

        };

    }


    // ========================================
    // 27.10 INICIALIZAÇÃO
    // ========================================

    function initServiceAnimations() {

        if (animationState.initialized) {

            return;

        }


        animationState.initialized = true;


        initServiceReveal();

        initServiceTouch();


        // Monitorar alterações de acessibilidade

        if (reducedMotion.addEventListener) {

            reducedMotion.addEventListener(

                "change",

                handleMotionPreference

            );

        } else if (reducedMotion.addListener) {

            reducedMotion.addListener(

                handleMotionPreference

            );

        }


        // Comandos disponíveis no console

        window.auditAnimacoes =

            auditServiceAnimations;

        window.replayAnimacoes =

            replayServiceAnimations;


        console.log(

            "GUARDA PATRULHA | Animações 1.7.4"

        );

        console.log(

            "Animações interativas inicializadas!"

        );


        if (document.readyState === "complete") {

            auditServiceAnimations();

        } else {

            window.addEventListener(

                "load",

                auditServiceAnimations,

                { once: true }

            );

        }

    }


    // ========================================
    // 27.11 CARREGAMENTO SEGURO
    // ========================================

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initServiceAnimations,

            { once: true }

        );

    } else {

        initServiceAnimations();

    }

})();


// ============================================
// FIM DAS ANIMAÇÕES IN


// ============================================
// 28. INTEGRAÇÃO COM ORÇAMENTO
// GUARDA PATRULHA | Versão 1.7.5
// ============================================

(function () {

    "use strict";


    // ========================================
    // 28.1 SERVIÇOS DISPONÍVEIS
    // ========================================

    const serviceNames = {

        residencial: "Ronda residencial",

        comercial: "Ronda comercial",

        noturna: "Ronda noturna",

        rural: "Ronda rural",

        alarmes: "Monitoramento de alarmes",

        atendimento: "Atendimento 24 horas",

        outros: "Outros"

    };


    const serviceKeys = [

        "residencial",

        "comercial",

        "noturna",

        "rural",

        "alarmes",

        "atendimento"

    ];


    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    );


    // ========================================
    // 28.2 ESTADO DA INTEGRAÇÃO
    // ========================================

    const state = {

        initialized: false,

        form: null,

        select: null,

        confirmation: null,

        confirmationName: null,

        announcement: null,

        highlightTimer: null,

        confirmationTimer: null,

        boundLinks: new WeakSet(),

        selectionCount: 0

    };


    // ========================================
    // 28.3 VALIDAR SERVIÇO
    // ========================================

    function isValidService(service) {

        return Object.prototype.hasOwnProperty.call(

            serviceNames,

            service

        );

    }


    function hasServiceOption(service) {

        if (!state.select) return false;

        return Array.from(

            state.select.options

        ).some(option =>

            option.value === service &&

            !option.disabled

        );

    }


    // ========================================
    // 28.4 CRIAR CONFIRMAÇÃO VISUAL
    // ========================================

    function createConfirmation() {

        let confirmation =

            state.form.querySelector(

                "#quote-service-confirmation"

            );


        if (!confirmation) {

            confirmation =

                document.createElement("div");


            confirmation.id =

                "quote-service-confirmation";


            confirmation.className =

                "quote-service-confirmation";


            confirmation.hidden = true;


            confirmation.innerHTML = `

                <div

                    class="quote-confirmation-icon"

                    aria-hidden="true"

                >

                    <svg

                        xmlns="http://www.w3.org/2000/svg"

                        viewBox="0 0 32 32"

                        focusable="false"

                    >

                        <path d="

                            M16 3

                            28 8

                            V16

                            C28 24 16 29 16 29

                            S4 24 4 16

                            V8

                            Z

                        "/>

                        <path d="

                            M10 16

                            L14 20

                            L22 12

                        "/>

                    </svg>

                </div>

                <div class="quote-confirmation-content">

                    <span class="quote-confirmation-label">

                        SERVIÇO SELECIONADO

                    </span>

                    <strong class="quote-confirmation-name">

                    </strong>

                    <span class="quote-confirmation-description">

                        Você pode alterar sua escolha
                        no formulário abaixo.

                    </span>

                </div>

            `;


            state.form.prepend(confirmation);

        }


        state.confirmation = confirmation;


        state.confirmationName =

            confirmation.querySelector(

                ".quote-confirmation-name"

            );


        // Região acessível para anúncios

        let announcement =

            state.form.querySelector(

                "#quote-service-announcement"

            );


        if (!announcement) {

            announcement =

                document.createElement("div");


            announcement.id =

                "quote-service-announcement";


            announcement.className =

                "quote-service-announcement";


            announcement.setAttribute(

                "role",

                "status"

            );


            announcement.setAttribute(

                "aria-live",

                "polite"

            );


            announcement.setAttribute(

                "aria-atomic",

                "true"

            );


            state.form.appendChild(announcement);

        }


        state.announcement = announcement;

    }


    // ========================================
    // 28.5 LIMPAR EFEITOS TEMPORÁRIOS
    // ========================================

    function clearEffects() {

        clearTimeout(state.highlightTimer);

        clearTimeout(state.confirmationTimer);


        state.highlightTimer = null;

        state.confirmationTimer = null;


        state.select?.classList.remove(

            "service-highlight"

        );


        state.confirmation?.classList.remove(

            "is-updated"

        );

    }


    // ========================================
    // 28.6 ANIMAR CAMPO SELECIONADO
    // ========================================

    function highlightSelection() {

        clearEffects();


        if (reducedMotion.matches) {

            return;

        }


        void state.select.offsetWidth;


        state.select.classList.add(

            "service-highlight"

        );


        state.confirmation.classList.add(

            "is-updated"

        );


        state.highlightTimer = setTimeout(() => {

            state.select.classList.remove(

                "service-highlight"

            );

        }, 1000);


        state.confirmationTimer = setTimeout(() => {

            state.confirmation.classList.remove(

                "is-updated"

            );

        }, 500);

    }


    // ========================================
    // 28.7 ATUALIZAR CONFIRMAÇÃO
    // ========================================

    function updateConfirmation(

        service,

        {

            animate = true,

            announce = true

        } = {}

    ) {

        if (

            !state.select ||

            !state.confirmation ||

            !state.confirmationName

        ) {

            return false;

        }


        clearEffects();


        // Nenhum serviço selecionado

        if (!isValidService(service)) {

            state.confirmation.hidden = true;


            state.confirmationName.textContent = "";


            state.select.classList.remove(

                "has-service"

            );


            if (announce && state.announcement) {

                state.announcement.textContent =

                    "Nenhum serviço selecionado.";

            }


            return false;

        }


        // Exibir serviço selecionado

        state.confirmationName.textContent =

            serviceNames[service];


        state.confirmation.hidden = false;


        state.select.classList.add(

            "has-service"

        );


        if (announce && state.announcement) {

            state.announcement.textContent =

                "Serviço selecionado: " +

                serviceNames[service];

        }


        if (animate) {

            highlightSelection();

        }


        return true;

    }


    // ========================================
    // 28.8 SELEÇÃO AUTOMÁTICA
    // ========================================

    function selectService(

        service,

        {

            animate = true,

            announce = true,

            count = true

        } = {}

    ) {

        if (!state.select) {

            return false;

        }


        // Impedir seleção inválida

        if (

            !isValidService(service) ||

            !hasServiceOption(service)

        ) {

            return false;

        }


        // Alterar somente o serviço

        state.select.value = service;


        updateConfirmation(service, {

            animate,

            announce

        });


        if (count) {

            state.selectionCount++;

        }


        return true;

    }


    // ========================================
    // 28.9 ROLAGEM ATÉ O ORÇAMENTO
    // ========================================

    function scrollToQuote() {

        const section =

            document.getElementById("orcamento");


        if (!section) return false;


        section.scrollIntoView({

            behavior: reducedMotion.matches

                ? "instant"

                : "smooth",

            block: "start"

        });


        return true;

    }


    // ========================================
    // 28.10 INTEGRAR OS SEIS CARDS
    // ========================================

    function bindServiceLinks() {

        const links = document.querySelectorAll(

            "#servicos .service-card .service-link"

        );


        links.forEach(link => {

            if (state.boundLinks.has(link)) {

                return;

            }


            link.addEventListener("click", event => {

                // Preservar abertura em outra aba

                if (

                    event.defaultPrevented ||

                    event.button !== 0 ||

                    event.ctrlKey ||

                    event.metaKey ||

                    event.shiftKey ||

                    event.altKey

                ) {

                    return;

                }


                const card = link.closest(

                    ".service-card"

                );


                const service =

                    card?.dataset.service;


                const section =

                    document.getElementById(

                        "orcamento"

                    );


                if (

                    !section ||

                    !selectService(service)

                ) {

                    // Preservar o link original

                    return;

                }


                event.preventDefault();


                // Atualizar endereço da página

                if (

                    window.location.hash !==

                    "#orcamento"

                ) {

                    try {

                        history.pushState(

                            null,

                            "",

                            "#orcamento"

                        );

                    } catch (error) {

                        // A rolagem continua funcionando

                    }

                }


                scrollToQuote();


                // Direcionar foco sem abrir teclado

                state.select.focus({

                    preventScroll: true

                });


                console.log(

                    "Serviço selecionado:",

                    serviceNames[service]

                );

            });


            state.boundLinks.add(link);

        });


        console.log(

            "Links de orçamento integrados:",

            links.length

        );

    }


    // ========================================
    // 28.11 ALTERAÇÃO MANUAL DO SERVIÇO
    // ========================================

    function bindManualSelection() {

        state.select.addEventListener(

            "change",

            () => {

                updateConfirmation(

                    state.select.value

                );

            }

        );


        // Compatibilidade com limpeza do formulário

        state.form.addEventListener(

            "reset",

            () => {

                setTimeout(() => {

                    updateConfirmation(

                        state.select.value,

                        {

                            animate: false,

                            announce: false

                        }

                    );

                }, 0);

            }

        );


        // Bloquear envio enquanto estiver
        // em desenvolvimento

        state.form.addEventListener(

            "submit",

            event => {

                event.preventDefault();

            }

        );

    }


    // ========================================
    // 28.12 AUDITORIA DA INTEGRAÇÃO
    // ========================================

    function auditOrcamento() {

        const cards = [

            ...document.querySelectorAll(

                "#servicos .service-card"

            )

        ];


        const links = [

            ...document.querySelectorAll(

                "#servicos .service-card .service-link"

            )

        ];


        const options = state.select

            ? Array.from(state.select.options)

            : [];


        const optionValues = options.map(

            option => option.value

        );


        const submitButton = state.form?.querySelector(

            '[type="submit"]'

        );


        const currentService =

            state.select?.value || "";


        const results = [

            {

                teste: "Integração inicializada",

                approved: state.initialized

            },

            {

                teste: "Formulário encontrado",

                approved: Boolean(state.form)

            },

            {

                teste: "Campo de serviço encontrado",

                approved: Boolean(state.select)

            },

            {

                teste: "Seis cards preservados",

                approved: cards.length === 6

            },

            {

                teste: "Seis links de orçamento",

                approved: links.length === 6

            },

            {

                teste: "Seis links integrados",

                approved:

                    links.length === 6 &&

                    links.every(link =>

                        state.boundLinks.has(link)

                    )

            },

            {

                teste: "Oito opções no formulário",

                approved: options.length === 8

            },

            {

                teste: "Opções sem duplicação",

                approved:

                    optionValues.length === 8 &&

                    new Set(optionValues).size === 8

            },

            ...serviceKeys.map(service => ({

                teste:

                    "Opção: " + serviceNames[service],

                approved:

                    hasServiceOption(service)

            })),

            {

                teste: "Opção Outros disponível",

                approved: hasServiceOption("outros")

            },

            {

                teste: "Opção inicial disponível",

                approved: optionValues.includes("")

            },

            {

                teste: "Cards correspondem às opções",

                approved:

                    cards.length === 6 &&

                    cards.every(card =>

                        hasServiceOption(

                            card.dataset.service

                        )

                    )

            },

            {

                teste: "Confirmação visual disponível",

                approved:

                    Boolean(state.confirmation)

            },

            {

                teste: "Confirmação sem duplicação",

                approved:

                    document.querySelectorAll(

                        "#quote-service-confirmation"

                    ).length === 1

            },

            {

                teste: "Confirmação sincronizada",

                approved:

                    Boolean(state.confirmation) &&

                    (

                        isValidService(currentService)

                            ? (

                                !state.confirmation.hidden &&

                                state.confirmationName

                                    ?.textContent ===

                                serviceNames[currentService]

                            )

                            : state.confirmation.hidden

                    )

            },

            {

                teste: "Anúncio acessível disponível",

                approved:

                    state.announcement

                        ?.getAttribute("aria-live") ===

                    "polite"

            },

            {

                teste: "Destino do orçamento preservado",

                approved:

                    Boolean(

                        document.getElementById(

                            "orcamento"

                        )

                    )

            },

            {

                teste: "Chamada comercial preservada",

                approved:

                    Boolean(

                        document.querySelector(

                            '.services-cta-button' +

                            '[href="#orcamento"]'

                        )

                    )

            },

            {

                teste: "Envio real permanece desabilitado",

                approved:

                    Boolean(submitButton?.disabled)

            },

            {

                teste: "Nenhuma rolagem horizontal",

                approved:

                    document.documentElement

                        .scrollWidth <=

                    document.documentElement

                        .clientWidth + 1

            }

        ];


        const approved = results.filter(

            item => item.approved

        ).length;


        console.group(

            "GUARDA PATRULHA | " +

            "Auditoria da integração com orçamento"

        );


        console.table(

            results.map(item => ({

                teste: item.teste,

                resultado: item.approved

                    ? "APROVADO"

                    : "REVISAR"

            }))

        );


        console.log(

            "Resultado da integração:",

            approved + "/" + results.length

        );


        console.log(

            "Seleções automáticas realizadas:",

            state.selectionCount

        );


        console.groupEnd();


        return {

            approved,

            total: results.length,

            results

        };

    }


    // ========================================
    // 28.13 TESTAR TODAS AS SELEÇÕES
    // ========================================

    function testServiceSelection() {

        if (!state.form || !state.select) {

            console.warn(

                "Formulário não encontrado."

            );

            return null;

        }


        // Preservar seleção original

        const originalService =

            state.select.value;


        const originalAnnouncement =

            state.announcement.textContent;


        const fields = [

            ...state.form.querySelectorAll(

                "input, textarea, select"

            )

        ].filter(field =>

            field !== state.select

        );


        function readFields() {

            return JSON.stringify(

                fields.map(field => ({

                    value: field.value,

                    checked: field.checked

                }))

            );

        }


        const originalFields = readFields();


        const results = [];


        try {

            // Testar seis serviços e Outros

            Object.keys(serviceNames).forEach(service => {

                const success = selectService(

                    service,

                    {

                        animate: false,

                        announce: false,

                        count: false

                    }

                );


                results.push({

                    teste:

                        "Selecionar " +

                        serviceNames[service],

                    approved:

                        success &&

                        state.select.value === service &&

                        !state.confirmation.hidden &&

                        state.confirmationName

                            .textContent ===

                        serviceNames[service]

                });

            });

            // Testar serviço inexistente

            const beforeInvalid =

                state.select.value;


            const invalidResult = selectService(

                "servico-inexistente",

                {

                    animate: false,

                    announce: false,

                    count: false

                }

            );


            results.push({

                teste: "Rejeitar serviço inválido",

                approved:

                    !invalidResult &&

                    state.select.value === beforeInvalid

            });


            // Testar seleção manual

            state.select.value = "residencial";


            state.select.dispatchEvent(

                new Event("change", {

                    bubbles: true

                })

            );


            results.push({

                teste: "Alteração manual sincronizada",

                approved:

                    state.confirmationName

                        .textContent ===

                    serviceNames.residencial

            });


            // Testar opção vazia

            state.select.value = "";


            updateConfirmation("", {

                animate: false,

                announce: false

            });


            results.push({

                teste: "Limpar seleção",

                approved:

                    state.confirmation.hidden &&

                    !state.select.classList.contains(

                        "has-service"

                    )

            });


            // Verificar os outros campos

            results.push({

                teste: "Dados do cliente preservados",

                approved:

                    readFields() === originalFields

            });

        } finally {

            // Restaurar seleção original

            state.select.value = originalService;


            updateConfirmation(

                originalService,

                {

                    animate: false,

                    announce: false

                }

            );


            state.announcement.textContent =

                originalAnnouncement;

        }


        results.push({

            teste: "Seleção original restaurada",

            approved:

                state.select.value === originalService

        });


        const approved = results.filter(

            item => item.approved

        ).length;


        console.group(

            "GUARDA PATRULHA | " +

            "Teste das seleções de orçamento"

        );


        console.table(

            results.map(item => ({

                teste: item.teste,

                resultado: item.approved

                    ? "APROVADO"

                    : "REVISAR"

            }))

        );


        console.log(

            "Resultado das seleções:",

            approved + "/" + results.length

        );


        console.groupEnd();


        return {

            approved,

            total: results.length,

            results

        };

        }


    // ========================================
    // 28.14 INICIALIZAÇÃO
    // ========================================

    function initQuoteIntegration() {

        if (state.initialized) {

            return;

        }


        state.form = document.getElementById(

            "quote-form"

        );


        state.select = state.form?.querySelector(

            "#servico"

        );

        if (!state.form || !state.select) {

            console.warn(

                "Integração com orçamento: " +

                "formulário ou campo não encontrado."

            );

            return;

        }


        createConfirmation();

        bindServiceLinks();

        bindManualSelection();


        state.initialized = true;


        updateConfirmation(

            state.select.value,

            {

                
                animate: false,

                announce: false

            }

        );


        // Comandos disponíveis no Eruda

        window.auditOrcamento =

            auditOrcamento;


        window.testarSelecoesOrcamento =

            testServiceSelection;


        console.log(

            "GUARDA PATRULHA | Orçamento 1.7.5"

        );


        console.log(
            "Integração com orçamento inicializada!"

        );


        console.log(

            "Envio real permanece desabilitado."

        );


        if (document.readyState === "complete") {

            auditOrcamento();

        } else {

            window.addEventListener(

                "load",

                auditOrcamento,

                { once: true }

            );

        }
}


    // ========================================
    // 28.15 CARREGAMENTO SEGURO
    // ========================================

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initQuoteIntegration,

            { once: true }

        );

    } else {

        initQuoteIntegration();

    }

    })();


// ============================================
// FIM DA INTEGRAÇÃO COM ORÇAMENTO
// GUARDA PATRULHA | Versão 1.7.5
// ============================================


// ============================================
// 29. RESPONSIVIDADE AVANÇADA
// GUARDA PATRULHA | Versão 1.7.6
// ============================================

(function () {

    "use strict";


    // ========================================
    // 29.1 CONFIGURAÇÕES
    // ========================================

    const targetWidths = [

        320,
        375,
        430,
        768,
        1024,
        1366,
        1920

    ];


    const reports = new Map();


    let initialized = false;


    // ========================================
    // 29.2 IDENTIFICAR DISPOSITIVO
    // ========================================

    function getDevice(width) {

        if (width <= 360) {

            return "Celular compacto";

        }

        if (width <= 600) {

            return "Celular";

        }

        if (width <= 1100) {

            return "Tablet ou notebook compacto";

        }

        if (width >= 1600) {

            return "Monitor grande";

        }

        return "Computador ou notebook";

    }


    // ========================================
    // 29.3 COLUNAS ESPERADAS
    // ========================================

    function getExpectedColumns(width) {

        if (width <= 600) return 1;

        if (width <= 1100) return 2;

        return 3;

    }


    // ========================================
    // 29.4 VERIFICAR DIMENSÕES
    // ========================================

    function isVisible(element) {

        if (!element) return false;

        const rect =

            element.getBoundingClientRect();

        const style =

            getComputedStyle(element);

        return (

            rect.width > 0 &&

            rect.height > 0 &&

            style.display !== "none" &&

            style.visibility !== "hidden"

        );

    }


    function fitsInside(element, parent) {

        if (!element || !parent) {

            return false;

        }

        const rect =

            element.getBoundingClientRect();

        const parentRect =

            parent.getBoundingClientRect();

        const tolerance = 2;

        return (

            rect.left >=

                parentRect.left - tolerance &&

            rect.right <=

                parentRect.right + tolerance

        );

    }


    function fitsViewport(element, width) {

        if (!element) return false;

        const rect =

            element.getBoundingClientRect();

        return (

            rect.left >= -2 &&

            rect.right <= width + 2

        );

    }


    function hasNoHorizontalOverflow(element) {

        if (!element) return false;

        return (

            element.scrollWidth <=

            element.clientWidth + 2

        );

    }


    // ========================================
    // 29.5 CONTAR COLUNAS REAIS
    // ========================================

    function getActualColumns(grid) {

        if (!grid) return 0;

        const style = getComputedStyle(grid);

        if (style.display !== "grid") {

            return 0;

        }

        const tracks =

            style.gridTemplateColumns.trim();

        if (!tracks || tracks === "none") {

            return 0;

        }

        return tracks.split(/\s+/).length;

    }


    // ========================================
    // 29.6 VERIFICAR ALINHAMENTO
    // ========================================

    function checkCardAlignment(cards, columns) {

        if (

            cards.length !== 6 ||

            columns < 1

        ) {

            return false;

        }

        const tolerance = 3;

        for (

            let index = 0;

            index < cards.length;

            index += columns

        ) {

            const row = cards.slice(

                index,

                index + columns

            );

            const heights = row.map(card =>

                card.offsetHeight

            );

            const difference =

                Math.max(...heights) -

                Math.min(...heights);

            if (difference > tolerance) {

                return false;

            }

        }

        return true;

    }


    // ========================================
    // 29.7 AUDITORIA RESPONSIVA
    // ========================================

    function auditResponsividade() {

        const width =

            document.documentElement.clientWidth;

        const height =

            document.documentElement.clientHeight;

        const section =

            document.getElementById("servicos");

        const grid =

            section?.querySelector(".services-grid");

        const cards = [

            ...document.querySelectorAll(

                "#servicos .service-card"

            )

        ];

        const icons = [

            ...document.querySelectorAll(

                "#servicos .service-icon"

            )

        ];

        const svgs = [

            ...document.querySelectorAll(

                "#servicos .service-icon svg"

            )

        ];

        const titles = [

            ...document.querySelectorAll(

                "#servicos .service-card h3"

            )

        ];

        const descriptions = [

            ...document.querySelectorAll(

                "#servicos .service-card p"

            )

        ];

        const categories = [

            ...document.querySelectorAll(

                "#servicos .service-category"

            )

        ];

        const numbers = [

            ...document.querySelectorAll(

                "#servicos .service-number"

            )

        ];

        const features = [

            ...document.querySelectorAll(

                "#servicos .service-features li"

            )

        ];

        const buttons = [

            ...document.querySelectorAll(

                "#servicos .service-link"

            )

        ];

        const cta =

            section?.querySelector(".services-cta");

        const ctaButton =

            section?.querySelector(

                ".services-cta-button"

            );

        const form =

            document.getElementById("quote-form");

        const select =

            form?.querySelector("#servico");

        const confirmation =

            form?.querySelector(

                ".quote-service-confirmation"

            );

        const fields = form

            ? [

                ...form.querySelectorAll(

                    "input, select, textarea"

                )

            ]

            : [];

        const expectedColumns =

            getExpectedColumns(width);

        const actualColumns =

            getActualColumns(grid);


        // Função auxiliar para os seis cards

        function allSix(items, condition) {

            return (

                items.length === 6 &&

                items.every(condition)

            );

        }


        // ====================================
        // TESTES RESPONSIVOS
        // ====================================

        const results = [

            {

                teste: "Módulo inicializado",

                approved: initialized

            },

            {

                teste: "Seção de serviços visível",

                approved: isVisible(section)

            },

            {

                teste: "Grid de serviços visível",

                approved: isVisible(grid)

            },

            {

                teste: "Quantidade correta de colunas",

                approved:

                    actualColumns === expectedColumns

            },

            {

                teste: "Seis cards preservados",

                approved: cards.length === 6

            },

            {

                teste: "Seis cards visíveis",

                approved:

                    allSix(cards, isVisible)

            },

            {

                teste: "Cards dentro da tela",

                approved:

                    allSix(cards, card =>

                        fitsViewport(card, width)

                    )

            },

            {

                teste: "Cards dentro do grid",

                approved:

                    allSix(cards, card =>

                        fitsInside(card, grid)

                    )

            },

            {

                teste: "Cards sem excesso horizontal",

                approved:

                    allSix(

                        cards,

                        hasNoHorizontalOverflow

                    )

            },

            {

                teste: "Altura alinhada por linha",

                approved:

                    checkCardAlignment(

                        cards,

                        actualColumns

                    )

            },

            {

                teste: "Seis ícones visíveis",

                approved:

                    allSix(icons, isVisible)

            },

            {

                teste: "Seis SVGs visíveis",

                approved:

                    allSix(svgs, isVisible)

            },

            {

                teste: "Ícones dentro dos cards",

                approved:

                    allSix(icons, icon =>

                        fitsInside(

                            icon,

                            icon.closest(".service-card")

                        )

                    )

            },

            {

                teste: "Títulos sem excesso horizontal",

                approved:

                    allSix(

                        titles,

                        hasNoHorizontalOverflow

                    )

            },

            {

                teste: "Descrições sem excesso horizontal",

                approved:

                    allSix(

                        descriptions,

                        hasNoHorizontalOverflow

                    )

            },

            {

                teste: "Categorias dentro dos cards",

                approved:

                    allSix(categories, category =>

                        fitsInside(

                            category,

                            category.closest(".service-card")

                        )

                    )

            },

            {

                teste: "Numeração dentro dos cards",

                approved:

                    allSix(numbers, number =>

                        fitsInside(

                            number,

                            number.closest(".service-card")

                        )

                    )

            },

            {

                teste: "Dezoito diferenciais preservados",

                approved:

                    features.length === 18

            },

            {

                teste: "Diferenciais sem excesso horizontal",

                approved:

                    features.length === 18 &&

                    features.every(

                        hasNoHorizontalOverflow

                    )

            },

            {

                teste: "Seis botões visíveis",

                approved:

                    allSix(buttons, isVisible)

            },

            {

                teste: "Botões com altura adequada",

                approved:

                    allSix(buttons, button =>

                        button.offsetHeight >= 44

                    )

            },

            {

                teste: "Botões dentro dos cards",

                approved:

                    allSix(buttons, button =>

                        fitsInside(

                            button,

                            button.closest(".service-card")

                        )

                    )

            },

            {

                teste: "Botões sem excesso horizontal",

                approved:

                    allSix(

                        buttons,

                        hasNoHorizontalOverflow

                    )

            },

            {

                teste: "Chamada comercial dentro da tela",

                approved:

                    isVisible(cta) &&

                    fitsViewport(cta, width)

            },

            {

                teste: "Botão comercial dentro da chamada",

                approved:

                    isVisible(ctaButton) &&

                    fitsInside(ctaButton, cta)

            },

            {

                teste: "Botão comercial com altura adequada",

                approved:

                    Boolean(ctaButton) &&

                    ctaButton.offsetHeight >= 44

            },

            {

                teste: "Formulário dentro da tela",

                approved:

                    isVisible(form) &&

                    fitsViewport(form, width)

            },

            {

                teste: "Campos dentro do formulário",

                approved:

                    fields.length >= 5 &&

                    fields.every(field =>

                        fitsInside(field, form)

                    )

            },

            {

                teste: "Campo de serviço disponível",

                approved:

                    isVisible(select) &&

                    select.options.length === 8

            },

            {

                teste: "Confirmação de orçamento adaptada",

                approved:

                    Boolean(confirmation) &&

                    (

                        confirmation.hidden

                            ? select?.value === ""

                            : (

                                fitsInside(

                                    confirmation,

                                    form

                                ) &&

                                hasNoHorizontalOverflow(

                                    confirmation

                                )

                            )

                    )

            },

            {

                teste: "Links de orçamento preservados",

                approved:

                    allSix(buttons, button =>

                        button.getAttribute("href") ===

                            "#orcamento"

                    ) &&

                    Boolean(

                        document.getElementById(

                            "orcamento"

                        )

                    )

            },

            {

                teste: "Nenhuma rolagem horizontal",

                approved:

                    document.documentElement.scrollWidth

                    <= width + 1

            }

        ];


        // ====================================
        // RESULTADO
        // ====================================

        const approved = results.filter(

            item => item.approved

        ).length;


        const report = {

            width,

            height,

            device: getDevice(width),

            columns: actualColumns,

            expectedColumns,

            approved,

            total: results.length,

            results

        };


        console.group(

            "GUARDA PATRULHA | " +

            "Auditoria responsiva"

        );


        console.log(

            "Dispositivo:",

            report.device

        );


        console.log(

            "Resolução:",

            width + " x " + height

        );


        console.log(

            "Colunas esperadas:",

            expectedColumns

        );


        console.log(

            "Colunas encontradas:",

            actualColumns

        );


        console.table(

            results.map(item => ({

                teste: item.teste,

                resultado: item.approved

                    ? "APROVADO"

                    : "REVISAR"

            }))

        );


        console.log(

            "Resultado responsivo:",

            approved + "/" + results.length

        );


        console.groupEnd();


        return report;

    }


    // ========================================
    // 29.8 REGISTRAR RESOLUÇÃO TESTADA
    // ========================================

    function registrarResolucao() {

        const report = auditResponsividade();


        reports.set(report.width, {

            largura: report.width,

            dispositivo: report.device,

            colunas: report.columns,

            aprovados: report.approved,

            total: report.total,

            resultado:

                report.approved === report.total

                    ? "APROVADO"

                    : "REVISAR"

        });


        console.log(

            "Resolução registrada:",

            report.width + "px"

        );


        return report;

    }


    // ========================================
    // 29.9 RELATÓRIO DAS SETE RESOLUÇÕES
    // ========================================

    function relatorioResponsivo() {

        const results = targetWidths.map(width => {

            const report = reports.get(width);

            return {

                largura: width + "px",

                dispositivo: getDevice(width),

                colunas: getExpectedColumns(width),

                testes: report

                    ? report.aprovados +

                      "/" +

                      report.total

                    : "Não testado",

                resultado: report

                    ? report.resultado

                    : "PENDENTE"

            };

        });


        const approved = results.filter(

            item => item.resultado === "APROVADO"

        ).length;


        console.group(

            "GUARDA PATRULHA | " +

            "Relatório das sete resoluções"

        );


        console.table(results);


        console.log(

            "Resoluções aprovadas:",

            approved + "/" + targetWidths.length

        );


        console.groupEnd();


        return {

            approved,

            total: targetWidths.length,

            results

        };

    }


    // ========================================
    // 29.10 LIMPAR RELATÓRIO
    // ========================================

    function limparRelatorioResponsivo() {

        reports.clear();

        console.log(

            "Relatório responsivo reiniciado."

        );

    }


    // ========================================
    // 29.11 INICIALIZAÇÃO
    // ========================================

    function initResponsiveServices() {

        if (initialized) return;


        initialized = true;


        window.auditResponsividade =

            auditResponsividade;


        window.registrarResolucao =

            registrarResolucao;


        window.relatorioResponsivo =

            relatorioResponsivo;


        window.limparRelatorioResponsivo =

            limparRelatorioResponsivo;


        console.log(

            "GUARDA PATRULHA | Responsividade 1.7.6"

        );


        console.log(

            "Responsividade avançada inicializada!"

        );


        console.log(

            "Sete resoluções disponíveis para teste."

        );


        if (document.readyState === "complete") {

            auditResponsividade();

        } else {

            window.addEventListener(

                "load",

                auditResponsividade,

                { once: true }

            );

        }

    }


    // ========================================
    // 29.12 CARREGAMENTO SEGURO
    // ========================================

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initResponsiveServices,

            { once: true }

        );

    } else {

        initResponsiveServices();

    }

})();


// ===========================================
// FIM DA RESPONSIVIDADE AVANÇADA
// GUARDA PATRULHA | Versão 1.7.6
// ============================================


// ============================================
// 30. CENTRAL DE AUDITORIA DOS SERVIÇOS
// GUARDA PATRULHA | Versão 1.7.7
// ============================================

(function () {

    "use strict";

    const VERSION = "1.7.7";

    let initialized = false;

    let running = false;

    let lastReport = null;


    // ========================================
    // 30.1 SERVIÇOS OFICIAIS
    // ========================================

    const officialServices = [

        {
            key: "residencial",
            name: "Ronda residencial",
            number: "01"
        },

        {
            key: "comercial",
            name: "Ronda comercial",
            number: "02"
        },

        {
            key: "noturna",
            name: "Ronda noturna",
            number: "03"
        },

        {
            key: "rural",
            name: "Ronda rural",
            number: "04"
        },

        {
            key: "alarmes",
            name: "Monitoramento de alarmes",
            number: "05"
        },

        {
            key: "atendimento",
            name: "Atendimento 24 horas",
            number: "06"
        }

    ];


    // ========================================
    // 30.2 AUDITORIAS EXISTENTES
    // ========================================

    const auditModules = [

        {
            name: "Estrutura dos serviços",
            command: "auditServicos",
            expected: 12
        },

        {
            name: "Ícones personalizados",
            command: "auditIcones",
            expected: 18
        },

        {
            name: "Acabamento metálico",
            command: "auditMetalico",
            expected: 22
        },

        {
            name: "Animações interativas",
            command: "auditAnimacoes",
            expected: 22
        },

        {
            name: "Integração com orçamento",
            command: "auditOrcamento",
            expected: 25
        },

        {
            name: "Seleções de orçamento",
            command: "testarSelecoesOrcamento",
            expected: 12
        },

        {
            name: "Auditoria visual geral",
            command: "auditGuardaPatrulha",
            expected: 20
        },

        {
            name: "Responsividade avançada",
            command: "auditResponsividade",
            expected: 32
        }

    ];


    // ========================================
    // 30.3 FUNÇÕES AUXILIARES
    // ========================================

    function normalizeText(value) {

        return String(value || "")

            .normalize("NFD")

            .replace(/[\u0300-\u036f]/g, "")

            .replace(/\s+/g, " ")

            .trim()

            .toLowerCase();

    }


    function query(selector) {

        return document.querySelector(selector);

    }


    function queryAll(selector) {

        return Array.from(

            document.querySelectorAll(selector)

        );

    }


    // ========================================
    // 30.4 CAPTURAR ESTADO DO FORMULÁRIO
    // ========================================

    function captureFormState() {

        const form = query("#quote-form");

        if (!form) return null;

        return Array.from(

            form.querySelectorAll(

                "input, select, textarea"

            )

        ).map(field => ({

            element: field,

            id: field.id,

            value: field.value,

            checked: field.checked

        }));

    }


    // ========================================
    // 30.5 VERIFICAR PRESERVAÇÃO DOS DADOS
    // ========================================

    function compareFormState(snapshot) {

        if (!snapshot) return false;

        return snapshot.every(item =>

            item.element.isConnected &&

            item.element.value === item.value &&

            item.element.checked === item.checked

        );

    }


    // ========================================
    // 30.6 RESTAURAR DADOS SE NECESSÁRIO
    // ========================================

    function restoreFormState(snapshot) {

        if (!snapshot) return;

        snapshot.forEach(item => {

            if (!item.element.isConnected) {

                return;

            }

            if (item.element.type === "file") {

                return;

            }

            item.element.value = item.value;

            if (typeof item.checked === "boolean") {

                item.element.checked = item.checked;

            }

        });

        const select = query("#quote-form #servico");

        if (select) {

            select.dispatchEvent(

                new Event("change", {

                    bubbles: true

                })

            );

        }

    }


    // ========================================
    // 30.7 VERIFICAR IDS DUPLICADOS
    // ========================================

    function findDuplicateIds() {

        const ids = new Map();

        queryAll("[id]").forEach(element => {

            if (!element.id) return;

            ids.set(

                element.id,

                (ids.get(element.id) || 0) + 1

            );

        });

        return Array.from(ids.entries())

            .filter(([, count]) => count > 1)

            .map(([id, count]) => ({

                id,

                quantidade: count

            }));

    }


    // ========================================
    // 30.8 VERIFICAR LINKS INTERNOS
    // ========================================

    function findInvalidLinks() {

        return queryAll('a[href^="#"]')

            .filter(link => {

                const href =

                    link.getAttribute("href");

                if (!href || href === "#") {

                    return false;

                }

                try {

                    const id = decodeURIComponent(

                        href.substring(1)

                    );

                    return !document.getElementById(id);

                } catch (error) {

                    return true;

                }

            })

            .map(link => ({

                texto: link.textContent.trim(),

                destino: link.getAttribute("href")

            }));

    }


    // ========================================
    // 30.9 EXECUTAR AUDITORIA INDIVIDUAL
    // ========================================

    function executeModule(module) {

        const auditFunction = window[module.command];

        if (typeof auditFunction !== "function") {

            return {

                modulo: module.name,

                comando: module.command,

                aprovados: 0,

                total: module.expected,

                resultado: "NÃO ENCONTRADO",

                falhas: [

                    "Função não disponível: " +

                    module.command

                ]

            };

        }

        try {

            const result = auditFunction();

            const validResult =

                result &&

                Number.isInteger(result.approved) &&

                Number.isInteger(result.total) &&

                result.approved >= 0 &&

                result.total > 0 &&

                result.approved <= result.total;

            if (!validResult) {

                throw new Error(

                    "A auditoria não retornou um relatório válido."

                );

            }

            const failures = Array.isArray(result.results)

                ? result.results

                    .filter(item => item.approved === false)

                    .map(item =>

                        item.teste ||

                        item.test ||

                        item.name ||

                        "Teste não aprovado"

                    )

                : [];

            if (result.total !== module.expected) {

                failures.push(

                    "Quantidade de testes diferente da esperada."

                );

            }

            const passed =

                result.approved === result.total &&

                result.total === module.expected;

            return {

                modulo: module.name,

                comando: module.command,

                aprovados: result.approved,

                total: result.total,

                resultado: passed

                    ? "APROVADO"

                    : "REVISAR",

                falhas: failures

            };

        } catch (error) {

            return {

                modulo: module.name,

                comando: module.command,

                aprovados: 0,

                total: module.expected,

                resultado: "ERRO",

                falhas: [

                    error.message || String(error)

                ]

            };

        }

    }


    // ========================================
    // 30.10 TESTES FINAIS COMPLEMENTARES
    // ========================================

    function runFinalChecks(formPreserved) {

        const section = query("#servicos");

        const cards = queryAll(

            "#servicos .service-card"

        );

        const form = query("#quote-form");

        const select = query("#quote-form #servico");

        const options = select

            ? Array.from(select.options)

            : [];

        const duplicateIds = findDuplicateIds();

        const invalidLinks = findInvalidLinks();

        const expectedKeys = officialServices.map(

            service => service.key

        );

        const actualKeys = cards.map(

            card => card.dataset.service

        );

        const results = [];


        function addTest(name, approved, detail = "") {

            results.push({

                teste: name,

                approved: Boolean(approved),

                detalhe: detail

            });

        }


        // TESTE 01

        addTest(

            "Central de auditoria inicializada",

            initialized

        );


        // TESTE 02

        addTest(

            "Seção de serviços preservada",

            Boolean(section)

        );


        // TESTE 03

        addTest(

            "Seis cards oficiais presentes",

            cards.length === 6

        );


        // TESTE 04

        addTest(

            "Identificadores únicos",

            actualKeys.length === 6 &&

            new Set(actualKeys).size === 6

        );


        // TESTE 05

        addTest(

            "Identificadores oficiais corretos",

            expectedKeys.every(key =>

                actualKeys.includes(key)

            )

        );


        // TESTE 06

        addTest(

            "Ordem oficial dos serviços",

            actualKeys.join(",") ===

            expectedKeys.join(",")

        );


        // TESTES 07 A 12

        officialServices.forEach(service => {

            const card = cards.find(item =>

                item.dataset.service === service.key

            );

            const title = card?.querySelector("h3");

            const number = card?.querySelector(

                ".service-number"

            );

            const icon = card?.querySelector(

                ".service-icon"

            );

            const link = card?.querySelector(

                ".service-link"

            );

            const option = options.find(item =>

                item.value === service.key

            );

            addTest(

                "Integridade: " + service.name,

                Boolean(card) &&

                normalizeText(title?.textContent) ===

                    normalizeText(service.name) &&

                number?.textContent.trim() ===

                    service.number &&

                Boolean(icon?.querySelector("svg")) &&

                link?.getAttribute("href") ===

                    "#orcamento" &&

                Boolean(option) &&

                normalizeText(option?.textContent) ===

                    normalizeText(service.name)

            );

        });


        // TESTE 13

        addTest(

            "Nenhum ID duplicado",

            duplicateIds.length === 0,

            JSON.stringify(duplicateIds)

        );


        // TESTE 14

        addTest(

            "Nenhum link interno inválido",

            invalidLinks.length === 0,

            JSON.stringify(invalidLinks)

        );


        // TESTE 15

        addTest(

            "Formulário único",

            queryAll("#quote-form").length === 1

        );


        // TESTE 16

        addTest(

            "Campo de serviço único",

            queryAll("#servico").length === 1 &&

            Boolean(select)

        );


        // TESTE 17

        addTest(

            "Oito opções disponíveis",

            options.length === 8

        );


        // TESTE 18

        addTest(

            "Opções sem duplicação",

            options.length === 8 &&

            new Set(

                options.map(option => option.value)

            ).size === 8

        );


        // TESTE 19

        addTest(

            "Confirmação visual única",

            queryAll(

                "#quote-service-confirmation"

            ).length === 1

        );


        // TESTE 20

        addTest(

            "Chamada comercial preservada",

            Boolean(

                query(

                    "#servicos .services-cta-button" +

                    '[href="#orcamento"]'

                )

            )

        );


        // TESTE 21

        addTest(

            "Dados do formulário preservados",

            formPreserved

        );


        // TESTE 22

        addTest(

            "Envio real permanece bloqueado",

            Boolean(

                form?.querySelector(

                    '[type="submit"]'

                )?.disabled

            )

        );


        // TESTE 23

        addTest(

            "Nenhuma rolagem horizontal",

            document.documentElement.scrollWidth <=

            document.documentElement.clientWidth + 1

        );


        // TESTE 24

        addTest(

            "Seções principais preservadas",

            [

                "inicio",

                "sobre",

                "servicos",

                "equipe",

                "frota",

                "planos",

                "galeria",

                "orcamento",

                "contato"

            ].every(id =>

                Boolean(document.getElementById(id))

            )

        );


        // TESTE 25

        addTest(

            "Oito módulos de auditoria disponíveis",

            auditModules.every(module =>

                typeof window[module.command] ===

                "function"

            )

        );


        const approved = results.filter(

            item => item.approved

        ).length;


        return {

            approved,

            total: results.length,

            results

        };

    }


    // ========================================
    // 30.11 CENTRAL DE AUDITORIA COMPLETA
    // ========================================

    function auditServicosCompleto() {

        if (running) {

            console.warn(

                "Uma auditoria já está em execução."

            );

            return null;

        }

        running = true;

        const startedAt = performance.now();

        const snapshot = captureFormState();

        const moduleReports = [];

        let formPreserved = false;

        try {

            console.group(

                "GUARDA PATRULHA | " +

                "CENTRAL DE AUDITORIA " + VERSION

            );

            console.log(

                "Iniciando auditoria completa..."

            );


            // Executar os oito módulos

            auditModules.forEach(module => {

                console.groupCollapsed(module.name);

                try {

                    moduleReports.push(

                        executeModule(module)

                    );

                } finally {

                    console.groupEnd();

                }

            });


            // Conferir dados digitados

            formPreserved = compareFormState(snapshot);

            if (!formPreserved && snapshot) {

                console.warn(

                    "Alteração detectada no formulário. " +

                    "Restaurando os dados originais."

                );

                restoreFormState(snapshot);

            }


            // Executar os 25 testes complementares

            const finalChecks = runFinalChecks(

                formPreserved

            );


            // Consolidar resultados

            const moduleApproved = moduleReports.reduce(

                (sum, module) =>

                    sum + module.aprovados,

                0

            );

            const moduleTotal = moduleReports.reduce(

                (sum, module) =>

                    sum + module.total,

                0

            );

            const approved =

                moduleApproved + finalChecks.approved;

            const total =

                moduleTotal + finalChecks.total;

            const approvedModules = moduleReports.filter(

                module => module.resultado === "APROVADO"

            ).length;

            const allPassed =

                approved === total &&

                total === 188 &&

                approvedModules === auditModules.length &&

                finalChecks.approved === finalChecks.total;


            // Registrar falhas

            const failures = [];

            moduleReports.forEach(module => {

                if (module.resultado !== "APROVADO") {

                    failures.push({

                        modulo: module.modulo,

                        problema: module.resultado,

                        detalhes: module.falhas

                    });

                }

            });

            finalChecks.results.forEach(test => {

                if (!test.approved) {

                    failures.push({

                        modulo: "Testes complementares",

                        problema: test.teste,

                        detalhes: test.detalhe

                    });

                }

            });


            // Criar relatório

            lastReport = {

                version: VERSION,

                date: new Date().toISOString(),

                width:

                    document.documentElement.clientWidth,

                height:

                    document.documentElement.clientHeight,

                approved,

                total,

                approvedModules,

                totalModules: auditModules.length,

                formPreserved,

                success: allPassed,

                duration: Math.round(

                    performance.now() - startedAt

                ),

                modules: moduleReports,

                finalChecks,

                failures

            };


            // Exibir relatório consolidado

            console.log(

                "===================================="

            );

            console.log(

                "RELATÓRIO CONSOLIDADO"

            );

            console.table(

                moduleReports.map(module => ({

                    modulo: module.modulo,

                    testes:

                        module.aprovados + "/" +

                        module.total,

                    resultado: module.resultado

                }))

            );


            console.groupCollapsed(

                "25 testes complementares"

            );

            console.table(

                finalChecks.results.map(test => ({

                    teste: test.teste,

                    resultado: test.approved

                        ? "APROVADO"

                        : "REVISAR"

                }))

            );

            console.groupEnd();


            console.log(

                "Auditorias anteriores:",

                moduleApproved + "/" + moduleTotal

            );

            console.log(

                "Testes complementares:",

                finalChecks.approved + "/" +

                finalChecks.total

            );

            console.log(

                "Módulos aprovados:",

                approvedModules + "/" +

                auditModules.length

            );

            console.log(

                "Resultado final:",

                approved + "/" + total

            );

            console.log(

                "Resolução:",

                lastReport.width + " x " +

                lastReport.height

            );

            console.log(

                "Tempo de execução:",

                lastReport.duration + "ms"

            );


            if (allPassed) {

                console.log(

                    "TODOS OS TESTES APROVADOS!"

                );

                console.log(

                    "Cards premium preservados!"

                );

                console.log(

                    "Integração com orçamento aprovada!"

                );

            } else {

                console.warn(

                    "Existem testes que precisam de revisão."

                );

                console.table(failures);

            }

            return lastReport;

        } catch (error) {

            console.error(

                "Erro na central de auditoria:",

                error

            );

            if (snapshot && !compareFormState(snapshot)) {

                restoreFormState(snapshot);

            }

            lastReport = {

                version: VERSION,

                success: false,

                error: error.message

            };

            return lastReport;

        } finally {

            running = false;

            console.groupEnd();

        }

    }


    // ========================================
    // 30.12 CONSULTAR ÚLTIMO RELATÓRIO
    // ========================================

    function relatorioServicos() {

        if (!lastReport) {

            console.warn(

                "Execute auditServicosCompleto() primeiro."

            );

            return null;

        }

        console.log(

            "Último relatório dos serviços:",

            lastReport

        );

        return lastReport;

    }


    // ========================================
    // 30.13 CONSULTAR SOMENTE FALHAS
    // ========================================

    function diagnosticoServicos() {

        if (!lastReport) {

            console.warn(

                "Execute auditServicosCompleto() primeiro."

            );

            return null;

        }

        if (lastReport.error) {

            console.error(lastReport.error);

            return lastReport;

        }

        if (lastReport.failures.length === 0) {

            console.log(

                "Nenhuma falha encontrada!"

            );

        } else {

            console.table(lastReport.failures);

        }

        return lastReport.failures;

    }


    // ========================================
    // 30.14 TESTAR ESTRUTURA ISOLADAMENTE
    // ========================================

    function auditIntegridadeServicos() {

        const snapshot = captureFormState();

        const report = runFinalChecks(

            compareFormState(snapshot)

        );

        console.group(

            "GUARDA PATRULHA | Integridade dos serviços"

        );

        console.table(

            report.results.map(test => ({

                teste: test.teste,

                resultado: test.approved

                    ? "APROVADO"

                    : "REVISAR"

            }))

        );

        console.log(

            "Resultado da integridade:",

            report.approved + "/" + report.total

        );

        console.groupEnd();

        return report;

    }


    // ========================================
    // 30.15 INICIALIZAÇÃO
    // ========================================

    function initFinalAudit() {

        if (initialized) return;

        initialized = true;

        window.auditServicosCompleto =

            auditServicosCompleto;

        window.relatorioServicos =

            relatorioServicos;

        window.diagnosticoServicos =

            diagnosticoServicos;

        window.auditIntegridadeServicos =

            auditIntegridadeServicos;


        console.log(

            "GUARDA PATRULHA | Auditoria final " +

            VERSION

        );

        console.log(

            "Central de auditoria inicializada!"

        );

        console.log(

            "Comando disponível: auditServicosCompleto()"

        );

        console.log(

            "188 testes disponíveis."

        );

    }


    // ========================================
    // 30.16 CARREGAMENTO SEGURO
    // ========================================

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initFinalAudit,

            { once: true }

        );

    } else {

        initFinalAudit();

    }

})();


// ============================================
// FIM DA CENTRAL DE AUDITORIA DOS SERVIÇOS
// GUARDA PATRULHA | Versão 1.7.7
// ============================================

  
// ========================================
// 31. NOSSA EQUIPE
// Recuperação 1.8.1.3
// ========================================

;(() => {

    let initialized = false;


    // ====================================
    // 31.1 AUDITORIA DA EQUIPE
    // ====================================

    function auditEquipe() {

        const section =
            document.querySelector("#equipe");

        const q = selector =>
            section?.querySelector(selector);

        const all = selector => [
            ...(section?.querySelectorAll(selector) || [])
        ];

        const visible = element =>

            Boolean(element) &&

            element.getBoundingClientRect().width > 0 &&

            element.getBoundingClientRect().height > 0 &&

            getComputedStyle(element).visibility !== "hidden";

        const cards = all(".team-value-card");

        const width =
            document.documentElement.clientWidth;

        const grid = q(".team-grid");

        const columns = grid
            ? getComputedStyle(grid)
                .gridTemplateColumns.split(" ").length
            : 0;

        const logo = q(".team-photo-caption img");

        const results = [];


        function add(teste, approved) {

            results.push({

                teste,

                approved: Boolean(approved),

                resultado: approved
                    ? "APROVADO"
                    : "REVISAR"

            });

        }


        // ================================
        // TESTE 01
        // ================================

        add(
            "Módulo inicializado",
            initialized
        );


        // TESTE 02

        add(
            "Seção equipe",
            section
        );


        // TESTE 03

        add(
            "ID único",
            document.querySelectorAll("#equipe").length === 1
        );


        // TESTE 04

        add(
            "Cabeçalho visível",
            visible(q(".team-heading"))
        );


        // TESTE 05

        add(
            "Título",
            q("h2")?.textContent.trim() === "Nossa equipe"
        );


        // TESTE 06

        add(
            "Apresentação",
            visible(q(".team-presentation"))
        );


        // TESTE 07

        add(
            "Moldura",
            visible(q(".team-photo-frame"))
        );


        // TESTE 08

        add(
            "Espaço para fotografia",
            visible(q(".team-photo-placeholder"))
        );


        // TESTE 09

        add(
            "Quatro cantos",
            all(".team-corner").length === 4
        );


        // TESTE 10

        add(
            "Logo oficial",
            logo?.getAttribute("src") ===
                "img/logo-oficial.png"
        );


        // TESTE 11

        add(
            "Texto alternativo",
            logo?.alt.trim()
        );


        // TESTE 12

        add(
            "Conteúdo institucional",
            visible(q(".team-content"))
        );


        // TESTE 13

        add(
            "Título institucional",

            q(".team-title")?.textContent.includes(
                "Profissionais comprometidos"
            )
        );


        // TESTE 14

        add(
            "Três parágrafos",
            all(".team-content > p").length === 3
        );


        // TESTE 15

        add(
            "Atendimento 24 horas",

            visible(q(".team-availability")) &&

            q(".team-availability").textContent.includes(
                "Atendimento 24 horas"
            )
        );


        // TESTE 16

        add(
            "Nossos valores",
            visible(q(".team-values-heading"))
        );


        // TESTE 17

        add(
            "Quatro cards",
            cards.length === 4
        );


        // TESTE 18

        add(
            "Ordem dos valores",

            cards.map(card =>
                card.dataset.teamValue
            ).join(",") ===

            "responsabilidade,equipe,disponibilidade,presenca"
        );


        // TESTE 19

        add(
            "Quatro SVG visíveis",

            all(".team-value-icon svg").length === 4 &&

            all(".team-value-icon svg").every(visible)
        );


        // TESTE 20

        add(
            "Numeração",

            all(".team-value-number").map(element =>
                element.textContent.trim()
            ).join(",") === "01,02,03,04"
        );


        // TESTE 21

        add(
            "Títulos dos cards",

            cards.length === 4 &&

            cards.every(card =>
                card.querySelector("h4")?.textContent.trim()
            )
        );


        // TESTE 22

        add(
            "Descrições",

            cards.length === 4 &&

            cards.every(card =>
                card.querySelector("p")?.textContent.trim()
            )
        );


        // TESTE 23

        add(
            "Gradientes",

            cards.length === 4 &&

            cards.every(card =>

                getComputedStyle(card)
                    .backgroundImage.includes("gradient")

            )
        );


        // TESTE 24

        const expectedColumns =

            width <= 600
                ? 1
                : width <= 1100
                    ? 2
                    : 4;

        add(
            "Colunas responsivas",
            columns === expectedColumns
        );


        // TESTE 25

        add(
            "Cards sem excesso horizontal",

            cards.length === 4 &&

            cards.every(card =>

                card.scrollWidth <= card.clientWidth + 2

            )
        );


        // TESTE 26

        add(
            "Chamada comercial",
            visible(q(".team-cta"))
        );


        // TESTE 27

        add(
            "Link para serviços",

            q(".team-cta-button")?.getAttribute("href") ===
                "#servicos" &&

            document.querySelector("#servicos")
        );


        // TESTE 28

        add(
            "Link do menu",

            document.querySelector(
                '#nav a[href="#equipe"]'
            )
        );


        // TESTE 29

        add(
            "Link do rodapé",

            document.querySelector(
                '#footer a[href="#equipe"]'
            )
        );


        // TESTE 30

        add(
            "Seis serviços preservados",

            document.querySelectorAll(
                "#servicos .service-card"
            ).length === 6
        );


        // TESTE 31

        add(
            "Frota preservada",

            document.querySelector("#frota")
        );


        // TESTE 32

        add(
            "Sem rolagem horizontal",

            document.documentElement.scrollWidth <= width + 1
        );


        // ================================
        // RESULTADO FINAL
        // ================================

        const approved = results.filter(
            result => result.approved
        ).length;

        console.group(
            "GUARDA PATRULHA | Auditoria da equipe"
        );

        console.table(results);

        console.log(
            "Largura da tela:",
            width + "px"
        );

        console.log(
            "Colunas esperadas:",
            expectedColumns
        );

        console.log(
            "Colunas encontradas:",
            columns
        );

        console.log(
            "Resultado da equipe:",
            approved + "/" + results.length
        );

        if (approved === results.length) {

            console.log(
                "TODOS OS TESTES DA EQUIPE APROVADOS!"
            );

        } else {

            console.warn(
                "Existem testes da equipe para revisar."
            );

        }

        console.groupEnd();

        return {

            approved,

            total: results.length,

            width,

            columns,

            results

        };

    }


    // ====================================
    // 31.2 DIAGNÓSTICO DA EQUIPE
    // ====================================

    function diagnosticoEquipe() {

        const report = auditEquipe();

        const failures = report.results.filter(
            result => !result.approved
        );

        if (failures.length === 0) {

            console.log(
                "Nenhuma falha encontrada na equipe!"
            );

        } else {

            console.table(failures);

        }

        return report;

    }


    // ====================================
    // 31.3 INICIALIZAÇÃO
    // ====================================

    function initTeam() {

        if (initialized) return;

        initialized = true;

        window.auditEquipe = auditEquipe;

        window.diagnosticoEquipe = diagnosticoEquipe;

        console.log(
            "GUARDA PATRULHA | Equipe 1.8.1.3"
        );

        console.log(
            "Estrutura profissional da equipe inicializada!"
        );

        console.log(
            "Valores institucionais disponíveis:",

            document.querySelectorAll(
                "#equipe .team-value-card"
            ).length
        );

        auditEquipe();

    }


    // ====================================
    // 31.4 CARREGAMENTO SEGURO
    // ====================================

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initTeam,
            { once: true }
        );

    } else {

        initTeam();

    }

})();
      
 
