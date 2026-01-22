/**
 * Module: ImageView
 * Original ID: 564303
 * Exports: ImageView
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageView = void 0;
var i = o(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = n(500992);
n(660835);
t.ImageView = function(e) {

    var t = (0, r.useState)(350),
    n = (0, i.default)(t, 2),
    o = n[0],
    a = n[1],
    s = (0, r.useState)(1),
    c = (0, i.default)(s, 2),
    u = c[0],
    d = c[1],
    p = (0, r.useState)({

        x: 0,
        y: 0
    }),
g = (0, i.default)(p, 2),
m = g[0],
h = g[1],
f = (0, r.useState)(!1),
v = (0, i.default)(f, 2),
y = v[0],
b = v[1],
S = e.imageSrc,
w = e.onClose,
C = {

    initialWidth: 500,
    initialHeight: 410,
    defaultPositionX: window.innerWidth - 510,
    defaultPositionY: 42,
    titleSetting: {

        enableCloseBtn: !0
    },
onCloseModal: function() {

    w  &&  w()
},
zoomable: {

    used: !0,
    borderWidth: 10,
    width: function() {

        return {

            min: 240
        }
},
height: function() {

    return {

        min: 180
    }
},
direction: ["left-bottom"],
onZooming: _.throttle((function(e) {

    var t = e.height;
    a(.9 * t)
}), 5)
}
},
k = function(e) {

    b(e)
},
x = o,
P = 1.4 * o;
return r.default.createElement(l.DraggableModal, C, r.default.createElement("div", {

    className: "underlayimg-pop-img",
    onWheel: _.throttle((function(e) {

        var t = function(e) {

            if (!e) return 0;
            var t = e / 2;
            return t > 0 ? .01 * t : .005 * t
        }(-1 * e.deltaY),
    n = u;
    n = u + t, t > 0 ? n  >=  4  &&  (n = 4) : n  <=  .33  &&  (n = .33), d(n)
}), 20),
onMouseLeave: function() {

    return k(!1)
},
onMouseDown: function() {

    return k(!0)
},
onMouseUp: function() {

    return k(!1)
},
onMouseMove: function(e) {

    if (y) {

        var t = m.x,
        n = m.y,
        a = t + Math.ceil(1.3 * e.movementX),
        i = n + Math.ceil(1.3 * e.movementY),
        r = 1.4 * o * u / 2,
        l = o * u / 2;
        Math.abs(a) > r  &&  (a = a < 0 ? -r : r), Math.abs(i) > l  &&  (i = i < 0 ? -l : l), h({

            x: a,
            y: i
        })
}
},
style: {

    height: x,
    width: P
}
}, r.default.createElement("img", {

style: {

    transform: "translate(".concat(m.x, "px, ").concat(m.y, "px) scale(").concat(u, ")")
},
src: S
})))
}
}
