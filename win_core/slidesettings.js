/**
 * Module: SlideSettings
 * Original ID: 474
 * Exports: LockType, SlideSettings, Crescent
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.LockType = t.SlideSettings = void 0;
var i,
o = r(n(0)),
a = n(7),
s = n(13),
l = n(1);
Object.defineProperty(h.prototype, "target", {

    get: function() {

        return this.slide
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "jointWay", {

    get: function() {

        return this.slide.jointWay
    },
set: function(e) {

    this.slide.jointWay = e,
    this.slide.updatePoly(),
    this.slide.draw(this.view),
    l.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "appliedOptionIndex", {

    get: function() {

        return this.slide.appliedOptionIndex
    },
set: function(e) {

    e  ! ==   this.slide.appliedOptionIndex  &&  (this.slide.appliedOptionIndex = e,
    this.slide.asPtDoor = !1,
    this.slide.emptyAreaSize = -1,
    this.slide.updatePoly(),
    this.slide.draw(this.view),
    this.view.eventBus.emit({

        type: a.EventType.structure_changed,
        payload: void 0
    }),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "emptyTrackAppended", {

    get: function() {

        return this.slide.emptyTrackAppended
    },
set: function(e) {

    this.slide.emptyTrackAppended = e,
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "lockHidden", {

    get: function() {

        return !this.slide.hardwares.filter((function(e) {

            return e.hardwareShape   == =  l.HardwareShape.Lock
        }
)).some((function(e) {

    return !e.hidden
}
))
},
set: function(e) {

    var t = this;
    this.slide.hardwares.filter((function(e) {

        return e.hardwareShape   == =  l.HardwareShape.Lock
    }
)).forEach((function(n) {

    n.hidden = e,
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
Object.defineProperty(h.prototype, "crescentLockHidden", {

    get: function() {

        return !this.slide.hardwares.filter((function(e) {

            return e.hardwareShape   == =  l.HardwareShape.Lock2
        }
)).some((function(e) {

    return !e.hidden
}
))
},
set: function(e) {

    var t = this;
    this.slide.hardwares.filter((function(e) {

        return e.hardwareShape   == =  l.HardwareShape.Lock2
    }
)).forEach((function(n) {

    n.hidden = e,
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
Object.defineProperty(h.prototype, "handleType", {

    get: function() {

        return this.slide.sashes[0].hardwareManager.handleType
    },
set: function(e) {

    this.slide.sashes.forEach((function(t) {

        t.hardwareManager.handleType = e
    }
)),
this.slide.updatePoly(),
this.slide.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "handleHidden", {

    get: function() {

        return this.slide.sashes[0].hardwareManager.handleForSlide.hidden
    },
set: function(e) {

    this.slide.sashes.forEach((function(t) {

        t.hardwareManager.handleForSlide.hidden = e
    }
)),
this.slide.updatePoly(),
this.slide.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "pullupEnabled", {

    get: function() {

        return this.slide.sashes[0].hardwareManager.pullupEnabled
    },
set: function(e) {

    var t = this;
    e  ! ==   this.slide.pullupEnabled  &&  (this.slide.pullupEnabled = e,
    this.slide.sashes.forEach((function(e) {

        e.hardwareManager.isVertical  ||  ((e = e.hardwareManager.indicatorForSlide).updatePoly(),
        e.draw(t.view))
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

        return this.slide.offvecEnabled
    },
set: function(e) {

    (this.slide.offvecEnabled = e)  ||  (this.hasOffset = !1)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "hasOffset", {

    get: function() {

        return !this.slide.offvec.equalTo(o.default.vector())
    },
set: function(e) {

    e  ||  (this.slide.translate(this.slide.offvec.invert()),
    this.slide.hideAssist(),
    this.slide.offvec = o.default.vector(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "isDoor", {

    get: function() {

        return this.slide.isDoor
    },
set: function(e) {

    this.slide.isDoor = e,
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "asPtDoor", {

    get: function() {

        return this.target.asPtDoor
    },
set: function(e) {

    var t = this;
    this.target.asPtDoor = e,
    this.target.sashes.forEach((function(e) {

        e.hardwareManager.openDirection = e.columnIndex < 2 ? s.OpenDirection.Left : s.OpenDirection.Right,
        e.hardwareManager.locks.forEach((function(e) {

            return e.edgeIndex = -1
        }
)),
e.updatePoly(),
e.draw(t.view)
}
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "emptyAreaSize", {

    get: function() {

        return this.target.emptyAreaSize
    },
set: function(e) {

    this.target.emptyAreaSize = e,
    this.target.updatePoly(),
    this.target.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "hasEmptyArea", {

    get: function() {

        return 0 < this.target.emptyAreas.length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "defaultLockType", {

    get: function() {

        return !this.lockHidden  &&  (this.crescentLockHidden,
        !0)
    },
set: function(e) {

    this.defaultLockType  ! ==   e  &&  (e ? (this.lockHidden = !1,
    this.crescentLockHidden = !0) : (this.lockHidden = !0,
    this.crescentLockHidden = !1))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "lockType", {

    get: function() {

        return this.lockHidden ? this.crescentLockHidden ? void 0 : i.Crescent : i.Default
    },
set: function(e) {

    this.lockHidden = !0,
    this.crescentLockHidden = !0,
    e   == =  i.Default ? this.lockHidden = !1 : e   == =  i.Crescent  &&  (this.crescentLockHidden = !1)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "lockCode", {

    get: function() {

        return this.target.sashes[0].attrs.lockCode  ||  ""
    },
set: function(e) {

    this.target.sashes.forEach((function(t) {

        t.attrs.lockCode = e
    }
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "lockName", {

    get: function() {

        return this.target.sashes[0].attrs.lockName  ||  ""
    },
set: function(e) {

    this.target.sashes.forEach((function(t) {

        t.attrs.lockName = e
    }
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "truncateFrame", {

    get: function() {

        return this.slide.truncateFrame
    },
set: function(e) {

    var t = this.slide;
    t.truncateFrame = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(h.prototype, "locksSameHeight", {

    get: function() {

        return this.slide.locksSameHeight
    },
set: function(e) {

    this.locksSameHeight  ! ==   e  &&  (this.slide.locksSameHeight = e)
},
enumerable: !1,
configurable: !0
}),
n = h;
function h(e, t) {

    this.slide = e,
    this.view = t
}
t.SlideSettings = n,
(t = i = t.LockType  ||  (t.LockType = {
})).Default = "Default",
t.Crescent = "Crescent"
}
