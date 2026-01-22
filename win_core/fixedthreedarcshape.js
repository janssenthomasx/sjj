/**
 * Module: FixedThreedArcShape
 * Original ID: 497
 * Exports: ThreedArcFrameSettings, FixedThreedArcShape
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
t.ThreedArcFrameSettings = t.FixedThreedArcShape = void 0;
var o,
a = n(7);
(n = o = t.FixedThreedArcShape  ||  (t.FixedThreedArcShape = {
})).quarter = "quarter",
n.half = "half";
var s;
s = a.FrameSettings,
i(l, s),
Object.defineProperty(l.prototype, "arcFaceInner", {

    get: function() {

        return this.frame.arcFaceInner
    },
set: function(e) {

    this.frame.arcFaceInner = e,
    this.frame.updatePoly(),
    this.frame.draw(this.view)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "fixedShape", {

    set: function(e) {

        var t = this.frame
        , n = 0;
        switch (e) {

            case o.quarter:
            n = t.threedChordLength / Math.sqrt(2),
            t.updateChordHeight((1 - Math.sqrt(2) / 2) * n);
            break;
            case o.half:
            n = t.threedChordLength / 2,
            t.updateChordHeight(n)
        }
    this.frame.draw(this.view),
    t.view.mometoManager.checkPoint(),
    t.view.refresh()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "shortArcDim", {

    get: function() {

        return this.frame.shortArcDim
    },
set: function(e) {

    this.frame.shortArcDim = e,
    this.frame.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "frameDepth", {

    get: function() {

        return this.frame.depthStruct.frame
    },
set: function(e) {

    e = Number(e),
    Number.isNaN(e)  ||  (this.frame.depthStruct.frame = e,
    this.frame.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "fixedBeadDepth", {

    get: function() {

        return this.frame.depthStruct.fixedBead
    },
set: function(e) {

    e = Number(e),
    Number.isNaN(e)  ||  (this.frame.depthStruct.fixedBead = e,
    this.frame.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "sashDepth", {

    get: function() {

        return this.frame.depthStruct.sash.join(", ")
    },
set: function(e) {

    "string"  ==  typeof e ? (this.frame.depthStruct.sash = e.split(", ").map((function(e) {

        return e = Number(e),
        Number.isNaN(e) ? 0 : e
    }
)),
this.frame.view.mometoManager.checkPoint()) : (e = Number(e),
Number.isNaN(e)  ||  (this.frame.depthStruct.sash = [e]))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "fixedDepth", {

    get: function() {

        return this.frame.depthStruct.fixed
    },
set: function(e) {

    e = Number(e),
    Number.isNaN(e)  ||  (this.frame.depthStruct.fixed = e,
    this.frame.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "sashGlassDepth", {

    get: function() {

        return this.frame.depthStruct.sashGlass
    },
set: function(e) {

    e = Number(e),
    Number.isNaN(e)  ||  (this.frame.depthStruct.sashGlass = e,
    this.frame.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
i = l;
function l(e, t) {

    var n = s.call(this, e, t)  ||  this;
    return n.frame = e,
    n.view = t,
    n
}
t.ThreedArcFrameSettings = i
}
