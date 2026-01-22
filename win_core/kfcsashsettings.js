/**
 * Module: KfcSashSettings
 * Original ID: 466
 * Exports: KfcSashSettings
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

        var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
        if (!n)
        return e;
        var r,
        i,
        o = n.call(e),
        a = [];
        try {

            for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
            a.push(r.value)
        } catch (e) {

        i = {

            error: e
        }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
,
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.KfcSashSettings = void 0;
var a = o(n(0))
,
s = n(111)
,
l = n(1);
Object.defineProperty(h.prototype, "target", {

    get: function() {

        return this.hardware.sash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "isDouble", {

    get: function() {

        return this.target.parent instanceof l.DoubleKfcSash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "jointWay", {

    get: function() {

        return this.target.jointWay
    },
set: function(e) {

    this.target.jointWay = e,
    this.target.updatePoly(),
    this.target.draw(this.view),
    l.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "openDirection", {

    get: function() {

        return this.hardware.openDirection
    },
set: function(e) {

    this.hardware.openDirection  ! ==   e  &&  (this.hardware.openDirection = e,
    this.hardware.handle.autoOffset = !0,
    this.hardware.updatePoly(),
    this.hardware.draw(this.view),
    this.broadcastTopViewChange(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "openToward", {

    get: function() {

        return this.hardware.openToward
    },
set: function(e) {

    this.hardware.openToward  ! ==   e  &&  (this.hardware.openToward = e,
    this.hardware.indicator.updatePoly(),
    this.target.draw(this.view),
    this.broadcastTopViewChange(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "offvecEnabled", {

    get: function() {

        return this.target.offvecEnabled
    },
set: function(e) {

    (this.target.offvecEnabled = e)  ||  (this.hasOffset = !1)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "hasOffset", {

    get: function() {

        return !this.target.offvec.equalTo(a.default.vector())
    },
set: function(e) {

    e  ||  (this.target.translate(this.target.offvec.invert()),
    this.target.hideAssist(),
    this.target.offvec = a.default.vector(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "opened", {

    get: function() {

        return this.target.opened
    },
set: function(e) {

    this.target.opened  ! ==   e  &&  (this.target.opened = e,
    this.target.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "handleTypeList", {

    get: function() {

        return i(l.HardwareShapeCreator.Ins.doorHandles)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "handleType", {

    get: function() {

        return this.hardware.handleType
    },
set: function(e) {

    this.hardware.handleType = e,
    this.hardware.sash.updatePoly(),
    this.target.draw(this.view),
    l.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "hingeType", {

    get: function() {

        return this.hardware.hingeType
    },
set: function(e) {

    this.hardware.hingeType = e,
    this.hardware.updatePoly(),
    this.target.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "hingesCount", {

    get: function() {

        return this.hardware.hingeCount
    },
set: function(e) {

    this.hardware.hingeCount = e,
    this.hardware.updatePoly(),
    this.target.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "hingesHidden", {

    get: function() {

        return 0   == =  this.hardware.hingeCount
    },
set: function(e) {

    this.hardware.hingeCount = e ? 0 : 2,
    this.hardware.updatePoly(),
    this.target.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "dimToGroundHidden", {

    get: function() {

        return this.hardware.dimToGroundHidden
    },
set: function(e) {

    e  ! ==   this.hardware.dimToGroundHidden  &&  (this.hardware.dimToGroundHidden = e,
    this.hardware.updatePoly(),
    this.target.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "largeUpDownSize", {

    get: function() {

        return this.target.largeUpDownSize
    },
set: function(e) {

    this.target.largeUpDownSize = e,
    this.target.updatePoly(),
    this.target.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "asFixedWidthSash", {

    get: function() {

        return -1  ! ==   this.target.fixedWidth
    },
set: function(e) {

    var t, n, r;
    this.isDouble  &&  (n = (t = this.target).parent,
    r = t.polygon.box,
    t.fixedWidth = e ? r.xmax - r.xmin : -1,
    e  &&  (n.sashes.find((function(e) {

        return e  ! ==   t
    }
)).fixedWidth = -1),
n.updatePoly(),
n.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "pullingHeight", {

    get: function() {

        if (this.isDouble)
        return 0;
        var e = this.target.topFrame.mulManager.splitter.getPullingHeight(this.target.polyId);
        return e ? e.height : 0
    },
set: function(e) {

    var t;
    this.isDouble  ||  ((t = this.target.topFrame).mulManager.splitter.setPullingHeight(this.target.polyId, e),
    t.updateFrame(),
    t.draw(this.view),
    this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "allowPullingHeightSet", {

    get: function() {

        return !this.isDouble  &&  this.target.topFrame.mulManager.splitter.allowPullingHeight(this.target.polygon)
    },
enumerable: !1,
configurable: !0
}),
h.prototype.broadcastTopViewChange = function() {

    this.view.eventBus.emit({

        type: s.EventType.top_view_change,
        payload: {

            view: this.view,
            frame: this.target.topFrame
        }
})
}
,
n = h;
function h(e, t) {

    this.hardware = e,
    this.view = t
}
t.KfcSashSettings = n
}
