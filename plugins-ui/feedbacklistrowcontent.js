/**
 * Module: FeedbackListRowContent
 * Original ID: 759989
 * Exports: FeedbackListRowContent
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackListRowContent = void 0;
var a = i(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
s = n(500992);
n(620442);
t.FeedbackListRowContent = function(e) {

    var t,
    n = e.text,
    i = e.showImageIcon,
    o = e.extended,
    l = e.onExtend,
    c = (0, r.useState)(!1),
    u = (0, a.default)(c, 2),
    d = u[0],
    p = u[1];
    return (0, r.useEffect)((function() {

        var e, n;
        ((null   == =  (e = t)  ||  void 0   == =  e ? void 0 : e.scrollWidth)  ||  0) > ((null   == =  (n = t)  ||  void 0   == =  n ? void 0 : n.offsetWidth)  ||  0)  &&  p(!0)
    }), []),
r.default.createElement("span", {

    className: "feedback-list-row-content"
}, r.default.createElement("span", {

className: "feedback-list-row-content-text",
ref: function(e) {

    return t = e
}
}, n), r.default.createElement("span", {

className: "feedback-list-row-content-icons"
}, i  &&  r.default.createElement("span", {

className: "feedback-list-row-content-img-icon"
}, r.default.createElement(s.Icons, {

type: "hs_xian_tupiancankao"
})), (d  ||  i)  &&  r.default.createElement("span", {

className: "feedback-list-row-content-extend-icon",
onClick: l
}, r.default.createElement(s.Icons, {

type: o ? "hs_xiao_danjiantou_shang" : "hs_xiao_danjiantou_xia"
}))))
}
}
