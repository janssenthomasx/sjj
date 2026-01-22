/**
 * Module: DockTaskStatus
 * Original ID: 435
 * Exports: DockManager, DockTaskStatus
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__values  ||  function(e) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator
        ,
        n = t  &&  e[t]
        ,
        r = 0;
        if (n)
        return n.call(e);
        if (e  &&  "number"  ==  typeof e.length)
        return {

            next: function() {

                return {

                    value: (e = e  &&  r  >=  e.length ? void 0 : e)  &&  e[r++],
                    done: !e
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}
,
i = this  &&  this.__read  ||  function(e, t) {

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
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DockManager = t.DockTaskStatus = void 0;
var o,
a = n(107);
function s() {

    this.dockData = new Map
}
(n = o = t.DockTaskStatus  ||  (t.DockTaskStatus = {
}))[n.Continue = 0] = "Continue",
n[n.Return = 1] = "Return",
n[n.OK = 2] = "OK",
s.prototype.forDoTask = function(e) {

    var t,
    n;
    try {

        for (var s = r(this.dockData), l = s.next(); !l.done; l = s.next()) {

            var h = i(l.value, 2)
            ,
            c = h[0]
            ,
            u = h[1]
            ,
            p = e((new a.PolyId).deserialize(JSON.parse(c)), u);
            if (p  ! ==   o.Continue  &&  p   == =  o.Return)
            return
        }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    l  &&  !l.done  &&  (n = s.return)  &&  n.call(s)
} finally {

if (t)
throw t.error
}
}
}
,
s.prototype.findPt = function(e) {

    var t,
    n,
    o,
    s;
    try {

        for (var l = r(this.dockData), h = l.next(); !h.done; h = l.next()) {

            var c = i(h.value, 2)
            ,
            u = c[0]
            ,
            p = c[1]
            ,
            d = (new a.PolyId).deserialize(JSON.parse(u));
            try {

                for (var f = (o = void 0,
                r(p)), g = f.next(); !g.done; g = f.next()) {

                    var y = g.value;
                    if (y.pt.equalTo(e))
                    return {

                        pid: d,
                        dd: y
                    }
            }
    } catch (e) {

    o = {

        error: e
    }
} finally {

try {

    g  &&  !g.done  &&  (s = f.return)  &&  s.call(f)
} finally {

if (o)
throw o.error
}
}
}
} catch (e) {

t = {

    error: e
}
} finally {

try {

    h  &&  !h.done  &&  (n = l.return)  &&  n.call(l)
} finally {

if (t)
throw t.error
}
}
}
,
s.prototype.push = function(e, t) {

    this.dockData.has(e)  ||  this.dockData.set(e, []),
    this.dockData.get(e).push(t)
}
,
s.prototype.hasEdgeData = function(e) {

    var t,
    n,
    i = !1;
    try {

        for (var o = r(this.dockData.keys()), a = o.next(); !a.done; a = o.next()) {

            var s = a.value
            ,
            l = JSON.parse(s);
            if (l.idx   == =  e  &&  l.pos < 0) {

                i = !0;
                break
            }
    }
} catch (e) {

t = {

    error: e
}
} finally {

try {

    a  &&  !a.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (t)
throw t.error
}
}
return i
}
,
s.prototype.getEdgeData = function(e) {

    return this.getData(JSON.stringify(new a.PolyId(e, -1).toJSON()))
}
,
s.prototype.getData = function(e) {

    return e instanceof a.PolyId ? this.dockData.get(JSON.stringify(e.toJSON())) : this.dockData.get(e)
}
,
s.prototype.clear = function() {

    this.dockData.clear()
}
,
s.prototype.removeMulData = function() {

    var e,
    t;
    try {

        for (var n = r(this.dockData.keys()), i = n.next(); !i.done; i = n.next()) {

            var o = i.value;
            0  <=  (new a.PolyId).deserialize(JSON.parse(o)).pos  &&  this.dockData.delete(o)
        }
} catch (t) {

e = {

    error: t
}
} finally {

try {

    i  &&  !i.done  &&  (t = n.return)  &&  t.call(n)
} finally {

if (e)
throw e.error
}
}
}
,
s.prototype.translate = function(e) {

    this.dockData.forEach((function(t) {

        t.forEach((function(t) {

            t.pt = t.pt.translate(e)
        }
))
}
))
}
,
s.prototype.getDockEdge = function(e, t) {

    var n = [];
    if (0  ! ==   this.dockData.size) {

        this.dockData.forEach((function(e, t) {

            n.push({

                k: t,
                v: e
            })
    }
)),
n.sort((function(e, t) {

    return e = (new a.PolyId).deserialize(JSON.parse(e.k)),
    t = (new a.PolyId).deserialize(JSON.parse(t.k)),
    -1   == =  e.pos  &&  -1   == =  t.pos ? e.idx - t.idx : -1   == =  e.pos ? -1 : -1   == =  t.pos ? 1 : e.idx  ! ==   t.idx ? e.idx - t.idx : e.pos - t.pos
}
));
var r = n.find((function(t) {

    return !!t.v.find((function(t) {

        return t.idx.equalTo(e)
    }
))
}
));
if (r)
return r = r.k,
r = (new a.PolyId).deserialize(JSON.parse(r)),
-1   == =  r.pos ? t.polygon.edges[r.idx] : t.mulManager.bars[r.idx].polygon.mulShape
}
}
,
s.prototype.getDockBars = function(e, t) {

    if (0   == =  this.dockData.size)
    return [void 0,
        void 0];
    var n = [];
    if (this.dockData.forEach((function(t, r) {

        t.forEach((function(t) {

            t.idx.equalTo(e)  &&  n.push((new a.PolyId).deserialize(JSON.parse(r)))
        }
))
}
)),
2  ! ==   n.length)
return [void 0,
    void 0];
var r = n.map((function(e) {

    return t.findBarByPolyId(e)
}
));
return [r[0],
    r[1]]
}
,
n = s,
t.DockManager = n
}
