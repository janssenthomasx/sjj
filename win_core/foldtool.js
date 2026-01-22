/**
 * Module: FoldTool
 * Original ID: 221
 * Exports: FoldTool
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
t.FoldTool = void 0;
var o,
a = n(5),
s = n(57),
l = n(1);
o = s.FenesTool,
i(h, o),
h.prototype.addFenes = function(e) {

    this.view.shapeManager.addFold(e, this.shapeTypes.get(this.name)),
    this.view.toolManager.releaseTool()
}
,
i = h;
function h() {

    var e = null  ! ==   o  &&  o.apply(this, arguments)  ||  this;
    return e.shapeTypes = new Map([[a.ToolType.foldSash, l.ShapeType.FoldSash], [a.ToolType.foldScreen, l.ShapeType.FoldScreen], [a.ToolType.foldShade, l.ShapeType.FoldShade]]),
    e
}
t.FoldTool = i
}
