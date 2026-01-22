/**
 * Module: DoubleKfcSash
 * Original ID: 394
 * Exports: DoubleKfcSash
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
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DoubleKfcSash = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(11),
c = n(8),
u = n(13),
p = n(7),
d = n(1);
a = d.DoubleSash,
i(f, a),
f.prototype.initDoubleSash = function() {
}
,
Object.defineProperty(f.prototype, "sashes", {

    get: function() {

        return this._sashes.filter((function(e) {

            return e.enabled
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(f.prototype, "sashCount", {

    get: function() {

        return this.sashes.length
    },
enumerable: !1,
configurable: !0
}),
f.prototype.toJSON = function() {

    var e = [];
    return this._sashes.forEach((function(t) {

        return e.push(t.toJSON())
    }
)),
{

    type: this.type,
    polyId: this.polyId.toJSON(),
    enabled: this.enabled,
    offvec: this.offvec.toJSON(),
    openToward: this.openToward,
    isDoor: this.isDoor,
    sashes: e
}
}
,
f.prototype.deserialize = function(e) {

    var t = this;
    return this.polyId = l.PolyId.createByJson(e.polyId),
    this.enabled = e.enabled,
    this.offvec = s.default.vector(e.offvec.x, e.offvec.y),
    this.openToward = e.openToward,
    e.isDoor  &&  (this.isDoor = e.isDoor),
    e.sashes.forEach((function(e, n) {

        n  >=  t._sashes.length  &&  (t._sashes[n] = new d.KfcSash(t, new d.WinPolygon, new l.PolyId)),
        t._sashes[n].deserialize(e)
    }
)),
this
}
,
f.prototype.create = function() {

    var e,
    t = this;
    this.polygon.isEmpty  ||  (e = this.polygon.partitionTwo(s.default.line(this.splitPoint(), s.default.vector(1, 0))).sort((function(e, t) {

        return e.box.center.x - t.box.center.x
    }
)),
this._sashes.forEach((function(e) {

    return e.enabled = !1
}
)),
e.forEach((function(e, n) {

    var r = n  >=  t._sashes.length;
    d.SashUtil.adjustEdDock(e, t.polygon, n, 2);
    var i = r ? new d.KfcSash(t, e, t.polyId) : t._sashes[n];
    t.add(i),
    i.sashNumber = n + 1,
    i.enabled = !0,
    i.hardwareManager.openDirection = t.calOpenDirection(n),
    i.hardwareManager.openToward = t.openToward,
    i.hardwareManager.handle.dim.position = 0   == =  n ? h.Direction.Left : h.Direction.Right,
    i.hardwareManager.handle.dim.hidden = !c.DrawParams.Ins.dimToGroundShown  ||  0   == =  n,
    i.hardwareManager.handle.dimToSash.position = 0   == =  n ? h.Direction.Left : h.Direction.Right,
    i.hardwareManager.handle.dimToSash.hidden = !c.DrawParams.Ins.dimToSashShown  ||  0   == =  n,
    i.updatePoly(e),
    r  &&  t._sashes.push(i)
}
)))
}
,
f.prototype.emitSashSetting = function(e, t) {

    t.eventBus.emit({

        type: p.EventType.kfc_sash_settings,
        payload: new p.KfcSashSettings(e.hardwareManager, t)
    })
}
,
Object.defineProperty(f.prototype, "Zindex", {

    get: function() {

        return this.openToward   == =  u.OpenToward.Outward ? 0 : -1
    },
enumerable: !1,
configurable: !0
}),
i = f;
function f(e, t, n) {

    return t = a.call(this, e, t, n, d.ShapeType.DoubleKfcSash)  ||  this,
    t.polyId = n,
    t.isDoor = !0,
    t.withTurningFrame = !1,
    t._sashes = [],
    t.create(),
    t
}
t.DoubleKfcSash = i
}
