/**
 * Module: DecorationBarPrairie
 * Original ID: 254
 * Exports: DecorationBarPrairie
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
),
o = this  &&  this.__read  ||  function(e, t) {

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
a = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(o(arguments[t]));
    return e
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DecorationBarPrairie = void 0;
var s,
l = n(2),
h = n(1),
c = n(7),
u = n(31);
s = u.DecorationBar,
i(p, s),
p.prototype.toJSON = function() {

    var e = s.prototype._toJSON.call(this);
    return e.hec = this.horEdgeCount,
    e.hes = this.horEdgeSep,
    e.vec = this.verEdgeCount,
    e.ves = this.verEdgeSep,
    e.mc = this.middleCount,
    e.ms = this.middleSep,
    e.vmc = this.vMiddleCount,
    e.vms = this.vMiddleSep,
    e.sbw = this.semiBarWidth,
    e
}
,
p.prototype.deserialize = function(e) {

    s.prototype._deserialize.call(this, e),
    this.horEdgeCount = e.hec,
    this.horEdgeSep = e.hes,
    this.verEdgeCount = e.vec,
    this.verEdgeSep = e.ves,
    this.middleCount = e.mc,
    this.middleSep = e.ms,
    this.vMiddleCount = e.vmc,
    this.vMiddleSep = e.vms,
    this.semiBarWidth = void 0   == =  e.sbw ? (new l.Param).get(h.ShapeType.DecorationBar) / 2 : e.sbw
}
,
p.prototype.split = function() {

    var e = this
    ,
    t = [];
    return t.push.apply(t, a(this.splitHelper.splitLine(this.components, this.hostPoly.box))),
    t.forEach((function(t) {

        return t.polyId = e.hostPoly.polyId.clone()
    }
)),
t
}
,
p.prototype.emitEvent = function(e, t, n) {

    n.eventBus.emit({

        type: c.EventType.decoration_bar_prairie,
        payload: new c.DecorationBarPrairieSettings(e, t, n)
    })
}
,
p.prototype.recreateComponents = function() {

    var e = this;
    this.components = u.DecorationBarCreator.Instance.createPrairieComponents(this.verEdgeSep, this.verEdgeCount, this.horEdgeSep, this.horEdgeCount, this.middleCount, this.middleSep, this.vMiddleCount, this.vMiddleSep),
    this.components.forEach((function(t) {

        return t.semiBarWidth = e.semiBarWidth
    }
))
}
,
i = p;
function p(e) {

    var t = s.call(this, e, u.DecorationBarType.decorationPrairie)  ||  this;
    return t.components = e,
    t.horEdgeCount = 0,
    t.horEdgeSep = 0,
    t.verEdgeCount = 0,
    t.verEdgeSep = 0,
    t.middleCount = 0,
    t.middleSep = 0,
    t.vMiddleCount = 0,
    t.vMiddleSep = 0,
    t.splitHelper = new u.DecorationSplitHelper,
    t
}
t.DecorationBarPrairie = i
}
