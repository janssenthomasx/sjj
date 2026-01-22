/**
 * Module: Sketch
 * Original ID: 657138
 * Exports: Sketch
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Sketch = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(635589),
c = n(518193),
d = n(23014),
p = n(987475),
f = n(927104),
g = n(239394),
h = n(612060),
v = n(209442);

function m(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return y(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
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

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function S(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, b() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
t.Sketch = function(e) {

    function t(e, n, a, o) {

        var i;
        return (0, r.default)(this, t),
        (i = S(this, t, [e, n, a, o]))._svgGroups = void 0,
        i
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "init",
        value: function(e) {

            var t = this.context;
            this.node = t.group(), n.g.DEBUG  &&  this.node.attr("name", "sketch"), this.group.appendChild(this.node), this._initGroups(), this._initSketchElements();
            var a = this.entity;
            this.signalHook.listen(a.signalDirty, this._entityDirtied).listen(a.signalChildAdded, this.onChildAdded), e  &&  this._listenLayer(e), this._listenStateChanged()
        }
}, {

key: "_listenLayer",
value: function(e) {

    var t = this;
    this.signalHook.listen(e.signalFieldChanged, (function(e) {

        "slabeditor"   == =  e.data.fieldName  &&  (t._clearAllChild(), t._updateSketchData(e.data.newValue), t._initSketchElements(), t.dirtyGraph())
    }))
}
}, {

key: "_listenStateChanged",
value: function() {

    var e = this.context.application.transManager,
    t = function(e) {

        e.data.request instanceof c.HSApp.ExtraordinarySketch2d.Request.SketchBaseRequest  &&  c.HSApp.ExtraordinarySketch2d.Util.reselectInteractiveModel()
    };
this.signalHook.listen(e.signalCommitted, t).listen(e.signalUndone, t).listen(e.signalRedone, t)
}
}, {

key: "onChildAdded",
value: function(e) {

    var t = e.data.entity,
    n = this.entity,
    a = n.builder,
    r = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(t, a, n);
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

        case u.HSCore.Model.EntityEventType.Position:
        var t, n = m(this.childItems);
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
break;
case u.HSCore.Model.EntityEventType.Geometry:
var a, r = m(this.childItems);
try {

    for (r.s(); !(a = r.n()).done;) {

        a.value.entity.dirty({

            type: e.data.type
        })
}
} catch (e) {

r.e(e)
} finally {

r.f()
}
break;
case u.HSCore.Model.EntityEventType.Material:
var o, i = m(this.childItems);
try {

    for (i.s(); !(o = i.n()).done;) {

        o.value.entity.dirty({

            type: e.data.type
        })
}
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
}
}, {

key: "_initGroups",
value: function() {

    var e = this,
    t = this.context,
    a = {
    };
["bkg", "face", "edge", "point", "dimension"].forEach((function(r) {

    var o = (["face"].includes(r), t.group());
    n.g.DEBUG  &&  o.attr("name", r), e.node.appendChild(o), a[r] = o
})), this._svgGroups = a
}
}, {

key: "_initSketchElements",
value: function() {

    var e = this,
    t = this.entity,
    n = t.srcModel,
    a = t.builder,
    r = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(n.background, a, t);
    t.addMapModel(n.background, r), this._reCreateChild(r), n.faces.forEach((function(n) {

        var r = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(n, a, t);
        t.addMapModel(n, r), e._reCreateChild(r)
    })), u.HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromFaces(n.faces).forEach((function(n) {

    var r = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(n, a, t);
    t.addMapModel(n, r), e._reCreateChild(r)
})), u.HSCore.Util.ExtraordinarySketch2d.getAllPointsFromFaces(n.faces).forEach((function(n) {

var r = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(n, a, t);
t.addMapModel(n, r), e._reCreateChild(r)
})), n.guidelines.forEach((function(n) {

var r = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(n, a, t);
t.addMapModel(n, r), e._reCreateChild(r)
}))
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

    var e, t = m(this.childItems);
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

    if (e.srcModel instanceof u.HSCore.Model.ExtraordinaryBackground) return new d.Background(this.context, this, this._svgGroups.bkg, e, this._svgGroups.dimension);
    if (e.srcModel instanceof u.HSCore.Model.ExtraordinaryFace2d) return new p.Face(this.context, this, this._svgGroups.face, e);
    if (e.srcModel instanceof u.HSCore.Model.ExtraordinaryEdge) {

        var t = e.srcModel.curve;
        if (t instanceof u.HSCore.Model.ExtraordinaryLine2d) return new f.Line(this.context, this, this._svgGroups.edge, e);
        if (t instanceof u.HSCore.Model.ExtraordinaryCircle2d) return new g.Circle(this.context, this, this._svgGroups.edge, e);
        if (t instanceof u.HSCore.Model.ExtraordinaryCircleArc2d) return new h.CircleArc(this.context, this, this._svgGroups.edge, e)
    }
return e.srcModel instanceof u.HSCore.Model.ExtraordinaryPoint2d ? new v.Point(this.context, this, this._svgGroups.point, e) : e.srcModel instanceof u.HSCore.Model.ExtraordinaryGuideline ? new c.HSApp.View.SVG.ExtraordinarySketch2d.GuideLine2d(this.context, this, this._svgGroups.dimension, e) : void 0
}
}])
}(c.HSApp.View.SVG.Base.Display2D)
}
