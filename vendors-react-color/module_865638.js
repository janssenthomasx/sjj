/**
 * Module: module_865638
 * Original ID: 865638
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function() {

    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return function(e) {

        return function(n, r, i) {

            var l,
            u = e(n, r, i),
            c = u.dispatch,
            s = {

                getState: u.getState,
                dispatch: function(e) {

                    return c(e)
                }
        };
    return l = t.map((function(e) {

        return e(s)
    })),
c = a.default.apply(void 0, l)(u.dispatch),
o({
}, u, {

dispatch: c
})
}
}
};
var a = r(n(88702)),
o = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
}
}
