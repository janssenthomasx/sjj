/**
 * Module: TextCraft
 * Original ID: 444
 * Exports: TextCraft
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
t.TextCraft = void 0;
var i = r(n(55))
,
o = r(n(0))
,
a = n(8)
,
s = n(13);
l.create = function(e, t) {

    var n = new i.default.Shape({

        sceneFunc: l.sceneFunc,
        hitFunc: l.hitFunc,
        draggable: !0
    });
return n.setAttr("data", {

    poly: e
}),
n.setAttr("view", t),
n
}
,
l.hitFunc = function(e, t) {

    t.attrs.data.poly.border().makeHitRegion(t, e)
}
,
l.sceneFunc = function(e, t) {

    var n = t.attrs.data
    ,
    r = n.poly
    ,
    i = r.content;
    t.attrs.view.dimManager.mode   == =  s.dimModeEnum.calculate  &&  n.dimInfo  &&  (i = n.dimInfo.name);
    var l = r.position;
    l = o.default.point(l.x - r.width / 2, l.y + r.height / 2).translate(r.selfOffset);
    t.draggable()  ! ==   r.draggable  &&  t.draggable(r.draggable),
    a.DrawParams.Ins.readonly  &&  t.draggable(!1),
    n = n.highlight  ||  r.color,
    e.font = r.font,
    e.fillStyle = a.DrawParams.Ins.asSimpleView ? "black" : n,
    e.fillText(i, l.x, l.y),
    e.strokeShape(this)
}
,
n = l;
function l() {
}
t.TextCraft = n
}
