/**
 * Module: STATUS_
 * Original ID: 440459
 * Exports: STATUS_REMOVED, STATUS_REMOVE, STATUS_KEEP, STATUS_ADD
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.STATUS_REMOVED = t.STATUS_REMOVE = t.STATUS_KEEP = t.STATUS_ADD = void 0,
t.diffKeys = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : [],
    n = [],
    r = 0,
    o = t.length,
    c = s(e),
    f = s(t);
    c.forEach((function(e) {

        for (var t = !1, c = r; c < o; c  +=  1) {

            var s = f[c];
            if (s.key   == =  e.key) {

                r < c  &&  (n = n.concat(f.slice(r, c).map((function(e) {

                    return (0, a.default)((0, a.default)({
                    }, e), {
                }, {

                status: i
            })
    }))), r = c), n.push((0, a.default)((0, a.default)({
}, s), {
}, {

status: l
})), r  +=  1, t = !0;
break
}
}
t  ||  n.push((0, a.default)((0, a.default)({
}, e), {
}, {

status: u
}))
})),
r < o  &&  (n = n.concat(f.slice(r).map((function(e) {

    return (0, a.default)((0, a.default)({
    }, e), {
}, {

status: i
})
}))));
var d = {
};
return n.forEach((function(e) {

    var t = e.key;
    d[t] = (d[t]  ||  0) + 1
})),
Object.keys(d).filter((function(e) {

    return d[e] > 1
})).forEach((function(e) {

(n = n.filter((function(t) {

    var n = t.key,
    r = t.status;
    return n  ! ==   e  ||  r  ! ==   u
}))).forEach((function(t) {

t.key   == =  e  &&  (t.status = l)
}))
})),
n
},
t.parseKeys = s,
t.wrapKeyToObject = c;
var a = r(n(1244)),
o = r(n(336441)),
i = t.STATUS_ADD = "add",
l = t.STATUS_KEEP = "keep",
u = t.STATUS_REMOVE = "remove";
t.STATUS_REMOVED = "removed";

function c(e) {

    var t;
    return t = e  &&  "object"   == =  (0, o.default)(e)  &&  "key" in e ? e : {

        key: e
    },
(0, a.default)((0, a.default)({
}, t), {
}, {

key: String(t.key)
})
}

function s() {

    return (arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : []).map(c)
}
}
