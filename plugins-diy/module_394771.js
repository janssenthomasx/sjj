/**
 * Module: module_394771
 * Original ID: 394771
 */

(e, t) => {

    "use strict";

    function n(e, t) {

        var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
        if (!n) {

            if (Array.isArray(e)  ||  (n = function(e, t) {

                if (e) {

                    if ("string"  ==  typeof e) return a(e, t);
                    var n = {
                    }.toString.call(e).slice(8, -1);
                return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? a(e, t) : void 0
            }
    }(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

    n  &&  (e = n);
    var o = 0,
    i = function() {
    };
return {

    s: i,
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
f: i
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var r,
l = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return l = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        l  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function a(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function o(e, t, n) {

    for (var a = n.circlePoint, o = (n.diameter, n.gap, n.width, n.startX), i = n.startY, r = n.startZ, l = 0; l < a; l++) {

        var s = t.states["ID_rod_circle_ref_pt".concat(l)],
        c = new HSCore.State.State;
        c.localId = "".concat(e, "_pt").concat(l, "_x"),
        c.__value = s.x + o,
        c.name = "x",
        c.isEditable = void 0,
        t.addState(c);
        var d = new HSCore.State.State;
        d.localId = "".concat(e, "_pt").concat(l, "_y"),
        d.__value = i,
        d.name = "y",
        d.isEditable = void 0,
        t.addState(d);
        var u = new HSCore.State.State;
        u.localId = "".concat(e, "_pt").concat(l, "_z"),
        u.__value = r + s.y,
        u.name = "z",
        u.isEditable = void 0,
        t.addState(u);
        var p = new HSCore.State.PointState;
        p.init({

            localId: "".concat(e, "_pt").concat(l),
            type: "point",
            value: {

                x: "".concat(e, "_pt").concat(l, "_x"),
                y: "".concat(e, "_pt").concat(l, "_y"),
                z: "".concat(e, "_pt").concat(l, "_z")
            }
    }, t.states),
t.addState(p);
var g = new HSCore.Constraint.EquationConstraint,
f = {

    _des: "计算y",
    localId: "".concat(e, "_pt").concat(l, "_y_eq"),
    type: "position",
    equation: "".concat(e, "_pt").concat(l, "_y = DEPTH / 2")
};
g.init(f, t.states),
t.addConstraint(g),
g = new HSCore.Constraint.EquationConstraint,
f = {

    _des: "计算x",
    localId: "".concat(e, "_pt").concat(l, "_x_eq"),
    type: "position",
    equation: "".concat(e, "_pt").concat(l, "_x = ID_rod_circle_ref_pt").concat(l, "_x + ").concat(n.startXEQ ? n.startXEQ : 0)
},
g.init(f, t.states),
t.addConstraint(g),
g = new HSCore.Constraint.EquationConstraint,
f = {

    _des: "计算z",
    localId: "".concat(e, "_pt").concat(l, "_z_eq"),
    type: "position",
    equation: "".concat(e, "_pt").concat(l, "_z = ID_rod_circle_ref_pt").concat(l, "_z + ID_rod_circle_ref_z")
},
g.init(f, t.states),
t.addConstraint(g)
}
var h = new HSCore.Constraint.EquationConstraint;
_ = {

    _des: "计算refz",
    localId: "ID_rod_circle_ref_z_eq",
    type: "position",
    equation: "ID_rod_circle_ref_z = HEIGHT / 2"
},
h.init(_, t.states),
t.addConstraint(h);
var m = new HSCore.State.State;
m.localId = "".concat(e, "_d"),
m.__value = 0,
m.name = "rodD",
m.isEditable = void 0,
t.addState(m);
var y = new HSCore.Constraint.EquationConstraint,
_ = {

    _des: "计算拉伸长度",
    localId: "".concat(e, "_d_eq"),
    type: "position",
    equation: "".concat(e, "_d = DEPTH")
};
y.init(_, t.states),
t.addConstraint(y)
}

function i(e, t, n, a) {

    for (var o = n.circlePoint, i = {

        localId: e,
        material: a,
        parameters: {

            height: n.height,
            paths: [
                []
            ],
        x: 0,
        y: 0,
        z: 0
    }
}, r = 0; r < o; r++) i.parameters.paths[0].push(t.states["".concat(e, "_pt").concat(r)]);
for (var l = HSCore.Model.PExtruding.create(i), s = {

    height: "".concat(e, "_d"),
    paths: [
        []
    ],
x: "".concat(e, "_x"),
y: "".concat(e, "_y"),
z: "".concat(e, "_z")
}, c = 0; c < o; c++) s.paths[0].push("".concat(e, "_pt").concat(c));
HSCore.Util.Object.bindFieldsByState(l, s, t.states),
t.addChild(l)
}

function r(e) {

    var t = Object.values(e.children).find((function(e) {

        return e instanceof HSCore.Model.PAssembly  &&  ("id_param_rod"   == =  e.metadata.localId  ||  "param drawer rod"   == =  e.metadata.contentType._types[0])
    }));
if (t) {

    var a = t.states.ID_builtin_rod_diameter,
    r = t.states.ID_builtin_rod_gap,
    l = t.states.ID_builtin_rod_count;
    if (r  &&  a  &&  l) {

        var s = t.states.ID_current_rod_gap;
        s.value = t.states.ID_builtin_rod_gap.value;
        var c = e.states.ID_DBSPACE_W,
        d = e.states.ID_DBSPACE_D,
        u = e.states.ID_DBSPACE_H,
        p = e.states.ID_DBSPACE_Y,
        g = e.states.ID_DBSPACE_Z;
        if (c  &&  d  &&  u  &&  p  &&  g) {

            var f = function(e, t) {

                if (e) {

                    var a,
                    o = n(e);
                    try {

                        for (o.s(); !(a = o.n()).done;) {

                            var i = a.value;
                            if (i.id   == =  t) return i
                        }
                } catch (e) {

                o.e(e)
            } finally {

            o.f()
        }
}
return null
}(e.metadata.styles, "cabinet_body_material");
f = f ? f.meta : null;
var h = e.states.ID_board_thickness;
h = h ? h.value : .02;
var m = Math.floor(c.value / s.value);
m < 1  &&  (m = 1);
var y = t.states.ID_current_rod_count;
y.value = m;
var _ = {

    circlePoint: 12,
    diameter: a.value,
    width: c.value,
    height: d.value,
    startX: 0,
    startY: p.value + d.value / 2,
    startZ: u.value / 2
};
! function(e, t) {

    for (var n = t.circlePoint, a = t.diameter, o = t.startY, i = t.startZ, r = {

        x: a / 2,
        y: 0
    }, l = "ID_rod_circle_ref", s = 0; s < n; s++) {

    var c = HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, r, 360 * -s / n),
d = new HSCore.State.State;
d.localId = "".concat(l, "_pt").concat(s, "_x"),
d.__value = c.x,
d.name = "x",
d.isEditable = void 0,
e.addState(d);
var u = new HSCore.State.State;
u.localId = "".concat(l, "_pt").concat(s, "_y"),
u.__value = o,
u.name = "y",
u.isEditable = void 0,
e.addState(u);
var p = new HSCore.State.State;
p.localId = "".concat(l, "_pt").concat(s, "_z"),
p.__value = c.y,
p.name = "z",
p.isEditable = void 0,
e.addState(p);
var g = new HSCore.State.PointState;
g.init({

    localId: "".concat(l, "_pt").concat(s),
    type: "point",
    value: {

        x: "".concat(l, "_pt").concat(s, "_x"),
        y: "".concat(l, "_pt").concat(s, "_y"),
        z: "".concat(l, "_pt").concat(s, "_z")
    }
}, e.states),
e.addState(g)
}
var f = new HSCore.State.State;
f.localId = "".concat(l, "_z"),
f.__value = i,
f.name = "refZ",
f.isEditable = void 0,
e.addState(f)
}(t, _);
var v = 0,
C = 0;
if (y.value % 2  ==  1) {

    var b = "id_rod_".concat(0);
    _.startX = 0,
    o(b, t, _),
    i(b, t, _, f),
    v = s.value,
    _.evenOddGapEQ = "0",
    C = 1
} else v = s.value / 2,
_.evenOddGapEQ = "ID_current_rod_gap / 2";
for (var S = C; S < y.value; S++) {

    var w = "id_rod_".concat(S),
    I = S % 2  ==  0 ? 1 : -1;
    1   == =  C ? (_.startX = I * (v + Math.floor((S + 1) / 2) * s.value), _.startXEQ = "".concat(I, " * (").concat(_.evenOddGapEQ, " + ").concat(Math.floor((S + 1) / 2), " * ID_current_rod_gap)")) : (_.startX = I * (v + Math.floor(S / 2) * s.value), _.startXEQ = "".concat(I, " * (").concat(_.evenOddGapEQ, " + ").concat(Math.floor(S / 2), " * ID_current_rod_gap)")),
    o(w, t, _),
    i(w, t, _, f)
}
HSCore.Util.Object.bindFieldsByState(t, {

    XLength: "ID_DBSPACE_W",
    YLength: "ID_DBSPACE_D",
    ZLength: "ID_DBSPACE_H",
    x: "ID_DBSPACE_X",
    y: "ID_DBSPACE_Y",
    z: "ID_DBSPACE_Z"
}, e.states),
t.compute(),
e.addChild(t)
}
}
}
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.adjustRod = function(e, t) {

    if (!(e instanceof HSCore.Model.PAssembly)) return !1;
    var n = function(e) {

        function t(e) {

            return e instanceof HSCore.Model.PAssembly  &&  ("id_param_rod"   == =  e.metadata.localId  ||  "param drawer rod"   == =  e.metadata.contentType._types[0])
        }
    if (t(e)) return e;
    var n = Object.values(e.children).find((function(e) {

        return t(e)
    }));
return n
}(e);
if (!n) return !1;
var a = n.states.ID_current_rod_count,
o = n.states.ID_current_rod_gap,
i = e.states.ID_DBSPACE_W,
l = Math.floor(i.value / o.value) + 1;
if (a.value   == =  l) return;
t  &&  function(e) {

    if (!(e  &&  e instanceof HSCore.Model.PAssembly)) return;
    var t = [];
    e.forEachChild((function(e) {

        t.push(e)
    })),
t.forEach((function(t) {

    e.removeChild(t.ID), t.setFlagOn(HSCore.Model.EntityFlagEnum.removed)
}));
var n = [],
a = ["id_rod"];
Object.values(e.states).forEach((function(e) {

    a.forEach((function(t) {

        0   == =  e.localId.toLowerCase().indexOf(t)  &&  n.push(e)
    }))
})),
n.forEach((function(t) {

    return e.removeState(t)
}));
var o = [];
Object.values(e.constraints).forEach((function(e) {

    a.forEach((function(t) {

        0   == =  e.localId.toLowerCase().indexOf(t)  &&  o.push(e)
    }))
})),
o.forEach((function(t) {

    return e.removeConstraint(t)
})),
e.dirtyGeometry()
}(n);
return r(e, !0),
!0
},
t.rodPostProcessor = function(e, t) {

    r(t, !0)
}
}
