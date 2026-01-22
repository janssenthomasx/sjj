/**
 * Module: module_478440
 * Original ID: 478440
 */

(A, t, e) => {

    var r = e(61593),
    n = e(189559);
    A.exports = function(A) {

        return r((function(t, e) {

            var r = -1,
            i = e.length,
            o = i > 1 ? e[i - 1] : void 0,
            a = i > 2 ? e[2] : void 0;
            for (o = A.length > 3  &&  "function"  ==  typeof o ? (i--, o) : void 0, a  &&  n(e[0], e[1], a)  &&  (o = i < 3 ? void 0 : o, i = 1), t = Object(t); ++r < i;) {

                var g = e[r];
                g  &&  A(t, g, r, o)
            }
        return t
    }))
}
}
