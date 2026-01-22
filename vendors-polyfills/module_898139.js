/**
 * Module: module_898139
 * Original ID: 898139
 */

(e, n, t) => {

    var r = t(446898)("iterator"),
    a = !1;
    try {

        var o = 0,
        i = {

            next: function() {

                return {

                    done: !!o++
                }
        },
    return: function() {

        a = !0
    }
};
i[r] = function() {

    return this
},
Array.from(i, (function() {

    throw 2
}))
} catch (e) {
}
e.exports = function(e, n) {

    if (!n  &&  !a) return !1;
    var t = !1;
    try {

        var o = {
        };
    o[r] = function() {

        return {

            next: function() {

                return {

                    done: t = !0
                }
        }
}
},
e(o)
} catch (e) {
}
return t
}
}
