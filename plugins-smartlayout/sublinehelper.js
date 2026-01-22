/**
 * Module: SublineHelper
 * Original ID: 961151
 * Exports: SublineHelper
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SublineHelper = void 0;
var i = o(n(684190)),
r = o(n(999944)),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(815362)),
s = n(209922),
c = n(756288),
u = n(835775),
d = n(946268);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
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
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}
var m = t.SublineHelper = function() {

    function e() {

        (0, i.default)(this, e),
        this.context = void 0,
        this.auxiliaries = void 0,
        this.auxiliaries = []
    }
return (0, r.default)(e, [{

        key: "execute",
        value: function(e, t, n) {

            this.hideAll(), this.updateContext(), e  &&  this.handleSingle(e, n), t  &&  this.handleSingle(t, n), this.showAll()
        }
}, {

key: "showSnapGeometry",
value: function(e) {

    this.hideAll(), this.updateContext();
    var t, n = p(e);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var o = t.value,
            a = new s.PathItem(this.context).attr(c.DashAttr),
            i = o.geo;
            i instanceof l.Curve2d  &&  (a.path = i), this.auxiliaries.push(a)
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
this.showAll()
}
}, {

key: "showAll",
value: function() {

    var e, t = p(this.auxiliaries);
    try {

        for (t.s(); !(e = t.n()).done;) {

            e.value.show()
        }
} catch (e) {

t.e(e)
} finally {

t.f()
}
}
}, {

key: "hideAll",
value: function() {

    var e, t = p(this.auxiliaries);
    try {

        for (t.s(); !(e = t.n()).done;) {

            var n = e.value;
            n.hide(), n.dispose()
        }
} catch (e) {

t.e(e)
} finally {

t.f()
}
this.auxiliaries = []
}
}, {

key: "updateContext",
value: function() {

    var e = HSApp.App.getApp().getActive2DView();
    this.context = e.context
}
}, {

key: "handleSingle",
value: function(e, t) {

    var n = e.master,
    o = e.client;
    n instanceof u.CircleSnapGeometry  &&  o instanceof u.CircleSnapGeometry ? this.handle_C2C(n, o, t) : n instanceof u.CircleSnapGeometry  &&  o instanceof u.ArcSnapGeometry ? this.handle_C2A(n, o, t) : n instanceof u.CircleSnapGeometry  &&  o instanceof u.LineSnapGeometry ? this.handle_C2L(n, o, t) : n instanceof u.LineSnapGeometry  &&  o instanceof u.CircleSnapGeometry ? this.handle_L2C(n, o, t) : n instanceof u.LineSnapGeometry  &&  o instanceof u.ArcSnapGeometry ? this.handle_L2A(n, o, t) : n instanceof u.LineSnapGeometry  &&  o instanceof u.LineSnapGeometry ? this.handle_L2L(n, o, t) : n instanceof u.PointSnapGeometry  &&  o instanceof u.LineSnapGeometry ? this.handle_P2L(n, o, t) : n instanceof u.PointSnapGeometry  &&  o instanceof u.PointSnapGeometry  &&  this.handle_P2P(n, o)
}
}, {

key: "handle_C2C",
value: function(e, t, n) {

    var o = e.geo.clone(),
    a = t.geo.clone(),
    i = l.Matrix3.makeTranslate({

        x: n.dx  ||  0,
        y: n.dy  ||  0
    });
if (o.transform(i), n.center  &&  n.drotation) {

    var r = l.Matrix3.makeRotate(n.center, n.drotation);
    o.transform(r)
}
var u = new s.PathItem(this.context).attr(c.SnapAttr),
d = new s.PathItem(this.context).attr(c.SnapAttr);
u.path = o, d.path = a, this.auxiliaries.push(u), this.auxiliaries.push(d)
}
}, {

key: "handle_C2A",
value: function(e, t, n) {

    var o = e.geo.clone(),
    a = t.geo.clone(),
    i = l.Matrix3.makeTranslate({

        x: n.dx  ||  0,
        y: n.dy  ||  0
    });
if (o.transform(i), n.center  &&  n.drotation) {

    var r = l.Matrix3.makeRotate(n.center, n.drotation);
    o.transform(r)
}
var u = new s.PathItem(this.context).attr(c.SnapAttr),
d = new s.PathItem(this.context).attr(c.SnapAttr);
u.path = o, d.path = a, this.auxiliaries.push(u), this.auxiliaries.push(d)
}
}, {

key: "handle_L2C",
value: function(e, t, n) {

    var o = new s.PathItem(this.context).attr(c.SnapAttr),
    a = e.geo.clone(),
    i = l.Matrix3.makeTranslate({

        x: n.dx  ||  0,
        y: n.dy  ||  0
    });
if (a.transform(i), n.center  &&  n.drotation) {

    var r = l.Matrix3.makeRotate(n.center, n.drotation);
    a.transform(r)
}
var u = t.geo.getCenter(),
d = a.getParamAt(u);
a.getRange().expandByPt(d), o.path = a, this.auxiliaries.push(o);
var p = new s.PathItem(this.context).attr(c.SnapAttr),
g = t.geo.clone();
p.path = g, this.auxiliaries.push(p)
}
}, {

key: "handle_L2A",
value: function(e, t, n) {

    var o = new s.PathItem(this.context).attr(c.SnapAttr),
    a = e.geo.clone(),
    i = l.Matrix3.makeTranslate({

        x: n.dx  ||  0,
        y: n.dy  ||  0
    });
if (a.transform(i), n.center  &&  n.drotation) {

    var r = l.Matrix3.makeRotate(n.center, n.drotation);
    a.transform(r)
}
var u = t.geo.getCenter(),
d = a.getParamAt(u);
a.getRange().expandByPt(d), o.path = a, this.auxiliaries.push(o);
var p = new s.PathItem(this.context).attr(c.SnapAttr),
g = t.geo.clone();
p.path = g, this.auxiliaries.push(p)
}
}, {

key: "handle_C2L",
value: function(e, t, n) {

    var o = new s.PathItem(this.context).attr(c.SnapAttr),
    a = t.geo.clone(),
    i = e.geo.getCenter(),
    r = l.Matrix3.makeTranslate({

        x: n.dx  ||  0,
        y: n.dy  ||  0
    });
if (i.transform(r), n.center  &&  n.drotation) {

    var u = l.Matrix3.makeRotate(n.center, n.drotation);
    i.transform(u)
}
var d = a.getParamAt(i);
a.getRange().expandByPt(d), o.path = a, this.auxiliaries.push(o)
}
}, {

key: "handle_L2L",
value: function(e, t, n) {

    var o = e.geo.clone(),
    a = t.geo.clone(),
    i = l.Matrix3.makeTranslate({

        x: n.dx  ||  0,
        y: n.dy  ||  0
    });
if (o.transform(i), n.center  &&  n.drotation) {

    var r = l.Matrix3.makeRotate(n.center, n.drotation);
    o.transform(r)
}
var u = a.getParamAt(o.getStartPt()),
d = a.getParamAt(o.getEndPt());
a.getRange().expandByPt(u), a.getRange().expandByPt(d);
var p = new s.PathItem(this.context).attr(c.SnapAttr);
p.path = a, this.auxiliaries.push(p)
}
}, {

key: "handle_P2L",
value: function(e, t, n) {

    var o = new l.Vector2(e.geo),
    a = l.Matrix3.makeTranslate({

        x: n.dx  ||  0,
        y: n.dy  ||  0
    });
if (o.transform(a), n.center  &&  n.drotation) {

    var i = l.Matrix3.makeRotate(n.center, n.drotation);
    o.transform(i)
}
var r = new d.EndPointItem(this.context);
r.updateData({

    position: o,
    hoverOn: !0,
    type: d.EndPointType.Active
}), this.auxiliaries.push(r);
var u = t.geo.clone(),
p = new s.PathItem(this.context).attr(c.SnapAttr);
p.path = u, this.auxiliaries.push(p)
}
}, {

key: "handle_P2P",
value: function(e, t) {

    var n = new l.Vector2(t.geo),
    o = new d.EndPointItem(this.context);
    o.updateData({

        position: n,
        hoverOn: !0,
        type: d.EndPointType.Active
    }), this.auxiliaries.push(o)
}
}], [{

key: "getInstance",
value: function() {

    return this._instance  ||  (this._instance = new e), this._instance
}
}])
}();
m._instance = void 0
}
