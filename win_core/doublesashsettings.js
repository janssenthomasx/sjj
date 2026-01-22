/**
 * Module: DoubleSashSettings
 * Original ID: 468
 * Exports: DoubleSashSettings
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
t.DoubleSashSettings = void 0;
var a = o(n(0))
,
s = n(7)
,
l = n(1);
Object.defineProperty(h.prototype, "target", {

    get: function() {

        return this.doubleSash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "jointWay", {

    get: function() {

        return this.doubleSash.jointWay
    },
set: function(e) {

    this.doubleSash.jointWay = e,
    this.doubleSash.updatePoly(),
    this.doubleSash.draw(this.view),
    l.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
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
Object.defineProperty(h.prototype, "openToward", {

    get: function() {

        return this.doubleSash.openToward
    },
set: function(e) {

    this.doubleSash.openToward  ! ==   e  &&  (this.doubleSash.openToward = e,
    this.view.eventBus.emit({

        type: s.EventType.turning_detect,
        payload: {

            frame: this.doubleSash.topFrame
        }
}),
this.doubleSash.updatePoly(),
this.doubleSash.draw(this.view),
this.view.eventBus.emit({

    type: s.EventType.top_view_change,
    payload: {

        view: this.view,
        frame: this.doubleSash.topFrame
    }
}),
l.Glass.calcSerial(this.view.shapeManager.shapem),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "hingeCount", {

    get: function() {

        return this.doubleSash.sashes[0].hardwareManager.hingeCount
    },
set: function(e) {

    var t = this;
    this.hingeCount  ! ==   e  &&  (this.doubleSash.sashes.forEach((function(n) {

        var r = n.hardwareManager;
        r.hingeCount = e,
        r.hinges.forEach((function(e) {

            e.autoOffset = !0,
            e.updatePoly()
        }
)),
n.draw(t.view)
}
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "handleTypeList", {

    get: function() {

        return i(l.HardwareShapeCreator.Ins.windowHandles, l.HardwareShapeCreator.Ins.doorHandles)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "handleType", {

    get: function() {

        return this.target.sashes[0].hardwareManager.handleType
    },
set: function(e) {

    var t = this;
    this.target.sashes.forEach((function(n) {

        n.hardwareManager.handleType = e,
        n.updatePoly(),
        n.draw(t.view)
    }
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "hingeType", {

    get: function() {

        return this.doubleSash.sashes[0].hardwareManager.hingeType
    },
set: function(e) {

    var t = this;
    this.hingeType  ! ==   e  &&  (this.doubleSash.sashes.forEach((function(n) {

        n = n.hardwareManager,
        n.hingeType = e,
        n.hinges.forEach((function(e) {

            e.updatePoly(),
            e.draw(t.view)
        }
))
}
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "offvecEnabled", {

    get: function() {

        return this.doubleSash.offvecEnabled
    },
set: function(e) {

    (this.doubleSash.offvecEnabled = e)  ||  (this.hasOffset = !1)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "hasOffset", {

    get: function() {

        return !this.doubleSash.offvec.equalTo(a.default.vector())
    },
set: function(e) {

    e  ||  (this.doubleSash.translate(this.doubleSash.offvec.invert()),
    this.doubleSash.hideAssist(),
    this.doubleSash.offvec = a.default.vector(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "isDoor", {

    get: function() {

        return this.doubleSash.isDoor
    },
set: function(e) {

    var t = this;
    this.doubleSash.isDoor = e,
    this.doubleSash.sashes.forEach((function(n, r) {

        n.isDoor = e,
        n.hardwareManager.handleType = e ? l.HardwareShape.Handle2 : l.HardwareShape.Handle,
        n.hardwareManager.handle.hidden = !!e  &&  0   == =  r,
        n.hardwareManager.hingeCount = e ? 3 : 0,
        n.updatePoly(),
        n.draw(t.view)
    }
)),
this.view.refresh(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "withTurningFrame", {

    get: function() {

        return this.doubleSash.withTurningFrame
    },
set: function(e) {

    this.doubleSash.withTurningFrame = e,
    this.doubleSash.updatePoly(),
    this.doubleSash.draw(this.view);
    var t = this.doubleSash.siblingSash;
    t  &&  (t.withTurningFrame = e,
    t.updatePoly(),
    t.draw(this.view)),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "truncateFrame", {

    get: function() {

        return this.doubleSash.truncateFrame
    },
set: function(e) {

    var t = this.doubleSash;
    t.truncateFrame = e,
    t.updatePoly(),
    t.draw(this.view),
    t = t.siblingSash,
    t  &&  (t.truncateFrame = e,
    t.updatePoly(),
    t.draw(this.view)),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "pullingHeight", {

    get: function() {

        var e = this.doubleSash.topFrame.mulManager.splitter.getPullingHeight(this.doubleSash.polyId);
        return e ? e.height : 0
    },
set: function(e) {

    var t = this.doubleSash.topFrame;
    t.mulManager.splitter.setPullingHeight(this.doubleSash.polyId, e),
    t.updateFrame(),
    t.draw(this.view),
    this.view.refresh()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "allowPullingHeightSet", {

    get: function() {

        return this.doubleSash.topFrame.mulManager.splitter.allowPullingHeight(this.doubleSash.polygon)
    },
enumerable: !1,
configurable: !0
}),
n = h;
function h(e, t) {

    this.doubleSash = e,
    this.view = t
}
t.DoubleSashSettings = n
}
