/**
 * Module: module_316242
 * Original ID: 316242
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
i = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
l = r(n(166861)),
u = r(n(56484));
var c = {

    bottomLeft: {

        points: ["tl",
            "bl"],
        offset: [0,
            4],
        overflow: {

            adjustX: 1,
            adjustY: 1
        }
},
bottomRight: {

    points: ["tr",
        "br"],
    offset: [0,
        4],
    overflow: {

        adjustX: 1,
        adjustY: 1
    }
},
topLeft: {

    points: ["bl",
        "tl"],
    offset: [0,
        -4],
    overflow: {

        adjustX: 0,
        adjustY: 1
    }
},
topRight: {

    points: ["br",
        "tr"],
    offset: [0,
        -4],
    overflow: {

        adjustX: 0,
        adjustY: 1
    }
}
};
t.default = function(e) {

    var t,
    n = e.prefixCls,
    r = e.popupElement,
    a = e.popupStyle,
    s = e.visible,
    f = e.dropdownClassName,
    d = e.dropdownAlign,
    p = e.transitionName,
    v = e.getPopupContainer,
    h = e.children,
    y = e.range,
    m = e.popupPlacement,
    g = e.direction,
    b = "".concat(n, "-dropdown");
    return i.createElement(u.default, {

        showAction: [],
        hideAction: [],
        popupPlacement: void 0  ! ==   m ? m : "rtl"   == =  g ? "bottomRight" : "bottomLeft",
        builtinPlacements: c,
        prefixCls: b,
        popupTransitionName: p,
        popup: r,
        popupAlign: d,
        popupVisible: s,
        popupClassName: (0, l.default)(f, (t = {
        }, (0, o.default)(t, "".concat(b, "-range"), y), (0, o.default)(t, "".concat(b, "-rtl"), "rtl"   == =  g), t)),
    popupStyle: a,
    getPopupContainer: v
}, h)
}
}
