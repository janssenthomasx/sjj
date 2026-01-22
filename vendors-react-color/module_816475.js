/**
 * Module: module_816475
 * Original ID: 816475
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
t.default = function(e) {

    if (!e) return {
    };
var t = (arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
}).element,
n = void 0   == =  t ? document.body : t,
r = {
},
a = Object.keys(e);
return a.forEach((function(e) {

    r[e] = n.style[e]
})),
a.forEach((function(t) {

    n.style[t] = e[t]
})),
r
}
}
