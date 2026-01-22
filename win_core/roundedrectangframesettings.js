/**
 * Module: RoundedRectangFrameSettings
 * Original ID: 506
 * Exports: RoundedRectangFrameSettings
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
t.RoundedRectangFrameSettings = void 0;
var a,
s = o(n(0)),
l = (o = n(7),
n(1));
a = o.FrameSettings,
i(h, a),
Object.defineProperty(h.prototype, "poly", {

    get: function() {

        return this.frame.polygon
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "height", {

    get: function() {

        return Math.round(100 * this.poly.height) / 100
    },
set: function(e) {

    2 * this.poly.borderRadius  >=  e  ||  (e = this.poly.height - e,
    e = this.poly.dragEdge(6, s.default.vector(0, e)),
    this.frame.frameManager.recreated(e, this.view),
    this.frame.hideAssist(),
    this.view.shapeManager.refreshTotalHeight(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "width", {

    get: function() {

        return Math.round(100 * this.poly.width) / 100
    },
set: function(e) {

    2 * this.poly.borderRadius  >=  e  ||  (e = this.poly.width - e,
    e = this.poly.dragEdge(4, s.default.vector(e, 0)),
    this.frame.frameManager.recreated(e, this.view),
    this.frame.hideAssist(),
    this.view.shapeManager.refreshTotalHeight(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "borderRadius", {

    get: function() {

        return this.poly.borderRadius
    },
set: function(e) {

    e < this.frame.profileSizeManager.frame * Math.SQRT2  ||  2 * e > this.height  ||  2 * e > this.width  ||  (e = new l.RoundedRectanglePolygon(this.poly.cpt, this.poly.width, this.height, e, !0),
    this.frame.frameManager.recreated(e, this.view),
    this.frame.hideAssist(),
    this.view.shapeManager.refreshTotalHeight(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "isTangency", {

    get: function() {

        return this.poly.isTangency
    },
set: function(e) {

    var t, n, r, i;
    this.poly.isTangency  ! ==   e  &&  (t = this.frame.dim.diMgr.findFrameDim(1),
    n = this.frame.dim.diMgr.findFrameDim(3),
    r = this.frame.dim.diMgr.findFrameDim(5),
    i = this.frame.dim.diMgr.findFrameDim(7),
    (this.poly.isTangency = e) ? (e = new l.RoundedRectanglePolygon(this.poly.cpt, this.poly.width, this.height, this.borderRadius, !0),
    this.frame.frameManager.recreated(e, this.view),
    t.dimShow = !1,
    n.dimShow = !1,
    r.dimShow = !1,
    i.dimShow = !1) : (t.dimShow = !0,
    n.dimShow = !0,
    r.dimShow = !0,
    i.dimShow = !0),
    this.frame.dim.updatePoly(),
    this.frame.dim.draw(this.view),
    this.frame.hideAssist(),
    this.view.shapeManager.refreshTotalHeight(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
i = h;
function h() {

    return null  ! ==   a  &&  a.apply(this, arguments)  ||  this
}
t.RoundedRectangFrameSettings = i
}
