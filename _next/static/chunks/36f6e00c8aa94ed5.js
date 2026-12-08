(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 88143, (e, t, r) => {
    "use strict";

    function o({
        widthInt: e,
        heightInt: t,
        blurWidth: r,
        blurHeight: o,
        blurDataURL: a,
        objectFit: s
    }) {
        let i = r ? 40 * r : e,
            n = o ? 40 * o : t,
            l = i && n ? `viewBox='0 0 ${i} ${n}'` : "";
        return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${l}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${l?"none":"contain"===s?"xMidYMid":"cover"===s?"xMidYMid slice":"none"}' style='filter: url(%23b);' href='${a}'/%3E%3C/svg%3E`
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "getImageBlurSvg", {
        enumerable: !0,
        get: function() {
            return o
        }
    })
}, 87690, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var o = {
        VALID_LOADERS: function() {
            return s
        },
        imageConfigDefault: function() {
            return i
        }
    };
    for (var a in o) Object.defineProperty(r, a, {
        enumerable: !0,
        get: o[a]
    });
    let s = ["default", "imgix", "cloudinary", "akamai", "custom"],
        i = {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            path: "/_next/image",
            loader: "default",
            loaderFile: "",
            domains: [],
            disableStaticImages: !1,
            minimumCacheTTL: 14400,
            formats: ["image/webp"],
            maximumRedirects: 3,
            maximumResponseBody: 5e7,
            dangerouslyAllowLocalIP: !1,
            dangerouslyAllowSVG: !1,
            contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
            contentDispositionType: "attachment",
            localPatterns: void 0,
            remotePatterns: [],
            qualities: [75],
            unoptimized: !1
        }
}, 8927, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "getImgProps", {
        enumerable: !0,
        get: function() {
            return d
        }
    }), e.r(33525);
    let o = e.r(43369),
        a = e.r(88143),
        s = e.r(87690),
        i = ["-moz-initial", "fill", "none", "scale-down", void 0];

    function n(e) {
        return void 0 !== e.default
    }

    function l(e) {
        return void 0 === e ? e : "number" == typeof e ? Number.isFinite(e) ? e : NaN : "string" == typeof e && /^[0-9]+$/.test(e) ? parseInt(e, 10) : NaN
    }

    function d({
        src: e,
        sizes: t,
        unoptimized: r = !1,
        priority: d = !1,
        preload: c = !1,
        loading: u,
        className: p,
        quality: f,
        width: m,
        height: h,
        fill: g = !1,
        style: x,
        overrideSrc: b,
        onLoad: y,
        onLoadingComplete: v,
        placeholder: w = "empty",
        blurDataURL: j,
        fetchPriority: k,
        decoding: S = "async",
        layout: C,
        objectFit: E,
        objectPosition: _,
        lazyBoundary: N,
        lazyRoot: $,
        ...z
    }, O) {
        var P;
        let R, M, T, {
                imgConf: B,
                showAltText: A,
                blurComplete: I,
                defaultLoader: L
            } = O,
            D = B || s.imageConfigDefault;
        if ("allSizes" in D) R = D;
        else {
            let e = [...D.deviceSizes, ...D.imageSizes].sort((e, t) => e - t),
                t = D.deviceSizes.sort((e, t) => e - t),
                r = D.qualities ?.sort((e, t) => e - t);
            R = { ...D,
                allSizes: e,
                deviceSizes: t,
                qualities: r
            }
        }
        if (void 0 === L) throw Object.defineProperty(Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"), "__NEXT_ERROR_CODE", {
            value: "E163",
            enumerable: !1,
            configurable: !0
        });
        let F = z.loader || L;
        delete z.loader, delete z.srcSet;
        let U = "__next_img_default" in F;
        if (U) {
            if ("custom" === R.loader) throw Object.defineProperty(Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`), "__NEXT_ERROR_CODE", {
                value: "E252",
                enumerable: !1,
                configurable: !0
            })
        } else {
            let e = F;
            F = t => {
                let {
                    config: r,
                    ...o
                } = t;
                return e(o)
            }
        }
        if (C) {
            "fill" === C && (g = !0);
            let e = {
                intrinsic: {
                    maxWidth: "100%",
                    height: "auto"
                },
                responsive: {
                    width: "100%",
                    height: "auto"
                }
            }[C];
            e && (x = { ...x,
                ...e
            });
            let r = {
                responsive: "100vw",
                fill: "100vw"
            }[C];
            r && !t && (t = r)
        }
        let W = "",
            H = l(m),
            q = l(h);
        if ((P = e) && "object" == typeof P && (n(P) || void 0 !== P.src)) {
            let t = n(e) ? e.default : e;
            if (!t.src) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
                value: "E460",
                enumerable: !1,
                configurable: !0
            });
            if (!t.height || !t.width) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
                value: "E48",
                enumerable: !1,
                configurable: !0
            });
            if (M = t.blurWidth, T = t.blurHeight, j = j || t.blurDataURL, W = t.src, !g)
                if (H || q) {
                    if (H && !q) {
                        let e = H / t.width;
                        q = Math.round(t.height * e)
                    } else if (!H && q) {
                        let e = q / t.height;
                        H = Math.round(t.width * e)
                    }
                } else H = t.width, q = t.height
        }
        let G = !d && !c && ("lazy" === u || void 0 === u);
        (!(e = "string" == typeof e ? e : W) || e.startsWith("data:") || e.startsWith("blob:")) && (r = !0, G = !1), R.unoptimized && (r = !0), U && !R.dangerouslyAllowSVG && e.split("?", 1)[0].endsWith(".svg") && (r = !0);
        let Y = l(f),
            V = Object.assign(g ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: E,
                objectPosition: _
            } : {}, A ? {} : {
                color: "transparent"
            }, x),
            X = I || "empty" === w ? null : "blur" === w ? `url("data:image/svg+xml;charset=utf-8,${(0,a.getImageBlurSvg)({widthInt:H,heightInt:q,blurWidth:M,blurHeight:T,blurDataURL:j||"",objectFit:V.objectFit})}")` : `url("${w}")`,
            J = i.includes(V.objectFit) ? "fill" === V.objectFit ? "100% 100%" : "cover" : V.objectFit,
            K = X ? {
                backgroundSize: J,
                backgroundPosition: V.objectPosition || "50% 50%",
                backgroundRepeat: "no-repeat",
                backgroundImage: X
            } : {},
            Q = function({
                config: e,
                src: t,
                unoptimized: r,
                width: a,
                quality: s,
                sizes: i,
                loader: n
            }) {
                if (r) {
                    let e = (0, o.getDeploymentId)();
                    if (t.startsWith("/") && !t.startsWith("//") && e) {
                        let r = t.includes("?") ? "&" : "?";
                        t = `${t}${r}dpl=${e}`
                    }
                    return {
                        src: t,
                        srcSet: void 0,
                        sizes: void 0
                    }
                }
                let {
                    widths: l,
                    kind: d
                } = function({
                    deviceSizes: e,
                    allSizes: t
                }, r, o) {
                    if (o) {
                        let r = /(^|\s)(1?\d?\d)vw/g,
                            a = [];
                        for (let e; e = r.exec(o);) a.push(parseInt(e[2]));
                        if (a.length) {
                            let r = .01 * Math.min(...a);
                            return {
                                widths: t.filter(t => t >= e[0] * r),
                                kind: "w"
                            }
                        }
                        return {
                            widths: t,
                            kind: "w"
                        }
                    }
                    return "number" != typeof r ? {
                        widths: e,
                        kind: "w"
                    } : {
                        widths: [...new Set([r, 2 * r].map(e => t.find(t => t >= e) || t[t.length - 1]))],
                        kind: "x"
                    }
                }(e, a, i), c = l.length - 1;
                return {
                    sizes: i || "w" !== d ? i : "100vw",
                    srcSet: l.map((r, o) => `${n({config:e,src:t,quality:s,width:r})} ${"w"===d?r:o+1}${d}`).join(", "),
                    src: n({
                        config: e,
                        src: t,
                        quality: s,
                        width: l[c]
                    })
                }
            }({
                config: R,
                src: e,
                unoptimized: r,
                width: H,
                quality: Y,
                sizes: t,
                loader: F
            }),
            Z = G ? "lazy" : u;
        return {
            props: { ...z,
                loading: Z,
                fetchPriority: k,
                width: H,
                height: q,
                decoding: S,
                className: p,
                style: { ...V,
                    ...K
                },
                sizes: Q.sizes,
                srcSet: Q.srcSet,
                src: b || Q.src
            },
            meta: {
                unoptimized: r,
                preload: c || d,
                placeholder: w,
                fill: g
            }
        }
    }
}, 98879, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let o = e.r(71645),
        a = "u" < typeof window,
        s = a ? () => {} : o.useLayoutEffect,
        i = a ? () => {} : o.useEffect;

    function n(e) {
        let {
            headManager: t,
            reduceComponentsToState: r
        } = e;

        function n() {
            if (t && t.mountedInstances) {
                let e = o.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
                t.updateHead(r(e))
            }
        }
        return a && (t ?.mountedInstances ?.add(e.children), n()), s(() => (t ?.mountedInstances ?.add(e.children), () => {
            t ?.mountedInstances ?.delete(e.children)
        })), s(() => (t && (t._pendingUpdate = n), () => {
            t && (t._pendingUpdate = n)
        })), i(() => (t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null), () => {
            t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null)
        })), null
    }
}, 25633, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var o = {
        default: function() {
            return h
        },
        defaultHead: function() {
            return u
        }
    };
    for (var a in o) Object.defineProperty(r, a, {
        enumerable: !0,
        get: o[a]
    });
    let s = e.r(55682),
        i = e.r(90809),
        n = e.r(43476),
        l = i._(e.r(71645)),
        d = s._(e.r(98879)),
        c = e.r(42732);

    function u() {
        return [(0, n.jsx)("meta", {
            charSet: "utf-8"
        }, "charset"), (0, n.jsx)("meta", {
            name: "viewport",
            content: "width=device-width"
        }, "viewport")]
    }

    function p(e, t) {
        return "string" == typeof t || "number" == typeof t ? e : t.type === l.default.Fragment ? e.concat(l.default.Children.toArray(t.props.children).reduce((e, t) => "string" == typeof t || "number" == typeof t ? e : e.concat(t), [])) : e.concat(t)
    }
    e.r(33525);
    let f = ["name", "httpEquiv", "charSet", "itemProp"];

    function m(e) {
        let t, r, o, a;
        return e.reduce(p, []).reverse().concat(u().reverse()).filter((t = new Set, r = new Set, o = new Set, a = {}, e => {
            let s = !0,
                i = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
                i = !0;
                let r = e.key.slice(e.key.indexOf("$") + 1);
                t.has(r) ? s = !1 : t.add(r)
            }
            switch (e.type) {
                case "title":
                case "base":
                    r.has(e.type) ? s = !1 : r.add(e.type);
                    break;
                case "meta":
                    for (let t = 0, r = f.length; t < r; t++) {
                        let r = f[t];
                        if (e.props.hasOwnProperty(r))
                            if ("charSet" === r) o.has(r) ? s = !1 : o.add(r);
                            else {
                                let t = e.props[r],
                                    o = a[r] || new Set;
                                ("name" !== r || !i) && o.has(t) ? s = !1 : (o.add(t), a[r] = o)
                            }
                    }
            }
            return s
        })).reverse().map((e, t) => {
            let r = e.key || t;
            return l.default.cloneElement(e, {
                key: r
            })
        })
    }
    let h = function({
        children: e
    }) {
        let t = (0, l.useContext)(c.HeadManagerContext);
        return (0, n.jsx)(d.default, {
            reduceComponentsToState: m,
            headManager: t,
            children: e
        })
    };
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 18556, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "ImageConfigContext", {
        enumerable: !0,
        get: function() {
            return s
        }
    });
    let o = e.r(55682)._(e.r(71645)),
        a = e.r(87690),
        s = o.default.createContext(a.imageConfigDefault)
}, 65856, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "RouterContext", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let o = e.r(55682)._(e.r(71645)).default.createContext(null)
}, 70965, (e, t, r) => {
    "use strict";

    function o(e, t) {
        let r = e || 75;
        return t ?.qualities ?.length ? t.qualities.reduce((e, t) => Math.abs(t - r) < Math.abs(e - r) ? t : e, 0) : r
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "findClosestQuality", {
        enumerable: !0,
        get: function() {
            return o
        }
    })
}, 1948, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return i
        }
    });
    let o = e.r(70965),
        a = e.r(43369);

    function s({
        config: e,
        src: t,
        width: r,
        quality: s
    }) {
        if (t.startsWith("/") && t.includes("?") && e.localPatterns ?.length === 1 && "**" === e.localPatterns[0].pathname && "" === e.localPatterns[0].search) throw Object.defineProperty(Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`), "__NEXT_ERROR_CODE", {
            value: "E871",
            enumerable: !1,
            configurable: !0
        });
        let i = (0, o.findClosestQuality)(s, e),
            n = (0, a.getDeploymentId)();
        return `${e.path}?url=${encodeURIComponent(t)}&w=${r}&q=${i}${t.startsWith("/")&&n?`&dpl=${n}`:""}`
    }
    s.__next_img_default = !0;
    let i = s
}, 85437, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "Image", {
        enumerable: !0,
        get: function() {
            return v
        }
    });
    let o = e.r(55682),
        a = e.r(90809),
        s = e.r(43476),
        i = a._(e.r(71645)),
        n = o._(e.r(74080)),
        l = o._(e.r(25633)),
        d = e.r(8927),
        c = e.r(87690),
        u = e.r(18556);
    e.r(33525);
    let p = e.r(65856),
        f = o._(e.r(1948)),
        m = e.r(18581),
        h = {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            qualities: [75],
            path: "/_next/image/",
            loader: "default",
            dangerouslyAllowSVG: !1,
            unoptimized: !0
        };

    function g(e, t, r, o, a, s, i) {
        let n = e ?.src;
        e && e["data-loaded-src"] !== n && (e["data-loaded-src"] = n, ("decode" in e ? e.decode() : Promise.resolve()).catch(() => {}).then(() => {
            if (e.parentElement && e.isConnected) {
                if ("empty" !== t && a(!0), r ?.current) {
                    let t = new Event("load");
                    Object.defineProperty(t, "target", {
                        writable: !1,
                        value: e
                    });
                    let o = !1,
                        a = !1;
                    r.current({ ...t,
                        nativeEvent: t,
                        currentTarget: e,
                        target: e,
                        isDefaultPrevented: () => o,
                        isPropagationStopped: () => a,
                        persist: () => {},
                        preventDefault: () => {
                            o = !0, t.preventDefault()
                        },
                        stopPropagation: () => {
                            a = !0, t.stopPropagation()
                        }
                    })
                }
                o ?.current && o.current(e)
            }
        }))
    }

    function x(e) {
        return i.use ? {
            fetchPriority: e
        } : {
            fetchpriority: e
        }
    }
    "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let b = (0, i.forwardRef)(({
        src: e,
        srcSet: t,
        sizes: r,
        height: o,
        width: a,
        decoding: n,
        className: l,
        style: d,
        fetchPriority: c,
        placeholder: u,
        loading: p,
        unoptimized: f,
        fill: h,
        onLoadRef: b,
        onLoadingCompleteRef: y,
        setBlurComplete: v,
        setShowAltText: w,
        sizesInput: j,
        onLoad: k,
        onError: S,
        ...C
    }, E) => {
        let _ = (0, i.useCallback)(e => {
                e && (S && (e.src = e.src), e.complete && g(e, u, b, y, v, f, j))
            }, [e, u, b, y, v, S, f, j]),
            N = (0, m.useMergedRef)(E, _);
        return (0, s.jsx)("img", { ...C,
            ...x(c),
            loading: p,
            width: a,
            height: o,
            decoding: n,
            "data-nimg": h ? "fill" : "1",
            className: l,
            style: d,
            sizes: r,
            srcSet: t,
            src: e,
            ref: N,
            onLoad: e => {
                g(e.currentTarget, u, b, y, v, f, j)
            },
            onError: e => {
                w(!0), "empty" !== u && v(!0), S && S(e)
            }
        })
    });

    function y({
        isAppRouter: e,
        imgAttributes: t
    }) {
        let r = {
            as: "image",
            imageSrcSet: t.srcSet,
            imageSizes: t.sizes,
            crossOrigin: t.crossOrigin,
            referrerPolicy: t.referrerPolicy,
            ...x(t.fetchPriority)
        };
        return e && n.default.preload ? (n.default.preload(t.src, r), null) : (0, s.jsx)(l.default, {
            children: (0, s.jsx)("link", {
                rel: "preload",
                href: t.srcSet ? void 0 : t.src,
                ...r
            }, "__nimg-" + t.src + t.srcSet + t.sizes)
        })
    }
    let v = (0, i.forwardRef)((e, t) => {
        let r = (0, i.useContext)(p.RouterContext),
            o = (0, i.useContext)(u.ImageConfigContext),
            a = (0, i.useMemo)(() => {
                let e = h || o || c.imageConfigDefault,
                    t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
                    r = e.deviceSizes.sort((e, t) => e - t),
                    a = e.qualities ?.sort((e, t) => e - t);
                return { ...e,
                    allSizes: t,
                    deviceSizes: r,
                    qualities: a,
                    localPatterns: "u" < typeof window ? o ?.localPatterns : e.localPatterns
                }
            }, [o]),
            {
                onLoad: n,
                onLoadingComplete: l
            } = e,
            m = (0, i.useRef)(n);
        (0, i.useEffect)(() => {
            m.current = n
        }, [n]);
        let g = (0, i.useRef)(l);
        (0, i.useEffect)(() => {
            g.current = l
        }, [l]);
        let [x, v] = (0, i.useState)(!1), [w, j] = (0, i.useState)(!1), {
            props: k,
            meta: S
        } = (0, d.getImgProps)(e, {
            defaultLoader: f.default,
            imgConf: a,
            blurComplete: x,
            showAltText: w
        });
        return (0, s.jsxs)(s.Fragment, {
            children: [(0, s.jsx)(b, { ...k,
                unoptimized: S.unoptimized,
                placeholder: S.placeholder,
                fill: S.fill,
                onLoadRef: m,
                onLoadingCompleteRef: g,
                setBlurComplete: v,
                setShowAltText: j,
                sizesInput: e.sizes,
                ref: t
            }), S.preload ? (0, s.jsx)(y, {
                isAppRouter: !r,
                imgAttributes: k
            }) : null]
        })
    });
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 94909, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var o = {
        default: function() {
            return c
        },
        getImageProps: function() {
            return d
        }
    };
    for (var a in o) Object.defineProperty(r, a, {
        enumerable: !0,
        get: o[a]
    });
    let s = e.r(55682),
        i = e.r(8927),
        n = e.r(85437),
        l = s._(e.r(1948));

    function d(e) {
        let {
            props: t
        } = (0, i.getImgProps)(e, {
            defaultLoader: l.default,
            imgConf: {
                deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
                imageSizes: [32, 48, 64, 96, 128, 256, 384],
                qualities: [75],
                path: "/_next/image/",
                loader: "default",
                dangerouslyAllowSVG: !1,
                unoptimized: !0
            }
        });
        for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e];
        return {
            props: t
        }
    }
    let c = n.Image
}, 57688, (e, t, r) => {
    t.exports = e.r(94909)
}, 35564, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        o = e.i(74080),
        a = e.i(57688),
        s = e.i(22016),
        i = e.i(8599),
        n = e.i(84362);

    function l(e) {
        return e.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n")
    }
    var d = e.i(78731),
        c = e.i(23307),
        u = e.i(50660),
        p = e.i(45410),
        f = e.i(62770);
    let m = "https://mobbin.com/?referrer_workspace_id=4c91d9de-6459-4f55-8ece-ab9772ab3221",
        h = i.colorsSecondary[100],
        g = i.colorsSecondary[200],
        x = i.colorsSecondary[300],
        b = i.colorsGreen[200],
        y = "#188A4E",
        v = function({
            name: e,
            org: t,
            title: r,
            email: o,
            url: a
        }) {
            let [s, ...i] = e.trim().split(/\s+/), n = i.join(" "), d = ["BEGIN:VCARD", "VERSION:3.0", `N:${l(n)};${l(s)};;;`, `FN:${l(e)}`];
            return t && d.push(`ORG:${l(t)}`), r && d.push(`TITLE:${l(r)}`), o && d.push(`EMAIL;TYPE=INTERNET:${l(o)}`), a && d.push(`URL:${l(a)}`), d.push("END:VCARD"), d.join("\r\n")
        }({
            name: "Salma Abobaker",
            org: "uimaven.art",
            title: "Cloud Engineer"
        });

    function w() {
        let e, t, r;
        e = new Blob([v], {
            type: "text/vcard;charset=utf-8"
        }), t = URL.createObjectURL(e), (r = document.createElement("a")).href = t, r.download = "Salma-Abobaker.vcf", document.body.appendChild(r), r.click(), document.body.removeChild(r), URL.revokeObjectURL(t)
    }

    function j({
        label: e
    }) {
        return (0, t.jsxs)("span", {
            role: "tooltip",
            className: "pointer-events-none absolute bottom-full left-1/2 z-50 mb-[10px] -translate-x-1/2 whitespace-nowrap rounded-[4px] border border-black bg-[rgba(15,23,42,0.96)] px-[6px] py-[6px] text-[11px] leading-none text-neutral-100 opacity-0 transition-opacity duration-150 group-hover:opacity-100",
            children: [e, (0, t.jsx)("span", {
                className: "absolute left-1/2 top-full -translate-x-1/2 border border-transparent border-t-[rgba(15,23,42,0.96)]"
            })]
        })
    }
    let k = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"],
        S = [{
            id: "white",
            label: "White",
            swatch: i.colorsNeutral[100],
            bg: i.colorsNeutral[100],
            text: "#1A1A1A",
            muted: "#6B6B6B"
        }, {
            id: "blue",
            label: "Blue",
            swatch: h,
            bg: h,
            text: "#1A1A1A",
            muted: "#5A5A5A"
        }, {
            id: "sepia",
            label: "Sepia",
            swatch: "#F1E4C9",
            bg: "#F1E4C9",
            text: "#43331F",
            muted: "#7A6748"
        }, {
            id: "gray",
            label: "Gray",
            swatch: "#CBCBCB",
            bg: "#CBCBCB",
            text: "#1F1F1F",
            muted: "#4A4A4A"
        }, {
            id: "black",
            label: "Black",
            swatch: "#1B1B1B",
            bg: "#1B1B1B",
            text: "#EDEDED",
            muted: "#B0B0B0"
        }],
        C = [{
            dx: 0,
            dy: -36,
            size: 12,
            delay: 0
        }, {
            dx: 27,
            dy: -24,
            size: 9,
            delay: 40
        }, {
            dx: 32,
            dy: 10,
            size: 10,
            delay: 90
        }, {
            dx: 18,
            dy: 34,
            size: 8,
            delay: 60
        }, {
            dx: -24,
            dy: 28,
            size: 9,
            delay: 110
        }, {
            dx: -32,
            dy: -14,
            size: 11,
            delay: 20
        }];

    function E({
        open: e,
        onClose: l,
        onPortfolioClick: h
    }) {
        let v, E = (0, p.useLoadingLinkClick)(),
            {
                isMobile: _
            } = (0, d.useDesignDimensions)(),
            [N, $] = (0, r.useState)(e),
            [z, O] = (0, r.useState)(!1),
            P = (v = new Date, {
                dayMonth: `${v.getDate()} ${k[v.getMonth()]}`,
                year: `${v.getFullYear()}`
            }),
            [R, M] = (0, r.useState)(18),
            [T, B] = (0, r.useState)("white"),
            [A, I] = (0, r.useState)(null),
            [L, D] = (0, r.useState)(!1),
            [F, U] = (0, r.useState)(!1),
            [W, H] = (0, r.useState)(!1),
            [q, G] = (0, r.useState)(!1),
            [Y, V] = (0, r.useState)(!1),
            X = (0, r.useRef)(null),
            J = (0, r.useRef)(null),
            K = (0, r.useRef)(null),
            Q = (0, r.useRef)(null),
            [Z, ee] = (0, r.useState)(!1),
            et = S.find(e => e.id === T) ?? S[0],
            er = "black" === T ? i.colorsSecondary[100] : i.colorsSecondary[500];
        (0, r.useEffect)(() => {
            if (e) {
                $(!0);
                let e = requestAnimationFrame(() => {
                    Q.current = requestAnimationFrame(() => O(!0))
                });
                return Q.current = e, () => {
                    null !== Q.current && cancelAnimationFrame(Q.current), Q.current = null
                }
            }
            O(!1);
            let t = setTimeout(() => $(!1), 180);
            return () => clearTimeout(t)
        }, [e]), (0, r.useEffect)(() => {
            if (!e) return;
            let t = e => {
                "Escape" === e.key && l()
            };
            return document.addEventListener("keydown", t), document.body.style.overflow = "hidden", () => {
                document.removeEventListener("keydown", t), document.body.style.overflow = ""
            }
        }, [e, l]), (0, r.useEffect)(() => {
            if (!F) return;
            let e = e => {
                X.current && !X.current.contains(e.target) && U(!1)
            };
            return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e)
        }, [F]);
        let eo = (0, r.useRef)(L),
            ea = (0, r.useRef)(F);
        (0, r.useEffect)(() => {
            eo.current = L
        }, [L]), (0, r.useEffect)(() => {
            ea.current = F
        }, [F]), (0, r.useEffect)(() => {
            let e = null,
                t = null,
                r = !1,
                o = () => {
                    !r && (eo.current || ea.current || (G(!0), e = setTimeout(() => G(!1), 900)))
                },
                a = () => {
                    t = setTimeout(() => {
                        r || (o(), a())
                    }, 5e3)
                };
            return o(), a(), () => {
                r = !0, t && clearTimeout(t), e && clearTimeout(e)
            }
        }, []), (0, r.useEffect)(() => () => {
            J.current && clearTimeout(J.current)
        }, []), (0, r.useLayoutEffect)(() => {
            if (!e) return;
            let t = K.current;
            if (!t) return;
            let r = t.style.transition,
                o = t.style.height;
            t.style.transition = "none", t.style.height = "auto";
            let a = t.offsetHeight;
            ee(!_ && a > 552), t.style.transition = r, t.style.height = o
        }, [e, R, 600, _]);
        let [es, ei] = (0, r.useState)(null), en = (0, r.useRef)(null), el = () => {
            let e = K.current;
            if (!e) return void ei(null);
            let {
                clientHeight: t,
                scrollHeight: r,
                scrollTop: o
            } = e;
            if (r <= t) return void ei(null);
            let a = t - 12,
                s = Math.max(32, t / r * a),
                i = a - s,
                n = r - t;
            ei({
                thumbHeight: s,
                thumbTop: n > 0 ? o / n * i : 0
            })
        };
        if ((0, r.useLayoutEffect)(() => {
                el()
            }, [Z, R, T, e]), (0, r.useEffect)(() => {
                let e = e => {
                        let t = K.current,
                            r = en.current;
                        if (!t || !r) return;
                        let {
                            clientHeight: o,
                            scrollHeight: a
                        } = t, s = a - o, i = o - 12, n = i - Math.max(32, o / a * i);
                        if (n <= 0) return;
                        let l = e.clientY - r.startClientY;
                        t.scrollTop = Math.min(s, Math.max(0, r.startScrollTop + l / n * s)), el()
                    },
                    t = () => {
                        en.current = null
                    };
                return window.addEventListener("pointermove", e), window.addEventListener("pointerup", t), () => {
                    window.removeEventListener("pointermove", e), window.removeEventListener("pointerup", t)
                }
            }, []), !N) return null;
        let ed = (0, t.jsxs)("div", {
            className: `fixed inset-0 z-[100] flex overflow-y-auto p-4 ${_?"pb-28":"items-center justify-center"}`,
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Letter",
            style: {
                pointerEvents: z ? "auto" : "none"
            },
            children: [(0, t.jsx)("div", {
                className: "fixed inset-0",
                style: {
                    backgroundColor: (0, i.withOpacity)(i.pureBlack, .8),
                    opacity: +!!z,
                    transition: `opacity ${z?320:180}ms ease-out`
                },
                onClick: l
            }), (0, t.jsxs)("div", {
                className: `relative z-10 flex gap-5 ${_?"m-auto w-full max-w-[420px] flex-col items-stretch":"flex-wrap items-stretch justify-center"}`,
                style: {
                    opacity: +!!z,
                    transform: z ? _ ? "none" : "scale(1) translateY(0) rotate(0deg)" : "scale(0.9) translateY(18px) rotate(-2deg)",
                    transformOrigin: "center center",
                    transition: z ? "opacity 320ms ease-out, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)" : "opacity 180ms ease-in, transform 180ms ease-in",
                    willChange: _ ? "opacity" : "transform, opacity"
                },
                children: [(0, t.jsxs)("div", {
                    className: `flex flex-col ${_?"items-stretch":"items-center"}`,
                    children: [(0, t.jsxs)("div", {
                        className: `relative order-2 flex overflow-hidden rounded-lg ${_?"flex-col":""}`,
                        style: {
                            marginTop: 0,
                            border: `2px solid ${i.pureBlack}`,
                            boxShadow: `4px 4px 0px 0px ${i.pureBlack}`
                        },
                        children: [(0, t.jsx)("button", {
                            type: "button",
                            onClick: w,
                            className: `font-bold uppercase text-white transition-all duration-200 hover:translate-y-1 ${_?"px-3 py-3":"px-6 py-4"}`,
                            style: {
                                backgroundColor: b,
                                ..._ ? {
                                    borderBottom: `2px solid ${i.pureBlack}`
                                } : {
                                    borderRight: `2px solid ${i.pureBlack}`
                                },
                                fontSize: _ ? 15 : 18
                            },
                            onMouseEnter: e => {
                                e.currentTarget.style.backgroundColor = y
                            },
                            onMouseLeave: e => {
                                e.currentTarget.style.backgroundColor = b
                            },
                            children: "Save contacts for later!"
                        }), (0, t.jsx)("button", {
                            type: "button",
                            onClick: l,
                            className: `font-bold uppercase text-white transition-all duration-200 hover:translate-y-1 ${_?"px-3 py-3":"px-8 py-4"}`,
                            style: {
                                backgroundColor: g,
                                fontSize: _ ? 15 : 18
                            },
                            onMouseEnter: e => {
                                e.currentTarget.style.backgroundColor = x
                            },
                            onMouseLeave: e => {
                                e.currentTarget.style.backgroundColor = g
                            },
                            children: "Close"
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "relative order-1",
                        style: {
                            transform: "rotate(0.5deg)"
                        },
                        children: [(0, t.jsx)("div", {
                            ref: K,
                            className: `relative z-[2] rounded-lg p-5 transition-[background-color] duration-200 ${Z?"letter-scrollbar overflow-y-auto overflow-x-hidden":"overflow-hidden"}`,
                            style: {
                                width: _ ? "100%" : "min(50vw, calc(100vw - 32px))",
                                ..._ ? {
                                    height: "auto"
                                } : {
                                    height: 600
                                },
                                fontFamily: "var(--font-jost), 'Jost', sans-serif",
                                backgroundColor: et.bg,
                                border: `2px solid ${i.pureBlack}`,
                                boxShadow: `6px 6px 0px 0px ${i.pureBlack}`,
                                paddingRight: Z ? 52 : void 0
                            },
                            onScroll: Z ? el : void 0,
                            children: (0, t.jsxs)("div", {
                                className: "flex min-h-full flex-col",
                                children: [(0, t.jsx)("div", {
                                    className: "flex justify-end text-right uppercase leading-relaxed",
                                    style: {
                                        transform: "rotate(1deg)",
                                        color: et.muted,
                                        fontSize: 14
                                    },
                                    children: (0, t.jsxs)("div", {
                                        children: [(0, t.jsx)("div", {
                                            children: "Worldwide"
                                        }), (0, t.jsx)("div", {
                                            children: "Saskatoon, SK, Canada"
                                        })]
                                    })
                                }), (0, t.jsxs)("div", {
                                    className: "mt-8",
                                    children: [(0, t.jsx)("p", {
                                        className: "font-medium",
                                        style: {
                                            color: et.text,
                                            fontSize: R + 2
                                        },
                                        children: "Dear Friend,"
                                    }), (0, t.jsxs)("div", {
                                        className: "mt-4 space-y-3 leading-relaxed",
                                        style: {
                                            color: et.text,
                                            fontSize: R
                                        },
                                        children: [(0, t.jsx)("p", {
                                            children: "I'm glad you found my page! Feel free to explore the rest of the website."
                                        }), (0, t.jsx)("p", {
                                            children: "I'm a Cloud Engineer with 4 years of experience in cloud infrastructure and DevOps automation, plus 2 additional years in systems engineering."
                                        }), (0, t.jsxs)("p", {
                                            children: ["You can browse the", " ", (0, t.jsx)(s.default, {
                                                href: f.ROUTES.portfolio,
                                                onClick: e => {
                                                    h ? (e.preventDefault(), h()) : E(e, f.ROUTES.portfolio)
                                                },
                                                className: "underline font-medium hover:opacity-80 cursor-pointer",
                                                style: {
                                                    color: er
                                                },
                                                children: "Portfolio"
                                            }), " ", "page for upcoming cloud engineering architecture notes and projects."]
                                        }), (0, t.jsx)("p", {
                                            children: "Thanks for stopping by! Feel free to explore the workspace and check back as new cloud infrastructure projects are published."
                                        })]
                                    })]
                                }), (0, t.jsx)("div", {
                                    style: {
                                        flex: 1,
                                        minHeight: 24
                                    }
                                }), (0, t.jsxs)("div", {
                                    className: "grid items-stretch justify-between gap-4",
                                    style: {
                                        gridTemplateColumns: "auto 1fr"
                                    },
                                    children: [(0, t.jsxs)("div", {
                                        className: "relative aspect-square",
                                        children: [(0, t.jsx)(a.default, {
                                            src: "/images/maple-leaf.svg",
                                            alt: "",
                                            fill: !0,
                                            style: {
                                                transform: "rotate(-8deg) scale(1.3)",
                                                objectFit: "contain"
                                            }
                                        }), (0, t.jsxs)("div", {
                                            className: "absolute inset-0 flex flex-col items-center justify-center text-center font-semibold uppercase",
                                            style: {
                                                transform: "rotate(-8deg) translateY(12px)",
                                                color: "#FE0000",
                                                lineHeight: 1.2
                                            },
                                            "aria-hidden": !0,
                                            children: [(0, t.jsx)("span", {
                                                style: {
                                                    fontSize: 10
                                                },
                                                children: P.dayMonth
                                            }), (0, t.jsx)("span", {
                                                style: {
                                                    fontSize: 10
                                                },
                                                children: P.year
                                            })]
                                        })]
                                    }), (0, t.jsxs)("div", {
                                        children: [(0, t.jsxs)("div", {
                                            className: "text-right",
                                            style: {
                                                color: et.text
                                            },
                                            children: [(0, t.jsx)("p", {
                                                style: {
                                                    fontSize: R
                                                },
                                                children: "Yours faithfully,"
                                            }), (0, t.jsx)("p", {
                                                className: "font-semibold",
                                                style: {
                                                    fontSize: R
                                                },
                                                children: "Salma Abobaker"
                                            })]
                                        }), (0, t.jsx)("div", {
                                            className: "mt-3 flex justify-end gap-3",
                                            children: u.SOCIAL_LINKS.map(e => {
                                                let r = A === e.key,
                                                    o = "black" === T ? i.colorsNeutral[100] : "#000000";
                                                return (0, t.jsxs)("a", {
                                                    href: e.href,
                                                    target: e.href.startsWith("mailto:") ? void 0 : "_blank",
                                                    rel: e.href.startsWith("mailto:") ? void 0 : "noopener noreferrer",
                                                    "aria-label": e.label,
                                                    onMouseEnter: () => I(e.key),
                                                    onMouseLeave: () => I(null),
                                                    className: "group relative flex h-8 w-8 items-center justify-center transition-transform hover:scale-110",
                                                    children: [(0, t.jsx)(j, {
                                                        label: e.label
                                                    }), (0, t.jsx)("span", {
                                                        "aria-hidden": !0,
                                                        style: {
                                                            display: "block",
                                                            width: 32,
                                                            height: 32,
                                                            backgroundColor: r ? e.hoverColor : o,
                                                            WebkitMaskImage: `url(${e.src})`,
                                                            maskImage: `url(${e.src})`,
                                                            WebkitMaskSize: "contain",
                                                            maskSize: "contain",
                                                            WebkitMaskRepeat: "no-repeat",
                                                            maskRepeat: "no-repeat",
                                                            WebkitMaskPosition: "center",
                                                            maskPosition: "center",
                                                            transition: "background-color 150ms"
                                                        }
                                                    })]
                                                }, e.key)
                                            })
                                        })]
                                    })]
                                })]
                            })
                        }), (0, t.jsx)("div", {
                            className: "pointer-events-none absolute z-[3] rounded-lg overflow-hidden",
                            style: {
                                inset: 2
                            },
                            "aria-hidden": !0,
                            children: (0, t.jsx)("div", {
                                className: "cotton-overlay"
                            })
                        }), Z && (0, t.jsx)("div", {
                            "aria-hidden": !0,
                            className: "absolute z-[3]",
                            style: {
                                top: 2,
                                bottom: 2,
                                right: 38,
                                borderLeft: `2px dashed ${i.colorsNeutral[500]}`
                            }
                        }), Z && es && (0, t.jsx)("div", {
                            "aria-hidden": !0,
                            className: "absolute z-[3]",
                            style: {
                                top: 6,
                                bottom: 6,
                                right: 12,
                                width: 14
                            },
                            children: (0, t.jsx)("div", {
                                onPointerDown: e => {
                                    e.preventDefault();
                                    let t = K.current;
                                    t && (en.current = {
                                        startClientY: e.clientY,
                                        startScrollTop: t.scrollTop
                                    })
                                },
                                className: "absolute left-0 w-full cursor-pointer rounded transition-colors",
                                style: {
                                    top: es.thumbTop,
                                    height: es.thumbHeight,
                                    borderRadius: 4,
                                    backgroundColor: i.colorsSecondary[100]
                                },
                                onMouseEnter: e => {
                                    e.currentTarget.style.backgroundColor = i.colorsSecondary[500]
                                },
                                onMouseLeave: e => {
                                    e.currentTarget.style.backgroundColor = i.colorsSecondary[100]
                                }
                            })
                        })]
                    })]
                }), (0, t.jsx)("div", {
                    className: "flex flex-col items-start",
                    children: (0, t.jsxs)("div", {
                        className: _ ? "pointer-events-none fixed inset-x-3 z-[110] flex flex-row items-end justify-between gap-4" : "flex flex-col items-start",
                        style: _ ? {
                            bottom: "calc(12px + env(safe-area-inset-bottom))"
                        } : {
                            height: 600
                        },
                        children: [_ && W && (0, t.jsx)("div", {
                            "aria-hidden": !0,
                            className: "pointer-events-auto fixed inset-x-0 bottom-0 z-[1]",
                            style: {
                                height: "calc(220px + env(safe-area-inset-bottom))"
                            },
                            onClick: e => e.stopPropagation()
                        }), (0, t.jsxs)("div", {
                            className: _ ? "pointer-events-auto relative z-10 order-2" : "contents",
                            children: [_ && (0, t.jsx)(c.default, {
                                label: "Letter settings",
                                icon: "/images/icon-settings.svg",
                                size: 48,
                                active: W,
                                onClick: () => H(e => !e)
                            }), (!_ || W) && (0, t.jsxs)("div", {
                                className: `rounded-lg bg-white p-3 ${_?"absolute bottom-full right-0 mb-3 flex w-[calc(100vw-24px)] flex-row items-center justify-between gap-3":"flex flex-col items-stretch gap-4"}`,
                                style: {
                                    marginTop: 6 * !_,
                                    border: `2px solid ${i.pureBlack}`,
                                    boxShadow: `6px 6px 0px 0px ${i.pureBlack}`,
                                    fontFamily: "var(--font-jost), 'Jost', sans-serif"
                                },
                                role: "group",
                                "aria-label": "Letter accessibility settings",
                                children: [(0, t.jsxs)("div", {
                                    className: _ ? "order-3 min-w-0 flex-1" : void 0,
                                    children: [(0, t.jsx)("p", {
                                        className: "mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-600",
                                        children: "Text Size"
                                    }), (0, t.jsxs)("div", {
                                        className: `flex items-center ${_?"gap-2":"gap-3"}`,
                                        children: [(0, t.jsxs)("button", {
                                            type: "button",
                                            onClick: () => M(e => Math.max(14, e - 2)),
                                            disabled: R <= 14,
                                            "aria-label": "Decrease text size",
                                            className: `flex flex-1 items-center justify-center rounded-lg font-semibold text-neutral-800 transition-all duration-200 hover:bg-neutral-100 hover:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 ${_?"h-12 min-w-11":"h-11"}`,
                                            style: {
                                                border: `2px solid ${i.pureBlack}`,
                                                boxShadow: `2px 2px 0px 0px ${i.pureBlack}`
                                            },
                                            children: [(0, t.jsx)("span", {
                                                style: {
                                                    fontSize: 13
                                                },
                                                children: "A"
                                            }), (0, t.jsx)("span", {
                                                style: {
                                                    fontSize: 11
                                                },
                                                children: "−"
                                            })]
                                        }), (0, t.jsxs)("button", {
                                            type: "button",
                                            onClick: () => M(e => Math.min(26, e + 2)),
                                            disabled: R >= 26,
                                            "aria-label": "Increase text size",
                                            className: `flex flex-1 items-center justify-center rounded-lg font-semibold text-neutral-800 transition-all duration-200 hover:bg-neutral-100 hover:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 ${_?"h-12 min-w-11":"h-11"}`,
                                            style: {
                                                border: `2px solid ${i.pureBlack}`,
                                                boxShadow: `2px 2px 0px 0px ${i.pureBlack}`
                                            },
                                            children: [(0, t.jsx)("span", {
                                                style: {
                                                    fontSize: 20
                                                },
                                                children: "A"
                                            }), (0, t.jsx)("span", {
                                                style: {
                                                    fontSize: 14
                                                },
                                                children: "+"
                                            })]
                                        })]
                                    })]
                                }), (0, t.jsx)("div", {
                                    style: _ ? {
                                        order: 2,
                                        width: 2,
                                        alignSelf: "stretch",
                                        backgroundColor: i.colorsNeutral[200]
                                    } : {
                                        height: 2,
                                        backgroundColor: i.colorsNeutral[200]
                                    }
                                }), (0, t.jsxs)("div", {
                                    className: _ ? "order-1" : void 0,
                                    children: [(0, t.jsx)("p", {
                                        className: "mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-600",
                                        children: "Page Color"
                                    }), (0, t.jsx)("div", {
                                        className: `flex ${_?"gap-1.5":"gap-2"}`,
                                        children: S.map(e => (0, t.jsxs)("button", {
                                            type: "button",
                                            onClick: () => B(e.id),
                                            "aria-label": `${e.label} theme`,
                                            "aria-pressed": T === e.id,
                                            className: `group relative rounded-full transition-transform hover:scale-110 ${_?"h-9 w-9":"h-7 w-7"}`,
                                            style: {
                                                backgroundColor: e.swatch,
                                                border: "black" === e.id ? `2px solid ${i.colorsNeutral[100]}` : `2px solid ${i.pureBlack}`,
                                                boxShadow: `2px 2px 0px 0px ${i.pureBlack}`
                                            },
                                            children: [T === e.id && (0, t.jsx)("span", {
                                                className: "absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full",
                                                style: {
                                                    backgroundColor: g,
                                                    border: `1.5px solid ${i.pureBlack}`
                                                },
                                                children: (0, t.jsx)("svg", {
                                                    width: "8",
                                                    height: "8",
                                                    viewBox: "0 0 10 10",
                                                    fill: "none",
                                                    children: (0, t.jsx)("path", {
                                                        d: "M1.5 5.2L3.8 7.5L8.5 2.3",
                                                        stroke: "white",
                                                        strokeWidth: "1.8",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round"
                                                    })
                                                })
                                            }), (0, t.jsx)(j, {
                                                label: e.label
                                            })]
                                        }, e.id))
                                    })]
                                })]
                            })]
                        }), (0, t.jsx)("div", {
                            className: _ ? "hidden" : void 0,
                            style: {
                                flex: 1
                            }
                        }), (0, t.jsxs)("div", {
                            ref: X,
                            className: `relative flex cursor-pointer flex-col items-center ${_?"pointer-events-auto order-1":""}`,
                            style: {
                                zIndex: 5,
                                filter: `drop-shadow(${n.HARD_SHADOW.shadowOffsetX}px ${n.HARD_SHADOW.shadowOffsetY}px ${n.HARD_SHADOW.shadowBlur}px ${n.HARD_SHADOW.shadowColor})`
                            },
                            onMouseEnter: () => D(!0),
                            onMouseLeave: () => D(!1),
                            onClick: () => U(e => !e),
                            role: "button",
                            "aria-expanded": F,
                            "aria-label": "Open surprise discount",
                            children: [_ && (0, t.jsxs)(t.Fragment, {
                                children: [(0, t.jsx)("div", {
                                    "aria-hidden": !0,
                                    className: "absolute inset-x-0 -top-4 z-[3] h-4",
                                    onClick: e => e.stopPropagation()
                                }), (0, t.jsx)("div", {
                                    "aria-hidden": !0,
                                    className: "absolute inset-x-0 -bottom-4 z-[3] h-4",
                                    onClick: e => e.stopPropagation()
                                })]
                            }), F && (0, t.jsxs)("div", {
                                onClick: e => e.stopPropagation(),
                                className: `absolute bottom-full z-20 mb-3 overflow-hidden rounded-lg bg-white p-5 ${_?"translate-y-11 left-0 w-[min(320px,calc(100vw-48px))]":"translate-y-5 left-1/2 w-80 -translate-x-1/2"}`,
                                style: {
                                    border: `2px solid ${i.pureBlack}`,
                                    boxShadow: `4px 4px 0px 0px ${i.pureBlack}`,
                                    fontFamily: "var(--font-jost), 'Jost', sans-serif"
                                },
                                children: [(0, t.jsx)("p", {
                                    className: "font-semibold text-neutral-900",
                                    style: {
                                        fontSize: 20
                                    },
                                    children: "There's a surprise for you!"
                                }), (0, t.jsx)("p", {
                                    className: "mt-2 leading-relaxed text-neutral-600",
                                    style: {
                                        fontSize: 16
                                    },
                                    children: "Enjoy a discount on one of my go-to design tools, on me."
                                }), (0, t.jsxs)("div", {
                                    className: "mt-4 flex items-center justify-between",
                                    children: [(0, t.jsx)("span", {
                                        className: "font-medium text-neutral-900",
                                        style: {
                                            fontSize: 18
                                        },
                                        children: "Mobbin Pro"
                                    }), (0, t.jsx)("span", {
                                        className: "rounded-full px-3 py-1 font-semibold text-white",
                                        style: {
                                            backgroundColor: b,
                                            border: `2px solid ${i.pureBlack}`,
                                            fontSize: 16
                                        },
                                        children: "10% OFF"
                                    })]
                                }), (0, t.jsx)("input", {
                                    type: "text",
                                    readOnly: !0,
                                    value: m,
                                    onFocus: e => e.target.select(),
                                    onClick: e => e.currentTarget.select(),
                                    className: "mt-4 w-full rounded-md px-3 py-2.5 text-neutral-700",
                                    style: {
                                        border: `2px solid ${i.pureBlack}`,
                                        fontSize: 16
                                    }
                                }), (0, t.jsx)("button", {
                                    type: "button",
                                    onClick: () => {
                                        navigator.clipboard.writeText(m).then(() => {
                                            V(!0), J.current && clearTimeout(J.current), J.current = setTimeout(() => V(!1), 1800)
                                        })
                                    },
                                    className: "mt-2 w-full rounded-lg px-8 py-4 font-bold uppercase text-white transition-all duration-200 hover:translate-y-1",
                                    style: {
                                        backgroundColor: Y ? b : g,
                                        border: `2px solid ${i.pureBlack}`,
                                        boxShadow: `4px 4px 0px 0px ${i.pureBlack}`,
                                        fontSize: 18
                                    },
                                    onMouseEnter: e => {
                                        e.currentTarget.style.backgroundColor = Y ? y : x
                                    },
                                    onMouseLeave: e => {
                                        e.currentTarget.style.backgroundColor = Y ? b : g
                                    },
                                    children: Y ? "Copied!" : "Copy Link"
                                }), (0, t.jsx)("div", {
                                    className: "pointer-events-none absolute inset-0",
                                    "aria-hidden": !0,
                                    children: (0, t.jsx)("div", {
                                        className: "cotton-overlay"
                                    })
                                })]
                            }), !1, (0, t.jsx)("div", {
                                "aria-hidden": !0,
                                style: {
                                    position: "absolute",
                                    inset: 0,
                                    zIndex: 0,
                                    pointerEvents: "none"
                                },
                                children: C.map((e, r) => (0, t.jsx)("span", {
                                    style: {
                                        position: "absolute",
                                        top: "50%",
                                        left: "50%",
                                        width: e.size,
                                        height: e.size,
                                        backgroundColor: i.colorPrimaryYellow[300],
                                        WebkitMaskImage: "url(/images/suprise-box-sparkle.svg)",
                                        maskImage: "url(/images/suprise-box-sparkle.svg)",
                                        WebkitMaskSize: "contain",
                                        maskSize: "contain",
                                        WebkitMaskRepeat: "no-repeat",
                                        maskRepeat: "no-repeat",
                                        WebkitMaskPosition: "center",
                                        maskPosition: "center",
                                        transform: L ? `translate(calc(-50% + ${e.dx}px), calc(-50% + ${e.dy}px)) scale(1)` : "translate(-50%, -50%) scale(0.2)",
                                        opacity: +!!L,
                                        transition: L ? `transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1) ${e.delay}ms, opacity 200ms ease-out ${e.delay}ms` : "transform 160ms ease-in, opacity 160ms ease-in"
                                    }
                                }, r))
                            }), (0, t.jsx)(a.default, {
                                src: "/images/surprize-box-lid.png",
                                alt: "",
                                width: 62,
                                height: 75,
                                style: {
                                    position: "relative",
                                    zIndex: 2,
                                    top: 72,
                                    transformOrigin: "15% 100%",
                                    transform: L ? "rotate(-18deg) translate(-4px, -10px)" : void 0,
                                    transition: "transform 200ms ease-out",
                                    animation: !L && q ? "surprise-box-lid-jiggle 900ms ease-in-out" : "none"
                                }
                            }), (0, t.jsx)(a.default, {
                                src: "/images/surprize-box-body.png",
                                alt: "",
                                width: 62,
                                height: 76,
                                style: {
                                    position: "relative",
                                    zIndex: 1
                                }
                            })]
                        })]
                    })
                })]
            })]
        });
        return (0, o.createPortal)(ed, document.body)
    }
    e.s(["default", () => E], 35564)
}]);