/**
 * Module: Loading
 * Original ID: 616706
 * Exports: Loading
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Loading = void 0;
var o = a(n(304883)),
i = a(n(166861)),
r = a(n(14072));
n(319950);
t.Loading = function(e) {

    var t = e.show,
    n = void 0   == =  t  ||  t;
    return o.default.createElement("div", {

        className: (0, i.default)({

            loadingIcon: !0,
            center: !0,
            hidden: !n
        })
}, o.default.createElement("img", {

src: r.default
}))
}
}
