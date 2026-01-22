/**
 * Module: Sketch
 * Original ID: 947003
 * Exports: Sketch
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Sketch = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(635589),
c = n(518193),
d = n(303019),
p = n(875874),
f = n(306817),
h = n(312867),
g = n(786391);

function y(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return v(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function v(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.Sketch = function(e) {

    function t(e, n, i, r) {

        var o;
        return (0, a.default)(this, t),
        (o = m(this, t, [e, n, i, r]))._svgGroups = void 0,
        o
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "init",
        value: function(e) {

            var t = this.context;
            this.node = t.group(), n.g.DEBUG  &&  this.node.attr("name", "sketch"), this.group.appendChild(this.node), this._initGroups(), this._initSketchElements();
            var i = this.entity;
            this.signalHook.listen(i.signalDirty, this._entityDirtied).listen(i.signalChildAdded, this.onChildAdded), e  &&  this._listenLayer(e), this._listenStateChanged()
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
    i = n.builder,
    a = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(t, i, n);
    n.addMapModel(t, a), this._reCreateChild(a)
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
        var t, n = y(this.childItems);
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
var i, a = y(this.childItems);
try {

    for (a.s(); !(i = a.n()).done;) {

        i.value.entity.dirty({

            type: e.data.type
        })
}
} catch (e) {

a.e(e)
} finally {

a.f()
}
break;
case u.HSCore.Model.EntityEventType.Material:
var r, o = y(this.childItems);
try {

    for (o.s(); !(r = o.n()).done;) {

        r.value.entity.dirty({

            type: e.data.type
        })
}
} catch (e) {

o.e(e)
} finally {

o.f()
}
}
}
}, {

key: "_initGroups",
value: function() {

    var e = this,
    t = this.context,
    i = {
    };
["bkg", "face", "edge", "point", "dimension"].forEach((function(a) {

    var r = (["face"].includes(a), t.group());
    n.g.DEBUG  &&  r.attr("name", a), e.node.appendChild(r), i[a] = r
})), this._svgGroups = i
}
}, {

key: "_initSketchElements",
value: function() {

    var e = this,
    t = this.entity,
    n = t.srcModel,
    i = t.builder,
    a = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(n.background, i, t);
    t.addMapModel(n.background, a), this._reCreateChild(a), n.faces.forEach((function(n) {

        var a = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(n, i, t);
        t.addMapModel(n, a), e._reCreateChild(a)
    })), u.HSCore.Util.ExtraordinarySketch2d.getAllEdgesFromFaces(n.faces).forEach((function(n) {

    var a = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(n, i, t);
    t.addMapModel(n, a), e._reCreateChild(a)
})), u.HSCore.Util.ExtraordinarySketch2d.getAllPointsFromFaces(n.faces).forEach((function(n) {

var a = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(n, i, t);
t.addMapModel(n, a), e._reCreateChild(a)
})), n.guidelines.forEach((function(n) {

var a = new c.HSApp.ExtraordinarySketch2d.InteractiveModel(n, i, t);
t.addMapModel(n, a), e._reCreateChild(a)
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

    var e, t = y(this.childItems);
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
        if (t instanceof u.HSCore.Model.ExtraordinaryCircle2d) return new h.Circle(this.context, this, this._svgGroups.edge, e);
        if (t instanceof u.HSCore.Model.ExtraordinaryCircleArc2d) return new g.CircleArc(this.context, this, this._svgGroups.edge, e)
    }
return e.srcModel instanceof u.HSCore.Model.ExtraordinaryPoint2d ? new c.HSApp.View.SVG.ExtraordinarySketch2d.Point2d(this.context, this, this._svgGroups.point, e) : e.srcModel instanceof u.HSCore.Model.ExtraordinaryGuideline ? new c.HSApp.View.SVG.ExtraordinarySketch2d.GuideLine2d(this.context, this, this._svgGroups.dimension, e) : void 0
}
}])
}(c.HSApp.View.SVG.Base.Display2D)
}
