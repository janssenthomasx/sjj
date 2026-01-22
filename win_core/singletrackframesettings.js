/**
 * Module: SingleTrackFrameSettings
 * Original ID: 481
 * Exports: SingleTrackFrameSettings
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
t.SingleTrackFrameSettings = void 0;
var o,
a = n(11),
s = n(2);
o = n(7).FrameSettings,
i(l, o),
Object.defineProperty(l.prototype, "poly", {

    get: function() {

        return this.frame.polygon
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "ejwIds", {

    get: function() {

        return this.poly.validEjwIds
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "hidden", {

    get: function() {

        return this.poly.hidden
    },
set: function(e) {

    this.poly.hidden  ! ==   e  &&  (this.poly.hidden = e,
    this.poly.pullingHeight = new Map,
    this.frame.frameManager.ejw = [],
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

        return 1   == =  this.poly.hidden.length  &&  this.poly.pullingHeight.get(this.poly.hidden[0])  ||  0
    },
set: function(e) {

    this.poly.pullingHeight.set(a.Direction.Down, e),
    this.frame.frameManager.ejw = [],
    this.frame.frameManager.recreated(this.poly, this.view),
    this.frame.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "jointWay", {

    get: function() {

        return 0  ! ==   this.ejwIds.length  &&  this.frame.frameManager.getJointWay(this.ejwIds[0])  ||  s.EdgeJointWay.Default
    },
set: function(e) {

    var t = this;
    this.ejwIds.forEach((function(n) {

        return t.frame.frameManager.ejw[n] = e
    }
)),
this.frame.frameManager.recreated(this.frame.polygon, this.view),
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
t.SingleTrackFrameSettings = i
}
