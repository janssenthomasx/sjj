/**
 * Module: KfcFrameSettings
 * Original ID: 499
 * Exports: KfcFrameSettings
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
t.KfcFrameSettings = void 0;
var o,
a = n(1);
o = n(7).FrameSettings,
i(s, o),
Object.defineProperty(s.prototype, "poly", {

    get: function() {

        return this.frame.polygon
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "hiddenSides", {

    get: function() {

        return this.poly.hiddenSides
    },
set: function(e) {

    this.poly.hiddenSides  ! ==   e  &&  (this.poly.hiddenSides = e,
    this.poly.initLayout(),
    this.frame.frameManager.recreated(this.poly, this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "bottomInnerDim", {

    get: function() {

        return this.frame.polygon instanceof a.Kfc3Polygon  &&  this.frame.polygon.bottomInnerDim
    },
set: function(e) {

    this.frame.polygon instanceof a.Kfc3Polygon  &&  this.frame.polygon.bottomInnerDim  ! ==   e  &&  (this.frame.polygon.bottomInnerDim = e,
    this.frame.updatePoly(),
    this.frame.draw(this.frame.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
i = s;
function s() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.KfcFrameSettings = i
}
