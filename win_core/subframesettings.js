/**
 * Module: SubFrameSettings
 * Original ID: 507
 * Exports: SubFrameSettings
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SubFrameSettings = void 0;
var r = (Object.defineProperty(i.prototype, "jointWay", {

    get: function() {

        return this.subFrame.edgeJointWay
    },
set: function(e) {

    this.subFrame.edgeJointWay = e,
    this.subFrame.updatePoly(),
    this.subFrame.draw(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "profileSize", {

    get: function() {

        return this.subFrame.profileSize
    },
set: function(e) {

    this.subFrame.profileSize = e,
    this.subFrame.updatePoly(),
    this.subFrame.draw(),
    this.subFrame.updateRelatedTargets(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "hidden", {

    get: function() {

        return this.subFrame.hiddenSides
    },
set: function(e) {

    this.subFrame.hiddenSides = e,
    this.subFrame.updatePoly(),
    this.subFrame.draw(),
    this.subFrame.updateRelatedTargets(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
i);
function i(e, t) {

    this.subFrame = e,
    this.view = t
}
t.SubFrameSettings = r
}
