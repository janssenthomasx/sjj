/**
 * Module: module_293912
 * Original ID: 293912
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t) {

    if ("function"  ==  typeof e) return o(e, t);
    if ("object"  ! ==   (0, a.default)(e)  ||  null   == =  e) throw new Error("bindActionCreators expected an object or a function, instead received " + (null   == =  e ? "null" : (0, a.default)(e)) + '. Did you write "import ActionCreators from" instead of "import * as ActionCreators from"?');
    for (var n = Object.keys(e), r = {
    }, i = 0; i < n.length; i++) {

    var l = n[i],
    u = e[l];
    "function"  ==  typeof u  &&  (r[l] = o(u, t))
}
return r
};
var a = r(n(194243));

function o(e, t) {

    return function() {

        return t(e.apply(void 0, arguments))
    }
}
}
