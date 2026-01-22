/**
 * Module: FoldSashSettings
 * Original ID: 470
 * Exports: FoldSashSettings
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
t.FoldSashSettings = void 0;
var i = r(n(0))
,
o = n(1)
,
a = n(7);
Object.defineProperty(s.prototype, "target", {

    get: function() {

        return this.fold
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "jointWay", {

    get: function() {

        return this.fold.jointWay
    },
set: function(e) {

    this.fold.jointWay = e,
    this.fold.updatePoly(),
    this.fold.draw(this.view),
    o.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint()
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "horizontally", {

    get: function() {

        return this.fold.expandHorizontally
    },
set: function(e) {

    this.fold.expandHorizontally  ! ==   e  &&  (this.fold.expandHorizontally = e,
    this.fold.updatePoly(),
    this.fold.draw(this.view),
    o.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "openToward", {

    get: function() {

        return this.fold.openToward
    },
set: function(e) {

    this.fold.openToward  ! ==   e  &&  (this.fold.openToward = e,
    this.fold.updatePoly(),
    this.fold.draw(this.view),
    this.broadcastTopViewChange(),
    o.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "foldWay", {

    get: function() {

        return this.fold.leftCount + "+" + this.fold.rightCount
    },
set: function(e) {

    var t, n = e.split("+");
    2   == =  n.length  &&  (t = Number(n[0]),
    e = Number(n[1]),
    t < 0  ||  e < 0  ||  (n = !1,
    this.fold.leftCount  ! ==   t  &&  (this.fold.leftCount = t,
    n = !0),
    this.fold.rightCount  ! ==   e  &&  (this.fold.rightCount = e,
    n = !0),
    n  &&  (this.fold.updatePoly(),
    this.fold.draw(this.view),
    this.broadcastTopViewChange(),
    o.Glass.calcSerial(this.view.shapeManager.shapem),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())))
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "offvecEnabled", {

    get: function() {

        return this.fold.offvecEnabled
    },
set: function(e) {

    (this.fold.offvecEnabled = e)  ||  (this.hasOffset = !1)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "hasOffset", {

    get: function() {

        return !this.fold.offvec.equalTo(i.default.vector())
    },
set: function(e) {

    e  ||  (this.fold.translate(this.fold.offvec.invert()),
    this.fold.hideAssist(),
    this.fold.offvec = i.default.vector(),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(s.prototype, "isDoor", {

    get: function() {

        return this.fold.isDoor
    },
set: function(e) {

    e  ! ==   this.fold.isDoor  &&  (this.fold.isDoor = e,
    this.fold.foldWayChanged = !0,
    this.fold.updatePoly(),
    this.fold.draw(this.view),
    this.view.activeLayer.batchDraw(),
    this.view.mometoManager.checkPoint())
},
enumerable: !1,
configurable: !0
}),
s.prototype.broadcastTopViewChange = function() {

    this.view.eventBus.emit({

        type: a.EventType.top_view_change,
        payload: {

            view: this.view,
            frame: this.target.topFrame
        }
})
}
,
n = s;
function s(e, t) {

    this.fold = e,
    this.view = t
}
t.FoldSashSettings = n
}
