/**
 * Module: BeadSettings
 * Original ID: 477
 * Exports: BeadSettings
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BeadSettings = void 0;
var r = (Object.defineProperty(i.prototype, "jointWay", {

    get: function() {

        return this.bead.frameManager.getJointWay(0)
    },
set: function(e) {

    var t = this;
    this.bead.polygon.edges.forEach((function(n, r) {

        t.bead.frameManager.ejw[r] = e
    }
)),
this.bead.frameManager.recreated(this.bead.polygon, this.view),
this.view.activeLayer.batchDraw(),
this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
i);
function i(e, t) {

    this.bead = e,
    this.view = t
}
t.BeadSettings = r
}
