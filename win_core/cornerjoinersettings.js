/**
 * Module: CornerJoinerSettings
 * Original ID: 479
 * Exports: CornerJoinerSettings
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
t.CornerJoinerSettings = void 0;
var o,
a = n(7),
s = n(1);
o = a.CoupleSettings,
i(l, o),
Object.defineProperty(l.prototype, "sizeDimHidden", {

    get: function() {

        return this.cornerJoiner.profileSizeTextHidden
    },
set: function(e) {

    this.cornerJoiner.profileSizeTextHidden  ! ==   e  &&  (this.cornerJoiner.profileSizeTextHidden = e,
    this.cornerJoiner.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "angle", {

    get: function() {

        return this.cornerJoiner.skewAngle
    },
set: function(e) {

    e < 0  ||  270 < e  ||  this.angle  ! ==   e  &&  (this.cornerJoiner.updateSkewAngle(e, this.view, s.SkewPartEnum.TopView),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "size", {

    get: function() {

        return this.couple.profileSize
    },
set: function(e) {

    !e  ||  isNaN(e)  ||  e < 1  ||  this.size  ! ==   e  &&  (this.couple.profileSize = e,
    this.couple.resize(this.couple.size),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "drawMode", {

    get: function() {

        return this.cornerJoiner.drawMode
    },
set: function(e) {

    this.cornerJoiner.drawMode = e,
    this.couple.resize(this.couple.size),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "squareCorner", {

    get: function() {

        return this.cornerJoiner.squareCorner
    },
set: function(e) {

    this.cornerJoiner.squareCorner = e,
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "panoramicCorner", {

    get: function() {

        return this.cornerJoiner.panoramicCorner
    },
set: function(e) {

    this.cornerJoiner.panoramicCorner = e;
    var t = this.cornerJoiner.params.cornerJoiner;
    e ? (t = 1e-5,
    this.sizeDimHidden = !0) : this.sizeDimHidden = !1,
    this.couple.profileSize = t,
    this.couple.resize(this.couple.size),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
i = l;
function l(e, t) {

    return t = o.call(this, e, t)  ||  this,
    t.cornerJoiner = e,
    t
}
t.CornerJoinerSettings = i
}
