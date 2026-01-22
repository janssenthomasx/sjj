/**
 * Module: RoofDrawingRegionSketch
 * Original ID: 384077
 * Exports: RoofDrawingRegionSketch
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofDrawingRegionSketch = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589),
d = n(518193),
p = n(184862),
f = n(270170),
g = n(893022),
h = n(467100);

function v(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function y(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
t.RoofDrawingRegionSketch = function(e) {

    function t(e, n, a, o) {

        var i;
        return (0, r.default)(this, t),
        (i = y(this, t, [e, n, a, o]))._svgGroups = void 0,
        i
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "init",
        value: function(e, t) {

            this._svgGroups = t, this._initSketchElements(!!e.roof);
            var n = this.entity;
            this.signalHook.listen(n.signalDirty, this._entityDirtied).listen(n.signalChildAdded, this.onChildAdded), e  &&  this._listenFieldChanged(e)
        }
}, {

key: "onCleanup",
value: function() {

    var e, n, a, r, o;
    (e = t, n = "onCleanup", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(a, e)
    } : o)([]), this._svgGroups = void 0
}
}, {

key: "_listenFieldChanged",
value: function(e) {

    var t = this;
    this.signalHook.listen(e.signalFieldChanged, (function(n) {

        if ("_sketchData"   == =  n.data.fieldName) t._clearAllChild(), t._updateSketchData(n.data.newValue), t._initSketchElements(!!e.roof), t.dirtyGraph();
        else if ("_roofId"   == =  n.data.fieldName) {

            var a = t._unSelectSketches();
            t._clearAllChild(), t._initSketchElements(!!e.roof), a  &&  t._reSelectFace(), t.dirtyGraph()
        }
}))
}
}, {

key: "onChildAdded",
value: function(e) {

    var t = e.data.entity,
    n = this.entity,
    a = n.builder,
    r = new d.HSApp.ExtraordinarySketch2d.InteractiveModel(t, a, n);
    n.addMapModel(t, r), this._reCreateChild(r)
}
}, {

key: "_updateSketchData",
value: function(e) {

    var t = this.entity;
    t.clearMapModel(), t.srcModel = e
}
}, {

key: "onEntityDirty",
value: function(e) {

    switch (e.data.type) {

        case c.HSCore.Model.EntityEventType.Position:
        case c.HSCore.Model.EntityEventType.Geometry:
        case c.HSCore.Model.EntityEventType.Material:
        var t, n = v(this.childItems);
        try {

            for (n.s(); !(t = n.n()).done;) {

                t.value.entity.dirty({

                    type: e.data.type
                })
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}
}, {

key: "_initSketchElements",
value: function(e) {

    var t = this,
    n = this.entity,
    a = n.srcModel,
    r = n.builder;
    (a.faces.forEach((function(a) {

        var o = new g.InteractiveFace(a, r, n);
        e  &&  o.setFlagOn(c.HSCore.Model.EntityFlagEnum.freezed), n.addMapModel(a, o), t._reCreateChild(o)
    })), e)  ||  (c.HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromFaces(a.faces).forEach((function(e) {

    var a = new d.HSApp.ExtraordinarySketch2d.InteractiveModel(e, r, n);
    n.addMapModel(e, a), t._reCreateChild(a)
})), c.HSCore.Util.ExtraordinarySketch2d.getAllPointsFromFaces(a.faces).forEach((function(e) {

var a = new d.HSApp.ExtraordinarySketch2d.InteractiveModel(e, r, n);
n.addMapModel(e, a), t._reCreateChild(a)
})))
}
}, {

key: "_reCreateChild",
value: function(e) {

    var t = this.getChildItem(e.id);
    t  &&  (this.removeChild(t), this.canvas.removeDisplayObject(t), t = void 0), t  ||  (t = this._createChildDisplay(e))  &&  t.init(), t  &&  (this.addChild(t), t.dirty = !0)
}
}, {

key: "_clearAllChild",
value: function() {

    var e, t = v(this.childItems);
    try {

        for (t.s(); !(e = t.n()).done;) {

            var n = e.value;
            this.removeChild(n), this.canvas.removeDisplayObject(n)
        }
} catch (e) {

t.e(e)
} finally {

t.f()
}
}
}, {

key: "_createChildDisplay",
value: function(e) {

    if (e.srcModel instanceof c.HSCore.Model.ExtraordinaryFace2d) return new p.Face(this.context, this, this._svgGroups.face, e);
    if (e.srcModel instanceof c.HSCore.Model.ExtraordinaryEdge  &&  e.srcModel.curve instanceof c.HSCore.Model.ExtraordinaryLine2d) return new f.Line(this.context, this, this._svgGroups.edge, e);
    return e.srcModel instanceof c.HSCore.Model.ExtraordinaryPoint2d ? new h.Point(this.context, this, this._svgGroups.point, e) : void 0
}
}, {

key: "_unSelectSketches",
value: function() {

    var e, t = d.HSApp.App.getApp().selectionManager,
    n = !1,
    a = v(this.childItems);
    try {

        for (a.s(); !(e = a.n()).done;) {

            var r = e.value;
            r.entity instanceof d.HSApp.ExtraordinarySketch2d.InteractiveModel  &&  t.hasSelected(r.entity)  &&  (t.unselect(r.entity), n = !0)
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return n
}
}, {

key: "_reSelectFace",
value: function() {

    var e, t = d.HSApp.App.getApp().selectionManager,
    n = v(this.childItems);
    try {

        for (n.s(); !(e = n.n()).done;) {

            var a = e.value.entity;
            if (a.srcModel instanceof c.HSCore.Model.ExtraordinaryFace2d) {

                var r = a.builder.sketchable;
                r.roof ? t.select([a, r.roof]) : t.select(a)
            }
    }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "getFaceInteractiveModel",
value: function() {

    var e, t = v(this.childItems);
    try {

        for (t.s(); !(e = t.n()).done;) {

            var n = e.value;
            if (n.entity instanceof d.HSApp.ExtraordinarySketch2d.InteractiveModel  &&  n.entity.srcModel instanceof c.HSCore.Model.ExtraordinaryFace2d) return n.entity
        }
} catch (e) {

t.e(e)
} finally {

t.f()
}
}
}])
}(d.HSApp.View.SVG.Base.Display2D)
}
