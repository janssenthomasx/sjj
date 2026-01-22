/**
 * Module: module_9169
 * Original ID: 9169
 */

(e, t, o) => {

    var i = o(46976)("iterator"),
    n = !1;
    try {

        var r = 0,
        a = {

            next: function () {

                return {

                    done: !!r++
                }
        },
    return: function () {

        n = !0
    }
};
a[i] = function () {

    return this
},
Array.from(a, (function () {

    throw 2
}))
} catch (e) {

}
e.exports = function (e, t) {

    if (!t  &&  !n) return !1;
    var o = !1;
    try {

        var r = {
        };
    r[i] = function () {

        return {

            next: function () {

                return {

                    done: o = !0
                }
        }
}
},
e(r)
} catch (e) {

}
return o
}
}
