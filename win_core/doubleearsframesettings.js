/**
 * Module: DoubleEarsFrameSettings
 * Original ID: 482
 * Exports: DoubleEarsFrameSettings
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
t.DoubleEarsFrameSettings = void 0;
var a,
s = o(n(0)),
l = n(11),
h = (o = n(109),
n(2)),
c = n(1);
a = o.FrameSettings,
i(u, a),
Object.defineProperty(u.prototype, "poly", {

    get: function() {

        return this.frame.polygon
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "earPosition", {

    get: function() {

        return this.poly.earPosition
    },
set: function(e) {

    this.poly.earPosition  ! ==   e  &&  (this.poly instanceof c.Kfc2Polygon  ||  (this.poly.hasBase = !0,
    this.poly.pullingHeight[4] = 0,
    this.poly.earPosition = e,
    this.poly.initLayout(),
    this.poly.translate(s.default.vector(this.poly.box.center, this.poly.position)),
    this.frame.frameManager.recreated(this.poly, this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "jointWay", {

    set: function(e) {

        var t = this;
        this.frame.polygon.edges.forEach((function(n, r) {

            t.frame.frameManager.ejw[r] = e
        }
)),
this.frame.frameManager.ejw[3] = h.EdgeJointWay.Default,
this.frame.frameManager.ejw[4] = h.EdgeJointWay.Vertical,
this.frame.frameManager.ejw[5] = h.EdgeJointWay.Vertical,
this.frame.frameManager.ejw[6] = h.EdgeJointWay.Default,
this.frame.frameManager.recreated(this.frame.polygon, this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "hasBase", {

    get: function() {

        return !(this.poly instanceof c.Kfc2Polygon)  &&  this.poly.hasBase
    },
set: function(e) {

    this.hasBase  ! ==   e  &&  this.poly.earPosition   == =  l.Direction.Up  &&  (this.poly.hasBase = e,
    this.poly.pullingHeight[4] = 0,
    this.frame.frameManager.recreated(this.poly, this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "pullingHeight", {

    get: function() {

        return this.poly.pullingHeight[4]
    },
set: function(e) {

    this.poly.earPosition   == =  l.Direction.Up  &&  (e < 0  ||  e   == =  this.pullingHeight  ||  (this.poly.pullingHeight[4] = e,
    this.frame.frameManager.recreated(this.poly, this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "polyType", {

    get: function() {

        return this.poly instanceof c.Kfc2Polygon ? c.PolyType.kfc2 : c.PolyType.doubleEars
    },
enumerable: !1,
configurable: !0
}),
i = u;
function u() {

    return null  ! ==   a  &&  a.apply(this, arguments)  ||  this
}
t.DoubleEarsFrameSettings = i
}
