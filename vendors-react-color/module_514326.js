/**
 * Module: module_514326
 * Original ID: 514326
 */

(e, t, n) => {

    t.__esModule = !0,
    t.getChildMapping = function(e) {

        if (!e) return e;
        var t = {
        };
    return r.Children.map(e, (function(e) {

        return e
    })).forEach((function(e) {

    t[e.key] = e
})),
t
},
t.mergeChildMappings = function(e, t) {

    function n(n) {

        return t.hasOwnProperty(n) ? t[n] : e[n]
    }
e = e  ||  {
},
t = t  ||  {
};
var r = {
},
a = [];
for (var o in e) t.hasOwnProperty(o) ? a.length  &&  (r[o] = a, a = []) : a.push(o);
var i = void 0,
l = {
};
for (var u in t) {

    if (r.hasOwnProperty(u))
    for (i = 0; i < r[u].length; i++) {

        var c = r[u][i];
        l[r[u][i]] = n(c)
    }
l[u] = n(u)
}
for (i = 0; i < a.length; i++) l[a[i]] = n(a[i]);
return l
};
var r = n(304883)
}
