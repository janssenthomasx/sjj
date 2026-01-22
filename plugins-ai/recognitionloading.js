/**
 * Module: ReCognitionLoading
 * Original ID: 500874
 * Exports: ReCognitionLoading
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReCognitionLoading = void 0;
var i = a(n(416996)),
r = function(e, t) {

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
l = n(500992),
s = n(538639);
n(311137);
t.ReCognitionLoading = function(e) {

    var t = (0, r.useState)(0),
    n = (0, i.default)(t, 2),
    a = n[0],
    o = n[1];
    return (0, r.useEffect)((function() {

        var e = 0,
        t = setInterval((function() {

            e  +=  1e4 / 7e3, o(Math.floor(e)), e > 100 - 100 / 7e3  &&  (o(99), clearInterval(t))
        }), 100);
    return function() {

        clearInterval(t)
    }
}), []),
r.default.createElement("div", {

    className: "aigc-image-search-page-loading"
}, r.default.createElement(s.Progress, {

percent: a
}), r.default.createElement("div", {

className: "loading-text"
}, ResourceManager.getString("inspiration_image_search_recognize_wait")), r.default.createElement(l.Button, {

className: "cancel-button",
onClick: e.onCancel
}, ResourceManager.getString("messageBox_btn_cancel")))
}
}
