/**
 * Module: DecorationBarChinese4
 * Original ID: 252
 * Exports: DecorationBarChinese4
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
t.DecorationBarChinese4 = void 0;
var o,
a = n(59),
s = n(2),
l = n(7),
h = n(31);
o = h.DecorationBar,
i(c, o),
c.prototype.toJSON = function() {

    var e = o.prototype._toJSON.call(this);
    return e.vc = this.verticalBarCount,
    e.hc = this.horizontalBarCount,
    e.gp = this.gap,
    e.hsp = this.hSep,
    e.vsp = this.vSep,
    e.sbw = this.semiBarWidth,
    e
}
,
c.prototype.deserialize = function(e) {

    o.prototype._deserialize.call(this, e),
    this.verticalBarCount = e.vc,
    this.horizontalBarCount = e.hc,
    this.gap = e.gp,
    this.hSep = e.hsp,
    this.vSep = e.vsp,
    this.semiBarWidth = void 0   == =  e.sbw ? (new s.Param).get(a.ShapeType.DecorationBar) / 2 : e.sbw
}
,
c.prototype.emitEvent = function(e, t, n) {

    n.eventBus.emit({

        type: l.EventType.decoration_bar_chinese4,
        payload: new l.DecorationBarChinese4Settings(e, t, n)
    })
}
,
c.prototype.recreateComponents = function() {

    var e = this;
    this.components = h.DecorationBarCreator.Instance.createChinese4Components(this.verticalBarCount, this.horizontalBarCount, this.gap, this.hSep, this.vSep, this.semiBarWidth),
    this.components.forEach((function(t) {

        return t.semiBarWidth = e.semiBarWidth
    }
))
}
,
i = c;
function c(e) {

    var t = o.call(this, e, h.DecorationBarType.decorationChinese4)  ||  this;
    return t.components = e,
    t.verticalBarCount = 0,
    t.horizontalBarCount = 0,
    t.gap = 0,
    t.hSep = 0,
    t.vSep = 0,
    t
}
t.DecorationBarChinese4 = i
}
