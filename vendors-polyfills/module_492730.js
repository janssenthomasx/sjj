/**
 * Module: module_492730
 * Original ID: 492730
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.responsiveMap = n.responsiveArray = void 0;
var a = r(t(797560)),
o = r(t(332541));
n.responsiveArray = ["xxl",
    "xl",
    "lg",
    "md",
    "sm",
    "xs"];
var i = {

    xs: "(max-width: 575px)",
    sm: "(min-width: 576px)",
    md: "(min-width: 768px)",
    lg: "(min-width: 992px)",
    xl: "(min-width: 1200px)",
    xxl: "(min-width: 1600px)"
};
n.responsiveMap = i;
var l = new Map,
c = -1,
s = {
},
u = {

    matchHandlers: {
    },
dispatch: function(e) {

    return s = e,
    l.forEach((function(e) {

        return e(s)
    })),
l.size  >=  1
},
subscribe: function(e) {

    return l.size  ||  this.register(),
    c  +=  1,
    l.set(c, e),
    e(s),
    c
},
unsubscribe: function(e) {

    l.delete(e),
    l.size  ||  this.unregister()
},
unregister: function() {

    var e = this;
    Object.keys(i).forEach((function(n) {

        var t = i[n],
        r = e.matchHandlers[t];
        null  ==  r  ||  r.mql.removeListener(null  ==  r ? void 0 : r.listener)
    })),
l.clear()
},
register: function() {

    var e = this;
    Object.keys(i).forEach((function(n) {

        var t = i[n],
        r = function(t) {

            var r = t.matches;
            e.dispatch((0, o.default)((0, o.default)({
            }, s), (0, a.default)({
        }, n, r)))
},
l = window.matchMedia(t);
l.addListener(r), e.matchHandlers[t] = {

    mql: l,
    listener: r
}, r(l)
}))
}
};
n.default = u
}
