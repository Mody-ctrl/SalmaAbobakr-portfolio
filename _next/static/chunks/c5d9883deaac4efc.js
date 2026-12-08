(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 24380, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(22489),
        o = e.i(50354),
        a = e.i(45410),
        s = e.i(52466);

    function i() {
        let {
            previousDestination: e
        } = (0, a.useRouteTransition)();
        return (0, t.jsx)(n.default, {
            phrase: (0, o.loadingPhrase)("portfolio", {
                from: e
            })
        })
    }

    function l() {
        let [n, o] = (0, r.useState)(null),
            [a, l] = (0, r.useState)(!1);
        return (0, r.useEffect)(() => {
            let t = !0;
            return e.A(24381).then(e => {
                t && o(() => e.default || e)
            }), () => {
                t = !1
            }
        }, []), (0, r.useEffect)(() => {
            if ("u" < typeof document) return;
            return a ? document.documentElement.setAttribute(s.TOOLBAR_DOCKED_ATTR, "") : document.documentElement.removeAttribute(s.TOOLBAR_DOCKED_ATTR), () => {
                document.documentElement.removeAttribute(s.TOOLBAR_DOCKED_ATTR)
            }
        }, [a]), (0, t.jsx)("main", {
            className: "relative h-[calc(100dvh-var(--site-header-h))] overflow-hidden bg-primary-300",
            children: n ? (0, t.jsx)(n, {
                onScreenExpandedChange: l
            }) : (0, t.jsx)(i, {})
        })
    }
    e.s(["default", () => l], 24380)
}, 24381, e => {
    e.v(t => Promise.all(["static/chunks/3c6523d647da0b31.js", "static/chunks/b8e9f562caf3c9c1.js", "static/chunks/62ba627d2842109f.js"].map(t => e.l(t))).then(() => t(86586)))
}]);
