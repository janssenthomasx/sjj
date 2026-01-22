/**
 * Module: module_428156
 * Original ID: 428156
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
r = n(538639);
n(131116);
var l = i(n(276033)),
s = n(500992);
t.default = function(e) {

    var t = (0, o.useRef)(null);
    return (0, o.useEffect)((function() {

        if (t.current) {

            var e = t.current.querySelector(".ant-image-mask-info");
            if (e) {

                var n = document.createElement("div");
                l.default.render(o.default.createElement(s.IconfontView, {

                    customClass: "expand-icon",
                    showType: "hs_xian_zhankai",
                    customStyle: {

                        color: "#1C1C1C",
                        fontSize: "18px"
                    }
            }), n), e.replaceChildren(n)
    }
}
}), []),
o.default.createElement("div", {

    className: "customized-ant-image",
    ref: t
}, o.default.createElement(r.Image, {

src: e.src,
alt: e.alt,
preview: e.preview,
wrapperClassName: e.wrapperClassName
}))
}
}
