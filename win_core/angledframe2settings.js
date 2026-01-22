/**
 * Module: AngledFrame2Settings
 * Original ID: 503
 * Exports: AngledFrame2Settings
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
t.AngledFrame2Settings = void 0;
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

    if (!(this.poly.height - this.poly.remainingHeight  >=  e)) {

        var t = this.poly.height - e;
        if (this.poly.remainingHeight = this.poly.remainingHeight - t,
        this.poly.isTangency) {

            if (t = this.poly.remainingHeight,
            2 * t  >=  this.poly.width)
            return;
            this.poly.remainingWidth = t,
            this.poly.leftArcHeight = this.poly.rightArcHeight = t - t / 2 * Math.SQRT2
        }
    e = new s.AngledHexagon2Poly(this.poly.cpt, this.poly.width, e, this.poly.remainingHeight, this.poly.remainingWidth, this.poly.leftArcHeight, this.poly.rightArcHeight, this.poly.isTangency),
    this.frame.frameManager.recreated(e, this.view),
    this.frame.hideAssist(),
    this.view.shapeManager.refreshTotalHeight(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
}
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "isTangency", {

    get: function() {

        return this.poly.isTangency
    },
set: function(e) {

    var t, n;
    this.poly.isTangency  ! ==   e  &&  (t = this.frame.dim.diMgr.findFrameDim(3),
    n = this.frame.dim.diMgr.findFrameDim(5),
    (this.poly.isTangency = e) ? (e = this.poly.remainingHeight,
    this.poly.remainingWidth = e,
    this.poly.leftArcHeight = this.poly.rightArcHeight = e - e / 2 * Math.SQRT2,
    e = new s.AngledHexagon2Poly(this.poly.cpt, this.poly.width, this.height, this.poly.remainingHeight, this.poly.remainingWidth, this.poly.leftArcHeight, this.poly.rightArcHeight, this.poly.isTangency),
    this.frame.frameManager.recreated(e, this.view),
    t.dimShow = !1,
    n.dimShow = !1) : (t.dimShow = !0,
    n.dimShow = !0),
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
Object.defineProperty(l.prototype, "leftArcHeight", {

    get: function() {

        return this.poly.leftArcHeight
    },
set: function(e) {

    this.poly.leftArcHeight   == =  e  ||  this.isTangency  ||  (this.poly.leftArcHeight = e,
    e = new s.AngledHexagon2Poly(this.poly.cpt, this.poly.width, this.height, this.poly.remainingHeight, this.poly.remainingWidth, this.poly.leftArcHeight, this.poly.rightArcHeight, this.poly.isTangency),
    this.frame.frameManager.recreated(e, this.view),
    this.frame.hideAssist(),
    this.view.shapeManager.refreshTotalHeight(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "rightArcHeight", {

    get: function() {

        return this.poly.rightArcHeight
    },
set: function(e) {

    this.poly.rightArcHeight   == =  e  ||  this.isTangency  ||  (this.poly.rightArcHeight = e,
    e = new s.AngledHexagon2Poly(this.poly.cpt, this.poly.width, this.height, this.poly.remainingHeight, this.poly.remainingWidth, this.poly.leftArcHeight, this.poly.rightArcHeight, this.poly.isTangency),
    this.frame.frameManager.recreated(e, this.view),
    this.frame.hideAssist(),
    this.view.shapeManager.refreshTotalHeight(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
i = l;
function l() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.AngledFrame2Settings = i
}
