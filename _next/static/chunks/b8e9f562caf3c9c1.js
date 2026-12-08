(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 45024, 87371, e => {
    "use strict";
    var o = e.i(43476),
        r = e.i(71645);
    e.i(94074);
    var s = e.i(82814),
        t = e.i(26350),
        i = e.i(8599),
        l = e.i(84362),
        n = e.i(11309),
        a = e.i(20379),
        u = e.i(63e3);

    function c({
        x: e,
        y: c,
        width: d,
        height: f,
        label: O,
        fill: h,
        textFill: w,
        pressedDown: H,
        isMobile: R,
        onHoverIn: A,
        onHoverOut: D,
        onPressDown: _,
        onPressUp: p,
        onSelect: y
    }) {
        let x = (0, r.useRef)(null),
            P = (0, r.useRef)(null);
        return (0, r.useEffect)(() => {
            let o = x.current;
            if (o) return P.current ?.destroy(), P.current = new t.default.Tween({
                node: o,
                x: e + (H ? l.HARD_SHADOW.shadowOffsetX : 0),
                y: c + (H ? l.HARD_SHADOW.shadowOffsetY : 0),
                duration: .12,
                easing: t.default.Easings.EaseOut
            }), P.current.play(), () => {
                P.current ?.destroy(), P.current = null
            }
        }, [H, e, c]), (0, o.jsxs)(s.Group, {
            ref: x,
            x: e,
            y: c,
            listening: !0,
            cursor: R ? void 0 : n.KONVA_CURSOR.hover,
            onMouseEnter: () => !R && A(),
            onMouseLeave: D,
            onMouseDown: () => !R && _(),
            onMouseUp: p,
            onClick: () => !R && y(),
            children: [(0, o.jsx)(s.Rect, {
                x: 0,
                y: 0,
                width: d,
                height: f,
                fill: h,
                stroke: i.pureBlack,
                ...a.KONVA_BORDER,
                cornerRadius: 6,
                shadowColor: l.HARD_SHADOW.shadowColor,
                shadowOffsetX: H ? 0 : l.HARD_SHADOW.shadowOffsetX,
                shadowOffsetY: H ? 0 : l.HARD_SHADOW.shadowOffsetY,
                shadowBlur: l.HARD_SHADOW.shadowBlur,
                shadowOpacity: l.HARD_SHADOW.shadowOpacity,
                listening: !0
            }), (0, o.jsx)(s.Text, {
                x: u.CHIP_TYPE.letterSpacing / 2,
                y: (f - u.CHIP_TYPE.fontSize) / 2,
                width: d,
                align: "center",
                text: O.toUpperCase(),
                ...u.CHIP_TYPE,
                fontFamily: "Jost, sans-serif",
                fill: w,
                listening: !1
            })]
        })
    }
    e.s(["default", () => c], 45024);
    let d = i.colorPrimaryYellow[300],
        f = {
            minimize: i.colorPrimaryYellow[300],
            minimizeHover: i.colorPrimaryYellow[400],
            expand: i.colorsNeutral[100],
            expandHover: i.colorsNeutral[200],
            close: i.colorsRed[100],
            closeHover: i.colorsRed[200]
        };
    e.s(["WINDOW_BAR_FILL", 0, d, "WINDOW_BUTTON_FILL", 0, f], 87371)
}]);