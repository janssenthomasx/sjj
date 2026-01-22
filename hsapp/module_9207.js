/**
 * Module: module_9207
 * Original ID: 9207
 */

(e, t, i) => {

    var n = i(9150);

    function s(e, t) {

        if ("function"  !=  typeof e  ||  null  !=  t  &&  "function"  !=  typeof t) throw new TypeError("Expected a function");
        var i = function() {

            var n = arguments,
            s = t ? t.apply(this, n) : n[0],
            o = i.cache;
            if (o.has(s)) return o.get(s);
            var r = e.apply(this, n);
            return i.cache = o.set(s, r)  ||  o,
            r
        };
    return i.cache = new(s.Cache  ||  n),
    i
}
s.Cache = n,
e.exports = s
}
