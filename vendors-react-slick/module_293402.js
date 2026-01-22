/**
 * Module: module_293402
 * Original ID: 293402
 */

e => {

    e.exports = function(e) {

        var t = Object(e),
        r = [];
        for (var a in t) r.unshift(a);
        return function e() {

            for (; r.length;)
            if ((a = r.pop()) in t) return e.value = a,
            e.done = !1,
            e;
            return e.done = !0,
            e
        }
},
e.exports.__esModule = !0,
e.exports.default = e.exports
}
