/**
 * Module: DecorationBarDiamond
 * Original ID: 256
 * Exports: DecorationBarDiamond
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
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DecorationBarDiamond = void 0;
var o,
a = n(1),
s = n(2),
l = n(7),
h = n(31);
o = h.DecorationBar,
i(c, o),
c.prototype.toJSON = function() {

    var e = o.prototype._toJSON.call(this);
    return e.hpc = this.hPtCount,
    e.vpc = this.vPtCount,
    e.sbw = this.semiBarWidth,
    e
}
,
c.prototype.deserialize = function(e) {

    o.prototype._deserialize.call(this, e),
    this.hPtCount = e.hpc  ||  1,
    this.vPtCount = e.vpc  ||  1,
    this.semiBarWidth = void 0   == =  e.sbw ? (new s.Param).get(a.ShapeType.DecorationBar) / 2 : e.sbw
}
,
c.prototype.emitEvent = function(e, t, n) {

    n.eventBus.emit({

        type: l.EventType.decoration_bar_diamond,
        payload: new l.DecorationBarDiamondSettings(e, t, n)
    })
}
,
c.prototype.recreateComponents = function() {

    var e = this;
    this.components = h.DecorationBarCreator.Instance.createDiamondComponents(this.hPtCount, this.vPtCount),
    this.components.forEach((function(t) {

        return t.semiBarWidth = e.semiBarWidth
    }
))
}
,
i = c;
function c(e) {

    var t = o.call(this, e, h.DecorationBarType.decorationDiamond)  ||  this;
    return t.components = e,
    t.hPtCount = 1,
    t.vPtCount = 1,
    t
}
t.DecorationBarDiamond = i
}
