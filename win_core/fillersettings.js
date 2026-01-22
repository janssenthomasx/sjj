/**
 * Module: FillerSettings
 * Original ID: 485
 * Exports: FillerSettings
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FillerSettings = void 0;
var r = n(2)
,
i = n(1);
Object.defineProperty(o.prototype, "filler", {

    get: function() {

        var e = this;
        return this.mulManager.fillerManager.fillers.find((function(t) {

            return t.polygon.polyId.equalTo(e.pid)
        }
))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "serial", {

    get: function() {

        var e = this.filler;
        return e  &&  e instanceof i.Area ? e.serial.text : ""
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "inSash", {

    get: function() {

        return !!this.filler  &&  this.filler.parent instanceof i.Sash
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "fillerType", {

    get: function() {

        return this.filler ? this.filler.type : i.ShapeType.Glass
    },
set: function(e) {

    var t;
    this.filler  &&  [i.ShapeType.Glass, i.ShapeType.Panel, i.ShapeType.Shade].find((function(t) {

        return t   == =  e
    }
))  &&  ((t = this.filler).type   == =  e  ||  (t = this.mulManager.fillerManager.changeFillerType(t.polygon, e))  &&  (t.draw(this.view),
this.view.refresh(),
this.view.mometoManager.checkPoint()))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "withShade", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Glass  &&  e.withShade
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Glass  &&  e  ! ==   t.withShade  &&  (t.withShade = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "shadeWidth", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Shade ? e.mulManager.width : 0
    },
set: function(e) {

    var t;
    e < 5  ||  (t = this.filler)instanceof i.Shade  &&  (t.mulManager.width = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "shadeGap", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Shade ? e.mulManager.gap : 0
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Shade  &&  (t.mulManager.gap = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "shadePadding", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Shade ? e.mulManager.padding : 0
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Shade  &&  (t.mulManager.padding = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.refresh(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "shadeWithBead", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Shade  &&  e.withBead
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Shade  &&  (t.withBead = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "spec", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Area ? e.glassSpec.spec : ""
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Area  &&  (t.glassSpec.spec = e.trim(),
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "technics", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Area ? e.glassSpec.technics : []
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Area  &&  (t.glassSpec.technics = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "name", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Area  &&  e.glassSpec.name  ||  ""
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Area  &&  (t.glassSpec.name = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "additionWidthMargin", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Area ? e.glassSpec.techMargin.width : 0
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Area  &&  (t.glassSpec.techMargin.width = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "additionHeightMargin", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Area ? e.glassSpec.techMargin.height : 0
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Area  &&  (t.glassSpec.techMargin.height = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "thickness", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Area ? e.glassSpec.thickness : 0
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Area  &&  (t.glassSpec.thickness = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "glassSpec", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Area ? e.glassSpec : new r.GlassSpec
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Area  &&  (e = Object.assign(t.glassSpec.clone(), e),
    t.glassSpec = e.clone(),
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "withTurningFrame", {

    get: function() {

        var e = this.filler;
        return e instanceof i.Area  &&  e.withTurningFrame
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Area  &&  (t.withTurningFrame = e,
    t.updatePoly(),
    t.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "attrs", {

    get: function() {

        var e = this.filler;
        if (e instanceof i.Shade)
        return e.attrs
    },
set: function(e) {

    var t = this.filler;
    t instanceof i.Shade  &&  t.attrs  ! ==   e  &&  (t.attrs = e,
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "cutStyle", {

    get: function() {

        return this.filler instanceof i.Panel ? this.filler.cutStyle : i.cutStyle.None
    },
set: function(e) {

    this.filler instanceof i.Panel  &&  this.filler.cutStyle  ! ==   e  &&  (this.name = "",
    this.spec = "",
    this.thickness = 0,
    this.filler.cutStyle = e,
    this.filler.updatePoly(),
    this.filler.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "pullingHeight", {

    get: function() {

        if (!this.filler)
        return 0;
        var e = this.filler.topFrame.mulManager.splitter.getPullingHeight(this.pid);
        return e ? e.height : 0
    },
set: function(e) {

    this.filler  &&  (this.filler.topFrame.mulManager.splitter.setPullingHeight(this.pid, e),
    this.filler.topFrame.updateFrame(),
    this.filler.topFrame.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "allowPullingHeightSet", {

    get: function() {

        return !!this.filler  &&  this.filler.topFrame.mulManager.splitter.allowPullingHeight(this.filler.polygon)
    },
enumerable: !1,
configurable: !0
}),
n = o;
function o(e, t, n) {

    this.pid = e,
    this.mulManager = t,
    this.view = n
}
t.FillerSettings = n
}
