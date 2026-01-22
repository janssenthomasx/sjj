/**
 * Module: FillerCreator
 * Original ID: 365
 * Exports: FillerCreator
 */

function(e, t, n) {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FillerCreator = void 0;
var r = n(1);
Object.defineProperty(i, "Ins", {

    get: function() {

        return i.instance = i.instance ? i.instance : new i
    },
enumerable: !1,
configurable: !0
}),
i.prototype.create = function(e, t, n, i) {

    return void 0   == =  i  &&  (i = r.ShapeType.Glass),
    i = e ? e.type : i,
    n = this.creator[i](t, n),
    e  &&  n.deserialize(e),
    n
}
,
n = i;
function i() {

    this.creator = {
    },
this.creator[r.ShapeType.Glass] = function(e, t) {

    return new r.Glass(e, t)
}
,
this.creator[r.ShapeType.Screen] = function(e, t) {

    return new r.ScreenFiller(e, t)
}
,
this.creator[r.ShapeType.Shade] = function(e, t) {

    return new r.Shade(e, t)
}
,
this.creator[r.ShapeType.Panel] = function(e, t) {

    return new r.Panel(e, t)
}
,
this.creator[r.ShapeType.None] = function(e, t) {

    return new r.Empty(e, t)
}
}
t.FillerCreator = n
}
