/**
 * Module: module_447648
 * Original ID: 447648
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.calcRangeKeys = function(e) {

    var n = e.treeData,
    t = e.expandedKeys,
    r = e.startKey,
    o = e.endKey,
    l = [],
    c = a.None;
    if (r  &&  r   == =  o) return [r];
    if (!r  ||  !o) return [];
    return i(n, (function(e) {

        if (c   == =  a.End) return !1;
        if (function(e) {

            return e   == =  r  ||  e   == =  o
        }(e)) {

        if (l.push(e), c   == =  a.None) c = a.Start;
        else if (c   == =  a.Start) return c = a.End, !1
    } else c   == =  a.Start  &&  l.push(e);
return -1  ! ==   t.indexOf(e)
})),
l
},
n.convertDirectoryKeysToNodes = function(e, n) {

    var t = (0, o.default)(n),
    r = [];
    return i(e, (function(e, n) {

        var a = t.indexOf(e);
        return -1  ! ==   a  &&  (r.push(n), t.splice(a, 1)), !!t.length
    })),
r
};
var a,
o = r(t(34197));

function i(e, n) {

    e.forEach((function(e) {

        var t = e.key,
        r = e.children;
        !1  ! ==   n(t, e)  &&  i(r  ||  [], n)
    }))
}! function(e) {

e[e.None = 0] = "None",
e[e.Start = 1] = "Start",
e[e.End = 2] = "End"
}(a  ||  (a = {
}))
}
