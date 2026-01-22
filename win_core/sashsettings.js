/**
 * Module: SashSettings
 * Original ID: 465
 * Exports: SashSettings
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
t.SashSettings = void 0;
var a = o(n(0))
,
s = n(7)
,
l = n(11)
,
h = n(1)
,
c = n(13);
Object.defineProperty(u.prototype, "target", {

    get: function() {

        return this.manager.sash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isPush", {

    get: function() {

        return this.manager instanceof c.PushSashHardwareManager
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isKfc", {

    get: function() {

        return this.manager.sash instanceof h.KfcSash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isDouble", {

    get: function() {

        return this.isPush  &&  this.target.parent instanceof h.DoubleSash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isSlide", {

    get: function() {

        return this.manager instanceof c.SlideHardwareManager
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isVerticalSlide", {

    get: function() {

        return !!this.isSlide  &&  this.target.parent.appliedOption.isVerticalSlide
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isFold", {

    get: function() {

        return this.manager instanceof c.FoldHardwareManager
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isShade", {

    get: function() {

        return 0 < this.sash.mulManager.shades.length
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "opened", {

    get: function() {

        return !!this.isPush  &&  this.sash.opened
    },
set: function(e) {

    var t = this.sash;
    t.opened  ! ==   e  &&  (t.opened = e,
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "jointWay", {

    get: function() {

        return this.sash.jointWay
    },
set: function(e) {

    this.sash.jointWay = e,
    this.sash.updatePoly(),
    this.sash.draw(this.view),
    h.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "handlePosition", {

    get: function() {

        return this.isPush ? this.sashHardware.handle.handlePosition : a.default.point()
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "offvecEnabled", {

    get: function() {

        return this.sash.offvecEnabled
    },
set: function(e) {

    (this.sash.offvecEnabled = e)  ||  (this.hasOffset = !1)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "hasOffset", {

    get: function() {

        return !this.manager.sash.offvec.equalTo(a.default.vector())
    },
set: function(e) {

    var t = this;
    e  ||  (this.sash.translate(this.sash.offvec.invert()),
    this.sash.offvec = a.default.vector(),
    this.sash.updatePoly(),
    this.sash.draw(this.view),
    this.sash.hideAssist(),
    this.sash.topFrame.sashManager.sashes.filter((function(e) {

        return e  ! ==   t.sash  &&  e.type   == =  h.ShapeType.Screen
    }
)).filter((function(e) {

    return e.polyId.equalTo(t.sash.polyId)
}
)).forEach((function(e) {

    return e.draw(t.view)
}
)),
h.Glass.calcSerial(this.view.shapeManager.shapem),
this.broadcastTopViewChange(),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "openDirection", {

    get: function() {

        return this.manager.openDirection
    },
set: function(e) {

    this.manager.openDirection  ! ==   e  &&  (this.sash instanceof h.PushSash  &&  (0  <=  [c.OpenDirection.Up, c.OpenDirection.Down].indexOf(e)  &&  -1   == =  [c.OpenDirection.Up, c.OpenDirection.Down].indexOf(this.openDirection)  ||  -1   == =  [c.OpenDirection.Up, c.OpenDirection.Down].indexOf(e)  &&  0  <=  [c.OpenDirection.Up, c.OpenDirection.Down].indexOf(this.openDirection))  &&  (this.sashHardware.hinges.forEach((function(e) {

        return e.autoOffset = !0
    }
)),
this.sashHardware.handle.autoOffset = !0),
this.manager.openDirection = e,
this.sash instanceof h.SlideSash  &&  this.sash.host.asPtDoor ? (this.sash.updatePoly(),
this.sash.draw(this.view)) : (this.manager.updatePoly(),
this.manager.draw(this.view),
this.opened  &&  this.sash.draw(this.view)),
this.broadcastHandleChange(),
this.broadcastTopViewChange(),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "openToward", {

    get: function() {

        return this.isPush ? this.sashHardware.openToward : c.OpenToward.Outward
    },
set: function(e) {

    this.sashHardware.openToward  ! ==   e  &&  (this.sashHardware.openToward = e,
    this.sashHardware.indicator.updatePoly(),
    this.sash instanceof h.PushSash  &&  this.sash.isStandalone  &&  this.view.eventBus.emit({

        type: s.EventType.turning_detect,
        payload: {

            frame: this.sash.topFrame
        }
}),
this.sash.draw(this.view),
this.broadcastTopViewChange(),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "openMode", {

    get: function() {

        return this.manager.openDirection
    },
set: function(e) {

    var t = this.openToward;
    this.openDirection = e,
    this.openToward = t
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "multiLockPoints", {

    get: function() {

        return !!this.isPush  &&  this.sashHardware.multiLockPoints
    },
set: function(e) {

    this.sashHardware.multiLockPoints = e,
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "openDegree", {

    get: function() {

        return this.isPush ? this.sash.openDegree : -1
    },
set: function(e) {

    this.sash.openDegree = e,
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "hingeType", {

    get: function() {

        return this.isPush ? this.sashHardware.hingeType : h.HardwareShape.Hinge
    },
set: function(e) {

    var t = this;
    this.sashHardware.hingeType = e,
    this.sashHardware.hinges.forEach((function(e) {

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
Object.defineProperty(u.prototype, "hingeCount", {

    get: function() {

        return this.isPush ? this.sashHardware.hingeCount : -1
    },
set: function(e) {

    this.sashHardware.hingeCount  ! ==   e  &&  (this.sashHardware.hingeCount = e,
    this.sashHardware.hinges.forEach((function(e) {

        return e.autoOffset = !0
    }
)),
this.sashHardware.updatePoly(),
this.sash.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "autoHingeOffsets", {

    get: function() {

        return !!this.isPush  &&  !this.sashHardware.hinges.some((function(e) {

            return !e.autoOffset
        }
))
},
set: function(e) {

    this.autoHingeOffsets  ! ==   e  &&  (this.sashHardware.hinges.forEach((function(t) {

        return t.autoOffset = e
    }
)),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "hingeOffsets", {

    get: function() {

        if (!this.isPush)
        return [];
        var e = this.sashHardware.hingeEdge;
        return this.sashHardware.hinges.map((function(t) {

            return t.offset - e.length / 2
        }
))
},
set: function(e) {

    var t;
    this.isSameArray(e, this.hingeOffsets)  ||  e.length  ! ==   this.sashHardware.hingeCount  ||  (t = this.sashHardware.hingeEdge,
    this.sashHardware.hinges.forEach((function(n, r) {

        n.offset = e[r] + t.length / 2,
        n.updatePoly()
    }
)),
this.sash.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "handleTypeList", {

    get: function() {

        return this.isPush ? i(h.HardwareShapeCreator.Ins.windowHandles, h.HardwareShapeCreator.Ins.doorHandles) : []
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "handleType", {

    get: function() {

        return this.isPush ? this.sashHardware.handleType : h.HardwareShape.Handle
    },
set: function(e) {

    this.sashHardware.handleType = e,
    this.sash.updatePoly(),
    this.sash.draw(this.view),
    h.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "autoHandleOffset", {

    get: function() {

        return !!this.isPush  &&  this.sashHardware.handle.autoOffset
    },
set: function(e) {

    this.sashHardware.handle.autoOffset  ! ==   e  &&  (this.sashHardware.handle.autoOffset = e,
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "handleOffset", {

    get: function() {

        return this.isPush ? this.round(this.sashHardware.handle.offset) : -1
    },
set: function(e) {

    this.isSame(this.sashHardware.handle.offset, e)  ||  (this.sashHardware.handle.offset = e,
    this.sashHardware.handle.updatePoly(),
    this.sash.draw(this.view),
    this.broadcastHandleChange(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "withTurningFrame", {

    get: function() {

        return !!this.isPush  &&  this.sash.withTurningFrame
    },
set: function(e) {

    var t;
    this.isPush  &&  ((t = this.sash).withTurningFrame = e,
    t.updatePoly(),
    t.draw(this.view),
    (t = t.siblingSash)  &&  (t.withTurningFrame = e,
    t.updatePoly(),
    t.draw(this.view)),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "truncateFrame", {

    get: function() {

        return !!this.isPush  &&  this.sash.truncateFrame
    },
set: function(e) {

    var t;
    this.isPush  &&  ((t = this.sash).truncateFrame = e,
    t.updatePoly(),
    t.draw(this.view),
    (t = t.siblingSash)  &&  (t.truncateFrame = e,
    t.updatePoly(),
    t.draw(this.view)),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "readableHandleOffset", {

    get: function() {

        return this.isPush  &&  this.sashHardware.handle instanceof h.HardwareOnEdge ? this.round(this.sashHardware.handle.readableOffset) : -1
    },
set: function(e) {

    this.sashHardware.handle instanceof h.HardwareOnEdge  &&  (this.isSame(this.sashHardware.handle.readableOffset, e)  ||  (this.sashHardware.handle.readableOffset = e,
    this.sashHardware.handle.updatePoly(),
    this.sash.draw(this.view),
    this.broadcastHandleChange(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "handleHidden", {

    get: function() {

        return !!this.isPush  &&  this.sashHardware.handle.hidden
    },
set: function(e) {

    e  ! ==   this.sashHardware.handle.hidden  &&  (this.sashHardware.handle.hidden = e,
    this.sashHardware.handle.updatePoly(),
    this.sash.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "dimToGroundHidden", {

    get: function() {

        return !(this.isPush  ||  this.isFold  ||  this.isSlide)  ||  (this.isSlide ? !this.slideHardware.hardwares.find((function(e) {

            return !e.hidden  &&  !e.dim.hidden
        }
)) : (this.isFold ? this.foldHardware : this.sashHardware).handle.dim.hidden)
},
set: function(e) {

    var t = this;
    if (this.isPush  ||  this.isFold  ||  this.isSlide) {

        if (this.isSlide) {

            this.slideHardware.hardwares.forEach((function(e) {

                return e.dim.hidden = !0
            }
    ));
    var n = this.slideHardware.hardwares.filter((function(e) {

        return !e.hidden
    }
)).pop();
return n  &&  !e  &&  (n.dim.hidden = !1),
this.slideHardware.hardwares.forEach((function(e) {

    e.dim.updatePoly(),
    e.dim.draw(t.view)
}
)),
this.view.activeLayer.batchDraw(),
void this.view.mometoManager.checkPoint()
}
(this.isFold ? [this.foldHardware.handle] : [this.sashHardware.handle]).forEach((function(n) {

    e  ! ==   n.dim.hidden  &&  (n.dim.hidden = e,
    n.dim.updatePoly(),
    n.dim.draw(t.view))
}
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
}
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "dimToSashHidden", {

    get: function() {

        return !(this.isPush  ||  this.isSlide  ||  this.isFold)  ||  (this.isSlide ? !this.slideHardware.hardwares.find((function(e) {

            return !e.hidden  &&  !e.dimToSash.hidden
        }
)) : (this.isPush ? this.sashHardware : this.foldHardware).handle.dimToSash.hidden)
},
set: function(e) {

    var t, n = this;
    if (this.isPush  ||  this.isSlide  ||  this.isFold) {

        if (this.isSlide)
        return this.slideHardware.hardwares.forEach((function(e) {

            return e.dimToSash.hidden = !0
        }
)),
(t = this.slideHardware.hardwares.filter((function(e) {

    return !e.hidden
}
)).pop())  &&  !e  &&  (t.dimToSash.hidden = !1),
this.slideHardware.hardwares.forEach((function(e) {

    e.dimToSash.updatePoly(),
    e.dimToSash.draw(n.view)
}
)),
this.view.activeLayer.batchDraw(),
void this.view.mometoManager.checkPoint();
e  ! ==   (t = (this.isPush ? this.sashHardware : this.foldHardware).handle).dimToSash.hidden  &&  (t.dimToSash.hidden = e,
t.dimToSash.updatePoly(),
t.dimToSash.draw(this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
}
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "slide", {

    get: function() {

        return this.isPush ? this.sash.slide : c.OpenDirection.None
    },
set: function(e) {

    var t;
    this.isPush  &&  ((t = this.sash).slide = e,
    t.hardwareManager.indicatorForSlide.updatePoly(),
    t.hardwareManager.indicatorForSlide.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isFixed", {

    get: function() {

        return !!this.isSlide  &&  this.sash.isFixed
    },
set: function(e) {

    var t = this.sash;
    e  ! ==   t.isFixed  &&  (t.isFixed = e,
    t.updateFixedSashToFixedGlass(),
    (t = this.sash.parent).updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "remainingWidth", {

    get: function() {

        return this.isSlide  &&  this.sash.parent ? this.sash.parent.remainingWidth : -1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "width", {

    get: function() {

        return this.isSlide ? this.sash.fixedWidth : -1
    },
set: function(e) {

    var t = this.sash;
    t.fixedWidth  ! ==   e  &&  (t.fixedWidth = e,
    (t = t.parent).updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "asFixedWidthSash", {

    get: function() {

        return !(!this.isSlide  &&  !this.isDouble)  &&  -1  ! ==   this.sash.fixedWidth
    },
set: function(e) {

    this.isSlide ? this.asFixedWidthSashInSlide = e : this.isDouble  &&  (this.asFixedWidthSashInDouble = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "asFixedWidthSashInSlide", {

    set: function(e) {

        var t, n, r;
        this.isSlide  &&  (n = (t = this.sash).polygon.box,
        (r = t.parent).setFixedWidthForColumn(e ? n.xmax - n.xmin : -1, t.columnIndex),
        r.updatePoly(),
        r.draw(this.view),
        this.view.activeLayer.batchDraw(),
        this.view.mometoManager.checkPoint())
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "asFixedWidthSashInDouble", {

    set: function(e) {

        var t, n, r;
        this.isDouble  &&  (n = (t = this.sash).parent,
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
Object.defineProperty(u.prototype, "foldLockHidden", {

    get: function() {

        return !!this.isFold  &&  this.manager.lock.hidden
    },
set: function(e) {

    var t = this.manager;
    e  ! ==   t.lock.hidden  &&  (t.lock.hidden = e,
    t.lock.updatePoly(),
    t.lock.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "slideLockHidden", {

    get: function() {

        return this.isSlide ? this.slideHardware.locks.filter((function(e) {

            return !e.hidden
        }
)).length : 0
},
set: function(e) {

    if (e  ! ==   this.slideLockHidden) {

        2 < e  &&  (e = 2);
        var t, n = this.sash, r = n.host;
        this.slideHardware.locks.forEach((function(e) {

            return n.remove(e)
        }
)),
n.hardwareManager.locks = [],
r.appliedOption.items.forEach((function(e, r) {

    e.forEach((function(e, i) {

        e  &&  n.columnIndex   == =  i  &&  n.trackIndex   == =  r  &&  (t = e)
    }
))
}
));
var i = n.parent.expandHorizontally ? [l.Direction.Left, l.Direction.Right] : [l.Direction.Up, l.Direction.Down];
1   == =  e  &&  t  &&  1   == =  t.defaultLocks.length  &&  (i = t.defaultLocks);
for (var o = 0; o < e; o++) {

    var a = h.Handle.lock(this.slideHardware);
    a.edgeIndex = l.EdgeFinder.Instance.findIndex(i[o], n.polygon),
    a.updatePoly(),
    a.draw(this.view),
    this.slideHardware.locks.push(a)
}
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
}
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "crescentLockShown", {

    get: function() {

        return this.isSlide ? this.slideHardware.lock2s.filter((function(e) {

            return !e.hidden
        }
)).length : 0
},
set: function(e) {

    if (e  ! ==   this.crescentLockShown) {

        2 < e  &&  (e = 2);
        var t, n = this.sash, r = n.host;
        this.slideHardware.lock2s.forEach((function(e) {

            return n.remove(e)
        }
)),
n.hardwareManager.lock2s = [],
r.appliedOption.items.forEach((function(e, r) {

    e.forEach((function(e, i) {

        e  &&  n.columnIndex   == =  i  &&  n.trackIndex   == =  r  &&  (t = e)
    }
))
}
));
var i = n.parent.expandHorizontally ? [l.Direction.Left, l.Direction.Right] : [l.Direction.Up, l.Direction.Down];
1   == =  e  &&  t  &&  1   == =  t.crescentLocks.length  &&  (i = t.crescentLocks);
for (var o = 0; o < e; o++) {

    var a = h.Handle.lock2(this.slideHardware);
    a.edgeIndex = l.EdgeFinder.Instance.findIndex(i[o], n.polygon),
    a.updatePoly(),
    a.draw(this.view),
    this.slideHardware.lock2s.push(a)
}
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
}
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "locksCount", {

    get: function() {

        if (!this.isSlide)
        return 0;
        var e = this.slideLockHidden
        , t = this.crescentLockShown;
        return e  ||  t
    },
set: function(e) {

    this.isSlide  &&  (this.sash.host.hardwares.filter((function(e) {

        return e.hardwareShape   == =  h.HardwareShape.Lock2
    }
)).some((function(e) {

    return !e.hidden
}
)) ? this.crescentLockShown = e : this.slideLockHidden = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "slideHandleType", {

    get: function() {

        return this.isSlide ? this.slideHardware.handleType : h.HardwareShape.HandleForSlide
    },
set: function(e) {

    e  ! ==   this.slideHardware.handleForSlide.hardwareShape  &&  (this.slideHardware.handleType = e,
    (e = this.sash.host).updatePoly(),
    e.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "slideHandleHidden", {

    get: function() {

        return !!this.isSlide  &&  this.slideHardware.handleForSlide.hidden
    },
set: function(e) {

    e  ! ==   this.slideHardware.handleForSlide.hidden  &&  (this.slideHardware.handleForSlide.hidden = e,
    this.slideHardware.handleForSlide.updatePoly(),
    this.sash.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "slidePullupEnabled", {

    get: function() {

        return !!this.isSlide  &&  this.slideHardware.pullupEnabled
    },
set: function(e) {

    e  ! ==   this.slideHardware.pullupEnabled  &&  (this.slideHardware.isVertical  ||  (this.slideHardware.pullupEnabled = e,
    this.slideHardware.updatePoly(),
    this.slideHardware.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "lockCode", {

    get: function() {

        return this.isSlide  &&  this.sash.attrs.lockCode  ||  ""
    },
set: function(e) {

    this.isSlide  &&  (this.sash.attrs.lockCode = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "lockName", {

    get: function() {

        return this.isSlide  &&  this.sash.attrs.lockName  ||  ""
    },
set: function(e) {

    this.isSlide  &&  (this.sash.attrs.lockName = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "decorationLock", {

    get: function() {

        return this.isSlide  &&  this.sash.attrs.decorationLock  ||  !1
    },
set: function(e) {

    this.isSlide  &&  (this.sash.attrs.decorationLock = e)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "handleForFoldHidden", {

    get: function() {

        return !!this.isFold  &&  this.foldHardware.handleForFold.hidden
    },
set: function(e) {

    this.isFold  &&  (this.foldHardware.handleForFold.hidden = e,
    this.foldHardware.handleForFold.updatePoly(),
    this.sash.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "handleForFoldOffset", {

    get: function() {

        return this.isFold ? this.round(this.foldHardware.handleForFold.offset) : -1
    },
set: function(e) {

    this.isSame(this.foldHardware.handleForFold.offset, e)  ||  (this.foldHardware.handleForFold.offset = e,
    this.foldHardware.handleForFold.updatePoly(),
    this.sash.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "shadeHandleType", {

    get: function() {

        var e = this.sash.mulManager.shades.slice().pop();
        return e ? e.handleType : h.ShadeHandleType.None
    },
set: function(e) {

    var t = this;
    this.sash.mulManager.shades.forEach((function(n) {

        n.handleType  ! ==   e  &&  (n.handleType = e,
        n.updatePoly(),
        n.draw(t.view))
    }
)),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isDoor", {

    get: function() {

        return !!this.isPush  &&  (this.isFold,
        this.sash.isDoor)
    },
set: function(e) {

    var t;
    this.isDoor  ! ==   e  &&  this.isPush  &&  (this.isFold ? this.sash.isDoor = e : ((t = this.sash).isDoor = e,
    t.hardwareManager.handleType = e ? h.HardwareShape.Handle2 : h.HardwareShape.Handle,
    t.hardwareManager.hingeCount = e ? 3 : 0,
    t.updatePoly(),
    t.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "pullingHeight", {

    get: function() {

        if (this.isDouble  ||  this.isFold  ||  this.isSlide)
        return 0;
        var e = this.sash.topFrame.mulManager.splitter.getPullingHeight(this.sash.polyId);
        return e ? e.height : 0
    },
set: function(e) {

    var t;
    this.isDouble  ||  this.isFold  ||  this.isSlide  ||  ((t = this.sash.topFrame).mulManager.splitter.setPullingHeight(this.sash.polyId, e),
    t.updateFrame(),
    t.draw(this.view),
    this.view.refresh())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "allowPullingHeightSet", {

    get: function() {

        return !(this.isDouble  ||  this.isFold  ||  this.isSlide)  &&  this.sash.topFrame.mulManager.splitter.allowPullingHeight(this.sash.polygon)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "sash", {

    get: function() {

        return this.manager.sash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "sashHardware", {

    get: function() {

        return this.manager
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "slideHardware", {

    get: function() {

        return this.manager
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "foldHardware", {

    get: function() {

        return this.manager
    },
enumerable: !1,
configurable: !0
}),
u.prototype.round = function(e) {

    return Math.round(e)
}
,
u.prototype.isSame = function(e, t) {

    return a.default.Utils.LT(Math.abs(e - t), .5)
}
,
u.prototype.isSameArray = function(e, t) {

    if (e.length  ! ==   t.length)
    return !1;
    for (var n = !0, r = 0; r < e.length; r++)
    if (!this.isSame(e[r], t[r])) {

        n = !1;
        break
    }
return n
}
,
u.prototype.broadcastHandleChange = function() {

    this.view.eventBus.emit({

        type: s.EventType.handle_position_change,
        payload: {

            pid: this.manager.sash.polyId,
            view: this.view
        }
})
}
,
u.prototype.broadcastTopViewChange = function() {

    this.view.eventBus.emit({

        type: s.EventType.top_view_change,
        payload: {

            view: this.view,
            frame: this.target.topFrame
        }
})
}
,
n = u;
function u(e, t) {

    this.manager = e,
    this.view = t
}
t.SashSettings = n
}
