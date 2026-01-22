/**
 * Module: module_738395
 * Original ID: 738395
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = {
    };
return Object.keys(e).forEach((function(t) {

    var r = e[t];
    r.reducers  ||  (r.reducers = {
    }), r.reducers.setState  ||  (r.reducers.setState = function(e, n) {

    return o(o({
    }, e), n)
}), r.reducers[i]  ||  (r.reducers[i] = function(e, n) {

return n
}), n[t] = r
})),
n
};
var a = r(t(591993)),
o = function() {

    return o = Object.assign  ||  function(e) {

        for (var n, t = 1, r = arguments.length; t < r; t++)
        for (var a in n = arguments[t]) Object.prototype.hasOwnProperty.call(n, a)  &&  (e[a] = n[a]);
        return e
    },
o.apply(this, arguments)
},
i = a.default.SET_STATE
}
