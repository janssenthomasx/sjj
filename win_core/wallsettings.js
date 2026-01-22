/**
 * Module: WallSettings
 * Original ID: 469
 * Exports: WallSettings
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallSettings = void 0;
var r = (Object.defineProperty(i.prototype, "target", {

    get: function() {

        return this.wall
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "dimHidden", {

    get: function() {

        return this.target.dimForHeight.hidden
    },
set: function(e) {

    this.target.dimForHeight.hidden  ! ==   e  &&  (this.target.dimForHeight.hidden = e,
    this.target.dimForHeight.updatePoly(),
    this.target.dimForHeight.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "dimPosition", {

    get: function() {

        return this.target.dimForHeight.position
    },
set: function(e) {

    this.target.dimForHeight.position  ! ==   e  &&  (this.target.dimForHeight.position = e,
    this.target.dimForHeight.updatePoly(),
    this.target.dimForHeight.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(i.prototype, "dimForWidthHidden", {

    get: function() {

        return this.target.dimForWidth.hidden
    },
set: function(e) {

    this.target.dimForWidth.hidden  ! ==   e  &&  (this.target.dimForWidth.hidden = e,
    this.target.dimForWidth.updatePoly(),
    this.target.dimForWidth.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
i);
function i(e, t) {

    this.wall = e,
    this.view = t
}
t.WallSettings = r
}
