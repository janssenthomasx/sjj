/**
 * Module: EditNoteTool
 * Original ID: 235
 * Exports: EditNoteTool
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
t.EditNoteTool = void 0;
var a,
s = o(n(0)),
l = n(2),
h = n(5),
c = n(1),
u = n(7);
a = h.Tool,
i(p, a),
Object.defineProperty(p.prototype, "attrs", {

    get: function() {

        return this.vshape.attrs
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "note", {

    get: function() {

        return this.attrs.robot
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(p.prototype, "poly", {

    get: function() {

        return this.attrs.data.poly
    },
enumerable: !1,
configurable: !0
}),
p.prototype.dbclick = function(e) {

    var t,
    n = this;
    a.prototype.dbclick.call(this, e),
    this.vshape = e.target,
    this.poly instanceof c.Text  &&  (t = (e.evt instanceof TouchEvent ? e.evt.changedTouches[0] : e.evt).pageX,
    e = (e.evt instanceof TouchEvent ? e.evt.changedTouches[0] : e.evt).pageY,
    this.showEditor(t, e, this.note.text, (function(e) {

        n.note.onEdit(e, n.view),
        n.view.mometoManager.checkPoint(),
        n.view.refresh()
    }
)),
this.emitNoteSettings())
}
,
p.prototype.emitNoteSettings = function() {

    this.view.eventBus.emit({

        type: u.EventType.note_settings,
        payload: new u.NoteSettings(this.note, this.view)
    })
}
,
p.prototype.dragstart = function(e) {

    a.prototype.dragstart.call(this, e),
    this.vshape = e.target,
    this.prevPt = this.curPt
}
,
p.prototype.dragmove = function(e) {

    var t = this;
    a.prototype.dragmove.call(this, e),
    this.vshape  &&  l.ShapeHelper.restoreShapeMatrix(this.vshape),
    requestAnimationFrame((function() {

        t.vshape  &&  (t.poly instanceof c.Text ? t.note.to = t.curPt : t.note.translate(s.default.vector(t.prevPt, t.curPt)),
        t.note.updatePoly(),
        t.note.draw(t.view),
        t.prevPt = t.curPt)
    }
))
}
,
p.prototype.mousedone = function(e) {

    this.view.mometoManager.checkPoint(),
    this.vshape = void 0,
    a.prototype.mousedone.call(this, e)
}
,
i = p;
function p(e) {

    var t = a.call(this, h.ToolType.editNote, e)  ||  this;
    return t.view = e,
    t.prevPt = new s.default.Point,
    t
}
t.EditNoteTool = i
}
