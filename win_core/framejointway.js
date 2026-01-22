/**
 * Module: FrameJointWay
 * Original ID: 464
 * Exports: FrameJointWay
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FrameJointWay = void 0;
var r = n(1);
Object.defineProperty(i.prototype, "jointWay", {

    get: function() {

        return this.fm.getJointWay(this.idx)
    },
set: function(e) {

    this.jointWay  ! ==   e  &&  (this.fm.setJointWay(this.idx, e, this.view),
    this.fm.host instanceof r.Sash)  &&  ((e = this.fm.host).hardwareManager.updatePoly(),
    e.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
n = i;
function i(e, t, n) {

    this.fm = e,
    this.idx = t,
    this.view = n
}
t.FrameJointWay = n
}
