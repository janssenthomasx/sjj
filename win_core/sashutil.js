/**
 * Module: SashUtil
 * Original ID: 387
 * Exports: SashUtil
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

        var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
        if (!n)
        return e;
        var r,
        i,
        o = n.call(e),
        a = [];
        try {

            for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
            a.push(r.value)
        } catch (e) {

        i = {

            error: e
        }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SashUtil = void 0;
var o = n(2)
,
a = n(1);
s.isSash = function(e) {

    return e instanceof a.DoubleSash  ||  e instanceof a.Slide  ||  e instanceof a.Fold ? e : void 0
}
,
s.adjustEdDock = function(e, t, n, r, a) {

    var s,
    l,
    h,
    c,
    u,
    p;
    void 0   == =  a  &&  (a = !1),
    t.orientation   == =  e.orientation  &&  t.isRectangle()  &&  e.isRectangle()  &&  (u = t.edges,
    s = e.edges,
    u.length   == =  s.length  &&  (l = t.edDock.clone(),
    0  ! ==   (t = u.filter((function(e) {

        return o.Utils.isSegVertical(e)
    }
)).sort((function(e, t) {

    return e.start.x - t.start.x
}
))).length  &&  (h = t[0],
u = u.findIndex((function(e) {

    return e.start.equalTo(h.start)  &&  e.end.equalTo(h.end)
}
)),
l.docks = i(l.docks.slice(u), l.docks.slice(0, u)),
0  ! ==   (u = s.filter((function(e) {

    return o.Utils.isSegVertical(e)
}
)).sort((function(e, t) {

    return e.start.x - t.start.x
}
))).length  &&  (c = u[0],
u = s.findIndex((function(e) {

    return e.start.equalTo(c.start)  &&  e.end.equalTo(c.end)
}
)),
p = i(s.slice(u), s.slice(0, u)),
function(t) {

    for (var n = 0; n < s.length; n++)
    !function(n) {

        var r = s[n]
        , i = p.findIndex((function(e) {

            return e.start.equalTo(r.start)  &&  e.end.equalTo(r.end)
        }
));
-1  ! ==   t.findIndex((function(e) {

    return e   == =  i
}
)) ? e.edDock.docks[n] = o.Dock.Sash() : e.edDock.docks[n] = l.docks[i]
}(n)
}(a ? 0   == =  n ? [3] : n   == =  r - 1 ? [1] : [1, 3] : 0   == =  n ? [2] : n   == =  r - 1 ? [0] : [0, 2])))))
}
,
n = s;
function s() {
}
t.SashUtil = n
}
