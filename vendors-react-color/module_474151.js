/**
 * Module: module_474151
 * Original ID: 474151
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getColumnsKey = function(e) {

    var t = [],
    n = {
    };
return e.forEach((function(e) {

    for (var r = e  ||  {
    }, a = r.key, l = r.dataIndex, u = a  ||  i(l).join("-")  ||  o; n[u];) u = "".concat(u, "_next");
n[u] = !0, t.push(u)
})),
t
},
t.getPathValue = function(e, t) {

    if (!t  &&  "number"  !=  typeof t) return e;
    for (var n = i(t), r = e, a = 0; a < n.length; a  +=  1) {

        if (!r) return null;
        r = r[n[a]]
    }
return r
},
t.mergeObject = function() {

    var e = {
    };

function t(e, n) {

    n  &&  Object.keys(n).forEach((function(r) {

        var o = n[r];
        o  &&  "object"   == =  (0, a.default)(o) ? (e[r] = e[r]  ||  {
        }, t(e[r], o)) : e[r] = o
}))
}
for (var n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
return r.forEach((function(n) {

    t(e, n)
})),
e
},
t.validateValue = function(e) {

    return null  !=  e
};
var a = r(n(336441)),
o = "RC_TABLE_KEY";

function i(e) {

    return null  ==  e ? [] : Array.isArray(e) ? e : [e]
}
}
