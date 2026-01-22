/**
 * Module: SquareSelectTool
 * Original ID: 139
 * Exports: SquareSelectTool
 */

function(e, t, n) {

    "use strict";
    var r,
    i = this  &&  this.__extends  ||  (r = function(e, t) {

        return (r = Object.setPrototypeOf  ||  {

            __proto__: []
        }instanceof Array  &&  function(e, t) {

        e.__proto__ = t
    }
 ||  function(e, t) {

    for (var n in t)
    t.hasOwnProperty(n)  &&  (e[n] = t[n])
}
)(e, t)
}
,
function(e, t) {

    function n() {

        this.constructor = e
    }
r(e, t),
e.prototype = null   == =  t ? Object.create(t) : (n.prototype = t.prototype,
new n)
}
);
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SquareSelectTool = void 0;
var o,
a = n(60),
s = n(1);
o = n(5).DragDrawTool,
i(l, o),
Object.defineProperty(l.prototype, "fillColor", {

    get: function() {

        return "rgba(0, 0, 0, .3)"
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "strokeWidth", {

    get: function() {

        return 2
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "strokeColor", {

    get: function() {

        return "rgba(0, 0, 0, .9)"
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "dashed", {

    get: function() {

        return !1
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(l.prototype, "clickShape", {

    get: function() {

        return new s.WinPolygon
    },
enumerable: !1,
configurable: !0
}),
l.prototype.finishDrag = function(e) {

    var t = !1;
    this.view.shapeManager.shapem.forEach((function(n) {

        n.mulManager.bars.forEach((function(n) {

            var r = n.polygon.polygon.intersect(e.polygon)
            , i = e.polygon.contains(n.polygon.polygon);
            (0 < r.length  ||  i)  &&  (n.highlight(!0),
            t = !0)
        }
))
}
)),
t ? this.view.shapeManager.equalizeMullion() : this.view.toolManager.releaseTool()
}
,
i = l;
function l(e) {

    return o.call(this, a.ToolType.squareSelect, e)  ||  this
}
t.SquareSelectTool = i
}
