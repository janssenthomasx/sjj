/**
 * Module: TrapezoidFrameSettings
 * Original ID: 484
 * Exports: TrapezoidFrameSettings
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
t.TrapezoidFrameSettings = void 0;
var o;
o = n(7).FrameSettings,
i(a, o),
Object.defineProperty(a.prototype, "poly", {

    get: function() {

        return this.frame.polygon
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(a.prototype, "direction", {

    get: function() {

        return this.poly.direction
    },
set: function(e) {

    this.poly.direction  ! ==   e  &&  (this.poly.turnTo(e),
    this.frame.frameManager.recreated(this.poly, this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
i = a;
function a() {

    return null  ! ==   o  &&  o.apply(this, arguments)  ||  this
}
t.TrapezoidFrameSettings = i
}
