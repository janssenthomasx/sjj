/**
 * Module: PeakPentagonFrameSettings
 * Original ID: 487
 * Exports: PeakPentagonFrameSettings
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
t.PeakPentagonFrameSettings = void 0;
var o,
a = n(7),
s = n(1);
o = a.FrameSettings,
i(l, o),
Object.defineProperty(l.prototype, "poly", {

    get: function() {

        return this.frame.polygon
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "height", {

    get: function() {

        return this.poly.height
    },
set: function(e) {

    this.poly.height = e,
    this.frame.frameManager.recreated(new s.PeakPentagonPoly(this.poly.cpt, this.poly.width, e, this.poly.triangleHeight), this.view),
    this.frame.hideAssist(),
    this.view.shapeManager.refreshTotalHeight(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "triangleHeight", {

    get: function() {

        return this.poly.triangleHeight
    },
set: function(e) {

    this.poly.triangleHeight = e,
    this.frame.frameManager.recreated(new s.PeakPentagonPoly(this.poly.cpt, this.poly.width, this.poly.height, e), this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
i = l;
function l() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.PeakPentagonFrameSettings = i
}
