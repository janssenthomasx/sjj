/**
 * Module: DimSetting
 * Original ID: 483
 * Exports: DimSetting
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DimSetting = void 0;
var r = (Object.defineProperty(i.prototype, "dimShow", {

    get: function() {

        var e = this.dimInfo;
        return !!e  &&  e.dimShow
    },
set: function(e) {

    var t = this.dimInfo;
    t  &&  this.dimShow  ! ==   e  &&  (t.dimShow = e,
    (e = this.dimInfo.targetBar)  &&  ((e = e.topFrame.dim).updatePoly(),
    e.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()))
},
enumerable: !1,
configurable: !0
}),
i);
function i(e, t) {

    this.dimInfo = e,
    this.view = t
}
t.DimSetting = r
}
