
// ========================================
// GUARDA PATRULHA
// Versão 1.7.1
// Correção estrutural e auditoria visual
// ========================================

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    console.log("GUARDA PATRULHA | Versão 1.7.1");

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
