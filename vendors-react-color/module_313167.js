/**
 * Module: module_313167
 * Original ID: 313167
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getAlignFromPlacement = function(e, t, n) {

    var r = e[t]  ||  {
    };
return (0, a.default)((0, a.default)({
}, r), n)
},
t.getAlignPopupClassName = function(e, t, n, r) {

    for (var a = n.points, i = Object.keys(e), l = 0; l < i.length; l  +=  1) {

        var u = i[l];
        if (o(e[u].points, a, r)) return "".concat(t, "-placement-").concat(u)
    }
return ""
};
var a = r(n(254694));

function o(e, t, n) {

    return n ? e[0]   == =  t[0] : e[0]   == =  t[0]  &&  e[1]   == =  t[1]
}
}
