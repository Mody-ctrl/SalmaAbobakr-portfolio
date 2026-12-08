(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 91001, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(18566),
        a = e.i(22016),
        o = e.i(46932),
        i = e.i(63772),
        s = e.i(94951),
        l = e.i(62770),
        c = e.i(45410),
        d = e.i(52466),
        u = e.i(67360),
        p = e.i(74622);

    function MediaBlock({
        media: med,
        accent: acc,
        label: lbl
    }) {
        let [activeIdx, setActiveIdx] = (0, r.useState)(0);
        if (!med) return null;
        if (med.youtube) return (0, t.jsxs)("div", {
            className: "overflow-hidden rounded-[12px] border-2 border-black bg-white shadow-[5px_5px_0_#000]",
            children: [(0, t.jsx)(p.default, {
                title: med.title || lbl || "VIDEO_FEED.MOV",
                size: "compact"
            }), (0, t.jsx)("div", {
                className: "aspect-video w-full bg-black",
                children: (0, t.jsx)("iframe", {
                    className: "size-full",
                    src: `https://www.youtube-nocookie.com/embed/${med.youtube}`,
                    title: med.title || "Gameplay video",
                    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                    allowFullScreen: !0
                })
            }), med.subtitle && (0, t.jsx)("p", {
                className: "border-t border-black bg-neutral-100 px-4 py-2.5 text-sm font-medium text-neutral-800",
                children: med.subtitle
            })]
        });
        let sources = [med.cover, ...(med.thumbnails || [])].filter(Boolean);
        return (0, t.jsx)(ImageGalleryCard, {
            media: med,
            sources: sources,
            accent: acc,
            label: lbl,
            activeIndex: activeIdx,
            setActiveIndex: setActiveIdx
        })
    }

    function ImageGalleryCard({
        media: med,
        sources: srcs,
        accent: acc,
        label: lbl,
        activeIndex: idx,
        setActiveIndex: setIdx
    }) {
        let [broken, setBroken] = (0, r.useState)({});
        let cur = srcs[idx] || med.cover;
        let ok = cur && !broken[cur];
        return (0, t.jsxs)("div", {
            className: "overflow-hidden rounded-[12px] border-2 border-black bg-white shadow-[5px_5px_0_#000]",
            children: [(0, t.jsx)(p.default, {
                title: med.title || lbl || "PREVIEW.PNG",
                size: "compact"
            }), (0, t.jsxs)("div", {
                className: "relative flex min-h-[220px] flex-col items-center justify-center overflow-hidden bg-neutral-100 p-4",
                style: {
                    backgroundImage: "radial-gradient(#d4d4d4 1px, transparent 1px)",
                    backgroundSize: "14px 14px"
                },
                children: [ok ? (0, t.jsx)("img", {
                    src: cur,
                    alt: med.title || "",
                    onError: () => setBroken(prev => ({ ...prev,
                        [cur]: !0
                    })),
                    className: `max-h-[380px] w-full rounded-[8px] border border-black ${med.contain?"object-contain bg-white p-2":"object-cover"}`
                }) : (0, t.jsxs)("div", {
                    className: "flex w-full flex-col items-center justify-center rounded-[10px] border-2 border-dashed border-black bg-white/95 p-6 text-center",
                    children: [(0, t.jsx)("span", {
                        className: "mb-2 rounded-[6px] border border-black px-2.5 py-1 text-xs font-black uppercase tracking-wider text-black",
                        style: {
                            backgroundColor: acc || "#FFD31E"
                        },
                        children: med.title || lbl || "UI Artifact"
                    }), med.subtitle && (0, t.jsx)("p", {
                        className: "max-w-[460px] text-sm font-medium text-neutral-700",
                        children: med.subtitle
                    })]
                }), srcs.length > 1 && (0, t.jsx)("div", {
                    className: "mt-3 flex flex-wrap justify-center gap-2",
                    children: srcs.map((src, i2) => (0, t.jsx)("button", {
                        type: "button",
                        onClick: () => setIdx(i2),
                        className: `rounded-[6px] border border-black px-2.5 py-1 text-xs font-bold uppercase transition-transform active:translate-y-0.5 ${idx===i2?"bg-primary-yellow-300 text-black":"bg-white text-neutral-800 shadow-[2px_2px_0_#000]"}`,
                        children: `View ${i2+1}`
                    }, src + i2))
                })]
            }), med.subtitle && ok && (0, t.jsx)("p", {
                className: "border-t border-black bg-neutral-100 px-4 py-2.5 text-sm font-medium text-neutral-800",
                children: med.subtitle
            })]
        })
    }

    function FigureBlock({
        kind: kind
    }) {
        if ("last-king-ui-breakdown" === kind) {
            let areas = ["Main Menu & Loading", "In-Game HUD", "Command Wheel", "Character & Gear", "Crafting", "Army Training", "Builder Mode"];
            return (0, t.jsxs)("div", {
                className: "rounded-[12px] border-2 border-black bg-white p-5 shadow-[5px_5px_0_#000]",
                children: [(0, t.jsx)("p", {
                    className: "mb-3 text-xs font-black uppercase tracking-widest text-neutral-600",
                    children: "// 7 INTERCONNECTED UI AREAS"
                }), (0, t.jsx)("div", {
                    className: "grid grid-cols-2 gap-2.5 sm:grid-cols-4",
                    children: areas.map((area, idx) => (0, t.jsxs)("div", {
                        className: "rounded-[8px] border border-black bg-primary-yellow-100 p-3 shadow-[3px_3px_0_#000]",
                        children: [(0, t.jsx)("span", {
                            className: "text-[11px] font-black text-primary-500",
                            children: `0${idx+1}`
                        }), (0, t.jsx)("p", {
                            className: "mt-1 text-sm font-bold text-black",
                            children: area
                        })]
                    }, area))
                })]
            })
        }
        if ("dupe-ui-kit" === kind || "last-king-ui-kit" === kind) {
            let swatches = "dupe-ui-kit" === kind ? [{
                name: "Surface/Primary",
                hex: "#111318"
            }, {
                name: "Accent/Green",
                hex: "#1FC16B"
            }, {
                name: "Rarity/Covert",
                hex: "#EB4B4B"
            }, {
                name: "Rarity/Classified",
                hex: "#D32CE6"
            }] : [{
                name: "Raisin Black",
                hex: "#1F1D1B"
            }, {
                name: "Bronze Frame",
                hex: "#C89D54"
            }, {
                name: "Active Blue",
                hex: "#7CC6FE"
            }, {
                name: "Coquelicot",
                hex: "#FF3800"
            }];
            return (0, t.jsxs)("div", {
                className: "rounded-[12px] border-2 border-black bg-white p-5 shadow-[5px_5px_0_#000]",
                children: [(0, t.jsx)("p", {
                    className: "mb-3 text-xs font-black uppercase tracking-widest text-neutral-600",
                    children: "// TOKEN & COMPONENT SYSTEM"
                }), (0, t.jsx)("div", {
                    className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
                    children: swatches.map(sw => (0, t.jsxs)("div", {
                        className: "flex items-center gap-2.5 rounded-[8px] border border-black bg-neutral-100 p-2.5",
                        children: [(0, t.jsx)("span", {
                            className: "size-7 shrink-0 rounded-[4px] border border-black",
                            style: {
                                backgroundColor: sw.hex
                            }
                        }), (0, t.jsxs)("div", {
                            className: "min-w-0",
                            children: [(0, t.jsx)("p", {
                                className: "truncate text-xs font-bold text-black",
                                children: sw.name
                            }), (0, t.jsx)("p", {
                                className: "text-[11px] font-mono text-neutral-600",
                                children: sw.hex
                            })]
                        })]
                    }, sw.name))
                })]
            })
        }
        return null
    }

    function CaseStudyPage() {
        let path = (0, u.normalizePathname)((0, n.usePathname)() || ""),
            prefix = `${l.ROUTES.portfolio}/`,
            slug = path.startsWith(prefix) ? decodeURIComponent(path.slice(prefix.length)) : "dupe",
            proj = i.SHOWCASE_BY_ID[slug],
            {
                signalReady: signalReady
            } = (0, c.useRouteTransition)(),
            {
                open: openCaseStudy
            } = (0, s.useOpenCaseStudy)(),
            onLoadingClick = (0, c.useLoadingLinkClick)(),
            [activeSec, setActiveSec] = (0, r.useState)(null);
        (0, r.useEffect)(() => {
            let raf2 = 0,
                raf1 = requestAnimationFrame(() => {
                    raf2 = requestAnimationFrame(signalReady)
                });
            return () => {
                cancelAnimationFrame(raf1), cancelAnimationFrame(raf2)
            }
        }, [signalReady, slug]), (0, r.useEffect)(() => {
            let prevY = window.scrollY;
            let onScroll = () => {
                let curY = window.scrollY;
                curY > 120 && curY > prevY ? document.documentElement.setAttribute(d.TOOLBAR_DOCKED_ATTR, "") : (curY < prevY - 12 || curY < 80) && document.documentElement.removeAttribute(d.TOOLBAR_DOCKED_ATTR), prevY = curY
            };
            return window.addEventListener("scroll", onScroll, {
                passive: !0
            }), () => {
                window.removeEventListener("scroll", onScroll), document.documentElement.removeAttribute(d.TOOLBAR_DOCKED_ATTR)
            }
        }, []);
        if (!proj || !proj.caseStudy) return (0, t.jsxs)("main", {
            className: "min-h-dvh bg-primary-300 px-4 pt-24 pb-16",
            children: [(0, t.jsxs)("div", {
                className: "mx-auto max-w-[680px] rounded-[16px] border-2 border-black bg-white p-8 shadow-[8px_8px_0_#000]",
                children: [(0, t.jsx)("h1", {
                    className: "text-3xl font-black uppercase text-black",
                    children: proj ? proj.title : "Case Study"
                }), (0, t.jsx)("p", {
                    className: "mt-3 text-base text-neutral-800",
                    children: proj?.description || "This case study is coming soon."
                }), (0, t.jsx)("div", {
                    className: "mt-6 flex flex-wrap gap-3",
                    children: (0, t.jsx)(a.default, {
                        href: l.ROUTES.portfolio,
                        onClick: ev => onLoadingClick(ev, l.ROUTES.portfolio),
                        className: `${d.CHIP_BUTTON_CLASS} bg-primary-yellow-300`,
                        children: "Back to Portfolio"
                    })
                })]
            })]
        });
        let cs = proj.caseStudy,
            moreProjects = i.CASE_STUDY_PROJECTS.filter(item => item.id !== proj.id),
            toolIcons = {
                figma: "/images/figma.png",
                photoshop: "/images/ps.png",
                affinity: "/images/ai.png",
                unity: "/images/case-study-template/cartridge.svg"
            };
        return (0, t.jsxs)("main", {
            className: "relative min-h-dvh overflow-x-hidden bg-primary-300 pb-24 pt-[76px]",
            style: {
                backgroundImage: "repeating-linear-gradient(90deg, var(--color-primary-400) 0, var(--color-primary-400) 6px, transparent 6px, transparent 30px)"
            },
            children: [(0, t.jsx)("div", {
                className: "pointer-events-none fixed inset-0 z-0",
                "aria-hidden": !0,
                children: (0, t.jsx)("div", {
                    className: "cotton-overlay"
                })
            }), (0, t.jsxs)("div", {
                className: "relative z-10 mx-auto flex w-full max-w-[1040px] flex-col gap-8 px-4 sm:px-6",
                children: [(0, t.jsxs)(o.motion.section, {
                    initial: {
                        opacity: 0,
                        y: 22
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .35,
                        ease: "easeOut"
                    },
                    className: "overflow-hidden rounded-[16px] border-2 border-black bg-white shadow-[8px_8px_0_#000]",
                    children: [(0, t.jsxs)("div", {
                        className: "flex flex-wrap items-center justify-between gap-2 border-b-2 border-black bg-primary-yellow-300 px-5 py-3",
                        children: [(0, t.jsxs)("div", {
                            className: "flex items-center gap-2.5",
                            children: [(0, t.jsx)("span", {
                                className: "text-xs font-black uppercase tracking-widest text-black",
                                children: `CASE_STUDY // ${proj.id.toUpperCase()}`
                            }), proj.country && (0, t.jsx)("img", {
                                src: (0, i.countryStamp)(proj.country),
                                alt: i.COUNTRIES[proj.country] || proj.country,
                                className: "h-5 w-auto rounded-[2px] border border-black"
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "flex flex-wrap items-center gap-2",
                            children: [proj.tags.map(tag => (0, t.jsx)("span", {
                                className: "rounded-[4px] border border-black bg-white px-2 py-0.5 text-[11px] font-bold uppercase",
                                children: tag
                            }, tag)), (0, t.jsx)("span", {
                                className: "rounded-[4px] border border-black bg-green-100 px-2 py-0.5 text-[11px] font-bold uppercase",
                                children: proj.status
                            })]
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "grid gap-6 p-6 md:grid-cols-[240px_1fr] md:p-8",
                        children: [(0, t.jsxs)("div", {
                            className: "flex flex-col gap-4",
                            children: [(0, t.jsx)("div", {
                                className: "overflow-hidden rounded-[12px] border-2 border-black bg-neutral-900 shadow-[4px_4px_0_#000]",
                                children: (0, t.jsx)("img", {
                                    src: proj.cover,
                                    alt: proj.title,
                                    className: "aspect-square w-full object-cover"
                                })
                            }), cs.rating && (0, t.jsxs)("a", {
                                href: cs.rating.href,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "flex items-center justify-between rounded-[10px] border-2 border-black bg-secondary-100 p-3 shadow-[4px_4px_0_#000] transition-transform hover:translate-x-[2px] hover:translate-y-[2px]",
                                children: [(0, t.jsxs)("div", {
                                    children: [(0, t.jsx)("p", {
                                        className: "text-xl font-black leading-none text-black",
                                        children: (0, i.formatRatingScore)(cs.rating)
                                    }), (0, t.jsx)("p", {
                                        className: "mt-1 text-xs font-bold uppercase text-neutral-800",
                                        children: `${cs.rating.label} · ${cs.rating.source}`
                                    })]
                                }), (0, t.jsx)("span", {
                                    className: "rounded-[6px] border border-black bg-white px-2 py-1 text-xs font-bold",
                                    children: `${cs.rating.reviews} reviews`
                                })]
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "flex flex-col justify-between gap-5",
                            children: [(0, t.jsxs)("div", {
                                children: [(0, t.jsx)("h1", {
                                    className: "text-4xl font-black uppercase tracking-tight text-black sm:text-5xl",
                                    children: proj.title
                                }), (0, t.jsx)("p", {
                                    className: "mt-1 text-lg font-bold text-primary-500",
                                    children: proj.subtitle
                                }), (0, t.jsx)("p", {
                                    className: "mt-4 text-base leading-relaxed text-neutral-800",
                                    children: cs.about || proj.description
                                })]
                            }), (0, t.jsx)("div", {
                                className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
                                children: [{
                                    k: "Role",
                                    v: cs.keyRole || proj.role
                                }, {
                                    k: "Client",
                                    v: proj.client || "Studio"
                                }, {
                                    k: "Timeline",
                                    v: cs.timeline || cs.year
                                }, {
                                    k: "Platform",
                                    v: cs.platform || "Digital"
                                }].map(meta => (0, t.jsxs)("div", {
                                    className: "rounded-[8px] border border-black bg-neutral-100 p-3",
                                    children: [(0, t.jsx)("p", {
                                        className: "text-[11px] font-bold uppercase tracking-wider text-neutral-600",
                                        children: meta.k
                                    }), (0, t.jsx)("p", {
                                        className: "mt-0.5 text-sm font-black text-black",
                                        children: meta.v
                                    })]
                                }, meta.k))
                            }), (0, t.jsxs)("div", {
                                className: "flex flex-wrap items-center justify-between gap-3 pt-1",
                                children: [(0, t.jsx)("div", {
                                    className: "flex flex-wrap items-center gap-2",
                                    children: (cs.tools || []).map(tool => (0, t.jsxs)("span", {
                                        className: "inline-flex items-center gap-1.5 rounded-[6px] border border-black bg-white px-2.5 py-1 text-xs font-bold uppercase",
                                        children: [toolIcons[tool] && (0, t.jsx)("img", {
                                            src: toolIcons[tool],
                                            alt: "",
                                            className: "size-4 object-contain"
                                        }), tool]
                                    }, tool))
                                }), proj.href && (0, t.jsxs)("a", {
                                    href: proj.href,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: `${d.CHIP_BUTTON_CLASS} bg-secondary-100`,
                                    children: ["Visit Live ", (0, t.jsx)("img", {
                                        src: "/images/icon-externalLink.svg",
                                        alt: "",
                                        className: "size-4"
                                    })]
                                })]
                            })]
                        })]
                    })]
                }), cs.principles && cs.principles.length > 0 && (0, t.jsx)(o.motion.section, {
                    initial: {
                        opacity: 0,
                        y: 18
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0,
                        margin: "-40px"
                    },
                    className: "grid gap-4 md:grid-cols-3",
                    children: cs.principles.map((pr, pidx) => (0, t.jsxs)("div", {
                        className: "rounded-[14px] border-2 border-black bg-primary-yellow-100 p-5 shadow-[5px_5px_0_#000]",
                        children: [(0, t.jsx)("span", {
                            className: "inline-block rounded border border-black bg-primary-yellow-300 px-2 py-0.5 text-[11px] font-black uppercase",
                            children: `Principle 0${pidx+1}`
                        }), (0, t.jsx)("h2", {
                            className: "mt-3 text-lg font-black uppercase leading-tight text-black",
                            children: pr.title.join(" ")
                        }), (0, t.jsx)("p", {
                            className: "mt-2 text-xs font-bold uppercase leading-relaxed text-neutral-800",
                            children: pr.body.join(" ")
                        })]
                    }, pidx))
                }), (0, t.jsxs)(o.motion.section, {
                    initial: {
                        opacity: 0,
                        y: 18
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0,
                        margin: "-40px"
                    },
                    className: "grid gap-6 md:grid-cols-2",
                    children: [(0, t.jsxs)("div", {
                        className: "rounded-[14px] border-2 border-black bg-white p-6 shadow-[6px_6px_0_#000]",
                        children: [(0, t.jsx)("p", {
                            className: "text-xs font-black uppercase tracking-widest text-primary-500",
                            children: "// THE MISSION"
                        }), (0, t.jsx)("p", {
                            className: "mt-3 text-base leading-relaxed text-neutral-900",
                            children: cs.mission
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "rounded-[14px] border-2 border-black bg-white p-6 shadow-[6px_6px_0_#000]",
                        children: [(0, t.jsx)("p", {
                            className: "text-xs font-black uppercase tracking-widest text-secondary-300",
                            children: "// STORY OF THE PROJECT"
                        }), (0, t.jsx)("p", {
                            className: "mt-3 text-base leading-relaxed text-neutral-900",
                            children: cs.story
                        })]
                    })]
                }), cs.sections && cs.sections.length > 0 && (0, t.jsxs)("div", {
                    className: "flex flex-col gap-6",
                    children: [(0, t.jsx)("div", {
                        className: "flex flex-wrap gap-2 rounded-[12px] border-2 border-black bg-white p-3 shadow-[4px_4px_0_#000]",
                        children: cs.sections.map(sec => (0, t.jsx)("button", {
                            type: "button",
                            onClick: () => {
                                setActiveSec(sec.id), document.getElementById(sec.id)?.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                })
                            },
                            className: `rounded-[6px] border border-black px-2.5 py-1 text-xs font-bold uppercase transition-colors ${activeSec===sec.id?"bg-primary-yellow-300 text-black":"bg-neutral-100 text-black hover:bg-secondary-100"}`,
                            children: sec.label
                        }, sec.id))
                    }), cs.sections.map(sec => (0, t.jsxs)(o.motion.article, {
                        id: sec.id,
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0,
                            margin: "-40px"
                        },
                        transition: {
                            duration: .28
                        },
                        className: "scroll-mt-20 space-y-5 rounded-[16px] border-2 border-black bg-white p-6 shadow-[6px_6px_0_#000] sm:p-8",
                        children: [(0, t.jsxs)("div", {
                            className: "flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-black pb-3",
                            children: [(0, t.jsx)("h2", {
                                className: "text-2xl font-black uppercase text-black",
                                children: sec.label
                            }), sec.link && (0, t.jsxs)("a", {
                                href: sec.link.href,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: `${d.CHIP_BUTTON_CLASS} bg-secondary-100`,
                                children: [sec.link.label, (0, t.jsx)("img", {
                                    src: "/images/icon-externalLink.svg",
                                    alt: "",
                                    className: "size-4"
                                })]
                            })]
                        }), sec.body && (0, t.jsx)("p", {
                            className: "text-base leading-relaxed text-neutral-900",
                            children: sec.body
                        }), sec.jobStory && (0, t.jsxs)("div", {
                            className: "grid gap-3 rounded-[10px] border border-black bg-primary-yellow-100 p-4 sm:grid-cols-3",
                            children: [(0, t.jsxs)("div", {
                                children: [(0, t.jsx)("span", {
                                    className: "text-[11px] font-black uppercase text-primary-500",
                                    children: "When"
                                }), (0, t.jsx)("p", {
                                    className: "text-sm font-bold text-black",
                                    children: sec.jobStory.when
                                })]
                            }), (0, t.jsxs)("div", {
                                children: [(0, t.jsx)("span", {
                                    className: "text-[11px] font-black uppercase text-primary-500",
                                    children: "I want to"
                                }), (0, t.jsx)("p", {
                                    className: "text-sm font-bold text-black",
                                    children: sec.jobStory.want
                                })]
                            }), (0, t.jsxs)("div", {
                                children: [(0, t.jsx)("span", {
                                    className: "text-[11px] font-black uppercase text-primary-500",
                                    children: "So that"
                                }), (0, t.jsx)("p", {
                                    className: "text-sm font-bold text-black",
                                    children: sec.jobStory.soThat
                                })]
                            })]
                        }), (sec.pain || sec.solution) && (0, t.jsxs)("div", {
                            className: "grid gap-5 md:grid-cols-2",
                            children: [sec.pain && (0, t.jsxs)("div", {
                                className: "space-y-4 rounded-[12px] border border-black bg-neutral-100 p-4",
                                children: [(0, t.jsx)("span", {
                                    className: "inline-block rounded border border-black bg-red-100 px-2 py-0.5 text-xs font-black uppercase text-white",
                                    children: sec.labels?.pain || "THE PROBLEM"
                                }), (0, t.jsx)("p", {
                                    className: "text-sm leading-relaxed text-neutral-900",
                                    children: sec.pain
                                }), sec.painMedia && (0, t.jsx)(MediaBlock, {
                                    media: sec.painMedia,
                                    accent: "#FBCCAF",
                                    label: sec.labels?.pain
                                })]
                            }), sec.solution && (0, t.jsxs)("div", {
                                className: "space-y-4 rounded-[12px] border border-black bg-neutral-100 p-4",
                                children: [(0, t.jsx)("span", {
                                    className: "inline-block rounded border border-black bg-green-100 px-2 py-0.5 text-xs font-black uppercase text-black",
                                    children: sec.labels?.solution || "THE SOLUTION"
                                }), (0, t.jsx)("p", {
                                    className: "text-sm leading-relaxed text-neutral-900",
                                    children: sec.solution
                                }), sec.solutionMedia && (0, t.jsx)(MediaBlock, {
                                    media: sec.solutionMedia,
                                    accent: "#84EBB4",
                                    label: sec.labels?.solution
                                })]
                            })]
                        }), sec.points && sec.points.length > 0 && (0, t.jsx)("ul", {
                            className: "grid gap-3 sm:grid-cols-2",
                            children: sec.points.map((pt, ptIdx) => (0, t.jsx)("li", {
                                className: "rounded-[10px] border border-black bg-neutral-100 p-3.5 text-sm text-neutral-900",
                                children: "string" == typeof pt ? pt : (0, t.jsxs)(t.Fragment, {
                                    children: [(0, t.jsx)("span", {
                                        className: "font-black text-black",
                                        children: pt.title
                                    }), " ", pt.text]
                                })
                            }, ptIdx))
                        }), sec.figure && (0, t.jsx)(FigureBlock, {
                            kind: sec.figure
                        }), sec.solutionShowcase && (0, t.jsx)(FigureBlock, {
                            kind: sec.solutionShowcase
                        }), sec.result && (0, t.jsxs)("div", {
                            className: "rounded-[10px] border-2 border-black bg-green-100 p-4",
                            children: [(0, t.jsx)("p", {
                                className: "text-xs font-black uppercase tracking-wider text-black",
                                children: sec.labels?.result || "THE RESULT"
                            }), (0, t.jsx)("p", {
                                className: "mt-1 text-sm font-semibold leading-relaxed text-black",
                                children: sec.result
                            })]
                        }), sec.highlights && (0, t.jsxs)("div", {
                            className: "space-y-3",
                            children: [(0, t.jsx)("p", {
                                className: "text-xs font-black uppercase tracking-widest text-neutral-700",
                                children: sec.highlights.label
                            }), (0, t.jsx)("div", {
                                className: "grid gap-3 md:grid-cols-3",
                                children: sec.highlights.points.map((hp, hpIdx) => (0, t.jsxs)("div", {
                                    className: "rounded-[10px] border border-black bg-secondary-100 p-4",
                                    children: [(0, t.jsx)("p", {
                                        className: "text-sm font-black text-black",
                                        children: hp.title
                                    }), (0, t.jsx)("p", {
                                        className: "mt-1 text-xs leading-relaxed text-neutral-900",
                                        children: hp.text
                                    })]
                                }, hpIdx))
                            })]
                        }), sec.stats && (0, t.jsxs)("div", {
                            className: "flex flex-wrap items-center justify-between gap-4 rounded-[12px] border-2 border-black bg-primary-yellow-100 p-4",
                            children: [(0, t.jsx)("div", {
                                className: "flex gap-6",
                                children: sec.stats.items.map(st => (0, t.jsxs)("div", {
                                    children: [(0, t.jsx)("p", {
                                        className: "text-2xl font-black text-black",
                                        children: st.value
                                    }), (0, t.jsx)("p", {
                                        className: "text-xs font-bold uppercase text-neutral-700",
                                        children: st.label
                                    })]
                                }, st.label))
                            }), (0, t.jsxs)("span", {
                                className: "text-xs font-bold uppercase text-neutral-700",
                                children: [sec.stats.source, " · ", sec.stats.asOf]
                            })]
                        }), sec.testimonial && (0, t.jsxs)("blockquote", {
                            className: "rounded-[12px] border-2 border-black bg-secondary-100 p-5 shadow-[4px_4px_0_#000]",
                            children: [(0, t.jsx)("p", {
                                className: "text-base font-bold italic text-black",
                                children: `“${sec.testimonial.quote}”`
                            }), (0, t.jsxs)("footer", {
                                className: "mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase text-neutral-800",
                                children: [(0, t.jsx)("span", {
                                    children: `${sec.testimonial.name} — ${sec.testimonial.role}, ${sec.testimonial.company}`
                                }), (0, t.jsx)("span", {
                                    className: "rounded border border-black bg-primary-yellow-300 px-2 py-0.5 text-black",
                                    children: sec.testimonial.score
                                })]
                            })]
                        }), sec.media && (0, t.jsx)(MediaBlock, {
                            media: sec.media,
                            accent: "#A5B5FF",
                            label: sec.label
                        })]
                    }, sec.id))]
                }), (0, t.jsxs)("section", {
                    className: "rounded-[16px] border-2 border-black bg-white p-6 shadow-[8px_8px_0_#000]",
                    children: [(0, t.jsx)("p", {
                        className: "text-xs font-black uppercase tracking-widest text-neutral-600",
                        children: "// MORE CASE STUDIES"
                    }), (0, t.jsx)("div", {
                        className: "mt-4 grid gap-4 sm:grid-cols-2",
                        children: moreProjects.map(mp => (0, t.jsxs)("button", {
                            type: "button",
                            onClick: ev => {
                                let cov = ev.currentTarget.querySelector("[data-cover]");
                                openCaseStudy(mp.id, cov?.getBoundingClientRect(), mp.title)
                            },
                            className: "flex items-center gap-4 rounded-[12px] border-2 border-black bg-neutral-100 p-3 text-left shadow-[4px_4px_0_#000] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000]",
                            children: [(0, t.jsx)("div", {
                                "data-cover": !0,
                                className: "size-20 shrink-0 overflow-hidden rounded-[8px] border border-black bg-neutral-900",
                                children: (0, t.jsx)("img", {
                                    src: mp.cover,
                                    alt: mp.title,
                                    className: "size-full object-cover"
                                })
                            }), (0, t.jsxs)("div", {
                                className: "min-w-0",
                                children: [(0, t.jsx)("p", {
                                    className: "truncate text-lg font-black uppercase text-black",
                                    children: mp.title
                                }), (0, t.jsx)("p", {
                                    className: "line-clamp-2 text-xs text-neutral-700",
                                    children: mp.subtitle
                                })]
                            })]
                        }, mp.id))
                    })]
                })]
            })]
        })
    }
    e.s(["default", () => CaseStudyPage], 91001)
}]);
