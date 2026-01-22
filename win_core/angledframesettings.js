/**
 * Module: AngledFrameSettings
 * Original ID: 502
 * Exports: AngledFrameSettings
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
t.AngledFrameSettings = void 0;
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

    var t;
    this.poly.height - this.poly.remainingHeight  >=  e  ||  (t = this.poly.height - e,
    t = new s.AngledHexagonPoly(this.poly.cpt, this.poly.width, e, this.poly.remainingWidth, this.poly.remainingHeight - t),
    this.frame.frameManager.recreated(t, this.view),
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
t.AngledFrameSettings = i
}
