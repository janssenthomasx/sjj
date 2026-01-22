/**
 * Module: CompoundLineTool
 * Original ID: 210
 * Exports: CompoundLineTool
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
),
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.CompoundLineTool = void 0;
var a,
s = o(n(0)),
l = (o = n(5),
n(10));
a = o.DragDrawTool,
i(h, a),
Object.defineProperty(h.prototype, "shouldRelease", {

    get: function() {

        return !0
    },
enumerable: !1,
configurable: !0
}),
h.prototype.finishDrag = function(e) {

    var t = l.CompoundLineCreator.Instance.create(this.name);
    t.translate(s.default.vector(t.pt, this.curPt)),
    this.view.shapeManager.addMullion(t)
}
,
i = h;
function h() {

    return null  ! ==   a  &&  a.apply(this, arguments)  ||  this
}
t.CompoundLineTool = i
}
