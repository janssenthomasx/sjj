/**
 * Module: module_311769
 * Original ID: 311769
 */

(e, t, n) => {

    var r = n(836596).default;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n) {

    var r = a.useRef({
    });
"value" in r.current  &&  !n(r.current.condition, t)  ||  (r.current.value = e(), r.current.condition = t);
return r.current.value
};
var a = r(n(304883))
}
