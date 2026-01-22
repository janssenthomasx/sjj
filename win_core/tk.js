/**
 * Module: Tk
 * Original ID: 126
 * Exports: Tk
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
t.Tk = void 0;
var i = r(n(127));
o.prototype.v = function() {

    this.wk.tv()
}
,
o.prototype.ca = function(e) {

    if (this.mini  &&  this.allow_tools.every((function(t) {

        return t  ! ==   e
    }
)))
throw new Error("【" + e + "】 " + this.wk.e4)
}
,
Object.defineProperty(o.prototype, "mini", {

    get: function() {

        return this.wk.mini
    },
enumerable: !1,
configurable: !0
}),
n = o;
function o(e) {

    this.wk = new i.default.Tkk(e),
    this.allow_tools = ["pan",
        "squareSelect",
        "wall",
        "frame_scalable",
        "frame_rectangle",
        "frame_springline",
        "mullion_cross_line",
        "mullion_horizontal",
        "mullion_vertical",
        "sash",
        "doubleSash",
        "screen",
        "doubleScreen",
        "antiTheft",
        "foldSash",
        "foldScreen",
        "slide",
        "connerJoiner",
        "editCornerRobot",
        "editCornerJoiner",
        "connector",
        "editConnector",
        "editConnectorRobot",
        "editDim",
        "editSash",
        "editHinge",
        "editHandle",
        "door",
        "editSkewText",
        "editSplitter",
        "editDragRobot",
        "editWallDragRobot",
        "editTopViewDragRobot",
        "editWallEdgeRobot"]
}
t.Tk = n
}
