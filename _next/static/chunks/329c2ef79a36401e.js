(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 16762, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(71645),
        r = e.i(70703),
        n = e.i(18566),
        l = e.i(45410);
    e.i(94074);
    var s = e.i(82814),
        a = e.i(26350),
        o = e.i(84982);
    e.i(5511);
    var u = e.i(60705),
        c = e.i(78731),
        d = e.i(53663),
        f = e.i(11309),
        g = e.i(8599),
        h = e.i(84362),
        x = e.i(20379);
    let y = g.colorsPrimary[400];

    function m({
        padLeft: e = 0,
        padTop: i = 0,
        padBottom: r = 0,
        designW: n,
        designH: l,
        gridOffsetY: a = 0
    }) {
        let {
            left: o
        } = (0, d.getZipperEdges)(n), u = -e - 600, c = -i + a, f = l + r + a - c, g = 43 * Math.floor(u / 43), h = [];
        for (let e = g; e < o; e += 43) h.push((0, t.jsx)(s.Rect, {
            x: e,
            y: c,
            width: 8,
            height: f,
            fill: y
        }, `v${e}`));
        return (0, t.jsx)(s.Group, {
            clipX: u,
            clipY: c,
            clipWidth: o - u,
            clipHeight: f,
            children: h
        })
    }

    function p({
        overrideX: e,
        overrideY: r
    }) {
        let n = void 0 !== r ? r : 199,
            [l, o] = (0, i.useState)(""),
            [u, d] = (0, i.useState)(""),
            [f, h] = (0, i.useState)(""),
            y = (0, i.useRef)(null);
        (0, i.useEffect)(() => {
            let e = [],
                t = [{
                    full: "WE",
                    set: o
                }, {
                    full: "ENGINEER",
                    set: d
                }, {
                    full: "HIGHLY",
                    set: h
                }],
                i = 0,
                r = 0;
            return e.push(setTimeout(function n() {
                if (i >= t.length) return;
                let {
                    full: l,
                    set: s
                } = t[i];
                r++, s(l.slice(0, r)), r >= l.length ? (i++, r = 0, e.push(setTimeout(n, 220))) : e.push(setTimeout(n, 90))
            }, 500)), () => e.forEach(clearTimeout)
        }, []);
        let {
            isMobile: m
        } = (0, c.useDesignDimensions)();
        return (0, t.jsxs)(s.Group, {
            ref: y,
            x: void 0 !== e ? e : 43,
            y: n,
            onMouseEnter: m ? void 0 : () => {
                let e = y.current;
                e && e.to({
                    y: n + -6,
                    scaleX: 1.05,
                    scaleY: 1.05,
                    duration: .15,
                    easing: a.default.Easings.EaseOut
                })
            },
            onMouseLeave: m ? void 0 : () => {
                let e = y.current;
                e && e.to({
                    y: n,
                    scaleX: 1,
                    scaleY: 1,
                    duration: .2,
                    easing: a.default.Easings.EaseOut
                })
            },
            children: [(0, t.jsx)(s.Rect, {
                width: 215,
                height: 86,
                fill: g.colorsNeutral[100],
                stroke: g.pureBlack,
                ...x.KONVA_BORDER,
                cornerRadius: 12
            }), (0, t.jsx)(s.Circle, {
                x: 20,
                y: 18,
                radius: 5,
                stroke: g.pureBlack,
                ...x.KONVA_BORDER,
                fill: g.pureBlack
            }), (0, t.jsx)(s.Text, {
                x: 34,
                y: 9,
                text: l,
                fontFamily: "Jost",
                fontSize: 20,
                fill: g.borderDark
            }), (0, t.jsx)(s.Text, {
                x: 34,
                y: 33,
                text: u,
                fontFamily: "Jost",
                fontSize: 20,
                fill: g.borderDark
            }), (0, t.jsx)(s.Text, {
                x: 34,
                y: 57,
                text: f,
                fontFamily: "Jost",
                fontSize: 20,
                fill: g.borderDark
            }), (0, t.jsx)(s.Circle, {
                x: 20,
                y: 66,
                radius: 5,
                stroke: g.pureBlack,
                ...x.KONVA_BORDER,
                fill: g.pureBlack
            })]
        })
    }

    function j({
        overrideX: e,
        overrideY: r
    }) {
        let n = void 0 !== r ? r : 242,
            [l, o] = (0, i.useState)(""),
            [u, d] = (0, i.useState)(""),
            [f, h] = (0, i.useState)(""),
            y = (0, i.useRef)(null);
        (0, i.useEffect)(() => {
            let e, t = [{
                    full: "SCALABLE",
                    set: o
                }, {
                    full: "CLOUD",
                    set: d
                }, {
                    full: "SYSTEMS",
                    set: h
                }],
                i = 0,
                r = 0;
            return e = setTimeout(function n() {
                if (i >= t.length) return;
                let {
                    full: l,
                    set: s
                } = t[i];
                r++, s(l.slice(0, r)), r >= l.length ? (i++, r = 0, e = setTimeout(n, 220)) : e = setTimeout(n, 90)
            }, 1400), () => clearTimeout(e)
        }, []);
        let {
            isMobile: m
        } = (0, c.useDesignDimensions)();
        return (0, t.jsxs)(s.Group, {
            ref: y,
            x: void 0 !== e ? e : 301,
            y: n,
            onMouseEnter: m ? void 0 : () => {
                let e = y.current;
                e && e.to({
                    y: n + -6,
                    scaleX: 1.05,
                    scaleY: 1.05,
                    duration: .15,
                    easing: a.default.Easings.EaseOut
                })
            },
            onMouseLeave: m ? void 0 : () => {
                let e = y.current;
                e && e.to({
                    y: n,
                    scaleX: 1,
                    scaleY: 1,
                    duration: .2,
                    easing: a.default.Easings.EaseOut
                })
            },
            children: [(0, t.jsx)(s.Rect, {
                width: 215,
                height: 86,
                fill: g.colorsNeutral[100],
                stroke: g.pureBlack,
                ...x.KONVA_BORDER,
                cornerRadius: 12
            }), (0, t.jsx)(s.Circle, {
                x: 20,
                y: 18,
                radius: 5,
                stroke: g.pureBlack,
                ...x.KONVA_BORDER,
                fill: g.pureBlack
            }), (0, t.jsx)(s.Text, {
                x: 34,
                y: 9,
                text: l,
                fontFamily: "Jost",
                fontSize: 20,
                fill: g.borderDark
            }), (0, t.jsx)(s.Text, {
                x: 34,
                y: 33,
                text: u,
                fontFamily: "Jost",
                fontSize: 20,
                fill: g.borderDark
            }), (0, t.jsx)(s.Circle, {
                x: 20,
                y: 66,
                radius: 5,
                stroke: g.pureBlack,
                ...x.KONVA_BORDER,
                fill: g.pureBlack
            }), (0, t.jsx)(s.Text, {
                x: 34,
                y: 57,
                text: f,
                fontFamily: "Jost",
                fontSize: 20,
                fill: g.borderDark
            })]
        })
    }

    function v({
        src: e,
        origX: r,
        origY: n,
        size: l = 156,
        dragBounds: d
    }) {
        let g = (0, u.useImage)(e),
            x = (0, i.useRef)(null),
            y = (0, i.useRef)(null),
            m = (0, i.useRef)(null),
            {
                isMobile: p
            } = (0, c.useDesignDimensions)(),
            j = (0, i.useCallback)(e => {
                if (m.current) return;
                let t = [],
                    i = e;
                for (; i && !(i instanceof a.default.Layer);) t.push([i, i.zIndex()]), i.moveToTop(), i = i.getParent();
                m.current = t
            }, []),
            v = (0, i.useCallback)(() => {
                let e = m.current;
                if (e) {
                    m.current = null;
                    for (let t = e.length - 1; t >= 0; t--) e[t][0].zIndex(e[t][1])
                }
            }, []);
        (0, i.useEffect)(() => {
            let e = x.current;
            if (!e) return;
            let t = (0, o.createAmbientAnimation)(e, t => {
                e.y(n + 4 * Math.sin(t / 1200 + r))
            });
            return y.current = t, () => {
                t ?.stop(), y.current = null
            }
        }, [r, n, g]);
        let R = (0, i.useCallback)(e => {
                if (!d) return e;
                let t = x.current ?.getParent();
                if (!t) return e;
                let i = t.getAbsoluteTransform(),
                    r = i.copy().invert().point(e),
                    n = {
                        x: Math.max(d.minX, Math.min(d.maxX, r.x)),
                        y: Math.max(d.minY, Math.min(d.maxY, r.y))
                    };
                return i.point(n)
            }, [d]),
            w = (0, i.useCallback)(e => {
                let t = e.target,
                    i = t.x(),
                    l = t.y();
                d && (i <= d.minX + 2 || l <= d.minY + 2 || i >= d.maxX - 2 || l >= d.maxY - 2) ? t.to({
                    x: r,
                    y: n,
                    rotation: 360,
                    duration: .5,
                    easing: a.default.Easings.EaseOut,
                    onFinish: () => {
                        t.rotation(0), v(), y.current ?.start()
                    }
                }) : t.to({
                    x: r,
                    y: n,
                    duration: .4,
                    easing: a.default.Easings.EaseOut,
                    onFinish: () => {
                        v(), y.current ?.start()
                    }
                })
            }, [r, n, d, v]);
        return g ? (0, t.jsx)(s.Image, {
            ref: x,
            image: g,
            x: r,
            y: n,
            width: l,
            height: l,
            ...h.HARD_SHADOW,
            draggable: !0,
            dragBoundFunc: R,
            onDragStart: e => j(e.target),
            onDragEnd: w,
            cursor: p ? void 0 : f.KONVA_CURSOR.hover,
            onMouseEnter: p ? void 0 : e => {
                e.target.to({
                    scaleX: 1.05,
                    scaleY: 1.05,
                    duration: .15
                })
            },
            onMouseLeave: p ? void 0 : e => {
                e.target.to({
                    scaleX: 1,
                    scaleY: 1,
                    duration: .15
                })
            },
            onPointerDown: () => {
                y.current ?.stop()
            }
        }) : null
    }
    let R = [{
        origX: 385,
        origY: 173
    }, {
        origX: 58,
        origY: 712
    }, {
        origX: 246,
        origY: 654
    }];

    function w({
        x: e,
        y: i,
        size: r = 156
    }) {
        let n = (0, u.useImage)("/images/behinder.png");
        return n ? (0, t.jsx)(s.Image, {
            image: n,
            x: e,
            y: i,
            width: r,
            height: r,
            listening: !1
        }) : null
    }

    function S({
        scaleX: e,
        scaleY: i,
        stickerSize: r,
        stickerPositions: n,
        dragBounds: l,
        overrideLabel1XMobile: a,
        overrideLabel1YMobile: o
    }) {
        let u = a ?? 0,
            c = o ?? 0,
            d = null != a && null != o ? (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)(p, {
                    overrideX: u,
                    overrideY: c
                }), (0, t.jsx)(j, {
                    overrideX: u,
                    overrideY: c + 86 + 12
                })]
            }) : null;
        return (0, t.jsxs)(s.Group, {
            scaleX: e,
            scaleY: i,
            children: [d, n.map(({
                origX: e,
                origY: i
            }) => (0, t.jsx)(w, {
                x: e,
                y: i,
                size: r
            }, `behinder-${e}-${i}`)), (0, t.jsx)(v, {
                src: "/images/sticker1.webp",
                origX: n[0].origX,
                origY: n[0].origY,
                size: r,
                dragBounds: l
            }), (0, t.jsx)(v, {
                src: "/images/sticker2.webp",
                origX: n[1].origX,
                origY: n[1].origY,
                size: r,
                dragBounds: l
            }), (0, t.jsx)(v, {
                src: "/images/sticker3.webp",
                origX: n[2].origX,
                origY: n[2].origY,
                size: r,
                dragBounds: l
            })]
        })
    }

    function b({
        padLeft: e = 0,
        padTop: i = 0,
        padBottom: r = 0,
        showGrid: n = !0,
        contentOnly: l = !1,
        overrideStickerSize: a,
        overrideStickerPositions: o,
        uniformContentScale: u = !1,
        overrideLabelYMobile: f,
        overrideLabel1XMobile: h,
        overrideLabel1YMobile: x,
        overrideLabel2YMobile: y,
        gridOnly: p = !1,
        solidOffsetY: j,
        gridOffsetY: v = 0
    }) {
        let {
            w: w,
            h: b,
            isMobile: E
        } = (0, c.useDesignDimensions)(), {
            left: O
        } = (0, d.getZipperEdges)(w), T = w / 1440, D = b / 1024, k = u ? Math.min(T, D) : null, Y = k ?? T, A = k ?? D, C = a ?? 156, I = (0, d.getZipperEdges)(1440).left - C, M = -e, H = -i, X = 1024 + r - C;
        if (l) return (0, t.jsx)(s.Group, {
            children: (0, t.jsx)(S, {
                scaleX: Y,
                scaleY: A,
                stickerSize: C,
                stickerPositions: o ?? R,
                dragBounds: !o && I > M && X > H ? {
                    minX: M,
                    minY: H,
                    maxX: I,
                    maxY: X
                } : void 0,
                overrideLabelYMobile: f,
                overrideLabel1XMobile: h,
                overrideLabel1YMobile: x,
                overrideLabel2YMobile: y
            })
        });
        if (p) return (0, t.jsx)(s.Group, {
            children: E ? (0, t.jsx)(s.Group, {
                x: 0,
                y: -200,
                scaleX: w / 1440,
                scaleY: b / 1024,
                listening: !1,
                children: (0, t.jsx)(m, {
                    padLeft: 0,
                    padTop: 0,
                    padBottom: 0,
                    designW: 1440,
                    designH: 1024,
                    gridOffsetY: 0
                })
            }) : (0, t.jsx)(m, {
                padLeft: e,
                padTop: i,
                padBottom: r,
                designW: w,
                designH: b,
                gridOffsetY: v
            })
        });
        let G = E && n,
            B = j ?? v,
            W = -i + B,
            L = b + i + r - B;
        return (0, t.jsx)(s.Group, {
            children: E ? (0, t.jsxs)(t.Fragment, {
                children: [n && (G ? (0, t.jsx)(s.Group, {
                    x: 0,
                    y: -200,
                    scaleX: w / 1440,
                    scaleY: b / 1024,
                    listening: !1,
                    children: (0, t.jsx)(m, {
                        padLeft: 0,
                        padTop: 0,
                        padBottom: 0,
                        designW: 1440,
                        designH: 1024,
                        gridOffsetY: 0
                    })
                }) : (0, t.jsx)(m, {
                    padLeft: e,
                    padTop: i,
                    padBottom: r,
                    designW: w,
                    designH: b,
                    gridOffsetY: v
                })), (0, t.jsx)(s.Rect, {
                    x: -e - 600,
                    y: W,
                    width: O + e + 600,
                    height: L,
                    fill: g.colorsPrimary[300]
                })]
            }) : (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)(s.Rect, {
                    x: -e - 600,
                    y: W,
                    width: O + e + 600,
                    height: L,
                    fill: g.colorsPrimary[300]
                }), n && (0, t.jsx)(m, {
                    padLeft: e,
                    padTop: i,
                    padBottom: r,
                    designW: w,
                    designH: b,
                    gridOffsetY: v
                })]
            })
        })
    }
    var E = e.i(24771);
    let O = "contact@uimaven.art";

    function T({
        x: e = 0,
        y: i = 0,
        rotation: r = 0,
        width: n = 250,
        parentScale: l = 1
    }) {
        return (0, t.jsxs)(s.Group, {
            x: e,
            y: i,
            rotation: r,
            scaleX: 1 / l,
            scaleY: 1 / l,
            children: [(0, t.jsx)(s.Rect, {
                width: n,
                height: 166,
                fill: g.colorsNeutral[100],
                stroke: g.pureBlack,
                ...x.KONVA_BORDER,
                cornerRadius: 8,
                ...h.HARD_SHADOW,
                listening: !1
            }), (0, t.jsx)(s.Rect, {
                width: n,
                height: 40,
                fill: g.colorPrimaryYellow[300],
                stroke: g.pureBlack,
                ...x.KONVA_BORDER,
                cornerRadius: [8, 8, 0, 0],
                listening: !1
            }), (0, t.jsx)(s.Text, {
                text: "LET'S CATCH UP",
                width: n,
                height: 40,
                align: "center",
                verticalAlign: "middle",
                fontSize: 15,
                fontFamily: "Jost",
                fontStyle: "bold",
                letterSpacing: 1,
                fill: g.pureBlack,
                listening: !1
            }), (0, t.jsx)(s.Text, {
                text: "Salma Abobaker — Cloud Engineer. Explore the portfolio archive.",
                x: 16,
                y: 52,
                width: n - 32,
                fontSize: 14,
                lineHeight: 1.35,
                fontFamily: "Jost",
                fontStyle: "bold",
                fill: g.pureBlack,
                listening: !1
            }), (0, t.jsx)(E.default, {
                x: 16,
                y: 102,
                width: n - 32,
                height: 48,
                label: "OPEN PORTFOLIO",
                fontSize: 13,
                onClick: () => {
                    window.location.href = C.ROUTES.portfolio
                }
            })]
        })
    }
    let D = [{
        label: "Portfolio",
        color: g.colorsSecondary[300],
        left: 79,
        yOffset: 20,
        hoverRotation: -3
    }, {
        label: "Contact",
        color: g.redAccent,
        left: 237,
        yOffset: 0,
        hoverRotation: 3
    }];

    function k({
        label: e,
        color: r,
        left: n,
        yOffset: l = 0,
        hoverRotation: o = -3,
        onHoverChange: u,
        onClick: d
    }) {
        let y = (0, i.useRef)(null),
            {
                isMobile: m
            } = (0, c.useDesignDimensions)();
        return (0, t.jsxs)(s.Group, {
            ref: y,
            x: n + 79,
            y: l + 90.5,
            offsetX: 79,
            offsetY: 90.5,
            cursor: m ? void 0 : f.KONVA_CURSOR.hover,
            onMouseEnter: m ? void 0 : () => {
                if (m) return;
                u ?.(!0);
                let e = y.current;
                e && e.to({
                    y: l + 90.5 + -8,
                    rotation: o,
                    duration: .2,
                    easing: a.default.Easings.EaseOut
                })
            },
            onMouseLeave: m ? void 0 : () => {
                if (m) return;
                u ?.(!1);
                let e = y.current;
                e && e.to({
                    y: l + 90.5,
                    rotation: 0,
                    duration: .2,
                    easing: a.default.Easings.EaseOut
                })
            },
            onClick: d,
            onTap: d,
            children: [(0, t.jsx)(s.Rect, {
                x: 0,
                y: 0,
                width: 158,
                height: 60,
                fill: r,
                stroke: g.pureBlack,
                ...x.KONVA_BORDER,
                cornerRadius: [16, 16, 0, 0],
                ...h.HARD_SHADOW
            }), (0, t.jsx)(s.Line, {
                points: [0, 60, 158, 60],
                stroke: g.colorsNeutral[700],
                ...x.KONVA_BORDER
            }), (0, t.jsx)(s.Rect, {
                x: 0,
                y: 61,
                width: 158,
                height: 120,
                fill: r,
                stroke: g.pureBlack,
                ...x.KONVA_BORDER,
                ...h.HARD_SHADOW
            }), (0, t.jsx)(s.Text, {
                x: 0,
                y: 20,
                width: 158,
                align: "center",
                text: e.toUpperCase(),
                fontFamily: "Jost",
                fontSize: 20,
                fontStyle: "bold",
                fill: "Résumé" === e ? "black" : "white"
            })]
        })
    }

    function Y({
        x: e = 0,
        y: i = 0,
        onContactUsHoverChange: r,
        onContactUsClick: n,
        onResumeHoverChange: l,
        onResumeClick: a,
        onPortfolioHoverChange: o,
        onPortfolioClick: u
    }) {
        return (0, t.jsx)(s.Group, {
            x: e,
            y: i,
            children: D.map(e => (0, t.jsx)(k, { ...e,
                onHoverChange: "Contact" === e.label ? r : "Résumé" === e.label ? l : "Portfolio" === e.label ? o : void 0,
                onClick: "Contact" === e.label ? n : "Résumé" === e.label ? a : "Portfolio" === e.label ? u : void 0
            }, e.label))
        })
    }

    function A({
        x: e = 0,
        y: i = 0
    }) {
        let r = (0, u.useImage)("/images/pocket-body.png"),
            n = (0, u.useImage)("/images/pocket-interior.png"),
            l = r ?.naturalWidth && r.naturalWidth > 0 ? 474 * (r.naturalHeight / r.naturalWidth) : 474,
            a = n ?.naturalWidth && n.naturalWidth > 0 ? 450 * (n.naturalHeight / n.naturalWidth) : 450;
        return (0, t.jsxs)(s.Group, {
            x: e,
            y: i,
            children: [r && (0, t.jsx)(s.Image, {
                image: r,
                x: 0,
                y: 35,
                width: 474,
                height: l,
                ...h.HARD_SHADOW
            }), n && (0, t.jsx)(s.Group, {
                x: 12,
                y: 35 + (l - a) / 2 + 16,
                children: (0, t.jsx)(s.Image, {
                    image: n,
                    x: 0,
                    y: 0,
                    width: 450,
                    height: a
                })
            })]
        })
    }
    var C = e.i(62770);

    function I(e) {
        let t = e.data;
        for (let e = 0; e < t.length; e += 4) {
            let i = t[e + 3];
            t[e] = 255, t[e + 1] = 255, t[e + 2] = 255, t[e + 3] = i
        }
    }
    let M = {
            mass: .5,
            tension: 307.5,
            friction: 11.7
        },
        H = 89;

    function X(e) {
        return Math.max(.5, Math.min(2, 1 + e / 89))
    }
    let G = -243;

    function B({
        src: e,
        x: r,
        y: n,
        url: l,
        tintWhite: a = !1,
        hoverColor: o,
        onHoverChange: d
    }) {
        let g = (0, u.useImage)(e),
            h = (0, i.useRef)(null),
            {
                isMobile: x
            } = (0, c.useDesignDimensions)(),
            [y, m] = (0, i.useState)(!1);
        return ((0, i.useEffect)(() => {
            let e = h.current;
            if (e && g) {
                if (e.clearCache(), y && o) {
                    let t, i, r, n;
                    e.filters([(i = parseInt((t = o.replace("#", "")).slice(0, 2), 16), r = parseInt(t.slice(2, 4), 16), n = parseInt(t.slice(4, 6), 16), function(e) {
                        let t = e.data;
                        for (let e = 0; e < t.length; e += 4) {
                            let l = t[e + 3];
                            t[e] = i, t[e + 1] = r, t[e + 2] = n, t[e + 3] = l
                        }
                    })]), e.cache()
                } else a ? (e.filters([I]), e.cache()) : e.filters([]);
                e.getLayer() ?.batchDraw()
            }
        }, [g, y, o, a]), g) ? (0, t.jsx)(s.Image, {
            ref: h,
            image: g,
            x: r,
            y: n,
            width: 35,
            height: 35,
            cursor: x ? void 0 : f.KONVA_CURSOR.hover,
            onClick: () => {
                l.startsWith("mailto:") ? window.location.href = l : window.open(l, "_blank")
            },
            onMouseEnter: x ? void 0 : e => {
                m(!0), d ?.(!0), e.target.to({
                    scaleX: 1.15,
                    scaleY: 1.15,
                    duration: .1
                })
            },
            onMouseLeave: x ? void 0 : e => {
                m(!1), d ?.(!1), e.target.to({
                    scaleX: 1,
                    scaleY: 1,
                    duration: .1
                })
            }
        }) : null
    }

    function W({
        name: e,
        role: r,
        color: n,
        rotation: o = 0,
        x: d = 0,
        y = 0,
        tagline: m,
        skills: p,
        socials: j,
        windTiltOnMount: v = !1,
        mobileCardScale: R = 1
    }) {
        let w, S, {
                isMobile: b,
                stageWidth: O
            } = (0, c.useDesignDimensions)(),
            T = (0, u.useImage)("/images/lower-strap.svg"),
            D = (0, u.useImage)("/images/badge-pattern.svg"),
            k = (0, u.useImage)("/images/badge-pattern-blue.svg"),
            Y = (0, u.useImage)("/images/leila-avatar.png"),
            A = "Salma Abobaker" === e ? Y : void 0,
            I = (0, u.useImage)("/images/sticker-placeholder.png"),
            W = (0, u.useImage)("/images/icon-flip.png"),
            L = "red" === n ? g.redAccent : "blue" === n ? g.colorsSecondary[300] : g.colorPrimaryYellow[300],
            F = "red" === n ? g.colorsRed[200] : "blue" === n ? g.colorsSecondary[500] : g.colorPrimaryYellow[400],
            N = "blue" === n ? "white" : g.pureBlack,
            _ = "red" === n ? g.colorsRed[200] : "blue" === n ? g.colorsSecondary[500] : g.colorPrimaryYellow[400],
            P = (0, i.useRef)(null),
            z = (0, i.useRef)(null),
            K = (0, i.useRef)(null),
            V = (0, i.useRef)(null),
            U = (0, i.useRef)(null),
            J = (0, i.useRef)(!1),
            q = (0, i.useRef)(!1),
            [Z, $] = (0, i.useState)(!1),
            [Q, ee] = (0, i.useState)(null),
            [et, ei] = (0, i.useState)(!1),
            [er, en] = (0, i.useState)(1);
        (0, i.useEffect)(() => {
            let e = U.current;
            if (!b || !e) return;
            let t = e.getAbsoluteScale().y;
            t > 0 && en(t)
        }, [b, Z, O]);
        let {
            loadTo: el
        } = (0, l.useRouteTransition)(), [es, ea] = (0, i.useState)({
            x: 130,
            y: 0
        }), eo = (0, i.useRef)(null), eu = (0, i.useRef)(null), ec = (0, i.useRef)({
            x: 130,
            y: 0,
            vx: 0,
            vy: 0
        }), ed = (0, i.useRef)({
            x: 130,
            y: 0
        }), ef = (0, i.useRef)(!1), eg = X(es.y), eh = (0, i.useRef)(0), ex = (0, i.useRef)({
            x: 130,
            y: 0
        }), ey = (0, i.useCallback)(() => {
            if (eh.current) return;
            let {
                mass: e,
                tension: t,
                friction: i
            } = M, r = 1 / 60, n = () => {
                if (eh.current = 0, !ef.current) return;
                let l = ec.current,
                    s = ed.current,
                    a = (-t * (l.x - s.x) - i * l.vx) / e,
                    o = (-t * (l.y - s.y) - i * l.vy) / e;
                if (l.vx += a * r, l.vy += o * r, l.x += l.vx * r, l.y += l.vy * r, .5 > Math.abs(l.x - s.x) && .5 > Math.abs(l.y - s.y) && .5 > Math.abs(l.vx) && .5 > Math.abs(l.vy)) {
                    ef.current = !1, l.x = 130, l.y = 0, l.vx = 0, l.vy = 0, ex.current = {
                        x: 130,
                        y: 0
                    }, ea({
                        x: 130,
                        y: 0
                    });
                    return
                }(Math.abs(l.x - ex.current.x) > .005 || Math.abs(l.y - ex.current.y) > .005) && (ex.current = {
                    x: l.x,
                    y: l.y
                }, ea({
                    x: l.x,
                    y: l.y
                })), eh.current = requestAnimationFrame(n)
            };
            eh.current = requestAnimationFrame(n)
        }, [130]);
        (0, i.useEffect)(() => () => {
            cancelAnimationFrame(eh.current), eh.current = 0
        }, []);
        let em = (0, i.useRef)(null),
            ep = (0, i.useCallback)(() => {
                em.current ?.stop(), em.current = null;
                let e = z.current;
                e && e.rotation(0)
            }, []);

        function ej() {
            let e = K.current,
                t = V.current,
                i = U.current;
            e && t && i && !q.current && (ep(), q.current = !0, e.skewY(0), e.to({
                scaleX: 0,
                duration: .18,
                easing: a.default.Easings.EaseIn,
                onFinish: () => {
                    J.current ? (t.visible(!0), i.visible(!1), J.current = !1) : (t.visible(!1), i.visible(!0), J.current = !0), $(J.current), e.to({
                        scaleX: 1,
                        skewY: 0,
                        duration: .22,
                        easing: a.default.Easings.EaseOut,
                        onFinish: () => {
                            q.current = !1
                        }
                    })
                }
            }))
        }(0, i.useEffect)(() => {
            if (!v) return;
            let e = z.current;
            if (!e) return;
            let t = Date.now(),
                i = new a.default.Animation(() => {
                    let r = (Date.now() - t) / 1e3;
                    if (r >= 2.2) {
                        e.rotation(0), i.stop();
                        return
                    }
                    let n = Math.exp(-1.6 * r);
                    e.rotation(12 * n * Math.sin(5 * r))
                }, e.getLayer());
            return em.current = i, i.start(), () => {
                i.stop(), em.current === i && (em.current = null)
            }
        }, [v]);
        let ev = [];
        j ?.email && ev.push({
            src: "/images/icon-email.svg",
            url: `mailto:${j.email}`,
            label: "Email",
            hoverColor: g.colorsPrimary[300]
        }), j ?.linkedin && ev.push({
            src: "/images/icon-linkedin.svg",
            url: j.linkedin,
            label: "LinkedIn",
            hoverColor: g.colorsSecondary[300]
        }), j ?.behance && ev.push({
            src: "/images/icon-behance.svg",
            url: j.behance,
            label: "Behance",
            hoverColor: g.colorPrimaryYellow[400]
        }), j ?.instagram && ev.push({
            src: "/images/icon-medium.svg",
            url: j.instagram,
            label: "Instagram",
            hoverColor: g.colorsGreen[200]
        });
        let eR = ev.length > 1 ? 153 / (ev.length - 1) : 0;
        return (0, t.jsxs)(s.Group, {
            ref: P,
            x: d + 130,
            y: y + -260,
            offsetX: 130,
            offsetY: -260,
            rotation: o,
            children: [(0, t.jsx)(s.Group, {
                name: "strap-new-root",
                x: 108,
                y: -306,
                listening: !1,
                children: (0, t.jsx)(s.Shape, {
                    x: 1,
                    y: 0,
                    sceneFunc: e => {
                        let t = new Path2D("M37.1377 0C39.6909 0.000274973 41.5901 2.36033 41.0449 4.85449L35.2969 31.1318C35.1719 31.7032 35.1738 32.2958 35.3027 32.8672L41.0049 58.1182V58.1191C41.5694 60.6205 39.6676 62.9997 37.1035 63H4.0332C1.49418 63 -0.403519 60.6649 0.117188 58.1797L5.4375 32.8086C5.54913 32.2761 5.55083 31.7255 5.44238 31.1914L0.0810547 4.79688C-0.422392 2.31836 1.4729 0 4.00195 0H37.1377Z");
                        e.fillStyle = g.colorsPrimary[500], e.strokeStyle = g.borderDark, e.lineWidth = 2, e.fill(t), e.stroke(t)
                    },
                    listening: !1,
                    ...h.HARD_SHADOW
                })
            }), (0, t.jsxs)(s.Group, {
                ref: z,
                x: 130,
                y: G,
                offsetX: 130,
                offsetY: G,
                children: [(0, t.jsx)(s.Group, {
                    name: "strap-new-strap",
                    x: 108,
                    y: -243,
                    offsetY: 0,
                    scaleY: eg,
                    listening: !1,
                    ref: eo,
                    children: (0, t.jsx)(s.Rect, {
                        x: 10,
                        y: 0,
                        width: 24,
                        height: 89,
                        fill: "red" === n ? g.redAccent : "blue" === n ? g.colorsSecondary[300] : g.colorPrimaryYellow[300],
                        stroke: g.borderDark,
                        ...x.KONVA_BORDER,
                        listening: !1,
                        ...h.HARD_SHADOW
                    })
                }), T && (0, t.jsx)(s.Group, {
                    name: "strap-new-lower",
                    ref: eu,
                    x: 108,
                    y: -243 + 89 * eg,
                    listening: !1,
                    children: (0, t.jsx)(s.Image, {
                        image: T,
                        x: 0,
                        y: 0,
                        width: 44,
                        height: 154,
                        listening: !1,
                        ...h.HARD_SHADOW
                    })
                }), (0, t.jsxs)(s.Group, {
                    ref: K,
                    x: es.x,
                    y: es.y,
                    offsetX: 130,
                    offsetY: 0,
                    draggable: !0,
                    cursor: b ? void 0 : f.KONVA_CURSOR.hover,
                    onClick: ej,
                    onTap: ej,
                    onMouseEnter: b ? void 0 : () => {
                        let e;
                        (e = K.current) && !q.current && (ep(), e.to({
                            scaleX: .85,
                            skewY: .04,
                            duration: .25,
                            easing: a.default.Easings.EaseOut
                        })), ei(!0)
                    },
                    onMouseLeave: b ? void 0 : () => {
                        let e;
                        (e = K.current) && !q.current && e.to({
                            scaleX: 1,
                            skewY: 0,
                            duration: .2,
                            easing: a.default.Easings.EaseOut
                        }), ei(!1)
                    },
                    onDragStart: () => {
                        ep(), ef.current = !1
                    },
                    onDragMove: e => {
                        e.target.x(130);
                        let t = e.target.y(),
                            i = Math.max(0, Math.min(H, t));
                        i !== t && e.target.y(i);
                        let r = X(i);
                        eo.current ?.scaleY(r), eu.current ?.y(-243 + 89 * r), ea({
                            x: 130,
                            y: i
                        })
                    },
                    onDragEnd: e => {
                        ec.current = {
                            x: e.target.x(),
                            y: e.target.y(),
                            vx: 0,
                            vy: 0
                        }, ed.current = {
                            x: 130,
                            y: 0
                        }, ef.current = !0, ey()
                    },
                    children: [(0, t.jsxs)(s.Group, {
                        ref: V,
                        children: [(0, t.jsx)(s.Rect, {
                            x: 0,
                            y: 0,
                            width: 260,
                            height: 440,
                            fill: L,
                            stroke: g.pureBlack,
                            ...x.KONVA_BORDER,
                            cornerRadius: 24,
                            ...h.HARD_SHADOW
                        }), ("blue" === n ? k : D) && (0, t.jsx)(s.Group, {
                            clipFunc: e => {
                                e.beginPath(), e.moveTo(24, 0), e.lineTo(236, 0), e.arcTo(260, 0, 260, 24, 24), e.lineTo(260, 416), e.arcTo(260, 440, 236, 440, 24), e.lineTo(24, 440), e.arcTo(0, 440, 0, 416, 24), e.lineTo(0, 24), e.arcTo(0, 0, 24, 0, 24), e.closePath()
                            },
                            listening: !1,
                            children: (0, t.jsx)(s.Image, {
                                image: "blue" === n ? k : D,
                                x: 0,
                                y: 0,
                                width: 260,
                                height: 440,
                                listening: !1
                            })
                        }), (0, t.jsx)(s.Rect, {
                            x: 106,
                            y: 14,
                            width: 48,
                            height: 12,
                            fill: F,
                            cornerRadius: 6
                        }), (0, t.jsx)(s.Rect, {
                            x: 18,
                            y: 44,
                            width: 224,
                            height: 177,
                            fill: g.colorsNeutral[200],
                            stroke: g.pureBlack,
                            ...x.KONVA_BORDER,
                            cornerRadius: 15
                        }), A && (() => {
                            let e = A.naturalWidth || 0,
                                i = A.naturalHeight || 0;
                            if (!e || !i) return null;
                            let r = Math.max(224 / e, 177 / i),
                                n = e * r,
                                l = i * r;
                            return (0, t.jsx)(s.Group, {
                                x: 18,
                                y: 44,
                                clipFunc: e => {
                                    e.beginPath(), e.moveTo(15, 0), e.lineTo(209, 0), e.arcTo(224, 0, 224, 15, 15), e.lineTo(224, 162), e.arcTo(224, 177, 209, 177, 15), e.lineTo(15, 177), e.arcTo(0, 177, 0, 162, 15), e.lineTo(0, 15), e.arcTo(0, 0, 15, 0, 15), e.closePath()
                                },
                                listening: !1,
                                children: (0, t.jsx)(s.Image, {
                                    image: A,
                                    x: (224 - n) / 2,
                                    y: (177 - l) / 2,
                                    width: n,
                                    height: l,
                                    listening: !1
                                })
                            })
                        })(), I && (w = I.naturalWidth || 0, S = I.naturalHeight || 0, w && S ? (0, t.jsx)(s.Image, {
                            image: I,
                            x: 24,
                            y: 260,
                            width: 212,
                            height: 212 * S / w,
                            listening: !1
                        }) : null), (0, t.jsx)(s.Text, {
                            x: 0,
                            y: 272,
                            width: 260,
                            align: "center",
                            text: e,
                            fontFamily: "Jost",
                            fontSize: "Salma Abobaker" === e ? 24 : 20,
                            fontStyle: "Salma Abobaker" === e ? "600" : "normal",
                            fill: g.borderDark
                        }), (0, t.jsx)(s.Text, {
                            x: 0,
                            y: 308,
                            width: 260,
                            align: "center",
                            text: r,
                            fontFamily: "Jost",
                            fontSize: 20,
                            fill: g.borderDark
                        }), ev.map((e, i) => (0, t.jsx)(B, {
                            src: e.src,
                            x: 36 + i * eR,
                            y: 385,
                            url: e.url,
                            tintWhite: "blue" === n,
                            hoverColor: e.hoverColor,
                            onHoverChange: e => ee(t => e ? i : t === i ? null : t)
                        }, e.src)), W && (0, t.jsx)(s.Image, {
                            image: W,
                            x: 220,
                            y: 16,
                            width: 24,
                            height: 24,
                            listening: !1
                        })]
                    }), (0, t.jsxs)(s.Group, {
                        ref: U,
                        visible: !1,
                        children: [(0, t.jsx)(s.Rect, {
                            x: 0,
                            y: 0,
                            width: 260,
                            height: 440,
                            fill: _,
                            stroke: g.pureBlack,
                            ...x.KONVA_BORDER,
                            cornerRadius: 24,
                            ...h.HARD_SHADOW
                        }), ("blue" === n ? k : D) && (0, t.jsx)(s.Group, {
                            clipFunc: e => {
                                e.beginPath(), e.moveTo(24, 0), e.lineTo(236, 0), e.arcTo(260, 0, 260, 24, 24), e.lineTo(260, 416), e.arcTo(260, 440, 236, 440, 24), e.lineTo(24, 440), e.arcTo(0, 440, 0, 416, 24), e.lineTo(0, 24), e.arcTo(0, 0, 24, 0, 24), e.closePath()
                            },
                            listening: !1,
                            children: (0, t.jsx)(s.Image, {
                                image: "blue" === n ? k : D,
                                x: 0,
                                y: 0,
                                width: 260,
                                height: 440,
                                listening: !1
                            })
                        }), (0, t.jsx)(s.Rect, {
                            x: 106,
                            y: 14,
                            width: 48,
                            height: 12,
                            fill: F,
                            cornerRadius: 6
                        }), (0, t.jsx)(s.Rect, {
                            x: 16,
                            y: 16,
                            width: 228,
                            height: 408,
                            fill: _,
                            cornerRadius: 12,
                            listening: !1
                        }), (0, t.jsx)(s.Line, {
                            points: [28, 16, 232, 16, 244, 28, 244, 412, 232, 424, 28, 424, 16, 412, 16, 28],
                            closed: !0,
                            stroke: g.pureBlack,
                            strokeWidth: 2,
                            dash: [8, 6],
                            listening: !1
                        }), (0, t.jsx)(s.Text, {
                            x: 32,
                            y: 52,
                            width: 196,
                            align: "center",
                            text: m ?? ("red" === n ? "Designing digital\nexperiences" : "yellow" === n ? "Engineering Cloud\nInfrastructure" : "Building immersive\nworlds"),
                            fontFamily: "Jost",
                            fontSize: 22,
                            fontStyle: "900",
                            fill: N,
                            lineHeight: 1.2,
                            listening: !1
                        }), "yellow" === n && (0, t.jsx)(s.Text, {
                            x: 33.5,
                            y: 114.8,
                            width: 196,
                            align: "center",
                            text: "SINCE 2020",
                            fontFamily: "Jost",
                            fontSize: 12,
                            fontStyle: "600",
                            letterSpacing: 3,
                            fill: N,
                            opacity: .7,
                            listening: !1
                        }), (0, t.jsx)(s.Line, {
                            points: [32, 150, 228, 150],
                            stroke: N,
                            ...x.KONVA_BORDER,
                            dash: [4, 4],
                            listening: !1
                        }), (0, t.jsx)(s.Text, {
                            x: 33.5,
                            y: 174,
                            width: 196,
                            align: "center",
                            text: "TOOLS & SKILLS",
                            fontFamily: "Jost",
                            fontSize: 12,
                            fontStyle: "600",
                            fill: N,
                            opacity: .7,
                            letterSpacing: 3,
                            listening: !1
                        }), (0, t.jsx)(s.Text, {
                            x: 32,
                            y: 198,
                            width: 196,
                            align: "center",
                            text: "yellow" === n ? "Cloud Engineering\nAWS · Kubernetes · Terraform" : p ?? ("red" === n ? "Figma · Blender · After Effects" : "Unity3D · C# · Shader Graph"),
                            fontFamily: "Jost",
                            fontSize: 17,
                            fontStyle: "500",
                            fill: N,
                            lineHeight: 1.4,
                            listening: !1
                        }), "yellow" === n && (0, t.jsx)(E.default, {
                            x: b ? (260 - 196 / R) / 2 : 62,
                            y: 292,
                            width: b ? 196 / R : 136,
                            height: b ? 40 / er : 40,
                            label: "PORTFOLIO",
                            fontSize: b ? 16 / er : 15,
                            onClick: e => {
                                e.cancelBubble = !0, el(C.ROUTES.portfolio)
                            }
                        }), (0, t.jsx)(s.Text, {
                            x: 32,
                            y: 392,
                            width: 196,
                            align: "center",
                            text: "Flip to see socials",
                            fontFamily: "Jost",
                            fontSize: 12,
                            fill: N,
                            opacity: .55,
                            lineHeight: 1.3,
                            listening: !1
                        })]
                    })]
                }), (0, t.jsxs)(s.Label, {
                    x: es.x + 130 - 40,
                    y: es.y + 44,
                    rotation: -o,
                    visible: !b && et && !Z && null === Q,
                    listening: !1,
                    children: [(0, t.jsx)(s.Tag, {
                        fill: "rgba(15,23,42,0.96)",
                        stroke: g.pureBlack,
                        ...x.KONVA_BORDER,
                        cornerRadius: 4,
                        pointerDirection: "up",
                        pointerWidth: 8,
                        pointerHeight: 5,
                        lineJoin: "round",
                        shadowColor: (0, g.withOpacity)(g.pureBlack, .25),
                        shadowBlur: 0,
                        shadowOffset: {
                            x: 0,
                            y: 2
                        }
                    }), (0, t.jsx)(s.Text, {
                        text: "flip",
                        fontSize: 11,
                        fontFamily: "Jost, sans-serif",
                        fill: g.colorsNeutral[100],
                        padding: 6
                    })]
                }), null !== Q && ev[Q] && (0, t.jsxs)(s.Label, {
                    x: es.x - 130 + 36 + Q * eR + 17.5,
                    y: es.y + 385 - 6,
                    rotation: -o,
                    visible: !b && !Z,
                    listening: !1,
                    children: [(0, t.jsx)(s.Tag, {
                        fill: "rgba(15,23,42,0.96)",
                        stroke: g.pureBlack,
                        ...x.KONVA_BORDER,
                        cornerRadius: 4,
                        pointerDirection: "down",
                        pointerWidth: 8,
                        pointerHeight: 5,
                        lineJoin: "round",
                        shadowColor: (0, g.withOpacity)(g.pureBlack, .25),
                        shadowBlur: 0,
                        shadowOffset: {
                            x: 0,
                            y: 2
                        }
                    }), (0, t.jsx)(s.Text, {
                        text: ev[Q].label,
                        fontSize: 11,
                        fontFamily: "Jost, sans-serif",
                        fill: g.colorsNeutral[100],
                        padding: 6
                    })]
                })]
            })]
        })
    }
    var L = e.i(63772),
        F = e.i(94951),
        N = e.i(91572);
    let _ = [function(e) {
            let t = e.data;
            for (let e = 0; e < t.length; e += 4) {
                let i = t[e + 3];
                t[e] = 255, t[e + 1] = 255, t[e + 2] = 255, t[e + 3] = i
            }
        }],
        P = 52,
        z = (188 / 417 * 89.6 + 32) * .88 - 12,
        K = -80 - ((188 / 417 * 89.6 + 32) * .88 - 12) / 2 - 12,
        V = -134,
        U = [8, 0, 5, 0, 3, 0],
        J = 117 / 142,
        q = 288 + (158 - 117 / 142 * 145.152) / 2,
        Z = "dupe";

    function $({
        contentOnly: e = !1,
        overrideGroupX: r,
        hideBackground: n = !1,
        onLetterClick: l,
        contentOffsetY: o = 0,
        badgeWindTilt: y = !0,
        badgeMobileScale: m,
        attractCards: p = !1
    }) {
        let {
            openFromKonvaNode: j
        } = (0, F.useOpenCaseStudy)(), {
            w: v,
            h: R,
            scale: w,
            isMobile: S
        } = (0, c.useDesignDimensions)(), b = Math.max(1.15, 14 / (N.QUICK_LOOK_MIN_FONT * w)), {
            right: E
        } = (0, d.getZipperEdges)(v), O = (0, u.useImage)("/images/pocket-top.webp"), T = (0, u.useImage)("/images/letter-back.png"), D = (0, u.useImage)("/images/letter-front.png"), k = (0, u.useImage)("/images/letter-stamp.webp"), C = (0, u.useImage)("/images/case-study-template/cartridge.svg"), I = L.SHOWCASE_BY_ID[Z], M = I ?.cover, H = (0, u.useImage)(M ?? ""), X = (0, u.useImage)("/images/scotch-big.png"), G = (0, u.useImage)("/images/icon-download.svg"), B = (0, u.useImage)("/images/icon-check.svg"), [$, Q] = (0, i.useState)(!1), [ee, et] = (0, i.useState)(!1), [ei, er] = (0, i.useState)(!1), [en, el] = (0, i.useState)(!1), es = (0, i.useRef)(null), ea = e => {
            es.current && clearTimeout(es.current), es.current = null, e ? el(!0) : es.current = setTimeout(() => el(!1), 120)
        };
        (0, i.useEffect)(() => () => {
            es.current && clearTimeout(es.current)
        }, []);
        let [eo, eu] = (0, i.useState)(!1), ec = (0, i.useRef)(null), ed = (0, i.useRef)(null), ef = () => {
            ec.current && clearTimeout(ec.current), ed.current && clearTimeout(ed.current), ec.current = null, ed.current = null
        }, eg = () => {
            ef(), ed.current = setTimeout(() => eu(!1), 120)
        };
        (0, i.useEffect)(() => ef, []);
        let eh = (0, i.useRef)(null),
            ex = (0, i.useRef)(null),
            ey = (0, i.useRef)(null),
            em = (0, i.useRef)({
                x: 0,
                y: 0
            }),
            ep = (0, i.useRef)(null),
            ej = (0, i.useRef)(null),
            ev = (0, i.useRef)(null),
            eR = (0, i.useRef)(null),
            ew = (0, i.useRef)(null),
            eS = (0, i.useRef)(null),
            eb = (0, i.useRef)(null),
            eE = (0, i.useRef)(null),
            eO = (0, i.useRef)(null),
            eT = (0, i.useRef)(!1),
            eD = void 0 !== r ? r : E,
            ek = v - E + 30;
        (0, i.useEffect)(() => {
            if (n && !S) return;
            let e = eh.current;
            e && ($ || eB(!0), e.to({
                y: ($ ? 260 : 308) + o,
                duration: .25,
                easing: a.default.Easings.EaseOut
            }))
        }, [$, S, n, o]), (0, i.useEffect)(() => () => {
            ey.current ?.destroy(), ey.current = null
        }, []), (0, i.useEffect)(() => {
            if (n && !S) return;
            let e = ep.current;
            e && e.to({
                y: (en ? 280 : 352) + o,
                duration: .25,
                easing: a.default.Easings.EaseOut
            })
        }, [en, S, n, o]), (0, i.useEffect)(() => {
            if (!p || ee || en || $) return;
            let e = [],
                t = new Set,
                i = !1,
                r = () => {
                    i || ([ev, ep, eh].forEach((r, n) => {
                        e.push(setTimeout(() => !i && (e => {
                            if (!e || !e.getLayer()) return;
                            let r = e.y(),
                                n = new a.default.Tween({
                                    node: e,
                                    y: r - 14,
                                    duration: .16,
                                    easing: a.default.Easings.EaseOut,
                                    onFinish: () => {
                                        if (t.delete(n), i) return;
                                        let l = new a.default.Tween({
                                            node: e,
                                            y: r,
                                            duration: .32,
                                            easing: a.default.Easings.BounceEaseOut,
                                            onFinish: () => t.delete(l)
                                        });
                                        t.add(l), l.play()
                                    }
                                });
                            t.add(n), n.play()
                        })(r.current), 220 * n))
                    }), e.push(setTimeout(r, 4200)))
                };
            return e.push(setTimeout(r, 700)), () => {
                i = !0, e.forEach(clearTimeout), t.forEach(e => e.destroy()), t.clear(), [
                    [ev, 320 - 24 * !!S],
                    [ep, 352],
                    [eh, 308]
                ].forEach(([e, t]) => {
                    let i = e.current;
                    i && !(ee || en || $) && i.y(t + o)
                })
            }
        }, [S, p, ee, en, $, o]);
        let eY = e => {
                ej.current ?.to({
                    y: e ? -6 : 0,
                    rotation: e ? -4 : 0,
                    scaleX: e ? 1.02 : 1,
                    scaleY: e ? 1.02 : 1,
                    duration: .2,
                    easing: a.default.Easings.EaseOut
                })
            },
            eA = () => {
                j(ep.current, Z)
            };
        (0, i.useEffect)(() => {
            if (!S || !$) return;
            let e = setTimeout(() => Q(!1), 6e3);
            return () => clearTimeout(e)
        }, [S, $]), (0, i.useEffect)(() => {
            if (!S || !en) return;
            let e = setTimeout(() => el(!1), 6e3);
            return () => clearTimeout(e)
        }, [S, en]);
        let eC = () => {
                eT.current = !1, eE.current ?.destroy(), eE.current = null, eO.current && clearTimeout(eO.current), eO.current = null
            },
            eI = e => {
                if (!eT.current) return;
                let t = eb.current;
                if (!t) return;
                if (e >= U.length) {
                    eO.current = setTimeout(() => eI(0), 3e3);
                    return
                }
                let i = new a.default.Tween({
                    node: t,
                    y: V - U[e],
                    duration: .15,
                    easing: e % 2 == 0 ? a.default.Easings.EaseOut : a.default.Easings.EaseIn,
                    onFinish: () => eI(e + 1)
                });
                i.play(), eE.current = i
            },
            eM = () => {
                eT.current || (eT.current = !0, eI(0))
            };
        (0, i.useEffect)(() => {
            if (n && !S) return;
            let e = ev.current;
            e && (ee || (eC(), eb.current ?.y(V)), e.to({
                y: (ee ? 216 - 24 * !!S : 320 - 24 * !!S) + o,
                duration: .25,
                easing: a.default.Easings.EaseOut,
                onFinish: () => {
                    ee && eM()
                }
            }))
        }, [ee, S, n, o]);
        let eH = (0, i.useRef)(null);
        (0, i.useEffect)(() => {
            if (S && ee) return eH.current = setTimeout(() => et(!1), 6e3), () => {
                eH.current && clearTimeout(eH.current)
            }
        }, [S, ee]), (0, i.useEffect)(() => {
            eb.current ?.cache()
        }, [ei, B, G]), (0, i.useEffect)(() => () => {
            ew.current ?.destroy(), eS.current && clearTimeout(eS.current), eC()
        }, []);
        let eX = () => {
                let e, t = eR.current;
                if (!t) return;
                ew.current ?.destroy(), eS.current && clearTimeout(eS.current), eC(), eb.current ?.y(V), eH.current && clearTimeout(eH.current), t.height(0), t.y(0), er(!1);
                let i = new a.default.Tween({
                    node: t,
                    duration: .6,
                    height: 160,
                    y: -160,
                    easing: a.default.Easings.EaseOut,
                    onFinish: () => {
                        er(!0), eS.current = setTimeout(() => {
                            let e = new a.default.Tween({
                                node: t,
                                duration: .6,
                                height: 0,
                                y: 0,
                                easing: a.default.Easings.EaseIn,
                                onFinish: () => {
                                    er(!1), S ? et(!1) : eM()
                                }
                            });
                            e.play(), ew.current = e
                        }, 900)
                    }
                });
                i.play(), ew.current = i
            },
            eG = (e, t, i, r) => {
                let n = ex.current;
                if (!n) return;
                ey.current ?.destroy();
                let l = new a.default.Tween({
                    node: n,
                    duration: t,
                    easing: i,
                    onFinish: r,
                    ...e
                });
                l.play(), ey.current = l
            },
            eB = (e = !1) => {
                let t = ex.current;
                if (!t) return;
                let i = em.current;
                if (e) {
                    ey.current ?.destroy(), ey.current = null, t.setAttrs({
                        scaleX: 1,
                        scaleY: 1,
                        rotation: 0,
                        y: i.y
                    });
                    return
                }
                eG({
                    scaleX: 1,
                    scaleY: 1,
                    rotation: 0,
                    y: i.y
                }, .2, a.default.Easings.EaseOut)
            },
            eW = () => {
                eG({
                    scaleX: .96,
                    scaleY: .96,
                    rotation: 0,
                    y: em.current.y
                }, .09, a.default.Easings.EaseOut)
            },
            eL = () => {
                eW(), window.setTimeout(() => eB(), 90), l ?.()
            };
        if (e) return (0, t.jsx)(s.Group, {
            x: eD,
            children: (0, t.jsx)(W, {
                name: "Salma Abobaker",
                role: "Cloud Engineer",
                color: "yellow",
                rotation: -6,
                x: 66,
                y: 540 + o,
                windTiltOnMount: y,
                mobileCardScale: m,
                socials: {}
            })
        });
        let eF = T && T.naturalWidth > 0 && T.naturalHeight > 0 ? 56 * T.naturalWidth / T.naturalHeight : 70,
            eN = 2.028 * eF / 2;
        em.current = {
            x: eN,
            y: -56.784
        };
        let e_ = k && k.naturalWidth > 0 && k.naturalHeight > 0 ? 53.760000000000005 * k.naturalWidth / k.naturalHeight : 53.760000000000005;
        return (0, t.jsxs)(s.Group, {
            x: eD,
            children: [!n && (0, t.jsx)(s.Rect, {
                x: -30,
                y: 0,
                width: ek,
                height: R,
                fill: g.colorsPrimary[300]
            }), (0, t.jsx)(Y, {
                x: 130,
                y: 125 + o,
                onContactUsHoverChange: Q,
                onContactUsClick: () => {
                    if (S && !$) {
                        Q(!0), el(!1), et(!1);
                        return
                    }
                    l ?.()
                },
                onPortfolioHoverChange: ea,
                onPortfolioClick: () => {
                    if (S && !en) {
                        el(!0), et(!1), Q(!1);
                        return
                    }
                    eA()
                }
            }), (!n || S) && C && (0, t.jsx)(s.Group, {
                ref: ep,
                x: q,
                y: 352 + o,
                listening: !S || en,
                cursor: f.KONVA_CURSOR.hover,
                onClick: eA,
                onTap: eA,
                onMouseEnter: S ? void 0 : () => {
                    ea(!0), eY(!0), ef(), ec.current = setTimeout(() => eu(!0), 400)
                },
                onMouseLeave: S ? void 0 : () => {
                    ea(!1), eY(!1), eg()
                },
                children: (0, t.jsxs)(s.Group, {
                    ref: ej,
                    x: 145.152 * J / 2,
                    offsetX: 145.152 * J / 2,
                    children: [(0, t.jsx)(s.Image, {
                        image: C,
                        x: 0,
                        y: 0,
                        width: 145.152 * J,
                        height: 145.152,
                        rotation: -6,
                        offsetY: 145.152,
                        listening: !0
                    }), M && H ? (0, t.jsx)(s.Image, {
                        image: H,
                        x: 145.152 * J * (12.618 / 117) + 3,
                        y: 36.3928 / 142 * 145.152 - 1,
                        width: 145.152 * J * (94.135 / 117),
                        height: 93.6498 / 142 * 145.152,
                        rotation: -6,
                        offsetY: 145.152,
                        name: "cover_cartridge",
                        listening: !1
                    }) : (0, t.jsx)(s.Rect, {
                        x: 145.152 * J * (12.618 / 117) + 3,
                        y: 36.3928 / 142 * 145.152 - 1,
                        width: 145.152 * J * (94.135 / 117),
                        height: 93.6498 / 142 * 145.152,
                        rotation: -6,
                        offsetY: 145.152,
                        fill: "red",
                        name: "cover_cartridge",
                        listening: !1
                    })]
                })
            }), (!n || S) && T && (0, t.jsx)(s.Group, {
                name: "letter",
                ref: eh,
                x: 604 - 2.028 * eF + 8 - 20,
                y: 308 + o,
                listening: !S || $,
                cursor: f.KONVA_CURSOR.hover,
                onClick: eL,
                onTap: eL,
                onMouseEnter: S ? void 0 : () => {
                    eG({
                        scaleX: 1.06,
                        scaleY: 1.06,
                        rotation: 2.5,
                        y: em.current.y - 10
                    }, .2, a.default.Easings.EaseOut)
                },
                onMouseLeave: S ? void 0 : () => eB(),
                onMouseDown: S ? void 0 : eW,
                children: (0, t.jsxs)(s.Group, {
                    ref: ex,
                    x: eN,
                    y: -56.784,
                    offsetX: eN,
                    offsetY: -56.784,
                    children: [(0, t.jsx)(s.Image, {
                        image: T,
                        x: 0,
                        y: 0,
                        width: eF,
                        height: 56,
                        scaleX: 2.028,
                        scaleY: 2.028,
                        rotation: -8,
                        offsetY: 56,
                        listening: !1,
                        ...h.HARD_SHADOW
                    }), k && (0, t.jsx)(s.Image, {
                        image: k,
                        x: (eF - e_) / 2,
                        y: 1.1199999999999974,
                        width: e_,
                        height: 53.760000000000005,
                        scaleX: 2.028,
                        scaleY: 2.028,
                        rotation: -8,
                        offsetY: 56,
                        listening: !1,
                        ...h.HARD_SHADOW
                    }), D && (0, t.jsx)(s.Image, {
                        image: D,
                        x: 0,
                        y: 0,
                        width: eF,
                        height: 56,
                        scaleX: 2.028,
                        scaleY: 2.028,
                        rotation: -8,
                        offsetY: 56,
                        listening: !1
                    })]
                })
            }), (0, t.jsx)(A, {
                x: 130,
                y: 200 + o
            }), O && (0, t.jsx)(s.Group, {
                x: 130,
                y: 234 + o,
                clipX: 0,
                clipY: 0,
                clipWidth: 474,
                clipHeight: 178,
                children: (0, t.jsx)(s.Image, {
                    image: O,
                    x: 0,
                    y: 0,
                    width: 474,
                    height: 178
                })
            }), !S && !n && eo && I && (0, t.jsx)(s.Group, {
                x: Math.min(q + 145.152 * J + 12, v - eD - 10 - N.QUICK_LOOK_W * b),
                y: 134.848 + o,
                scaleX: b,
                scaleY: b,
                children: (0, t.jsx)(N.default, {
                    project: I,
                    x: 0,
                    y: 0,
                    coverFill: g.colorsNeutral[1e3],
                    flipped: !1,
                    onOpen: () => {
                        ef(), eu(!1), eA()
                    },
                    onHoverIn: () => {
                        ed.current && clearTimeout(ed.current), ed.current = null, ea(!0), eY(!0)
                    },
                    onHoverOut: () => {
                        eg(), ea(!1), eY(!1)
                    }
                })
            })]
        })
    }
    var Q = e.i(22772),
        ee = e.i(32095);
    let et = (0, r.default)(() => e.A(30536), {
            loadableGenerated: {
                modules: [7284]
            },
            ssr: !1,
            loading: () => null
        }),
        ei = (0, r.default)(() => e.A(78101), {
            loadableGenerated: {
                modules: [86185]
            },
            ssr: !1,
            loading: () => null
        }),
        er = "Jost",
        en = g.colorsPrimary[300];

    function el() {
        let r = (0, n.useRouter)(),
            {
                zipTo: x,
                signalReady: y
            } = (0, l.useRouteTransition)();
        (0, i.useEffect)(() => {
            let e = 0,
                t = requestAnimationFrame(() => {
                    e = requestAnimationFrame(y)
                });
            return () => {
                cancelAnimationFrame(t), cancelAnimationFrame(e)
            }
        }, [y]);
        let m = (0, c.useDesignDimensions)(),
            p = m.w,
            j = m.h,
            {
                left: v
            } = (0, d.getZipperEdges)(p),
            [R, w] = (0, i.useState)(!1),
            [S, E] = (0, i.useState)(!1);
        R && !S && E(!0);
        let [O, D] = (0, i.useState)(!1), k = (0, i.useRef)(null), Y = (0, i.useRef)(null);
        (0, Q.useKonvaCursorSync)(k, m.isMobile), (0, Q.useKonvaCursorSync)(Y, !m.isMobile);
        let A = (0, i.useRef)(!1),
            I = (0, i.useRef)(null),
            M = (0, i.useRef)(null),
            [H, X] = (0, i.useState)(!1),
            G = (0, i.useRef)(null),
            B = (0, u.useImage)("/images/zipper-mobile.png?v=2"),
            W = (0, u.useImage)("/images/zip-divider.png"),
            L = (0, u.useImage)("/images/logo-upper.svg"),
            F = (0, u.useImage)("/images/logo-badge.svg"),
            N = (0, u.useImage)("/images/big-tablet-rect.webp"),
            _ = "since 2020",
            P = g.colorsNeutral[600],
            z = e => 72 + 72 * e * 1,
            K = N ?.naturalWidth && N.naturalWidth > 0 ? 508 * (N.naturalHeight / N.naturalWidth) : 508;
        (0, i.useEffect)(() => {
            if (m.isMobile) return;
            let t = () => {
                e.A(60276)
            };
            if ("function" == typeof window.requestIdleCallback) {
                let e = window.requestIdleCallback(t, {
                    timeout: 4e3
                });
                return () => window.cancelIdleCallback(e)
            }
            let i = window.setTimeout(t, 2e3);
            return () => window.clearTimeout(i)
        }, [m.isMobile]), (0, i.useEffect)(() => {
            "#portfolio" === window.location.hash && r.replace(C.ROUTES.portfolio)
        }, [r]), (0, i.useEffect)(() => {
            if (!m.isMobile) return;
            let e = 0,
                t = null,
                i = () => {
                    let r = I.current,
                        n = r ?.getLayer();
                    if (!r || !n) {
                        e = requestAnimationFrame(i);
                        return
                    }
                    t = (0, o.createAmbientAnimation)(r, e => {
                        r.rotation(6 * Math.sin(2 * Math.PI * e / 4500))
                    })
                };
            return i(), () => {
                cancelAnimationFrame(e), t ?.stop()
            }
        }, [m.isMobile, B, L, F]);
        let V = (0, i.useCallback)(() => {
                m.isMobile || x(C.ROUTES.portfolio, "open")
            }, [m.isMobile, x]),
            U = (0, i.useCallback)(() => {
                m.isMobile || (r.prefetch(C.ROUTES.portfolio), e.A(38447))
            }, [m.isMobile, r]);
        (0, ee.useScrollNavGesture)({
            direction: "down",
            enabled: !m.isMobile && !R,
            onIntent: U,
            onTrigger: V
        });
        let [J, q] = (0, i.useState)(!1);
        (0, i.useEffect)(() => {
            if (m.isMobile) return;
            let e = null,
                t = null,
                i = !1,
                r = () => {
                    i || (q(!0), e = setTimeout(() => q(!1), 900))
                },
                n = () => {
                    t = setTimeout(() => {
                        i || (r(), n())
                    }, 5e3)
                };
            return r(), n(), () => {
                i = !0, t && clearTimeout(t), e && clearTimeout(e)
            }
        }, [m.isMobile]);
        let Z = m.scale,
            el = m.ox,
            es = m.oy,
            ea = m.ox / m.scale,
            eo = m.oy / m.scale,
            eu = m.oy / m.scale,
            ec = p / v,
            ed = (p - 40) / 604,
            ef = 1024 * ec,
            eg = 844 * ed,
            eh = B && B.naturalWidth > 0 ? B.naturalHeight * p / B.naturalWidth : 48,
            ex = W && W.naturalWidth > 0 ? W.naturalHeight * p / W.naturalWidth : 48,
            ey = eh + ef + 64 + ex + eg,
            em = m.stageWidth / p,
            ep = p / 2,
            ej = eh + ef + 64 - 1836 - 24 - 32,
            ev = (p - 40) / 508,
            eR = [{
                x: p - 130 - 6,
                y: 22
            }, {
                x: 22,
                y: 70 + K * ev + 24
            }, {
                x: 170,
                y: 70 + K * ev - 20
            }],
            ew = 32 + (70 - eR[0].y),
            eS = ew - 70 - eh,
            eb = ew + K * ev + 24 + 130 + 60,
            eE = eb + 120,
            eO = eE - (ej + 46),
            eT = 1010 + 32 / (1.3 * ed),
            eD = Math.max(0, Math.ceil((eh + ef + 64 - 1836 + ex - 48 - 32 + eO + ed * (87 + 1.3 * (eT - 125)) + 166 + 48) * em)),
            ek = Math.min(p / 1440, 844 / 1024) * ec,
            eY = m.stageWidth;
        if ((0, i.useEffect)(() => {
                if (!m.isMobile) return;
                let e = k.current;
                if (!e) return;
                let t = e.container();
                t.style.width = m.stageWidth + "px", t.style.height = eD + "px", t.style.touchAction = "pan-y";
                let i = e => {
                        A.current && e.preventDefault()
                    },
                    r = t => {
                        e.setPointersPositions(t);
                        let i = e.getPointerPosition(),
                            r = i ? e.getIntersection(i) : null;
                        for (; r;) {
                            if (r.draggable ?.()) return;
                            r = r.getParent()
                        }
                        t.preventDefault = () => {}
                    },
                    n = e => {
                        e.cancelable && e.preventDefault()
                    };
                return t.addEventListener("touchstart", r, {
                    capture: !0,
                    passive: !0
                }), t.addEventListener("touchend", n, {
                    capture: !0
                }), t.addEventListener("touchmove", i, {
                    passive: !1
                }), () => {
                    t.removeEventListener("touchstart", r, {
                        capture: !0
                    }), t.removeEventListener("touchend", n, {
                        capture: !0
                    }), t.removeEventListener("touchmove", i)
                }
            }, [m.isMobile, m.stageWidth, eD]), (0, i.useEffect)(() => {
                if (!m.isMobile) return;
                let e = M.current;
                if (!e) return;
                let t = () => {
                    X((e.scrollTop + e.clientHeight) / (m.stageWidth / p) >= eE + 120)
                };
                return t(), e.addEventListener("scroll", t, {
                    passive: !0
                }), window.addEventListener("resize", t), () => {
                    e.removeEventListener("scroll", t), window.removeEventListener("resize", t)
                }
            }, [m.isMobile, m.stageWidth, p, eE]), m.isMobile) return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("div", {
                ref: M,
                className: "mobile-scroll-container",
                style: {
                    width: "100%",
                    height: "calc(100dvh - var(--site-header-h))",
                    overflowY: "auto",
                    overflowX: "hidden",
                    WebkitOverflowScrolling: "touch",
                    scrollBehavior: "smooth",
                    background: en
                },
                children: (0, t.jsxs)("div", {
                    className: "relative",
                    style: {
                        width: m.stageWidth,
                        height: eD,
                        margin: "0 auto"
                    },
                    children: [(0, t.jsx)(s.Stage, {
                        ref: k,
                        width: eY,
                        height: eD,
                        style: {
                            cursor: f.KONVA_CURSOR.default
                        },
                        onTouchStart: e => {
                            let t = e.target,
                                i = !1;
                            for (; t;) {
                                if (t.draggable ?.()) {
                                    i = !0;
                                    break
                                }
                                t = t.getParent()
                            }
                            A.current = i, i && e.evt.preventDefault()
                        },
                        onTouchEnd: () => {
                            A.current = !1
                        },
                        onTouchCancel: () => {
                            A.current = !1
                        },
                        children: (0, t.jsx)(s.Layer, {
                            children: (0, t.jsxs)(s.Group, {
                                scaleX: em,
                                scaleY: em,
                                children: [(0, t.jsx)(s.Group, {
                                    x: 0,
                                    y: eh,
                                    scaleX: ec,
                                    scaleY: ec,
                                    clipX: -600,
                                    clipY: -200,
                                    clipWidth: 2040,
                                    clipHeight: 1024,
                                    children: (0, t.jsx)(b, {
                                        padLeft: 0,
                                        padTop: 0,
                                        padBottom: 0,
                                        gridOnly: !0
                                    })
                                }), (0, t.jsx)(s.Group, {
                                    x: 0,
                                    y: eh + 844 * ec,
                                    scaleX: ec,
                                    scaleY: ec,
                                    clipX: -600,
                                    clipY: -200,
                                    clipWidth: 2040,
                                    clipHeight: 1024,
                                    listening: !1,
                                    children: (0, t.jsx)(b, {
                                        padLeft: 0,
                                        padTop: 0,
                                        padBottom: 0,
                                        gridOnly: !0
                                    })
                                }), N && (0, t.jsxs)(s.Group, {
                                    x: 20,
                                    y: eh + eS + 70,
                                    scaleX: ev,
                                    scaleY: ev,
                                    children: [(0, t.jsx)(s.Image, {
                                        image: N,
                                        x: 0,
                                        y: 0,
                                        width: 508,
                                        height: K,
                                        listening: !1,
                                        ...h.HARD_SHADOW
                                    }), (0, t.jsxs)(s.Group, {
                                        listening: !1,
                                        y: 72,
                                        children: [(0, t.jsx)(s.Text, {
                                            x: 32,
                                            y: 36,
                                            text: _,
                                            fontFamily: er,
                                            fontSize: 24,
                                            fontStyle: "600",
                                            fill: P,
                                            align: "left",
                                            letterSpacing: -1
                                        }), (0, t.jsx)(s.Text, {
                                            x: 32,
                                            y: z(0),
                                            text: "BUILDING",
                                            fontFamily: er,
                                            fontSize: 72,
                                            fontStyle: "900",
                                            fill: g.borderDark,
                                            align: "left",
                                            letterSpacing: -2
                                        }), (0, t.jsx)(s.Text, {
                                            x: 32,
                                            y: z(1),
                                            text: "CLOUD FOR",
                                            fontFamily: er,
                                            fontSize: 72,
                                            fontStyle: "900",
                                            fill: g.borderDark,
                                            align: "left",
                                            letterSpacing: -2
                                        }), (0, t.jsx)(s.Text, {
                                            x: 32,
                                            y: z(2),
                                            text: "COMPLEX",
                                            fontFamily: er,
                                            fontSize: 72,
                                            fontStyle: "900",
                                            fill: g.colorsPrimary[300],
                                            align: "left",
                                            letterSpacing: -2
                                        }), (0, t.jsx)(s.Text, {
                                            x: 32,
                                            y: z(3),
                                            text: "SYSTEMS",
                                            fontFamily: er,
                                            fontSize: 72,
                                            fontStyle: "900",
                                            fill: g.borderDark,
                                            align: "left",
                                            letterSpacing: -2
                                        })]
                                    })]
                                }), (0, t.jsx)(s.Rect, {
                                    x: 0,
                                    y: eh + ef,
                                    width: p,
                                    height: Math.max(0, ey - eh - ef),
                                    fill: en
                                }), (0, t.jsx)(s.Group, {
                                    x: 0,
                                    y: eh + eS,
                                    scaleX: ec,
                                    scaleY: ec,
                                    children: (0, t.jsx)(b, {
                                        padLeft: 0,
                                        padTop: 0,
                                        padBottom: 0,
                                        contentOnly: !0,
                                        uniformContentScale: !0,
                                        overrideStickerSize: 130 / ek,
                                        overrideStickerPositions: eR.map(e => ({
                                            origX: e.x / ek,
                                            origY: e.y / ek
                                        }))
                                    })
                                }), B && (0, t.jsxs)(s.Group, {
                                    x: 0,
                                    y: eb,
                                    scaleX: .4,
                                    scaleY: .4,
                                    listening: !1,
                                    children: [B ? Array.from({
                                        length: Math.ceil(p / .4 / (144 * (p / B.naturalWidth)))
                                    }).map((e, i) => (0, t.jsx)(s.Image, {
                                        image: B,
                                        x: 144 * i * (p / B.naturalWidth),
                                        y: 0,
                                        width: 144 * (p / B.naturalWidth),
                                        height: 135 * (p / B.naturalWidth),
                                        crop: {
                                            x: 339,
                                            y: 0,
                                            width: 144,
                                            height: 135
                                        },
                                        listening: !1
                                    }, i)) : null, (0, t.jsxs)(s.Group, {
                                        x: ep / .4,
                                        y: 12,
                                        offsetX: ep / .4,
                                        offsetY: 12,
                                        scaleX: 1.15,
                                        scaleY: 1.15,
                                        listening: !1,
                                        children: [L && (0, t.jsx)(s.Image, {
                                            image: L,
                                            x: ep / .4 - 25,
                                            y: 12,
                                            width: 50,
                                            height: 64,
                                            listening: !1,
                                            ...h.HARD_SHADOW
                                        }), (0, t.jsx)(s.Group, {
                                            ref: I,
                                            x: ep / .4,
                                            y: 70,
                                            offsetX: ep / .4,
                                            offsetY: 70,
                                            listening: !1,
                                            children: F && (0, t.jsx)(s.Image, {
                                                image: F,
                                                x: ep / .4 - 47,
                                                y: 67,
                                                width: 94,
                                                height: 79,
                                                listening: !1,
                                                ...h.HARD_SHADOW
                                            })
                                        })]
                                    })]
                                }), (0, t.jsx)(s.Group, {
                                    x: 20,
                                    y: eh + ef + 64 - 1836 + ex - 48 - 32 + eO,
                                    scaleX: ed,
                                    scaleY: ed,
                                    children: (0, t.jsxs)(s.Group, {
                                        x: -65,
                                        y: -38,
                                        children: [(0, t.jsxs)(s.Group, {
                                            x: 367,
                                            y: 125,
                                            offsetX: 367,
                                            offsetY: 125,
                                            scaleX: 1.3,
                                            scaleY: 1.3,
                                            children: [(0, t.jsx)($, {
                                                overrideGroupX: 0,
                                                hideBackground: !0,
                                                attractCards: H,
                                                onLetterClick: () => w(!0)
                                            }), (0, t.jsx)(T, {
                                                parentScale: 1.3 * ed,
                                                width: p - 48,
                                                x: 367 + (4 / ed - -65 - 367) / 1.3,
                                                y: eT
                                            })]
                                        }), (0, t.jsx)(s.Group, {
                                            x: 367,
                                            y: 125,
                                            offsetX: 367,
                                            offsetY: 125,
                                            scaleX: 1.3,
                                            scaleY: 1.3,
                                            children: (0, t.jsx)(s.Group, {
                                                x: 24.615384615384613 / ed,
                                                y: -2.46153846153846 / ed,
                                                children: (0, t.jsx)($, {
                                                    contentOnly: !0,
                                                    overrideGroupX: 0,
                                                    badgeWindTilt: H,
                                                    badgeMobileScale: 1.3
                                                })
                                            })
                                        })]
                                    })
                                })]
                            })
                        })
                    }), !1, (0, t.jsx)("div", {
                        className: "absolute inset-0 pointer-events-none overflow-hidden",
                        "aria-hidden": !0,
                        children: (0, t.jsx)("div", {
                            className: "cotton-overlay"
                        })
                    })]
                })
            }), S && (0, t.jsx)(et, {
                open: R,
                onClose: () => w(!1),
                onPortfolioClick: () => {
                    w(!1), D(!0)
                }
            }), O && (0, t.jsx)(ei, {
                onClose: () => D(!1)
            })]
        });
        let eA = e => (0, t.jsx)(s.Group, {
            x: el,
            y: es,
            scaleX: Z,
            scaleY: Z,
            children: e
        });
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsxs)("div", {
                className: "relative w-full",
                style: {
                    height: m.stageHeight,
                    width: m.stageWidth
                },
                children: [(0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsxs)(s.Stage, {
                        ref: Y,
                        width: m.stageWidth,
                        height: m.stageHeight,
                        style: {
                            cursor: f.KONVA_CURSOR.default
                        },
                        children: [(0, t.jsx)(s.Layer, {
                            children: eA((0, t.jsx)(t.Fragment, {
                                children: (0, t.jsxs)(s.Group, {
                                    children: [(0, t.jsx)(s.Rect, {
                                        x: 0,
                                        y: 0,
                                        width: p,
                                        height: j,
                                        fill: en
                                    }), (0, t.jsx)(s.Group, {
                                        y: 18,
                                        children: (0, t.jsx)(b, {
                                            padLeft: m.ox / m.scale,
                                            padTop: m.oy / m.scale,
                                            padBottom: m.oy / m.scale,
                                            showGrid: !0,
                                            gridOffsetY: -20
                                        })
                                    }), (0, t.jsx)(s.Group, {
                                        children: (0, t.jsx)($, {
                                            onLetterClick: () => w(!0),
                                            contentOffsetY: -16,
                                            attractCards: !0
                                        })
                                    })]
                                })
                            }))
                        }), (0, t.jsx)(s.Layer, {
                            children: eA((0, t.jsxs)(s.Group, {
                                children: [N && (0, t.jsxs)(s.Group, {
                                    ref: G,
                                    x: 8,
                                    y: 218,
                                    listening: !0,
                                    cursor: f.KONVA_CURSOR.hover,
                                    onMouseEnter: () => {
                                        let e = G.current;
                                        e && e.to({
                                            y: 212,
                                            scaleX: 1.05,
                                            scaleY: 1.05,
                                            duration: .15,
                                            easing: a.default.Easings.EaseOut
                                        })
                                    },
                                    onMouseLeave: () => {
                                        let e = G.current;
                                        e && e.to({
                                            y: 218,
                                            scaleX: 1,
                                            scaleY: 1,
                                            duration: .2,
                                            easing: a.default.Easings.EaseOut
                                        })
                                    },
                                    children: [(0, t.jsx)(s.Image, {
                                        image: N,
                                        x: 0,
                                        y: 0,
                                        width: 508,
                                        height: K,
                                        listening: !1,
                                        ...h.HARD_SHADOW
                                    }), (0, t.jsxs)(s.Group, {
                                        listening: !1,
                                        y: 72,
                                        children: [(0, t.jsx)(s.Text, {
                                            x: 32,
                                            y: 36,
                                            text: _,
                                            fontFamily: er,
                                            fontSize: 24,
                                            fontStyle: "600",
                                            fill: P,
                                            align: "left",
                                            letterSpacing: -1
                                        }), (0, t.jsx)(s.Text, {
                                            x: 32,
                                            y: z(0),
                                            text: "BUILDING",
                                            fontFamily: er,
                                            fontSize: 72,
                                            fontStyle: "900",
                                            fill: g.borderDark,
                                            align: "left",
                                            letterSpacing: -2
                                        }), (0, t.jsx)(s.Text, {
                                            x: 32,
                                            y: z(1),
                                            text: "CLOUD FOR",
                                            fontFamily: er,
                                            fontSize: 72,
                                            fontStyle: "900",
                                            fill: g.borderDark,
                                            align: "left",
                                            letterSpacing: -2
                                        }), (0, t.jsx)(s.Text, {
                                            x: 32,
                                            y: z(2),
                                            text: "COMPLEX",
                                            fontFamily: er,
                                            fontSize: 72,
                                            fontStyle: "900",
                                            fill: g.colorsPrimary[300],
                                            align: "left",
                                            letterSpacing: -2
                                        }), (0, t.jsx)(s.Text, {
                                            x: 32,
                                            y: z(3),
                                            text: "SYSTEMS",
                                            fontFamily: er,
                                            fontSize: 72,
                                            fontStyle: "900",
                                            fill: g.borderDark,
                                            align: "left",
                                            letterSpacing: -2
                                        })]
                                    })]
                                }), (0, t.jsx)(s.Group, {
                                    children: (0, t.jsx)(d.default, {
                                        onOpen: V,
                                        onHoverStart: U,
                                        attractAttention: J,
                                        padTop: eo,
                                        padBottom: eu
                                    })
                                }), (0, t.jsx)(s.Group, {
                                    children: (0, t.jsx)($, {
                                        contentOnly: !0,
                                        contentOffsetY: -16
                                    })
                                })]
                            }))
                        }), (0, t.jsx)(s.Layer, {
                            children: eA((0, t.jsx)(s.Group, {
                                y: 18,
                                children: (0, t.jsx)(b, {
                                    padLeft: ea,
                                    padTop: eo,
                                    padBottom: eu,
                                    contentOnly: !0
                                })
                            }))
                        })]
                    })
                }), !1, (0, t.jsx)("div", {
                    className: "absolute inset-0 pointer-events-none overflow-hidden",
                    "aria-hidden": !0,
                    children: (0, t.jsx)("div", {
                        className: "cotton-overlay"
                    })
                })]
            }), S && (0, t.jsx)(et, {
                open: R,
                onClose: () => w(!1)
            })]
        })
    }
    e.s(["default", () => el], 16762)
}, 45753, e => {
    e.n(e.i(16762))
}]);