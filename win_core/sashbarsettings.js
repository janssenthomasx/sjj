/**
 * Module: SashBarSettings
 * Original ID: 471
 * Exports: SashBarSettings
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
t.SashBarSettings = void 0;
var i = r(n(0))
,
o = n(7)
,
a = n(1)
,
s = n(13);
Object.defineProperty(l.prototype, "isKfcSash", {

    get: function() {

        return this.manager.sash instanceof a.KfcSash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "isSlide", {

    get: function() {

        return this.manager instanceof s.SlideHardwareManager
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "isArc", {

    get: function() {

        return this.manager.sash.polygon.edge(this.frameBarIndex)instanceof i.default.Arc
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "isHingeEdge", {

    get: function() {

        return !this.isSlide  &&  !this.isKfcSash  &&  this.sashHardware.hingeEdgeIndex   == =  this.frameBarIndex
    },
set: function(e) {

    var t = this;
    this.sashHardware.hingeEdgeIndex  ! ==   this.frameBarIndex  &&  e  &&  (this.sashHardware.hinges.forEach((function(e) {

        e.edgeIndex = t.frameBarIndex,
        e.updatePoly()
    }
)),
this.sashHardware.handle.updatePoly(),
this.sashHardware.indicator.updatePoly(),
this.sash.draw(this.view),
this.broadcastTopViewChange(),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "isHandleEdge", {

    get: function() {

        return !this.isSlide  &&  !this.isKfcSash  &&  this.sashHardware.handle instanceof a.HardwareOnEdge  &&  this.sashHardware.handle.edgeIndex   == =  this.frameBarIndex
    },
set: function(e) {

    this.sashHardware.handle instanceof a.HardwareOnEdge  &&  this.sashHardware.handle.edgeIndex  ! ==   this.frameBarIndex  &&  e  &&  (this.sashHardware.handle.edgeIndex = this.frameBarIndex,
    this.sashHardware.handle.updatePoly(),
    this.sashHardware.indicator.updatePoly(),
    this.sash.draw(this.view),
    this.broadcastTopViewChange(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "sash", {

    get: function() {

        return this.manager.sash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "sashHardware", {

    get: function() {

        return this.manager
    },
enumerable: !1,
configurable: !0
}),
l.prototype.broadcastTopViewChange = function() {

    this.view.eventBus.emit({

        type: o.EventType.top_view_change,
        payload: {

            view: this.view,
            frame: this.manager.sash.topFrame
        }
})
}
,
Object.defineProperty(l.prototype, "edgeWidth", {

    get: function() {

        return this.sash.frameManager.getEdgeWidth(this.frameBarIndex)
    },
set: function(e) {

    var t = this.sash;
    this.edgeWidth  ! ==   e  &&  t.frameManager.setEdgeWidth(this.frameBarIndex, e, this.view, !0)
},
enumerable: !1,
configurable: !0
}),
n = l;
function l(e, t, n) {

    this.manager = e,
    this.frameBarIndex = t,
    this.view = n
}
t.SashBarSettings = n
}
