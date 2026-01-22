/**
 * Module: module_353729
 * Original ID: 353729
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.conductCheck = function(e, t, n, r) {

    var l,
    u = [];
    l = r  ||  i;
    var c,
    s = new Set(e.filter((function(e) {

        var t = !!n[e];
        return t  ||  u.push(e), t
    }))),
f = new Map,
d = 0;
Object.keys(n).forEach((function(e) {

    var t = n[e],
    r = t.level,
    a = f.get(r);
    a  ||  (a = new Set, f.set(r, a)), a.add(t), d = Math.max(d, r)
})),
(0, a.default)(!u.length, "Tree missing follow keys: ".concat(u.slice(0, 100).map((function(e) {

    return "'".concat(e, "'")
})).join(", "))),
c = !0   == =  t ? function(e, t, n, r) {

    for (var a = new Set(e), i = new Set, l = 0; l  <=  n; l  +=  1) {

        (t.get(l)  ||  new Set).forEach((function(e) {

            var t = e.key,
            n = e.node,
            o = e.children,
            i = void 0   == =  o ? [] : o;
            a.has(t)  &&  !r(n)  &&  i.filter((function(e) {

                return !r(e.node)
            })).forEach((function(e) {

            a.add(e.key)
        }))
}))
}
for (var u = new Set, c = n; c  >=  0; c  -=  1) {

    (t.get(c)  ||  new Set).forEach((function(e) {

        var t = e.parent,
        n = e.node;
        if (!r(n)  &&  e.parent  &&  !u.has(e.parent.key))
        if (r(e.parent.node)) u.add(t.key);
        else {

            var o = !0,
            l = !1;
            (t.children  ||  []).filter((function(e) {

                return !r(e.node)
            })).forEach((function(e) {

            var t = e.key,
            n = a.has(t);
            o  &&  !n  &&  (o = !1), l  ||  !n  &&  !i.has(t)  ||  (l = !0)
        })), o  &&  a.add(t.key), l  &&  i.add(t.key), u.add(t.key)
}
}))
}
return {

    checkedKeys: Array.from(a),
    halfCheckedKeys: Array.from(o(i, a))
}
}(s, f, d, l) : function(e, t, n, r, a) {

for (var i = new Set(e), l = new Set(t), u = 0; u  <=  r; u  +=  1) {

    (n.get(u)  ||  new Set).forEach((function(e) {

        var t = e.key,
        n = e.node,
        r = e.children,
        o = void 0   == =  r ? [] : r;
        i.has(t)  ||  l.has(t)  ||  a(n)  ||  o.filter((function(e) {

            return !a(e.node)
        })).forEach((function(e) {

        i.delete(e.key)
    }))
}))
}
l = new Set;
for (var c = new Set, s = r; s  >=  0; s  -=  1) {

    (n.get(s)  ||  new Set).forEach((function(e) {

        var t = e.parent,
        n = e.node;
        if (!a(n)  &&  e.parent  &&  !c.has(e.parent.key))
        if (a(e.parent.node)) c.add(t.key);
        else {

            var r = !0,
            o = !1;
            (t.children  ||  []).filter((function(e) {

                return !a(e.node)
            })).forEach((function(e) {

            var t = e.key,
            n = i.has(t);
            r  &&  !n  &&  (r = !1), o  ||  !n  &&  !l.has(t)  ||  (o = !0)
        })), r  ||  i.delete(t.key), o  &&  l.add(t.key), c.add(t.key)
}
}))
}
return {

    checkedKeys: Array.from(i),
    halfCheckedKeys: Array.from(o(l, i))
}
}(s, t.halfCheckedKeys, f, d, l);
return c
},
t.isCheckDisabled = i;
var a = r(n(948284));

function o(e, t) {

    var n = new Set;
    return e.forEach((function(e) {

        t.has(e)  ||  n.add(e)
    })),
n
}

function i(e) {

    var t = e  ||  {
    },
n = t.disabled,
r = t.disableCheckbox,
a = t.checkable;
return !(!n  &&  !r)  ||  !1   == =  a
}
}
