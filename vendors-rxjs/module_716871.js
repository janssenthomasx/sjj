/**
 * Module: module_716871
 * Original ID: 716871
 */

(e, t, n) => {

    "use strict";
    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.createCacheKeyComparator = u,
t.defaultEqualityCheck = void 0,
t.defaultMemoize = function(e, t) {

    var n = "object"   == =  (0, i.default)(t) ? t : {

        equalityCheck: t
    },
r = n.equalityCheck,
s = void 0   == =  r ? a : r,
l = n.maxSize,
c = void 0   == =  l ? 1 : l,
f = n.resultEqualityCheck,
d = u(s),
p = 1   == =  c ? (h = d, {

    get: function(e) {

        return v  &&  h(v.key, e) ? v.value : o
    },
put: function(e, t) {

    v = {

        key: e,
        value: t
    }
},
getEntries: function() {

    return v ? [v] : []
},
clear: function() {

    v = void 0
}
}) : function(e, t) {

var n = [];

function r(e) {

    var r = n.findIndex((function(n) {

        return t(e, n.key)
    }));
if (r > -1) {

    var i = n[r];
    return r > 0  &&  (n.splice(r, 1), n.unshift(i)),
    i.value
}
return o
}

function i(t, i) {

    r(t)   == =  o  &&  (n.unshift({

        key: t,
        value: i
    }), n.length > e  &&  n.pop())
}

function a() {

    return n
}

function u() {

    n = []
}
return {

    get: r,
    put: i,
    getEntries: a,
    clear: u
}
}(c, d);
var h,
v;

function m() {

    var t = p.get(arguments);
    if (t   == =  o) {

        if (t = e.apply(null, arguments), f) {

            var n = p.getEntries().find((function(e) {

                return f(e.value, t)
            }));
        n  &&  (t = n.value)
    }
p.put(arguments, t)
}
return t
}
return m.clearCache = function() {

    return p.clear()
},
m
};
var i = r(n(194243)),
o = "NOT_FOUND";
var a = t.defaultEqualityCheck = function(e, t) {

    return e   == =  t
};

function u(e) {

    return function(t, n) {

        if (null   == =  t  ||  null   == =  n  ||  t.length  ! ==   n.length) return !1;
        for (var r = t.length, i = 0; i < r; i++)
        if (!e(t[i], n[i])) return !1;
        return !0
    }
}
}
