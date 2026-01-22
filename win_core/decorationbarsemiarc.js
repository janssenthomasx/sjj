/**
 * Module: DecorationBarSemiArc
 * Original ID: 255
 * Exports: DecorationBarSemiArc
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
t.DecorationBarSemiArc = void 0;
var o,
a = n(1),
s = n(2),
l = n(7),
h = n(31);
o = h.DecorationBar,
i(c, o),
c.prototype.toJSON = function() {

    var e = o.prototype._toJSON.call(this);
    return e.c = this.count,
    e.sbw = this.semiBarWidth,
    e
}
,
c.prototype.deserialize = function(e) {

    o.prototype._deserialize.call(this, e),
    this.count = e.c,
    this.semiBarWidth = void 0   == =  e.sbw ? (new s.Param).get(a.ShapeType.DecorationBar) / 2 : e.sbw
}
,
c.prototype.emitEvent = function(e, t, n) {

    n.eventBus.emit({

        type: l.EventType.decoration_bar_semi_arc,
        payload: new l.DecorationBarSemiArcSettings(e, t, n)
    })
}
,
c.prototype.recreateComponents = function() {

    var e = this;
    this.components = h.DecorationBarCreator.Instance.createSemiArcComponents(this.count),
    this.components.forEach((function(t) {

        return t.semiBarWidth = e.semiBarWidth
    }
))
}
,
i = c;
function c(e) {

    var t = o.call(this, e, h.DecorationBarType.decorationSemiArc)  ||  this;
    return t.components = e,
    t.count = 0,
    t
}
t.DecorationBarSemiArc = i
}
