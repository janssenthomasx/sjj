/**
 * Module: module_690863
 * Original ID: 690863
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(1244)),
u = r(n(103002)),
c = function(e, t) {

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
s = r(n(56484)),
f = r(n(166861));
var d = function(e, t) {

    var n = e.prefixCls,
    r = (e.disabled, e.visible),
    a = e.children,
    d = e.popupElement,
    p = e.containerWidth,
    v = e.animation,
    h = e.transitionName,
    y = e.dropdownStyle,
    m = e.dropdownClassName,
    g = e.direction,
    b = void 0   == =  g ? "ltr" : g,
    w = e.dropdownMatchSelectWidth,
    k = void 0   == =  w  ||  w,
    C = e.dropdownRender,
    E = e.dropdownAlign,
    x = e.getPopupContainer,
    _ = e.empty,
    O = e.getTriggerDOMNode,
    P = e.onPopupVisibleChange,
    M = (0, u.default)(e, ["prefixCls", "disabled", "visible", "children", "popupElement", "containerWidth", "animation", "transitionName", "dropdownStyle", "dropdownClassName", "direction", "dropdownMatchSelectWidth", "dropdownRender", "dropdownAlign", "getPopupContainer", "empty", "getTriggerDOMNode", "onPopupVisibleChange"]),
    S = "".concat(n, "-dropdown"),
    N = d;
    C  &&  (N = C(d));
    var D = c.useMemo((function() {

        return function(e) {

            var t = "number"  !=  typeof e ? 0 : 1;
            return {

                bottomLeft: {

                    points: ["tl", "bl"],
                    offset: [0, 4],
                    overflow: {

                        adjustX: t,
                        adjustY: 1
                    }
            },
        bottomRight: {

            points: ["tr", "br"],
            offset: [0, 4],
            overflow: {

                adjustX: t,
                adjustY: 1
            }
    },
topLeft: {

    points: ["bl", "tl"],
    offset: [0, -4],
    overflow: {

        adjustX: t,
        adjustY: 1
    }
},
topRight: {

    points: ["br", "tr"],
    offset: [0, -4],
    overflow: {

        adjustX: t,
        adjustY: 1
    }
}
}
}(k)
}), [k]),
j = v ? "".concat(S, "-").concat(v) : h,
T = c.useRef(null);
c.useImperativeHandle(t, (function() {

    return {

        getPopupElement: function() {

            return T.current
        }
}
}));
var R = (0, l.default)({

    minWidth: p
}, y);
return "number"  ==  typeof k ? R.width = k : k  &&  (R.width = p),
c.createElement(s.default, (0, o.default)({
}, M, {

showAction: P ? ["click"] : [],
hideAction: P ? ["click"] : [],
popupPlacement: "rtl"   == =  b ? "bottomRight" : "bottomLeft",
builtinPlacements: D,
prefixCls: S,
popupTransitionName: j,
popup: c.createElement("div", {

    ref: T
}, N),
popupAlign: E,
popupVisible: r,
getPopupContainer: x,
popupClassName: (0, f.default)(m, (0, i.default)({
}, "".concat(S, "-empty"), _)),
popupStyle: R,
getTriggerDOMNode: O,
onPopupVisibleChange: P
}), a)
},
p = c.forwardRef(d);
p.displayName = "SelectTrigger";
t.default = p
}
