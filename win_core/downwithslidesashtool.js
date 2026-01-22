/**
 * Module: DownWithSlideSashTool
 * Original ID: 158
 * Exports: DownWithSlideSashTool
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
t.DownWithSlideSashTool = void 0;
var a,
s = o(n(0)),
l = (o = n(5),
n(7)),
h = n(13),
c = n(11),
u = n(1);
a = o.FenesTool,
i(p, a),
p.prototype.addFenes = function(e) {

    this.view.shapeManager.addSash(e, u.ShapeType.Sash);
    var t,
    n,
    r = this.view.shapeManager.shapem.map((function(e) {

        return e.sashManager.sashes
    }
)).flat().find((function(t) {

    return t.hitTest(e)
}
));
r  &&  (r.hardwareManager.openDirection = h.OpenDirection.Down,
t = r.hardwareManager.handle,
n = this.handleToRight(r),
t.edgeIndex = c.EdgeFinder.Instance.findIndex(n ? c.Direction.Right : c.Direction.Left, r.polygon),
r.hardwareManager.slide = n ? h.OpenDirection.Right : h.OpenDirection.Left,
r.hardwareManager.updatePoly(),
r.draw(this.view),
this.broadcastTopViewChange(r.topFrame),
this.view.refresh())
}
,
p.prototype.broadcastTopViewChange = function(e) {

    this.view.eventBus.emit({

        type: l.EventType.top_view_change,
        payload: {

            view: this.view,
            frame: e
        }
})
}
,
p.prototype.handleToRight = function(e) {

    return s.default.vector(e.parent.polygon.box.center, e.polygon.box.center).x  <=  0
}
,
i = p;
function p() {

    return null  ! ==   a  &&  a.apply(this, arguments)  ||  this
}
t.DownWithSlideSashTool = i
}
