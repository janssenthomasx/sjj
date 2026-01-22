/**
 * Module: RoofsDrawingBkgSketch
 * Original ID: 758132
 * Exports: RoofsDrawingBkgSketch
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofsDrawingBkgSketch = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589),
d = n(518193);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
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

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.RoofsDrawingBkgSketch = function(e) {

    function t(e, n, a, o) {

        var i;
        return (0, r.default)(this, t),
        (i = g(this, t, [e, n, a, o]))._svgGroups = void 0,
        i
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "init",
        value: function(e, t) {

            this._svgGroups = t, this._initSketchElements();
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
    this.signalHook.listen(e.signalFieldChanged, (function(e) {

        "bkgSketchData"   == =  e.data.fieldName  &&  (t._clearAllChild(), t._updateSketchData(e.data.newValue), t._initSketchElements(), t.dirtyGraph())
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
        var t, n = p(this.childItems);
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
value: function() {

    var e = this,
    t = this.entity,
    n = t.srcModel,
    a = t.builder;
    n.guidelines.forEach((function(n) {

        var r = new d.HSApp.ExtraordinarySketch2d.InteractiveModel(n, a, t);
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

    var e, t = p(this.childItems);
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

    if (e.srcModel instanceof c.HSCore.Model.ExtraordinaryGuideline) return new d.HSApp.View.SVG.ExtraordinarySketch2d.GuideLine2d(this.context, this, this._svgGroups.dimension, e)
}
}])
}(d.HSApp.View.SVG.Base.Display2D)
}
