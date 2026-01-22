/**
 * Module: Artisan
 * Original ID: 131
 * Exports: ArtType, Artisan, Poly, Dim, Text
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
t.ArtType = t.Artisan = void 0;
var i,
o = r(n(55)),
a = n(2),
s = n(1),
l = n(8);
h.recycleShape = function(e, t) {

    var n = t.activeLayer
    ,
    r = e instanceof s.WinPolygon ? i.Poly : i.Dim
    ,
    o = (r = e instanceof s.Text ? i.Text : r,
    n.findOne((function(e) {

        return !(e.className  ||  e.attrs.artType  ! ==   r  ||  e.visible()  ||  e.isDragging()  ||  e.hasName("stub")  ||  "Shape"  ! ==   e.nodeType)
    }
)));
return void 0   == =  o ? ((o = (Array.isArray(e) ? l.DimCraft : e instanceof s.Text ? l.TextCraft : l.PolyCraft).create(e, t)).setAttr("artType", r),
n.add(o)) : (o.moveTo(n),
delete o.attrs.data,
delete o.attrs.shape,
delete o.attrs.tool,
delete o.attrs.robot,
delete o.attrs.robData,
r   == =  i.Poly  &&  delete o.attrs.hitFunc,
o.attrs.dash = [],
a.ShapeHelper.restoreShapeMatrix(o),
o.show()),
o
}
,
h.recycleGroup = function(e, t) {

    var n = e.findOne((function(e) {

        return "Group"   == =  e.nodeType  &&  !e.visible()  &&  !e.isDragging()
    }
));
return void 0   == =  n ? (n = new o.default.Group({

    draggable: !1
}),
(t  ||  e).add(n)) : (n.moveTo(e),
delete n.attrs.data,
delete n.attrs.robot,
delete n.attrs.clipFunc,
a.ShapeHelper.restoreShapeMatrix(n),
t  &&  n.moveTo(t),
n.show()),
n
}
,
n = h;
function h() {
}
t.Artisan = n,
(t = i = t.ArtType  ||  (t.ArtType = {
}))[t.Poly = 0] = "Poly",
t[t.Dim = 1] = "Dim",
t[t.Text = 2] = "Text"
}
