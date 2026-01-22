/**
 * Module: module_916326
 * Original ID: 916326
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var n = function(e) {

    return +setTimeout(e, 16)
},
r = function(e) {

    return clearTimeout(e)
};
"undefined"  !=  typeof window  &&  "requestAnimationFrame" in window  &&  (n = function(e) {

    return window.requestAnimationFrame(e)
}, r = function(e) {

return window.cancelAnimationFrame(e)
});
var a = 0,
o = new Map;

function i(e) {

    o.delete(e)
}
var l = function(e) {

    var t = a  +=  1;
    return function r(a) {

        if (0   == =  a) i(t),
        e();
        else {

            var l = n((function() {

                r(a - 1)
            }));
        o.set(t, l)
    }
}(arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1),
t
};
l.cancel = function(e) {

    var t = o.get(e);
    return i(e),
    r(t)
};
t.default = l
}
