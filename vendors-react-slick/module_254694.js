/**
 * Module: module_254694
 * Original ID: 254694
 */

(e, t, r) => {

    var a = r(797560);

    function n(e, t) {

        var r = Object.keys(e);
        if (Object.getOwnPropertySymbols) {

            var a = Object.getOwnPropertySymbols(e);
            t  &&  (a = a.filter((function(t) {

                return Object.getOwnPropertyDescriptor(e, t).enumerable
            }))),
        r.push.apply(r, a)
    }
return r
}
e.exports = function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var r = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? n(Object(r), !0).forEach((function(t) {

        a(e, t, r[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : n(Object(r)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t))
}))
}
return e
},
e.exports.__esModule = !0,
e.exports.default = e.exports
}
