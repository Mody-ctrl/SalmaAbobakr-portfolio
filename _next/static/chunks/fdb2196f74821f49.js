(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 86185, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(22016),
        a = e.i(46932),
        o = e.i(63772),
        i = e.i(94951),
        s = e.i(62770),
        l = e.i(45410),
        c = e.i(52466);

    function d({
        onClose: e
    }) {
        let [d, u] = (0, r.useState)("all"),
            {
                open: p
            } = (0, i.useOpenCaseStudy)(),
            m = (0, l.useLoadingLinkClick)();
        (0, r.useEffect)(() => {
            let t = t => {
                "Escape" === t.key && e?.()
            };
            return document.addEventListener("keydown", t), document.body.style.overflow = "hidden", () => {
                document.removeEventListener("keydown", t), document.body.style.overflow = ""
            }
        }, [e]);
        let h = [];
        return (0, t.jsxs)(a.motion.div, {
            className: "fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-3 sm:items-center",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Portfolio",
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            onClick: e,
            children: [(0, t.jsxs)(a.motion.div, {
                className: "relative flex max-h-[90dvh] w-full max-w-[460px] flex-col overflow-hidden rounded-[16px] border-2 border-black bg-neutral-100 shadow-[6px_6px_0_#000]",
                initial: {
                    y: 40,
                    scale: .96,
                    opacity: 0
                },
                animate: {
                    y: 0,
                    scale: 1,
                    opacity: 1
                },
                transition: {
                    type: "spring",
                    stiffness: 340,
                    damping: 26
                },
                onClick: e => e.stopPropagation(),
                children: [(0, t.jsxs)("div", {
                    className: "flex shrink-0 items-center justify-between border-b-2 border-black bg-primary-yellow-300 px-4 py-2.5",
                    children: [(0, t.jsx)("span", {
                        className: "text-xs font-bold uppercase tracking-widest text-black",
                        children: "PORTFOLIO.EXE"
                    }), (0, t.jsxs)("div", {
                        className: "flex items-center gap-2",
                        children: [(0, t.jsx)(n.default, {
                            href: s.ROUTES.portfolio,
                            onClick: t => {
                                e?.(), m(t, s.ROUTES.portfolio)
                            },
                            className: "rounded-[4px] border border-black bg-secondary-100 px-2 py-0.5 text-[11px] font-bold uppercase text-black",
                            children: "Full View"
                        }), (0, t.jsx)("button", {
                            type: "button",
                            "aria-label": "Close portfolio",
                            onClick: e,
                            className: "flex size-6 items-center justify-center rounded-[4px] border border-black bg-red-100 text-xs font-black text-black",
                            children: "×"
                        })]
                    })]
                }), (0, t.jsx)("div", {
                    className: "flex shrink-0 gap-2 border-b border-black bg-secondary-100 px-4 py-2.5",
                    children: [{
                        id: "all",
                        label: "All"
                    }, {
                        id: "games",
                        label: "Games"
                    }, {
                        id: "web",
                        label: "Web"
                    }, {
                        id: "app",
                        label: "App"
                    }].map(e => (0, t.jsx)("button", {
                        type: "button",
                        onClick: () => u(e.id),
                        className: `rounded-[6px] border border-black px-2.5 py-1 text-xs font-bold uppercase transition-transform active:translate-y-0.5 ${d===e.id?"bg-primary-yellow-300 text-black shadow-none":"bg-neutral-100 text-black shadow-[2px_2px_0_#000]"}`,
                        children: e.label
                    }, e.id))
                }), (0, t.jsx)("div", {
                    className: "flex-1 space-y-3 overflow-y-auto p-4",
                    children: (0, t.jsx)("div", {
                        className: "rounded-[10px] border-2 border-black bg-white p-6 text-center shadow-[4px_4px_0_#000]",
                        children: (0, t.jsx)("p", {
                            className: "text-sm font-black uppercase text-black",
                            children: "No projects published yet."
                        })
                    })
                }), (0, t.jsx)("div", {
                    className: "flex shrink-0 items-center justify-end border-t-2 border-black bg-neutral-100 px-4 py-2.5",
                    children: (0, t.jsx)(n.default, {
                        href: s.ROUTES.portfolio,
                        onClick: t => {
                            e?.(), m(t, s.ROUTES.portfolio)
                        },
                        className: `${c.CHIP_BUTTON_CLASS} bg-primary-yellow-300`,
                        children: "Open Console"
                    })
                })]
            })]
        })
    }
    e.s(["default", () => d])
}]);
