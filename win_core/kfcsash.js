/**
 * Module: KfcSash
 * Original ID: 393
 * Exports: KfcSash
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
t.KfcSash = void 0;
var o,
a = n(11),
s = n(2),
l = n(13),
h = n(1);
o = h.PushSash,
i(c, o),
c.prototype.initPushSash = function() {
}
,
Object.defineProperty(c.prototype, "largeUpDownSize", {

    get: function() {

        return this._largeUpDownSize
    },
set: function(e) {

    var t = this;
    if (this._largeUpDownSize  ! ==   e) {

        if (e)
        [a.EdgeFinder.Instance.findIndex(a.Direction.Up, this.polygon), a.EdgeFinder.Instance.findIndex(a.Direction.Down, this.polygon)].forEach((function(e) {

            t.frameManager._edgeWidth[e] = 2 * t.profileSize
        }
));
else
for (var n = 0; n < this.frameManager._edgeWidth.length; n++)
this.frameManager._edgeWidth[n] = this.profileSize;
this._largeUpDownSize = e
}
},
enumerable: !1,
configurable: !0
}),
c.prototype.toJSON = function() {

    var e = o.prototype.toJSON.call(this);
    return e.luds = this._largeUpDownSize,
    e
}
,
c.prototype.deserialize = function(e) {

    return o.prototype.deserialize.call(this, e),
    this.isDoor = void 0  ! ==   e.isDoor  &&  e.isDoor,
    this.withTurningFrame = void 0  ! ==   e.wtf  &&  e.wtf,
    this._largeUpDownSize = !!e.luds  &&  e.luds,
    this
}
,
c.prototype.dragMullion = function(e, t) {

    return t = o.prototype.dragMullion.call(this, e, t),
    t  &&  this.updatePoly(),
    this.bottomDim.updatePoly(),
    t
}
,
i = c;
function c(e, t, n) {

    return t = o.call(this, e, t, n, h.ShapeType.KfcSash)  ||  this,
    t._largeUpDownSize = !1,
    n = t.polygon.edges.map((function() {

        return s.EdgeJointWay.Vertical
    }
)),
t.frameManager = new l.FrameManager(t, n),
t.hardwareManager = new l.KfcSashHardwareManager(t),
t.hardwareManager.handleType = h.HardwareShape.KfcHandle,
t.hardwareManager.hingeType = h.HardwareShape.EndpointHinge,
t.hardwareManager.create(),
t
}
t.KfcSash = i
}
