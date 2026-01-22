/**
 * Module: module_158594
 * Original ID: 158594
 */

(e, t, n) => {

    "use strict";
    t.__esModule = !0,
    t.default = void 0;
    var r,
    i = (r = n(412912))  &&  r.__esModule ? r : {

        default: r
    };

function o(e) {

    return e   == =  Object(e)  &&  0  ! ==   Object.keys(e).length
}
var a = function(e, t) {

    var n = e.isConnected  ||  e.ownerDocument.documentElement.contains(e);
    if (o(t)  &&  "function"  ==  typeof t.behavior) return t.behavior(n ? (0, i.default)(e, t) : []);
    if (n) {

        var r = function(e) {

            return !1   == =  e ? {

                block: "end",
                inline: "nearest"
            } : o(e) ? e : {

            block: "start",
            inline: "nearest"
        }
}(t);
return function(e, t) {

    void 0   == =  t  &&  (t = "auto");
    var n = "scrollBehavior" in document.body.style;
    e.forEach((function(e) {

        var r = e.el,
        i = e.top,
        o = e.left;
        r.scroll  &&  n ? r.scroll({

            top: i,
            left: o,
            behavior: t
        }) : (r.scrollTop = i, r.scrollLeft = o)
}))
}((0, i.default)(e, r), r.behavior)
}
};
t.default = a,
e.exports = t.default
}
