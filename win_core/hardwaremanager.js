/**
 * Module: HardwareManager
 * Original ID: 448
 * Exports: OpenDirection, HardwareManager, Right, Up, Down, Left_With_Up, Right_With_Up, Left_With_Down, Right_With_Down, Custom, None, Float, Left_Rotate, Right_Rotate, Up_Rotate, Down_Rotate
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpenDirection = t.HardwareManager = void 0;
var r,
i = (Object.defineProperty(o.prototype, "openDirection", {

    get: function() {

        return this._openDirection
    },
set: function(e) {

    this._openDirection = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "isVertical", {

    get: function() {

        return this.openDirection   == =  r.Up  ||  this.openDirection   == =  r.Down
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "isLeftOpen", {

    get: function() {

        return this._openDirection.startsWith("left")
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "isRightOpen", {

    get: function() {

        return this._openDirection.startsWith("right")
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "isUpOpen", {

    get: function() {

        return this._openDirection.endsWith("up")
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(o.prototype, "isDownOpen", {

    get: function() {

        return this._openDirection.endsWith("down")
    },
enumerable: !1,
configurable: !0
}),
o.prototype.toJSON = function() {

    return {

        openDirection: this.openDirection
    }
}
,
o.prototype.deserialize = function(e) {

    return e = this.fixData(e),
    this._openDirection = e.openDirection,
    this
}
,
o.prototype.draw = function(e) {

    this.hardwares.forEach((function(t) {

        t.hidden  ||  t.draw(e)
    }
))
}
,
o.prototype.fixData = function(e) {

    return e
}
,
o);
function o(e) {

    this.sash = e,
    this._openDirection = r.Left
}
t.HardwareManager = i,
(t = r = t.OpenDirection  ||  (t.OpenDirection = {
})).Left = "left",
t.Right = "right",
t.Up = "up",
t.Down = "down",
t.Left_With_Up = "left_with_up",
t.Right_With_Up = "right_with_up",
t.Left_With_Down = "left_with_down",
t.Right_With_Down = "right_with_down",
t.Custom = "custom",
t.None = "none",
t.Float = "float",
t.Left_Rotate = "Left_Rotate",
t.Right_Rotate = "Right_Rotate",
t.Up_Rotate = "Up_Rotate",
t.Down_Rotate = "Down_Rotate"
}
