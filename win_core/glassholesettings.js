/**
 * Module: GlassHoleSettings
 * Original ID: 495
 * Exports: GlassHoleSettings
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GlassHoleSettings = void 0;
var r = (Object.defineProperty(i.prototype, "style", {

    get: function() {

        return this.glassHole.style
    },
set: function(e) {

    e  ! ==   this.glassHole.style  &&  (this.glassHole.style = e,
    this.glassHole.updatePoly(),
    this.glassHole.glass.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "dimToProfile", {

    get: function() {

        return this.glassHole.dimToProfile
    },
set: function(e) {

    e  ! ==   this.glassHole.dimToProfile  &&  (this.glassHole.dimToProfile = e,
    this.glassHole.updatePoly(),
    this.glassHole.glass.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "hMarginDimHidden", {

    get: function() {

        return this.glassHole.hMarginDim.hidden
    },
set: function(e) {

    this.glassHole.hMarginDim.hidden = e,
    this.glassHole.hMarginDim.updatePoly(),
    this.glassHole.hMarginDim.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "vMarginDimHidden", {

    get: function() {

        return this.glassHole.vMarginDim.hidden
    },
set: function(e) {

    this.glassHole.vMarginDim.hidden = e,
    this.glassHole.vMarginDim.updatePoly(),
    this.glassHole.vMarginDim.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
i);
function i(e, t) {

    this.glassHole = e,
    this.view = t
}
t.GlassHoleSettings = r
}
