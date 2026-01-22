/**
 * Module: module_564919
 * Original ID: 564919
 */

(e, t, r) => {

    "use strict";

    function a() {

        return a = Object.assign ? Object.assign.bind() : function(e) {

            for (var t = 1; t < arguments.length; t++) {

                var r = arguments[t];
                for (var a in r)({
                }).hasOwnProperty.call(r, a)  &&  (e[a] = r[a])
        }
    return e
},
a.apply(null, arguments)
}
r.r(t),
r.d(t, {

    default: () => a
})
}
