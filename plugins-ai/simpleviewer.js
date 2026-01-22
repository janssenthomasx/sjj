/**
 * Module: SimpleViewer
 * Original ID: 687276
 * Exports: SimpleViewer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SimpleViewer = void 0;
var i = a(n(796219)),
r = a(n(751224)),
l = a(n(416996)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
c = n(529079),
u = n(257126);
n(110297);
t.SimpleViewer = function(e) {

    var t = e.img,
    n = (0, s.useState)([u.VIEWER_WIDTH, u.VIEWER_HEIGHT]),
    a = (0, l.default)(n, 2),
    o = a[0],
    p = a[1];
    (0, s.useEffect)((function() {

        var e = function() {

            var e = (0, r.default)(i.default.mark((function e() {

                var n, a, o, r, s;
                return i.default.wrap((function(e) {

                    for (;;) switch (e.prev = e.next) {

                        case 0:
                        return e.prev = 0, e.next = 1, (0, c.getOriginImgSize)((0, c.getOriginImgUrl)(t.imageUrl));
                        case 1:
                        n = e.sent, a = (0, l.default)(n, 2), o = a[0], r = a[1], s = (0, c.fitImg2Container)(u.VIEWER_WIDTH, u.VIEWER_HEIGHT, o, r), p(s), e.next = 3;
                        break;
                        case 2:
                        e.prev = 2, e.catch(0);
                        case 3:
                        case "end":
                        return e.stop()
                    }
            }), e, null, [
            [0, 2]
        ])
})));
return function() {

    return e.apply(this, arguments)
}
}();
e()
}), [t]);
var d = .5 * (u.VIEWER_WIDTH - o[0]),
g = .5 * (u.VIEWER_HEIGHT - o[1]);
return s.default.createElement("div", {

    className: "carousel-panel-viewer",
    style: {

        width: u.VIEWER_WIDTH,
        height: u.VIEWER_HEIGHT,
        background: Math.abs(o[0] - u.VIEWER_WIDTH) > 2  ||  Math.abs(o[1] - u.VIEWER_HEIGHT) > 2 ? "rgba(0, 0, 0, 0.8)" : "none"
    }
}, s.default.createElement("div", {

className: "carousel-panel-viewer-img-container",
style: {

    left: d,
    top: g,
    width: o[0],
    height: o[1]
}
}, s.default.createElement("img", {

src: (0, c.getResizeImgUrl)(t.imageUrl, o[0], o[1])
})))
}
}
