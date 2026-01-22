/**
 * Module: DecorationBarManager
 * Original ID: 462
 * Exports: DecorationBarManager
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
,
o = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(i(arguments[t]));
    return e
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DecorationBarManager = void 0;
var a = n(2)
,
s = n(31)
,
l = n(1);
h.prototype.addDecorationBar = function(e, t) {

    t.decorationBar.split().forEach((function(e) {

        e = new l.Bar(e, l.ShapeType.DecorationBar),
        t.add(e)
    }
)),
this.host.add(t),
this.decorationBars.set(JSON.stringify(e.polyId.toJSON()), t)
}
,
h.prototype.getDecorationBar = function(e) {

    return this.decorationBars.get(JSON.stringify(e.toJSON()))
}
,
h.prototype.updatePoly = function() {

    var e = this;
    this.clearBar();
    var t = [];
    this.decorationBars.forEach((function(n, i) {

        var o, s, h = !1, c = e.host instanceof l.Frame  ||  e.host instanceof l.Sash ? e.host.mulManager.glasses : [];
        try {

            for (var u = r(c), p = u.next(); !p.done  &&  "break"  ! ==   function(t) {

                var r = t.polygon;
                return e.host.usedPoly.some((function(e) {

                    return e.equalTo(r.polyId)
                }
        )) ? "continue" : r.polyId.equalTo((new a.PolyId).deserialize(JSON.parse(i))) ? (h = !0,
        (r = (r = t.bead ? t.bead.innerPoly[0] : r).clone()).polyId.deserialize(t.polygon.polyId),
        n.polygon = r,
        n.decorationBar.hostPoly = r,
        n.decorationBar.split().forEach((function(e) {

            e = new l.Bar(e, l.ShapeType.DecorationBar),
            n.add(e)
        }
)),
e.host.add(n),
"break") : void 0
}(p.value); p = u.next())
;
} catch (s) {

o = {

    error: s
}
} finally {

try {

    p  &&  !p.done  &&  (s = u.return)  &&  s.call(u)
} finally {

if (o)
throw o.error
}
}
h  ||  t.push(i)
}
)),
t.forEach((function(t) {

    e.removeBar((new a.PolyId).deserialize(JSON.parse(t)), !0)
}
))
}
,
h.prototype.clearBar = function() {

    this.decorationBars.forEach((function(e) {

        return e.clearBar()
    }
))
}
,
h.prototype.removeBar = function(e, t) {

    void 0   == =  t  &&  (t = !1);
    var n = this.decorationBars.get(JSON.stringify(e));
    n  &&  n.clearBar(),
    t  &&  this.decorationBars.delete(JSON.stringify(e.toJSON()))
}
,
h.prototype.translate = function(e) {

    this.decorationBars.forEach((function(t) {

        t.translate(e)
    }
))
}
,
h.prototype.toJSON = function() {

    var e = [];
    return this.decorationBars.forEach((function(t, n) {

        e.push([n, t.toJSON()])
    }
)),
{

    bars: e
}
}
,
h.prototype.deserialize = function(e) {

    var t = this;
    e = e.bars;
    this.clearBar(),
    this.decorationBars.clear(),
    e.forEach((function(e) {

        var n = e[0]
        , r = new s.DecorationShape(new s.DecorationBarChinese([]), new l.WinPolygon);
        r.deserialize(e[1]),
        t.host.add(r),
        t.decorationBars.set(n, r)
    }
))
}
,
Object.defineProperty(h.prototype, "bars", {

    get: function() {

        var e = [];
        return this.decorationBars.forEach((function(t) {

            e.push.apply(e, o(t.bars))
        }
)),
e
},
enumerable: !1,
configurable: !0
}),
n = h;
function h(e) {

    this.host = e,
    this.decorationBars = new Map
}
t.DecorationBarManager = n
}
