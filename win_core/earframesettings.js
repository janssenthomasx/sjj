/**
 * Module: EarFrameSettings
 * Original ID: 480
 * Exports: EarFrameSettings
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
t.EarFrameSettings = void 0;
var o,
a = n(7),
s = n(11);
o = a.FrameSettings,
i(l, o),
Object.defineProperty(l.prototype, "poly", {

    get: function() {

        return this.frame.polygon
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "xFlip", {

    get: function() {

        return this.poly.xFlip
    },
set: function(e) {

    this.poly.xFlip  ! ==   e  &&  (e = this.poly.flipX(),
    this.frame.frameManager.recreated(e, this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "yFlip", {

    get: function() {

        return this.poly.yFlip
    },
set: function(e) {

    this.poly.yFlip  ! ==   e  &&  (e = this.poly.flipY(),
    this.frame.frameManager.recreated(e, this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "hasBase", {

    get: function() {

        return this.poly.hasBase
    },
set: function(e) {

    this.yFlip  ||  (this.poly.hasBase = e,
    this.poly.pullingHeight[1] = 0,
    this.frame.frameManager.recreated(this.poly, this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "pullingHeight", {

    get: function() {

        return this.poly.pullingHeight[1]
    },
set: function(e) {

    var t;
    this.hasBase  ||  this.poly.yFlip  ||  (t = this.poly.pullingHeight[1],
    e < 0  ||  e   == =  t  ||  (this.poly.pullingHeight[1] = e,
    this.frame.frameManager.recreated(this.poly, this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "earPosition", {

    get: function() {

        return this.poly.isVertical ? this.poly.yFlip ? s.Direction.Down : s.Direction.Up : this.poly.xFlip ? s.Direction.Left : s.Direction.Right
    },
enumerable: !1,
configurable: !0
}),
i = l;
function l() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.EarFrameSettings = i
}
