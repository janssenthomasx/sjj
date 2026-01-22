/**
 * Module: module_411921
 * Original ID: 411921
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getCellFixedInfo = function(e, t, n, r, a) {

    var o,
    i,
    l = n[e]  ||  {
    },
u = n[t]  ||  {
};
"left"   == =  l.fixed ? o = r.left[e] : "right"   == =  u.fixed  &&  (i = r.right[t]);
var c = !1,
s = !1,
f = !1,
d = !1,
p = n[t + 1],
v = n[e - 1];
if ("rtl"   == =  a) {

    if (void 0  ! ==   o) d = !(v  &&  "left"   == =  v.fixed);
    else if (void 0  ! ==   i) {

        f = !(p  &&  "right"   == =  p.fixed)
    }
} else if (void 0  ! ==   o) {

c = !(p  &&  "left"   == =  p.fixed)
} else if (void 0  ! ==   i) {

s = !(v  &&  "right"   == =  v.fixed)
}
return {

    fixLeft: o,
    fixRight: i,
    lastFixLeft: c,
    firstFixRight: s,
    lastFixRight: f,
    firstFixLeft: d,
    isSticky: r.isSticky
}
}
}
