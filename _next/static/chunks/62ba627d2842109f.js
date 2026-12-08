(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 86586, e => {
    "use strict";
    var l = e.i(43476),
        t = e.i(71645),
        r = e.i(22016),
        c = e.i(62770),
        o = e.i(45410);

    const CATEGORY_FILTERS = [{
        id: "all",
        label: "ALL"
    }, {
        id: "cloud",
        label: "CLOUD"
    }, {
        id: "infra",
        label: "INFRA"
    }, {
        id: "systems",
        label: "SYSTEMS"
    }];

    const STATUS_FILTERS = [{
        id: "all",
        label: "ALL STATUS"
    }, {
        id: "released",
        label: "RELEASED"
    }, {
        id: "development",
        label: "IN DEV"
    }, {
        id: "frozen",
        label: "FROZEN"
    }];

    const BRUTALIST_CSS = `
        .brut-shell {
            height: 100%;
            overflow-y: auto;
            overflow-x: hidden;
            background-color: #F3670E;
            background-image:
                linear-gradient(to right, rgba(0,0,0,0.12) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0,0,0,0.12) 1px, transparent 1px);
            background-size: 32px 32px;
            color: #000;
            font-family: var(--font-jost), "Jost", sans-serif;
            position: relative;
        }
        .brut-ticker {
            border-bottom: 3px solid #000;
            background: #000;
            color: #FFD31E;
            overflow: hidden;
            white-space: nowrap;
            font-family: var(--font-mono), monospace;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            padding: 9px 0;
        }
        .brut-ticker-track {
            display: inline-flex;
            gap: 32px;
            animation: brut-marquee 28s linear infinite;
        }
        @keyframes brut-marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
            .brut-ticker-track { animation: none; }
        }
        .brut-wrap {
            max-width: 1280px;
            margin: 0 auto;
            padding: 28px 24px 64px;
            display: flex;
            flex-direction: column;
            gap: 28px;
        }
        .brut-box {
            border: 3px solid #000;
            background: #FFF;
            box-shadow: 8px 8px 0 #000;
            border-radius: 0;
        }
        .brut-hero {
            display: grid;
            grid-template-columns: 1.55fr 1fr;
            border: 3px solid #000;
            background: #FFF;
            box-shadow: 10px 10px 0 #000;
        }
        .brut-hero-main {
            padding: 28px;
            border-right: 3px solid #000;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 22px;
            background: #FFF;
        }
        .brut-eyebrow-row {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
        }
        .brut-stamp {
            display: inline-block;
            border: 2px solid #000;
            background: #FFD31E;
            color: #000;
            padding: 4px 10px;
            font-family: var(--font-mono), monospace;
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 0.08em;
            text-transform: uppercase;
        }
        .brut-stamp-black {
            background: #000;
            color: #FFF;
        }
        .brut-h1 {
            font-size: clamp(42px, 6vw, 76px);
            font-weight: 900;
            line-height: 0.92;
            letter-spacing: -0.03em;
            text-transform: uppercase;
            color: #000;
            margin: 0;
        }
        .brut-h1-accent {
            display: inline-block;
            background: #000;
            color: #FFD31E;
            padding: 2px 12px 6px;
            margin-top: 6px;
        }
        .brut-lead {
            font-size: 17px;
            line-height: 1.45;
            font-weight: 600;
            color: #000;
            max-width: 62ch;
            border-left: 5px solid #F3670E;
            padding-left: 14px;
        }
        .brut-cta-row {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
        }
        .brut-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            border: 3px solid #000;
            background: #FFD31E;
            color: #000;
            padding: 10px 16px;
            font-size: 14px;
            font-weight: 900;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            box-shadow: 4px 4px 0 #000;
            transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease, color 0.1s ease;
            text-decoration: none;
        }
        .brut-btn:hover {
            transform: translate(2px, 2px);
            box-shadow: 2px 2px 0 #000;
        }
        .brut-btn:active {
            transform: translate(4px, 4px);
            box-shadow: 0 0 0 #000;
        }
        .brut-btn-black {
            background: #000;
            color: #FFF;
        }
        .brut-btn-black:hover {
            background: #002AF0;
            color: #FFF;
        }
        .brut-btn-white {
            background: #FFF;
            color: #000;
        }
        .brut-hero-side {
            display: flex;
            flex-direction: column;
            background: #FFD31E;
        }
        .brut-side-head {
            border-bottom: 3px solid #000;
            background: #000;
            color: #FFF;
            padding: 10px 16px;
            font-family: var(--font-mono), monospace;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .brut-stat-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            border-bottom: 3px solid #000;
        }
        .brut-stat-cell {
            padding: 14px 16px;
            border-right: 3px solid #000;
            border-bottom: 3px solid #000;
            background: #FFF;
        }
        .brut-stat-cell:nth-child(2n) { border-right: none; }
        .brut-stat-cell:nth-last-child(-n+2) { border-bottom: none; }
        .brut-stat-num {
            font-size: 34px;
            font-weight: 900;
            line-height: 1;
            color: #000;
        }
        .brut-stat-lbl {
            margin-top: 4px;
            font-family: var(--font-mono), monospace;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #000;
        }
        .brut-quick-list {
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            flex: 1;
            justify-content: center;
        }
        .brut-quick-title {
            font-family: var(--font-mono), monospace;
            font-size: 11px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.08em;
        }
        .brut-empty-banner {
            border: 2px dashed #000;
            background: #FFF;
            padding: 14px;
            font-family: var(--font-mono), monospace;
            font-size: 12px;
            font-weight: 800;
            text-transform: uppercase;
            line-height: 1.5;
        }
        .brut-controls {
            border: 3px solid #000;
            background: #FFF;
            box-shadow: 6px 6px 0 #000;
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 14px;
        }
        .brut-controls-top {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }
        .brut-filter-group {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px;
        }
        .brut-filter-label {
            font-family: var(--font-mono), monospace;
            font-size: 11px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            margin-right: 4px;
        }
        .brut-chip {
            border: 2px solid #000;
            background: #FFF;
            color: #000;
            padding: 6px 12px;
            font-family: var(--font-mono), monospace;
            font-size: 12px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            box-shadow: 3px 3px 0 #000;
            transition: transform 0.1s ease, box-shadow 0.1s ease, background-color 0.1s ease;
        }
        .brut-chip:hover {
            background: #FFD31E;
            transform: translate(1px, 1px);
            box-shadow: 2px 2px 0 #000;
        }
        .brut-chip[data-active="true"] {
            background: #000;
            color: #FFD31E;
            transform: translate(2px, 2px);
            box-shadow: 1px 1px 0 #000;
        }
        .brut-search-row {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            border-top: 2px dashed #000;
            padding-top: 12px;
        }
        .brut-input {
            flex: 1;
            min-width: 220px;
            border: 2px solid #000;
            background: #FFF;
            color: #000;
            padding: 8px 12px;
            font-family: var(--font-mono), monospace;
            font-size: 13px;
            font-weight: 700;
            outline: none;
            box-shadow: 3px 3px 0 #000;
        }
        .brut-input:focus {
            background: #FFF0B4;
        }
        .brut-sec-head {
            display: flex;
            flex-wrap: wrap;
            align-items: flex-end;
            justify-content: space-between;
            gap: 12px;
            border-bottom: 4px solid #000;
            padding-bottom: 10px;
        }
        .brut-h2 {
            font-size: clamp(24px, 3vw, 34px);
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: -0.02em;
            line-height: 1;
            background: #FFF;
            border: 3px solid #000;
            padding: 6px 14px;
            box-shadow: 4px 4px 0 #000;
        }
        .brut-sec-meta {
            font-family: var(--font-mono), monospace;
            font-size: 12px;
            font-weight: 800;
            text-transform: uppercase;
            background: #000;
            color: #FFF;
            padding: 5px 10px;
        }
        .brut-empty-stage {
            border: 3px solid #000;
            background: repeating-linear-gradient(
                -45deg,
                #FFFFFF,
                #FFFFFF 18px,
                #FFF0B4 18px,
                #FFF0B4 36px
            );
            box-shadow: 8px 8px 0 #000;
            padding: 48px 24px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            gap: 14px;
        }
        .brut-empty-card {
            border: 3px solid #000;
            background: #FFF;
            box-shadow: 6px 6px 0 #000;
            padding: 28px 32px;
            max-width: 560px;
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
        }
        .brut-footer {
            border: 3px solid #000;
            background: #000;
            color: #FFF;
            box-shadow: 8px 8px 0 #FFD31E;
            padding: 22px 24px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
        }
        @media (max-width: 1024px) {
            .brut-hero {
                grid-template-columns: 1fr;
            }
            .brut-hero-main {
                border-right: none;
                border-bottom: 3px solid #000;
            }
        }
        @media (max-width: 640px) {
            .brut-wrap {
                padding: 16px 12px 48px;
                gap: 20px;
            }
            .brut-hero-main {
                padding: 18px;
            }
            .brut-empty-card {
                padding: 20px;
            }
        }
    `;

    function BrutalistPortfolioPage({
        onScreenExpandedChange: _unused
    }) {
        let {
            signalReady: signalReady
        } = (0, o.useRouteTransition)(),
            onLoadingClick = (0, o.useLoadingLinkClick)(),
            [catFilter, setCatFilter] = (0, t.useState)("all"),
            [statusFilter, setStatusFilter] = (0, t.useState)("all"),
            [query, setQuery] = (0, t.useState)(""),
            archiveRef = (0, t.useRef)(null);

        (0, t.useEffect)(() => {
            let raf2 = 0,
                raf1 = requestAnimationFrame(() => {
                    raf2 = requestAnimationFrame(signalReady)
                });
            return () => {
                cancelAnimationFrame(raf1), cancelAnimationFrame(raf2)
            }
        }, [signalReady]);

        let tickerLine = "SALMA ABOBAKER // CLOUD ENGINEER // BRUTALIST WORK ARCHIVE // PROJECTS INDEX CLEARED — NEW BUILDS COMING SOON // ";

        return (0, l.jsxs)("div", {
            className: "brut-shell",
            children: [(0, l.jsx)("style", {
                children: BRUTALIST_CSS
            }), (0, l.jsx)("div", {
                className: "brut-ticker",
                "aria-hidden": !0,
                children: (0, l.jsxs)("div", {
                    className: "brut-ticker-track",
                    children: [(0, l.jsx)("span", {
                        children: tickerLine + tickerLine
                    }), (0, l.jsx)("span", {
                        children: tickerLine + tickerLine
                    })]
                })
            }), (0, l.jsxs)("div", {
                className: "brut-wrap",
                children: [(0, l.jsxs)("section", {
                    className: "brut-hero",
                    children: [(0, l.jsxs)("div", {
                        className: "brut-hero-main",
                        children: [(0, l.jsxs)("div", {
                            className: "brut-eyebrow-row",
                            children: [(0, l.jsx)("span", {
                                className: "brut-stamp",
                                children: "SYS.DIR // PORTFOLIO_INDEX"
                            }), (0, l.jsx)("span", {
                                className: "brut-stamp brut-stamp-black",
                                children: "SALMA ABOBAKER · CLOUD ENGINEER"
                            })]
                        }), (0, l.jsxs)("div", {
                            children: [(0, l.jsxs)("h1", {
                                className: "brut-h1",
                                children: ["SELECTED", (0, l.jsx)("br", {}), (0, l.jsx)("span", {
                                    className: "brut-h1-accent",
                                    children: "WORK ARCHIVE"
                                })]
                            }), (0, l.jsx)("p", {
                                className: "brut-lead",
                                style: {
                                    marginTop: "18px"
                                },
                                children: "Cloud infrastructure, Kubernetes platforms, and automation systems archive by Salma Abobaker. New cloud engineering case studies and deployments will appear here."
                            })]
                        }), (0, l.jsxs)("div", {
                            className: "brut-cta-row",
                            children: [(0, l.jsx)("button", {
                                type: "button",
                                onClick: () => archiveRef.current?.scrollIntoView({
                                    behavior: "smooth"
                                }),
                                className: "brut-btn brut-btn-black",
                                children: "VIEW INDEX ↓"
                            }), (0, l.jsx)(r.default, {
                                href: c.ROUTES.home,
                                onClick: ev => onLoadingClick(ev, c.ROUTES.home),
                                className: "brut-btn brut-btn-white",
                                children: "<- HOME"
                            })]
                        })]
                    }), (0, l.jsxs)("aside", {
                        className: "brut-hero-side",
                        children: [(0, l.jsxs)("div", {
                            className: "brut-side-head",
                            children: [(0, l.jsx)("span", {
                                children: "// TELEMETRY"
                            }), (0, l.jsx)("span", {
                                style: {
                                    color: "#84EBB4"
                                },
                                children: "STANDBY"
                            })]
                        }), (0, l.jsxs)("div", {
                            className: "brut-stat-grid",
                            children: [(0, l.jsxs)("div", {
                                className: "brut-stat-cell",
                                children: [(0, l.jsx)("div", {
                                    className: "brut-stat-num",
                                    children: "00"
                                }), (0, l.jsx)("div", {
                                    className: "brut-stat-lbl",
                                    children: "TOTAL INDEXED"
                                })]
                            }), (0, l.jsxs)("div", {
                                className: "brut-stat-cell",
                                children: [(0, l.jsx)("div", {
                                    className: "brut-stat-num",
                                    children: "00"
                                }), (0, l.jsx)("div", {
                                    className: "brut-stat-lbl",
                                    children: "CASE STUDIES"
                                })]
                            }), (0, l.jsxs)("div", {
                                className: "brut-stat-cell",
                                children: [(0, l.jsx)("div", {
                                    className: "brut-stat-num",
                                    children: "00"
                                }), (0, l.jsx)("div", {
                                    className: "brut-stat-lbl",
                                    children: "RELEASED"
                                })]
                            }), (0, l.jsxs)("div", {
                                className: "brut-stat-cell",
                                children: [(0, l.jsx)("div", {
                                    className: "brut-stat-num",
                                    children: "00"
                                }), (0, l.jsx)("div", {
                                    className: "brut-stat-lbl",
                                    children: "IN PROGRESS"
                                })]
                            })]
                        }), (0, l.jsxs)("div", {
                            className: "brut-quick-list",
                            children: [(0, l.jsx)("div", {
                                className: "brut-quick-title",
                                children: "INDEX STATUS:"
                            }), (0, l.jsx)("div", {
                                className: "brut-empty-banner",
                                children: "00 PROJECTS CURRENTLY PUBLISHED. CLOUD ENGINEERING PORTFOLIO ENTRIES PENDING."
                            })]
                        })]
                    })]
                }), (0, l.jsxs)("section", {
                    ref: archiveRef,
                    style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: "18px"
                    },
                    children: [(0, l.jsxs)("div", {
                        className: "brut-sec-head",
                        children: [(0, l.jsx)("h2", {
                            className: "brut-h2",
                            children: "// COMPLETE ARCHIVE INDEX"
                        }), (0, l.jsx)("span", {
                            className: "brut-sec-meta",
                            children: "SHOWING 0 OF 0"
                        })]
                    }), (0, l.jsxs)("div", {
                        className: "brut-controls",
                        children: [(0, l.jsxs)("div", {
                            className: "brut-controls-top",
                            children: [(0, l.jsxs)("div", {
                                className: "brut-filter-group",
                                children: [(0, l.jsx)("span", {
                                    className: "brut-filter-label",
                                    children: "CATEGORY:"
                                }), CATEGORY_FILTERS.map(f => (0, l.jsx)("button", {
                                    type: "button",
                                    className: "brut-chip",
                                    "data-active": catFilter === f.id,
                                    onClick: () => setCatFilter(f.id),
                                    children: f.label
                                }, f.id))]
                            }), (0, l.jsxs)("div", {
                                className: "brut-filter-group",
                                children: [(0, l.jsx)("span", {
                                    className: "brut-filter-label",
                                    children: "STATUS:"
                                }), STATUS_FILTERS.map(f => (0, l.jsx)("button", {
                                    type: "button",
                                    className: "brut-chip",
                                    "data-active": statusFilter === f.id,
                                    onClick: () => setStatusFilter(f.id),
                                    children: f.label
                                }, f.id))]
                            })]
                        }), (0, l.jsxs)("div", {
                            className: "brut-search-row",
                            children: [(0, l.jsx)("input", {
                                type: "search",
                                value: query,
                                onChange: ev => setQuery(ev.target.value),
                                placeholder: "FILTER ARCHIVE...",
                                "aria-label": "Filter portfolio projects",
                                className: "brut-input"
                            }), (catFilter !== "all" || statusFilter !== "all" || query) && (0, l.jsx)("button", {
                                type: "button",
                                className: "brut-chip",
                                style: {
                                    background: "#FE0000",
                                    color: "#FFF"
                                },
                                onClick: () => {
                                    setCatFilter("all"), setStatusFilter("all"), setQuery("")
                                },
                                children: "RESET [X]"
                            })]
                        })]
                    }), (0, l.jsx)("div", {
                        className: "brut-empty-stage",
                        children: (0, l.jsxs)("div", {
                            className: "brut-empty-card",
                            children: [(0, l.jsx)("span", {
                                className: "brut-stamp brut-stamp-black",
                                children: "ARCHIVE_EMPTY // 00 RECORDS"
                            }), (0, l.jsx)("h3", {
                                style: {
                                    fontSize: "28px",
                                    fontWeight: 900,
                                    textTransform: "uppercase",
                                    lineHeight: 1.05,
                                    margin: 0
                                },
                                children: "NO PROJECTS PUBLISHED YET"
                            }), (0, l.jsx)("p", {
                                style: {
                                    fontSize: "15px",
                                    lineHeight: 1.5,
                                    fontWeight: 600,
                                    color: "#111",
                                    margin: 0
                                },
                                children: "All prior projects have been cleared. New cloud engineering infrastructure builds and architecture case studies will be added here."
                            }), (0, l.jsx)(r.default, {
                                href: c.ROUTES.home,
                                onClick: ev => onLoadingClick(ev, c.ROUTES.home),
                                className: "brut-btn",
                                children: "<- BACK TO HOME"
                            })]
                        })
                    })]
                }), (0, l.jsxs)("footer", {
                    className: "brut-footer",
                    children: [(0, l.jsxs)("div", {
                        children: [(0, l.jsx)("p", {
                            style: {
                                fontFamily: "var(--font-mono), monospace",
                                fontSize: "12px",
                                fontWeight: 800,
                                color: "#FFD31E",
                                margin: "0 0 4px"
                            },
                            children: "// END_OF_INDEX · SALMA ABOBAKER"
                        }), (0, l.jsx)("p", {
                            style: {
                                fontSize: "18px",
                                fontWeight: 900,
                                textTransform: "uppercase",
                                margin: 0
                            },
                            children: "CLOUD ENGINEER · WORK ARCHIVE"
                        })]
                    }), (0, l.jsx)("div", {
                        className: "brut-cta-row",
                        children: (0, l.jsx)(r.default, {
                            href: c.ROUTES.home,
                            onClick: ev => onLoadingClick(ev, c.ROUTES.home),
                            className: "brut-btn",
                            style: {
                                padding: "8px 14px",
                                fontSize: "12px",
                                boxShadow: "3px 3px 0 #FFF"
                            },
                            children: "<- HOME"
                        })
                    })]
                })]
            })]
        });
    }

    e.s(["default", () => BrutalistPortfolioPage], 86586);
}]);
