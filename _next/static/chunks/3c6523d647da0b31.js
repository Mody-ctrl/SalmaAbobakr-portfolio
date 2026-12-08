(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 91572, 20379, 22772, e => {
    "use strict";
    var t = e.i(43476),
        n = e.i(71645);
    e.i(94074);
    var i = e.i(82814),
        r = e.i(26350),
        l = e.i(60705),
        s = e.i(63772),
        o = e.i(8599),
        a = e.i(11309);
    let u = {
        strokeWidth: 2,
        strokeScaleEnabled: !1
    };
    e.s(["KONVA_BORDER", 0, u], 20379);
    var c = e.i(63e3);
    let d = {
            shadowColor: o.pureBlack,
            shadowBlur: 0,
            shadowOpacity: 1
        },
        f = Math.ceil(12 * 1.35 * 3),
        h = Math.floor(59.333333333333336),
        g = Math.round(31);

    function w(e) {
        let t = 69 + f + 7,
            n = t + 31 * !!e.country,
            i = n + 21 * !!e.caseStudy ?.rating;
        return {
            countryY: t,
            ratingY: n,
            pillsY: i,
            thumbsY: i + 16 + 7
        }
    }

    function m(e) {
        let t = 39 * (e.images.length > 0);
        return w(e).thumbsY + t + 30 + 10
    }
    let x = null;

    function p(e, t, n = "normal") {
        if ("u" < typeof document) return e.length * t * .5;
        let i = (x ??= document.createElement("canvas")).getContext("2d");
        return i ? (i.font = `${n} ${t}px Jost, sans-serif`, i.measureText(e).width) : e.length * t * .5
    }
    let y = {
            released: o.colorsGreen[100],
            development: o.colorsPrimary[100],
            frozen: o.colorsSecondary[100],
            draft: o.colorsYellow[100]
        },
        R = {
            released: "RELEASED",
            development: "IN DEVELOPMENT",
            frozen: "FROZEN",
            draft: "DRAFT"
        };

    function v(e, t, n) {
        let i = e.naturalWidth || 0,
            r = e.naturalHeight || 0;
        if (!i || !r) return null;
        let l = Math.max(t / i, n / r),
            s = i * l,
            o = r * l;
        return {
            x: (t - s) / 2,
            y: (n - o) / 2,
            w: s,
            h: o
        }
    }

    function O({
        project: e,
        x,
        y: O,
        coverFill: S,
        flipped: E,
        onOpen: k,
        onHoverIn: b,
        onHoverOut: j
    }) {
        let A, T = m(e),
            {
                countryY: C,
                ratingY: P,
                pillsY: _,
                thumbsY: M
            } = w(e),
            N = !!e.comingSoon,
            B = e.caseStudy ?.rating,
            H = (0, n.useMemo)(() => {
                if (!B) return "";
                let e = (0, s.formatRatingScore)(B),
                    t = `${e} \xb7 ${B.reviews} reviews on ${B.source}`;
                return 116 >= p(t, 12) ? t : `${e} \xb7 ${B.source}`
            }, [B]),
            L = (0, n.useMemo)(() => e.images.slice(0, 3), [e.images]),
            Y = e.country ? (0, s.countryStamp)(e.country) : void 0,
            D = (0, n.useMemo)(() => [e.cover, Y, ...L].filter(e => !!e), [e.cover, Y, L]),
            F = (0, l.useImages)(D),
            G = e.cover ? F[e.cover] : void 0,
            I = Y ? F[Y] : void 0,
            K = L.length > 0,
            U = M + 39 * !!K,
            [W, z] = (0, n.useState)(!1),
            V = (0, n.useRef)(null),
            J = (0, n.useRef)(null),
            $ = (0, n.useRef)(null),
            X = (0, n.useRef)(null);
        (0, n.useEffect)(() => {
            let e = V.current;
            if (e) {
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                    e.opacity(1), e.x(0);
                    return
                }
                return e.opacity(0), e.x(E ? 8 : -8), J.current ?.destroy(), J.current = new r.default.Tween({
                    node: e,
                    opacity: 1,
                    x: 0,
                    duration: .14,
                    easing: r.default.Easings.EaseOut
                }), J.current.play(), () => {
                    J.current ?.destroy(), J.current = null
                }
            }
        }, [E]), (0, n.useEffect)(() => {
            let e = $.current;
            if (e) return X.current ?.destroy(), X.current = new r.default.Tween({
                node: e,
                x: 10 + 4 * !!W,
                y: U + 4 * !!W,
                duration: .12,
                easing: r.default.Easings.EaseOut
            }), X.current.play(), () => {
                X.current ?.destroy(), X.current = null
            }
        }, [W, U]);
        let q = (0, n.useMemo)(() => {
            let t = [...e.tags.map(e => ({
                    key: `tag-${e}`,
                    label: e.toUpperCase(),
                    fill: o.colorsNeutral[100]
                })), {
                    key: "status",
                    label: R[e.status],
                    fill: y[e.status]
                }],
                n = 0,
                i = [];
            for (let e of t) {
                let t = Math.ceil(p(e.label, c.CHIP_TYPE.fontSize, c.CHIP_TYPE.fontStyle) + c.CHIP_TYPE.letterSpacing * e.label.length) + 10;
                if (n + t > 190) break;
                i.push({ ...e,
                    x: n,
                    w: t
                }), n += t + 4
            }
            return i
        }, [e.tags, e.status]);
        return (0, t.jsx)(i.Group, {
            x: x,
            y: O,
            listening: !0,
            onMouseEnter: b,
            onMouseLeave: j,
            children: (0, t.jsxs)(i.Group, {
                ref: V,
                listening: !0,
                children: [(0, t.jsx)(i.Rect, {
                    x: 0,
                    y: 0,
                    width: 210,
                    height: T,
                    fill: o.colorsNeutral[100],
                    stroke: o.pureBlack,
                    ...u,
                    cornerRadius: 8,
                    shadowOffsetX: 6,
                    shadowOffsetY: 6,
                    ...d,
                    listening: !0
                }), (0, t.jsxs)(i.Group, {
                    x: 10,
                    y: 10,
                    clipFunc: e => {
                        e.beginPath(), e.roundRect(0, 0, 40, 52, 5)
                    },
                    listening: !1,
                    children: [(0, t.jsx)(i.Rect, {
                        x: 0,
                        y: 0,
                        width: 40,
                        height: 52,
                        fill: S,
                        listening: !1
                    }), G && ((A = v(G, 40, 52)) ? (0, t.jsx)(i.Image, {
                        image: G,
                        x: A.x,
                        y: A.y,
                        width: A.w,
                        height: A.h,
                        listening: !1
                    }) : null)]
                }), (0, t.jsx)(i.Rect, {
                    x: 10,
                    y: 10,
                    width: 40,
                    height: 52,
                    stroke: o.pureBlack,
                    ...u,
                    cornerRadius: 5,
                    listening: !1
                }), (0, t.jsx)(i.Text, {
                    x: 58,
                    y: 10,
                    width: 142,
                    text: e.title,
                    fontSize: 16,
                    fontStyle: "bold",
                    fontFamily: "Jost, sans-serif",
                    fill: o.pureBlack,
                    wrap: "none",
                    ellipsis: !0,
                    listening: !1
                }), e.subtitle && (0, t.jsx)(i.Text, {
                    x: 58,
                    y: 30,
                    width: 142,
                    height: 32.400000000000006,
                    text: e.subtitle,
                    fontSize: 12,
                    fontFamily: "Jost, sans-serif",
                    lineHeight: 1.35,
                    fill: o.colorsNeutral[800],
                    wrap: "word",
                    ellipsis: !0,
                    listening: !1
                }), (0, t.jsx)(i.Text, {
                    x: 10,
                    y: 69,
                    width: 190,
                    height: f,
                    text: e.summary,
                    fontSize: 12,
                    fontFamily: "Jost, sans-serif",
                    lineHeight: 1.35,
                    fill: o.pureBlack,
                    wrap: "word",
                    ellipsis: !0,
                    listening: !1
                }), e.country && (0, t.jsxs)(i.Group, {
                    x: 10,
                    y: C,
                    listening: !1,
                    children: [I && (0, t.jsx)(i.Image, {
                        image: I,
                        width: g,
                        height: 24,
                        rotation: -4,
                        y: 1,
                        listening: !1
                    }), (0, t.jsx)(i.Text, {
                        x: g + 6,
                        y: 6,
                        text: s.COUNTRIES[e.country],
                        fontSize: 12,
                        fontStyle: "500",
                        fontFamily: "Jost, sans-serif",
                        fill: o.pureBlack,
                        listening: !1
                    })]
                }), B && (0, t.jsxs)(i.Group, {
                    x: 10,
                    y: P,
                    listening: !0,
                    cursor: a.KONVA_CURSOR.hover,
                    onClick: e => {
                        e.cancelBubble = !0, window.open(B.href, "_blank", "noopener,noreferrer")
                    },
                    onTap: e => {
                        e.cancelBubble = !0, window.open(B.href, "_blank", "noopener,noreferrer")
                    },
                    children: [(0, t.jsx)(i.Rect, {
                        width: 190,
                        height: 14,
                        fill: "transparent",
                        listening: !0
                    }), [o.colorsNeutral[100], o.colorPrimaryYellow[300]].map((e, n) => (0, t.jsx)(i.Group, {
                        clipX: 0,
                        clipY: -1,
                        clipWidth: 0 === n ? 68 : 68 * (0, s.ratingFraction)(B),
                        clipHeight: 16,
                        listening: !1,
                        children: Array.from({
                            length: 5
                        }, (n, r) => (0, t.jsx)(i.Star, {
                            x: 6 + 14 * r,
                            y: 7,
                            numPoints: 5,
                            outerRadius: 6,
                            innerRadius: 2.88,
                            fill: e,
                            stroke: o.pureBlack,
                            ...u,
                            lineJoin: "round",
                            listening: !1
                        }, r))
                    }, e)), (0, t.jsx)(i.Text, {
                        x: 74,
                        y: 1,
                        text: H,
                        fontSize: 12,
                        fontFamily: "Jost, sans-serif",
                        fill: o.pureBlack,
                        listening: !1
                    })]
                }), (0, t.jsx)(i.Group, {
                    x: 10,
                    y: _,
                    listening: !1,
                    children: q.map(e => (0, t.jsxs)(i.Group, {
                        x: e.x,
                        y: 0,
                        listening: !1,
                        children: [(0, t.jsx)(i.Rect, {
                            width: e.w,
                            height: 16,
                            fill: e.fill,
                            stroke: o.pureBlack,
                            ...u,
                            cornerRadius: 3,
                            listening: !1
                        }), (0, t.jsx)(i.Text, {
                            x: c.CHIP_TYPE.letterSpacing / 2,
                            y: (16 - c.CHIP_TYPE.fontSize) / 2,
                            width: e.w,
                            text: e.label,
                            ...c.CHIP_TYPE,
                            fontFamily: "Jost, sans-serif",
                            fill: o.pureBlack,
                            align: "center",
                            listening: !1
                        })]
                    }, e.key))
                }), K && (0, t.jsx)(i.Group, {
                    x: 10,
                    y: M,
                    listening: !1,
                    children: L.map((e, n) => {
                        let r = F[e],
                            l = r ? v(r, h, 32) : null;
                        return (0, t.jsxs)(i.Group, {
                            x: n * (h + 6),
                            y: 0,
                            listening: !1,
                            children: [(0, t.jsxs)(i.Group, {
                                clipFunc: e => {
                                    e.beginPath(), e.roundRect(0, 0, h, 32, 5)
                                },
                                listening: !1,
                                children: [(0, t.jsx)(i.Rect, {
                                    width: h,
                                    height: 32,
                                    fill: o.colorsNeutral[300],
                                    listening: !1
                                }), r && l && (0, t.jsx)(i.Image, {
                                    image: r,
                                    x: l.x,
                                    y: l.y,
                                    width: l.w,
                                    height: l.h,
                                    listening: !1
                                })]
                            }), (0, t.jsx)(i.Rect, {
                                width: h,
                                height: 32,
                                stroke: o.pureBlack,
                                ...u,
                                cornerRadius: 5,
                                listening: !1
                            })]
                        }, e)
                    })
                }), (0, t.jsxs)(i.Group, {
                    ref: $,
                    x: 10,
                    y: U,
                    listening: !N,
                    cursor: N ? void 0 : a.KONVA_CURSOR.hover,
                    onMouseEnter: () => z(!0),
                    onMouseLeave: () => z(!1),
                    onClick: e => {
                        e.cancelBubble = !0, k()
                    },
                    onTap: e => {
                        e.cancelBubble = !0, k()
                    },
                    children: [(0, t.jsx)(i.Rect, {
                        width: 190,
                        height: 30,
                        fill: N ? o.colorsNeutral[300] : o.colorPrimaryYellow[300],
                        stroke: o.pureBlack,
                        ...u,
                        cornerRadius: 5,
                        shadowOffsetX: W || N ? 0 : 4,
                        shadowOffsetY: W || N ? 0 : 4,
                        ...d,
                        listening: !N
                    }), (0, t.jsx)(i.Text, {
                        x: 0,
                        y: 0,
                        width: 190,
                        height: 30,
                        text: N ? "COMING SOON" : "OPEN",
                        fontSize: 13,
                        fontStyle: "bold",
                        fontFamily: "Jost, sans-serif",
                        fill: o.pureBlack,
                        align: "center",
                        verticalAlign: "middle",
                        listening: !1
                    })]
                })]
            })
        })
    }

    function S(e, t) {
        e && (e.style.cursor = t)
    }

    function E(e, t) {
        let i = (0, n.useRef)(null);
        (0, n.useEffect)(() => {
            if (!t) return;
            let n = !1,
                r = 0,
                l = 0,
                s = () => {
                    if (n) return;
                    let t = e.current;
                    if (t) {
                        i.current ?.(), i.current = function(e) {
                            if (!e) return () => {};
                            let t = e.container(),
                                n = !1,
                                i = e => {
                                    S(t, e), S(t.querySelector("canvas"), e)
                                },
                                r = () => {
                                    let t = e.getPointerPosition();
                                    if (!t) return void i(a.KONVA_CURSOR.default);
                                    let r = e.getIntersection(t);
                                    n ? i(a.KONVA_CURSOR.click) : i(function(e) {
                                        let t = e;
                                        for (; t;) {
                                            let e = t.getAttr("cursor");
                                            if (null != e && String(e).length > 0) return String(e);
                                            t = t.getParent()
                                        }
                                        return a.KONVA_CURSOR.default
                                    }(r))
                                },
                                l = e => {
                                    0 === e.button && (n = !0, r())
                                },
                                s = () => {
                                    n = !1, r()
                                },
                                o = () => r(),
                                u = () => {
                                    n = !1, i(a.KONVA_CURSOR.default)
                                };
                            return i(a.KONVA_CURSOR.default), t.addEventListener("mousedown", l), window.addEventListener("mouseup", s), t.addEventListener("mousemove", o), t.addEventListener("mouseleave", u), () => {
                                n = !1, t.removeEventListener("mousedown", l), window.removeEventListener("mouseup", s), t.removeEventListener("mousemove", o), t.removeEventListener("mouseleave", u), i("")
                            }
                        }(t);
                        return
                    }(l += 1) < 240 && (r = requestAnimationFrame(s))
                };
            return s(), () => {
                n = !0, cancelAnimationFrame(r), i.current ?.(), i.current = null
            }
        }, [t, e])
    }
    e.s(["QUICK_LOOK_MIN_FONT", 0, 12, "QUICK_LOOK_W", 0, 210, "default", () => O, "quickLookHeight", () => m], 91572), e.s(["useKonvaCursorSync", () => E], 22772)
}, 84982, 5511, e => {
    "use strict";
    var t = e.i(26350);

    function n() {
        return 1e3 / (window.matchMedia("(pointer: coarse)").matches ? 15 : 20)
    }

    function i(e, t) {
        return Math.floor(e / t)
    }

    function r(e, r) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
        let l = e.getLayer();
        if (!l) return null;
        let s = n(),
            o = -1,
            a = -1 / 0,
            u = !0,
            c = new t.default.Animation(t => {
                if (!t) return !1;
                t.time - a >= 500 && (a = t.time, u = function(e) {
                    let t = e.getStage();
                    if (!t) return !1;
                    let n = t.container().getBoundingClientRect(),
                        i = e.getClientRect(),
                        r = n.top + i.y,
                        l = n.left + i.x;
                    return r < window.innerHeight && r + i.height > 0 && l < window.innerWidth && l + i.width > 0
                }(e));
                let n = i(performance.now(), s);
                if (!u || n === o) return !1;
                o = n, r(t.time)
            }, l);
        return c.start(), c
    }
    e.s(["ambientFrameMs", () => n, "ambientTick", () => i, "createAmbientAnimation", () => r], 84982), t.default.pixelRatio = Math.min(window.devicePixelRatio || 1, 2), e.s([], 5511)
}, 24771, e => {
    "use strict";
    var t = e.i(43476),
        n = e.i(71645);
    e.i(94074);
    var i = e.i(82814),
        r = e.i(26350),
        l = e.i(8599),
        s = e.i(84362),
        o = e.i(11309),
        a = e.i(20379);

    function u({
        x: e,
        y: u,
        width: c,
        height: d = 36,
        label: f = "TELEGRAM",
        href: h,
        fontSize: g = 10,
        onClick: w
    }) {
        let [m, x] = (0, n.useState)(!1), p = (0, n.useRef)(null), y = (0, n.useRef)(null), R = t => {
            x(t);
            let n = p.current;
            n && (y.current ?.destroy(), y.current = new r.default.Tween({
                node: n,
                y: u + (t ? s.HARD_SHADOW.shadowOffsetY : 0),
                x: e + (t ? s.HARD_SHADOW.shadowOffsetX : 0),
                duration: .12,
                easing: r.default.Easings.EaseOut
            }), y.current.play())
        }, v = e => {
            w ? w(e) : h && (h.startsWith("mailto:") ? window.location.href = h : window.open(h, "_blank", "noopener,noreferrer"))
        };
        return (0, t.jsxs)(i.Group, {
            ref: p,
            x: e,
            y: u,
            onMouseEnter: () => R(!0),
            onMouseLeave: () => R(!1),
            onClick: v,
            onTap: v,
            children: [(0, t.jsx)(i.Rect, {
                width: c,
                height: d,
                fill: m ? l.colorsSecondary[300] : l.colorsSecondary[200],
                stroke: l.pureBlack,
                ...a.KONVA_BORDER,
                cornerRadius: 6,
                shadowColor: s.HARD_SHADOW.shadowColor,
                shadowOffsetX: m ? 0 : s.HARD_SHADOW.shadowOffsetX,
                shadowOffsetY: m ? 0 : s.HARD_SHADOW.shadowOffsetY,
                shadowBlur: s.HARD_SHADOW.shadowBlur,
                shadowOpacity: s.HARD_SHADOW.shadowOpacity,
                listening: !0,
                cursor: o.KONVA_CURSOR.hover
            }), (0, t.jsx)(i.Text, {
                text: f,
                x: 0,
                y: 0,
                width: c,
                height: d,
                align: "center",
                verticalAlign: "middle",
                fontSize: g,
                fontFamily: "Jost",
                fontStyle: "bold",
                fill: l.colorsNeutral[100],
                listening: !1
            })]
        })
    }
    e.s(["default", () => u])
}, 32095, e => {
    "use strict";
    var t = e.i(71645);

    function n({
        direction: e,
        enabled: n,
        onIntent: i,
        onTrigger: r
    }) {
        (0, t.useEffect)(() => {
            if (!n) return;
            let t = "down" === e ? 1 : -1,
                l = 0,
                s = 0,
                o = e => {
                    if (e.defaultPrevented) {
                        l = 0;
                        return
                    }
                    let n = (1 === e.deltaMode ? 16 * e.deltaY : 2 === e.deltaMode ? 800 * e.deltaY : e.deltaY) * t;
                    if (n <= 0) {
                        l = 0;
                        return
                    }
                    0 === l && i ?.(), l += n, window.clearTimeout(s), s = window.setTimeout(() => {
                        l = 0
                    }, 400), l >= 200 && (l = 0, r())
                };
            return window.addEventListener("wheel", o, {
                passive: !0
            }), () => {
                window.removeEventListener("wheel", o), window.clearTimeout(s)
            }
        }, [e, n, i, r])
    }
    e.s(["useScrollNavGesture", () => n])
}, 30536, e => {
    e.v(t => Promise.all(["static/chunks/6b97588abca700ba.js", "static/chunks/36f6e00c8aa94ed5.js"].map(t => e.l(t))).then(() => t(7284)))
}, 78101, e => {
    e.v(t => Promise.all(["static/chunks/fdb2196f74821f49.js"].map(t => e.l(t))).then(() => t(86185)))
}, 60276, e => {
    e.v(t => Promise.all(["static/chunks/36f6e00c8aa94ed5.js"].map(t => e.l(t))).then(() => t(35564)))
}, 38447, e => {
    e.v(t => Promise.all(["static/chunks/b8e9f562caf3c9c1.js", "static/chunks/62ba627d2842109f.js"].map(t => e.l(t))).then(() => t(86586)))
}]);