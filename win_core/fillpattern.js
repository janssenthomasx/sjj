/**
 * Module: FillPattern
 * Original ID: 438
 * Exports: FillPatternType, FillPattern, FlyScreenHighlight, Brick, BrickHighlight, Man, Woman
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FillPatternType = t.FillPattern = void 0;
var r,
i = n(2);
Object.defineProperty(o, "Instance", {

    get: function() {

        return o.instance = o.instance ? o.instance : new o
    },
enumerable: !1,
configurable: !0
}),
o.prototype.Prepare = function() {

    var e = this;
    this.renderFlyScreen((function(t) {

        return e.Patterns.set(r.FlyScreen, t)
    }
)),
this.renderHighlightFlyScreen((function(t) {

    return e.Patterns.set(r.FlyScreenHighlight, t)
}
)),
this.renderBrick((function(t) {

    return e.Patterns.set(r.Brick, t)
}
)),
this.renderHighlightBrick((function(t) {

    return e.Patterns.set(r.BrickHighlight, t)
}
)),
this.renderManImage((function(t) {

    return e.Patterns.set(r.Man, t)
}
)),
this.renderWomenImage((function(t) {

    return e.Patterns.set(r.Woman, t)
}
))
}
,
o.prototype.renderFlyScreen = function(e, t) {

    var n = document.createElement("canvas");
    n.width = 20,
    n.height = 20;
    var r = n.getContext("2d");
    void 0  ! ==   t  &&  (r.fillStyle = t,
    r.fillRect(0, 0, 20, 20)),
    r.lineWidth = 1,
    r.moveTo(0, 0),
    r.lineTo(20, 20),
    r.moveTo(20, 0),
    r.lineTo(0, 20),
    r.stroke();
    var i = new Image;
    i.onload = function() {

        return e(i)
    }
,
i.src = n.toDataURL()
}
,
o.prototype.renderHighlightFlyScreen = function(e) {

    this.renderFlyScreen(e, i.ShapeColor.barHighlight)
}
,
o.prototype.renderBrick = function(e, t) {

    void 0   == =  t  &&  (t = i.ShapeColor.brick);
    var n = document.createElement("canvas");
    n.width = 240,
    n.height = 160;
    var r = n.getContext("2d");
    r.fillStyle = t,
    r.fillRect(0, 0, 240, 160),
    r.lineWidth = 2,
    r.moveTo(0, 0),
    r.lineTo(240, 0),
    r.moveTo(120, 0),
    r.lineTo(120, 79),
    r.moveTo(121, 0),
    r.lineTo(121, 79),
    r.moveTo(0, 79),
    r.lineTo(240, 79),
    r.moveTo(0, 80),
    r.lineTo(240, 80),
    r.moveTo(0, 80),
    r.lineTo(0, 159),
    r.moveTo(240, 80),
    r.lineTo(240, 159),
    r.moveTo(0, 159),
    r.lineTo(240, 159),
    r.strokeStyle = "rgba(0, 0, 0, 0.6)",
    r.stroke();
    var o = new Image;
    o.onload = function() {

        return e(o)
    }
,
o.src = n.toDataURL()
}
,
o.prototype.renderHighlightBrick = function(e) {

    this.renderBrick(e, i.ShapeColor.barHighlight)
}
,
o.prototype.renderManImage = function(e) {

    var t;
    this.Patterns.get(r.Man)  ||  ((t = new Image).onload = function() {

        return e(t)
    }
,
t.src = i.FillImageData.Instance.getManData())
}
,
o.prototype.renderWomenImage = function(e) {

    var t;
    this.Patterns.get(r.Woman)  ||  ((t = new Image).onload = function() {

        return e(t)
    }
,
t.src = i.FillImageData.Instance.getWomanData())
}
,
n = o;
function o() {

    this.Patterns = new Map
}
t.FillPattern = n,
(t = r = t.FillPatternType  ||  (t.FillPatternType = {
})).FlyScreen = "flyscreen",
t.FlyScreenHighlight = "flyscreen_highlight",
t.Brick = "brick",
t.BrickHighlight = "brick_highlight",
t.Man = "man",
t.Woman = "woman"
}
