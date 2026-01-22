/**
 * Module: module_300994
 * Original ID: 300994
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.findExpandedKeys = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
    n = e.length,
    r = t.length;
    if (1  ! ==   Math.abs(n - r)) return {

        add: !1,
        key: null
    };

function a(e, t) {

    var n = new Map;
    e.forEach((function(e) {

        n.set(e, !0)
    }));
var r = t.filter((function(e) {

    return !n.has(e)
}));
return 1   == =  r.length ? r[0] : null
}
if (n < r) return {

    add: !0,
    key: a(e, t)
};
return {

    add: !1,
    key: a(t, e)
}
},
t.getExpandRange = function(e, t, n) {

    var r = e.findIndex((function(e) {

        return e.data.key   == =  n
    })),
a = e[r + 1],
o = t.findIndex((function(e) {

    return e.data.key   == =  n
}));
if (a) {

    var i = t.findIndex((function(e) {

        return e.data.key   == =  a.data.key
    }));
return t.slice(o + 1, i)
}
return t.slice(o + 1)
}
}
