/**
 * Module: AntiTheftSettings
 * Original ID: 472
 * Exports: AntiTheftSettings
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
t.AntiTheftSettings = void 0;
var i = r(n(0));
Object.defineProperty(o.prototype, "target", {

    get: function() {

        return this.antitheft
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "gap", {

    get: function() {

        return this.antitheft.shutManager.gap
    },
set: function(e) {

    i.default.Utils.LT(Math.abs(this.gap - e), .5)  ||  e < this.antitheft.mullionProfileSize  ||  (this.antitheft.shutManager.gap = e,
    this.antitheft.shutManager.updatePoly(),
    this.antitheft.shutManager.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "handleW", {

    get: function() {

        return this.antitheft.shutManager.handleW
    },
set: function(e) {

    i.default.Utils.LT(Math.abs(this.handleW - e), .5)  ||  e < this.antitheft.mullionProfileSize  ||  (this.antitheft.shutManager.handleW = e,
    this.antitheft.shutManager.updatePoly(),
    this.antitheft.shutManager.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "offvecEnabled", {

    get: function() {

        return this.antitheft.offvecEnabled
    },
set: function(e) {

    (this.antitheft.offvecEnabled = e)  ||  (this.hasOffset = !1)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "hasOffset", {

    get: function() {

        return !this.antitheft.offvec.equalTo(i.default.vector())
    },
set: function(e) {

    e  ||  (this.antitheft.translate(this.antitheft.offvec.invert()),
    this.antitheft.offvec = i.default.vector(),
    this.antitheft.hideAssist(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "orientation", {

    get: function() {

        return this.antitheft.shutManager.orientation
    },
set: function(e) {

    this.antitheft.shutManager.orientation = e,
    this.antitheft.shutManager.updatePoly(),
    this.antitheft.shutManager.draw(this.view),
    this.antitheft.indicator.updatePoly(),
    this.antitheft.indicator.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "showHandleBars", {

    get: function() {

        return this.antitheft.showHandleBars
    },
set: function(e) {

    this.showHandleBars  ! ==   e  &&  (this.antitheft.showHandleBars = e,
    this.antitheft.shutManager.updatePoly(),
    this.antitheft.shutManager.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "holeHeight", {

    get: function() {

        return this.antitheft.holeHeight
    },
set: function(e) {

    this.holeHeight  ! ==   e  &&  (this.antitheft.holeHeight = e,
    this.antitheft.shutManager.updatePoly(),
    this.antitheft.shutManager.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "openable", {

    get: function() {

        return this.antitheft.openable
    },
set: function(e) {

    this.openable  ! ==   e  &&  (this.antitheft.openable = e,
    this.antitheft.updatePoly(),
    this.antitheft.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
n = o;
function o(e, t) {

    this.antitheft = e,
    this.view = t
}
t.AntiTheftSettings = n
}
