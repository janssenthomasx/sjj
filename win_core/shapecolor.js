/**
 * Module: ShapeColor
 * Original ID: 431
 * Exports: ShapeColor
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ShapeColor = void 0;
var r = n(2);
i.prototype.getScreen = function(e, t) {

    return (t = void 0  ! ==   t  &&  t) ? r.FillPatternType.FlyScreenHighlight : r.FillPatternType.FlyScreen
}
,
i.prototype.getGlass = function(e, t) {

    return (t = void 0  ! ==   t  &&  t) ? this.barHighlight : this.glass
}
,
i.prototype.getPanel = function(e, t) {

    return (t = void 0  ! ==   t  &&  t) ? this.barHighlight : this.barNormal
}
,
i.prototype.reset = function() {

    this.barNormal = this.defaultColor.barNormal,
    this.barHighlight = this.defaultColor.barHighlight,
    this.beadNormal = this.defaultColor.beadNormal,
    this.handle = this.defaultColor.handle,
    this.dragRobot = this.defaultColor.dragRobot,
    this.glass = this.defaultColor.glass,
    this.brick = this.defaultColor.brick,
    this.dim = this.defaultColor.dim,
    this.windowStrokeColor = this.defaultColor.windowStrokeColor
}
,
n = i;
function i() {

    this.defaultColor = {

        barNormal: "#F0540B",
        barHighlight: "#19EE26",
        beadNormal: "#F0540B",
        handle: "#D4D1D9",
        dragRobot: "rgba(255, 0, 0, 0.6)",
        glass: "rgba(0, 255, 255, 0.6)",
        brick: "#b4f595",
        dim: "blue",
        windowStrokeColor: "black"
    },
this.darkMode = !1,
this.reset()
}
t.ShapeColor = new n
}
