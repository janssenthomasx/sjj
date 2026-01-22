/**
 * Module: FenesCreator
 * Original ID: 403
 * Exports: FenesCreator
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FenesCreator = void 0;
var r = n(2)
,
i = n(1);
Object.defineProperty(o, "Ins", {

    get: function() {

        return o.instance = o.instance ? o.instance : new o
    },
enumerable: !1,
configurable: !0
}),
o.prototype.create = function(e, t) {

    return this.creator[t](e)
}
,
o.prototype.createAntiTheft = function(e, t) {

    return new i.AntiTheft(e.obj, new i.WinPolygon, new r.PolyId, t)
}
,
n = o;
function o() {

    this.creator = {
    },
this.creator[i.ShapeType.Sash] = function(e) {

    return new i.PushSash(e.obj, new i.WinPolygon, new r.PolyId, i.ShapeType.Sash)
}
,
this.creator[i.ShapeType.CircleSash] = function(e) {

    return new i.CircleSash(e.obj, new i.WinPolygon, new r.PolyId)
}
,
this.creator[i.ShapeType.KfcSash] = function(e) {

    return new i.KfcSash(e.obj, new i.WinPolygon, new r.PolyId)
}
,
this.creator[i.ShapeType.DoubleKfcSash] = function(e) {

    return new i.DoubleKfcSash(e.obj, new i.WinPolygon, new r.PolyId)
}
,
this.creator[i.ShapeType.Screen] = function(e) {

    return new i.PushSash(e.obj, new i.WinPolygon, new r.PolyId, i.ShapeType.Screen)
}
,
this.creator[i.ShapeType.DoubleSash] = function(e) {

    return new i.DoubleSash(e.obj, new i.WinPolygon, new r.PolyId, i.ShapeType.DoubleSash)
}
,
this.creator[i.ShapeType.DoubleScreen] = function(e) {

    return new i.DoubleSash(e.obj, new i.WinPolygon, new r.PolyId, i.ShapeType.DoubleScreen)
}
,
this.creator[i.ShapeType.FoldSash] = function(e) {

    return new i.Fold(e.obj, new i.WinPolygon, new r.PolyId, i.ShapeType.FoldSash)
}
,
this.creator[i.ShapeType.FoldScreen] = function(e) {

    return new i.Fold(e.obj, new i.WinPolygon, new r.PolyId, i.ShapeType.FoldScreen)
}
,
this.creator[i.ShapeType.Slide] = function(e) {

    return new i.Slide(e.obj, new i.WinPolygon, new r.PolyId)
}
,
this.creator[i.ShapeType.ShadePushSash] = function(e) {

    return new i.PushSash(e.obj, new i.WinPolygon, new r.PolyId, i.ShapeType.ShadePushSash)
}
,
this.creator[i.ShapeType.DoubleShadePushSash] = function(e) {

    return new i.DoubleSash(e.obj, new i.WinPolygon, new r.PolyId, i.ShapeType.DoubleShadePushSash)
}
,
this.creator[i.ShapeType.FoldShade] = function(e) {

    return new i.Fold(e.obj, new i.WinPolygon, new r.PolyId, i.ShapeType.FoldShade)
}
,
this.creator[i.ShapeType.GuardSash] = function(e) {

    return new i.GuardSash(e.obj, new i.WinPolygon, new r.PolyId)
}
}
t.FenesCreator = n
}
