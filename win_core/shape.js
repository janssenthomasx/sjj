/**
 * Module: Shape
 * Original ID: 119
 * Exports: Shape
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

        var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
        if (!n)
        return e;
        var r,
        i,
        o = n.call(e),
        a = [];
        try {

            for (; (void 0   == =  t  ||  0 < t--)  &&  !(r = o.next()).done; )
            a.push(r.value)
        } catch (e) {

        i = {

            error: e
        }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i)
throw i.error
}
}
return a
}
,
i = this  &&  this.__spread  ||  function() {

    for (var e = [], t = 0; t < arguments.length; t++)
    e = e.concat(r(arguments[t]));
    return e
}
,
o = this  &&  this.__importDefault  ||  function(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Shape = void 0;
var a = o(n(55))
,
s = o(n(0))
,
l = n(8)
,
h = n(2)
,
c = n(1);
Object.defineProperty(u.prototype, "obj", {

    get: function() {

        return this
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "top", {

    get: function() {

        return void 0   == =  this.parent ? this : this.parent.top
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "topFrame", {

    get: function() {

        var e = this.top;
        if (e instanceof c.Frame)
        return e;
        throw new Error("Cannot find the top frame!")
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(u.prototype, "isFrame", {

    get: function() {

        return "frameManager"in this
    },
enumerable: !1,
configurable: !0
}),
u.prototype.addToGroup = function(e) {

    var t;
    !this.parent  ||  (t = this.parent.gshape)  &&  t.add.apply(t, i(e))
}
,
u.prototype.recycleFromGroup = function(e) {

    this.parent  &&  this.parent.gshape  &&  e.forEach((function(e) {

        e.moveTo(e.getLayer()),
        e.hide()
    }
))
}
,
u.prototype.draw = function(e) {

    if (-1   == =  this.id)
    throw new Error("recycled shape:" + this.type + " can not be used again!");
    var t,
    n;
    0  ! ==   this.children.length  &&  (void 0   == =  this.gshape  &&  (t = this.parent ? this.parent.gshape : void 0,
    this.gshape = l.Artisan.recycleGroup(e.activeLayer, t),
    this.gshape.setAttr("data", {
    }),
this.gshape.setAttr("robot", this)),
this.children.sort((function(e, t) {

    return e.tapIdx - t.tapIdx
}
)),
this.children.forEach((function(t) {

    return t.draw(e)
}
)),
this.gshape  &&  this.gshape.parent  &&  -1 < (n = this.Zindex)  &&  n < this.gshape.parent.children.length  &&  this.gshape.setZIndex(n))
}
,
Object.defineProperty(u.prototype, "Zindex", {

    get: function() {

        return -1
    },
enumerable: !1,
configurable: !0
}),
u.prototype.add = function(e) {

    if (e.id   == =  this.id)
    throw new Error("shape id:" + this.id + " can not be equal to parent id!");
    e.parent = this,
    e.parentId = this.id,
    0  <=  this.children.indexOf(e)  ||  (this.children[this.children.length] = e)
}
,
u.prototype.remove = function(e) {

    var t;
    e ? (t = this.children.indexOf(e)) < 0  ||  (e.recycle(),
    e.clearChildren(),
    e.parent = void 0,
    this.children.splice(t, 1)) : this.parent ? this.parent.remove(this) : (this.clearChildren(),
    this.recycle())
}
,
u.prototype.clearChildren = function() {

    var e;
    this.children.forEach((function(e) {

        e.recycle(),
        e.clearChildren(),
        e.parent = void 0
    }
)),
this.parent  &&  this.gshape  &&  ((e = this.gshape).moveTo(e.getLayer()),
e.hide(),
this.gshape = void 0),
this.children = []
}
,
u.prototype.recycle = function(e) {

    (e = void 0  ! ==   e  &&  e)  &&  (h.IdCreator.recycle(this.id),
    this.id = -1)
}
,
u.prototype.toObject = function() {

    if (-1  ! ==   this.id) {

        var e = [];
        return this.children.forEach((function(t) {

            t = t.toObject(),
            t  &&  e.push(t)
        }
)),
{

    id: this.id,
    parentId: this.parentId,
    children: e,
    tapIdx: this.tapIdx,
    type: this.type,
    polygon: this.polygon.toJSON()
}
}
}
,
u.prototype.translate = function(e) {
}
,
u.prototype.hideAssist = function() {
}
,
u.prototype.updatePoly = function(e) {
}
,
u.frameToMullionType = function(e) {

    if (e   == =  c.ShapeType.Frame)
    return c.ShapeType.FrameMullion;
    if (e   == =  c.ShapeType.Sash)
    return c.ShapeType.SashMullion;
    if (e   == =  c.ShapeType.GuardSash)
    return c.ShapeType.SashMullion;
    if (e   == =  c.ShapeType.CircleSash)
    return c.ShapeType.SashMullion;
    if (e   == =  c.ShapeType.KfcSash)
    return c.ShapeType.KfcWaist;
    if (e   == =  c.ShapeType.Screen)
    return c.ShapeType.ScreenMullion;
    if (e   == =  c.ShapeType.ShadePushSash)
    return c.ShapeType.ShadePushSashMullion;
    throw new Error(e + " can't be supported!")
}
,
u.prototype.getParentMatrices = function() {

    if (!this.gshape)
    return [];
    for (var e = [], t = this.gshape; t  &&  !(t instanceof a.default.Stage)  &&  !(t instanceof a.default.Layer); ) {

        var n = t.getTransform().m;
        e.push(s.default.matrix(n[0], n[1], n[2], n[3], n[4], n[5])),
        t = t.parent
    }
return e
}
,
n = u;
function u(e, t) {

    this.type = e,
    this.polygon = t,
    this.id = -1,
    this.parentId = -1,
    this.children = [],
    this.tapIdx = 0,
    this.id = h.IdCreator.gen(),
    this.tapIdx = h.ShapeIdx.idx(e)
}
t.Shape = n
}
