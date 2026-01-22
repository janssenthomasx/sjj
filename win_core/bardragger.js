/**
 * Module: BarDragger
 * Original ID: 136
 * Exports: BarDragger
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BarDragger = void 0;
var r = n(5)
,
i = n(1);
Object.defineProperty(o, "Ins", {

    get: function() {

        return o._instance = o._instance ? o._instance : new o
    },
enumerable: !1,
configurable: !0
}),
o.prototype.canDrag = function(e) {

    return this.drag.has(e)
}
,
o.prototype.getTool = function(e) {

    return this.drag.get(e)
}
,
n = o;
function o() {

    this.drag = new Map,
    this.drag.set(i.ShapeType.Frame, r.ToolType.editSplitter),
    this.drag.set(i.ShapeType.FrameMullion, r.ToolType.editSplitter),
    this.drag.set(i.ShapeType.SashMullion, r.ToolType.editSplitter),
    this.drag.set(i.ShapeType.ScreenMullion, r.ToolType.editSplitter),
    this.drag.set(i.ShapeType.KfcWaist, r.ToolType.editSplitter),
    this.drag.set(i.ShapeType.Sash, r.ToolType.editSash),
    this.drag.set(i.ShapeType.Screen, r.ToolType.editSash),
    this.drag.set(i.ShapeType.AntiTheft, r.ToolType.editSash),
    this.drag.set(i.ShapeType.AntiTheftMullion, r.ToolType.editSash),
    this.drag.set(i.ShapeType.ShadePushSashMullion, r.ToolType.editSplitter)
}
t.BarDragger = n
}
