/**
 * Module: LinkComponent
 * Original ID: 541304
 * Exports: LinkComponent
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LinkComponent = void 0;
var i = n(901869);
t.LinkComponent = function(e) {

    var t = e.url,
    n = e.text,
    o = e.target,
    a = e.onClick;
    return React.createElement("div", null, React.createElement("a", {

        href: t,
        onClick: function(e) {

            e.preventDefault(), a ? a() : o ? window.open(t, o) : (0, i.showTeachingDialog)(t, n)
        },
    target: o
}, n))
}
}
