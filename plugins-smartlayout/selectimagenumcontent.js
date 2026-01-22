/**
 * Module: SelectImageNumContent
 * Original ID: 175784
 * Exports: SelectImageNumContent
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SelectImageNumContent = void 0;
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
n(760591);
var s = n(109926);
t.SelectImageNumContent = function(e) {

    var t = e.defaultNum,
    o = void 0   == =  t ? 1 : t,
    a = e.onClick,
    c = e.getCouponNum,
    u = (0, r.useState)(o),
    d = (0, i.default)(u, 2),
    p = d[0],
    g = d[1],
    m = new s.AuthorizeManager,
    h = function(e, t) {

        t ? m.authorize("count") : (g(e), a(e))
    },
f = (0, r.useState)(0),
v = (0, i.default)(f, 2),
y = v[0],
b = v[1],
_ = (0, r.useState)([]),
S = (0, i.default)(_, 2),
w = S[0],
C = S[1],
k = (0, r.useState)([]),
x = (0, i.default)(k, 2),
P = x[0],
E = x[1];
return (0, r.useEffect)((function() {

    c().then((function(e) {

        b(e.totalNum), C(e.imgCountList), E(e.imgCountAuthList)
    }))
}), []),
r.default.createElement("div", {

    className: "select-image-num-content"
}, r.default.createElement("span", {

dangerouslySetInnerHTML: {

    __html: ResourceManager.getString("plugin_spark_pic_coupon_left").replace("{
        num
    }", y)
}
}), r.default.createElement("div", {

className: "btns"
}, w.map((function(e) {

var t = !P.includes(e);
return r.default.createElement("div", {

    className: "select-image-count"
}, r.default.createElement(l.Button, {

className: e   == =  p ? "select-image-count-active" : void 0,
onClick: function() {

    return h(e, t)
},
type: "default"
}, e), t  &&  r.default.createElement("img", {

className: "benefit_img",
src: n(774898)
}))
}))))
}
}
