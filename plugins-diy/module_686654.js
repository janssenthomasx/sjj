/**
 * Module: module_686654
 * Original ID: 686654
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

    var a = new HSCore.State.State;
    a.localId = "".concat(e, "_w"),
    a.__value = 0,
    a.name = "宽",
    a.isEditable = void 0,
    t.addState(a);
    var o = new HSCore.State.State;
    o.localId = "".concat(e, "_d"),
    o.__value = 0,
    o.name = "深",
    o.isEditable = void 0,
    t.addState(o);
    var i = new HSCore.State.State;
    i.localId = "".concat(e, "_h"),
    i.__value = 0,
    i.name = "高",
    i.isEditable = void 0,
    t.addState(i);
    var r = new HSCore.State.State;
    r.localId = "".concat(e, "_x"),
    r.__value = n  &&  n.hasOwnProperty("startX") ? n.startX : 0,
    r.name = "x",
    r.isEditable = void 0,
    t.addState(r);
    var l = new HSCore.State.State;
    l.localId = "".concat(e, "_y"),
    l.__value = n  &&  n.hasOwnProperty("startY") ? n.startY : 0,
    l.name = "y",
    l.isEditable = void 0,
    t.addState(l);
    var s = new HSCore.State.State;
    s.localId = "".concat(e, "_z"),
    s.__value = 0,
    s.name = "z",
    s.isEditable = void 0,
    t.addState(s)
}

function i(e, t, n) {

    var a = n.startYEQ,
    o = (n.startZ, new HSCore.Constraint.EquationConstraint),
    i = {

        _des: "计算横板w",
        localId: "".concat(e, "_w_eq"),
        type: "position",
        equation: "".concat(e, "_w = WIDTH")
    };
o.init(i, t.states),
t.addConstraint(o),
o = new HSCore.Constraint.EquationConstraint,
i = {

    _des: "计算横板d",
    localId: "".concat(e, "_d_eq"),
    type: "position",
    equation: "".concat(e, "_d = ID_gridboard_thickness")
},
o.init(i, t.states),
t.addConstraint(o),
o = new HSCore.Constraint.EquationConstraint,
i = {

    _des: "计算横板h",
    localId: "".concat(e, "_h_eq"),
    type: "position",
    equation: "".concat(e, "_h = HEIGHT - ").concat(n.topOffset)
},
o.init(i, t.states),
t.addConstraint(o),
o = new HSCore.Constraint.EquationConstraint,
i = {

    _des: "计算横板x",
    localId: "".concat(e, "_x_eq"),
    type: "position",
    equation: "".concat(e, "_x = ID_X")
},
o.init(i, t.states),
t.addConstraint(o),
o = new HSCore.Constraint.EquationConstraint,
i = {

    _des: "计算横板y",
    localId: "".concat(e, "_y_eq"),
    type: "position",
    equation: "".concat(e, "_y = ").concat(a, " + ID_board_thickness + ID_board_thickness / 2")
},
o.init(i, t.states),
t.addConstraint(o),
o = new HSCore.Constraint.EquationConstraint,
i = {

    _des: "计算横板z",
    localId: "".concat(e, "_z_eq"),
    type: "position",
    equation: "".concat(e, "_z = ID_Z")
},
o.init(i, t.states),
t.addConstraint(o)
}

function r(e, t, n) {

    var a = n.startXEQ,
    o = (n.startZ, new HSCore.Constraint.EquationConstraint),
    i = {

        _des: "计算竖板w",
        localId: "".concat(e, "_w_eq"),
        type: "position",
        equation: "".concat(e, "_w = ID_gridboard_thickness")
    };
o.init(i, t.states),
t.addConstraint(o),
o = new HSCore.Constraint.EquationConstraint,
i = {

    _des: "计算竖板d",
    localId: "".concat(e, "_d_eq"),
    type: "position",
    equation: "".concat(e, "_d = DEPTH")
},
o.init(i, t.states),
t.addConstraint(o),
o = new HSCore.Constraint.EquationConstraint,
i = {

    _des: "计算竖板h",
    localId: "".concat(e, "_h_eq"),
    type: "position",
    equation: "".concat(e, "_h = HEIGHT - ").concat(n.topOffset)
},
o.init(i, t.states),
t.addConstraint(o),
o = new HSCore.Constraint.EquationConstraint,
i = {

    _des: "计算竖板x",
    localId: "".concat(e, "_x_eq"),
    type: "position",
    equation: "".concat(e, "_x = ").concat(a)
},
o.init(i, t.states),
t.addConstraint(o),
o = new HSCore.Constraint.EquationConstraint,
i = {

    _des: "计算竖板y",
    localId: "".concat(e, "_y_eq"),
    type: "position",
    equation: "".concat(e, "_y = ID_Y + ID_board_thickness + ID_board_thickness / 2")
},
o.init(i, t.states),
t.addConstraint(o),
o = new HSCore.Constraint.EquationConstraint,
i = {

    _des: "计算竖板z",
    localId: "".concat(e, "_z_eq"),
    type: "position",
    equation: "".concat(e, "_z = ID_Z")
},
o.init(i, t.states),
t.addConstraint(o)
}

function l(e, t, n, a, o) {

    var i = 10;
    isNaN(o)  ||  (i = parseInt(o) + 1);
    var r = {

        localId: e,
        material: a,
        parameters: {

            height: .01,
            paths: [],
            x: 0,
            y: 0,
            z: 0
        }
},
l = new HSCore.State.ArrayState;
[1,
    2].forEach((function(n) {

    l.addPoint(t.states["".concat(e, "_pt").concat(n)])
}));
for (var s = 1; s  <=  i; s++) l.addPoint(t.states["".concat(e, "_pt3_").concat(s)]);
l.addPoint(t.states["".concat(e, "_pt4")]),
r.parameters.paths.push(l);
var c = HSCore.Model.PExtruding.create(r),
d = {

    height: "".concat(e, "_w"),
    paths: [
        []
    ],
x: "".concat(e, "_x"),
y: "".concat(e, "_y"),
z: "".concat(e, "_z")
};
[1,
    2].forEach((function(n) {

    d.paths[0].push(t.states["".concat(e, "_pt").concat(n)])
}));
for (var u = 1; u  <=  i; u++) d.paths[0].push(t.states["".concat(e, "_pt3_").concat(u)]);
d.paths[0].push(t.states["".concat(e, "_pt4")]),
t.addChild(c)
}

function s(e, t, n, a) {

    var o = .025,
    i = 10;
    isNaN(a)  ||  (i = parseInt(a) + 1);
    var r = n.startXEQ;
    [1,
        2,
        4].forEach((function(n) {

        var a = new HSCore.State.State;
        a.localId = "".concat(e, "_pt").concat(n, "_x"), a.__value = 0, a.name = "x", a.isEditable = void 0, t.addState(a);
        var o = new HSCore.State.State;
        o.localId = "".concat(e, "_pt").concat(n, "_y"), o.__value = 0, o.name = "y", o.isEditable = void 0, t.addState(o);
        var i = new HSCore.State.State;
        i.localId = "".concat(e, "_pt").concat(n, "_z"), i.__value = 0, i.name = "z", i.isEditable = void 0, t.addState(i);
        var r = new HSCore.State.PointState;
        r.init({

            localId: "".concat(e, "_pt").concat(n),
            type: "point",
            value: {

                x: "".concat(e, "_pt").concat(n, "_x"),
                y: "".concat(e, "_pt").concat(n, "_y"),
                z: "".concat(e, "_pt").concat(n, "_z")
            }
    }, t.states), t.addState(r)
}));
var l = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt1_x"),
    localId: "".concat(e, "_pt1_x_eq"),
    type: "position",
    equation: "".concat(e, "_pt1_x = ").concat(r, " + ID_gridboard_thickness / 2")
};
l.init(s, t.states),
t.addConstraint(l),
l = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt1_y"),
    localId: "".concat(e, "_pt1_y_eq"),
    type: "position",
    equation: "".concat(e, "_pt1_y = ID_Y + ID_board_thickness + ID_board_thickness / 2 + DEPTH / 2")
},
l.init(s, t.states),
t.addConstraint(l),
l = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt1_z"),
    localId: "".concat(e, "_pt1_z_eq"),
    type: "position",
    equation: "".concat(e, "_pt1_z = ID_Z")
},
l.init(s, t.states),
t.addConstraint(l),
l = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt2_x"),
    localId: "".concat(e, "_pt2_x_eq"),
    type: "position",
    equation: "".concat(e, "_pt2_x = ").concat(r, " + ID_gridboard_thickness / 2")
},
l.init(s, t.states),
t.addConstraint(l),
l = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt2_y"),
    localId: "".concat(e, "_pt2_y_eq"),
    type: "position",
    equation: "".concat(e, "_pt2_y = ID_Y + ID_board_thickness + ID_board_thickness / 2 - DEPTH / 2")
},
l.init(s, t.states),
t.addConstraint(l),
l = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt2_z"),
    localId: "".concat(e, "_pt2_z_eq"),
    type: "position",
    equation: "".concat(e, "_pt2_z = ID_Z")
},
l.init(s, t.states),
t.addConstraint(l),
l = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt4_x"),
    localId: "".concat(e, "_pt4_x_eq"),
    type: "position",
    equation: "".concat(e, "_pt4_x = ").concat(r, " + ID_gridboard_thickness / 2")
},
l.init(s, t.states),
t.addConstraint(l),
l = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt4_y"),
    localId: "".concat(e, "_pt4_y_eq"),
    type: "position",
    equation: "".concat(e, "_pt4_y = ID_Y + ID_board_thickness + ID_board_thickness / 2 + DEPTH / 2")
},
l.init(s, t.states),
t.addConstraint(l),
l = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt4_z"),
    localId: "".concat(e, "_pt4_z_eq"),
    type: "position",
    equation: "".concat(e, "_pt4_z = ID_Z + HEIGHT - ").concat(n.topOffset)
},
l.init(s, t.states),
t.addConstraint(l);
for (var c = 1; c  <=  i; c++) {

    var d = new HSCore.State.State;
    d.localId = "".concat(e, "_pt3_").concat(c, "_x"),
    d.__value = 0,
    d.name = "x",
    d.isEditable = void 0,
    t.addState(d);
    var u = new HSCore.State.State;
    u.localId = "".concat(e, "_pt3_").concat(c, "_y"),
    u.__value = 0,
    u.name = "y",
    u.isEditable = void 0,
    t.addState(u);
    var p = new HSCore.State.State;
    p.localId = "".concat(e, "_pt3_").concat(c, "_z"),
    p.__value = 0,
    p.name = "z",
    p.isEditable = void 0,
    t.addState(p);
    var g = new HSCore.State.PointState;
    g.init({

        localId: "".concat(e, "_pt3_").concat(c),
        type: "point",
        value: {

            x: "".concat(e, "_pt3_").concat(c, "_x"),
            y: "".concat(e, "_pt3_").concat(c, "_y"),
            z: "".concat(e, "_pt3_").concat(c, "_z")
        }
}, t.states),
t.addState(g);
var f = 90 * (c - 1) / (i - 1),
h = new HSCore.Constraint.EquationConstraint;
s = {

    _des: "计算".concat(e, "_pt3_").concat(c, "_x"),
    localId: "".concat(e, "_pt3_").concat(c, "_x_eq"),
    type: "position",
    equation: "".concat(e, "_pt3_").concat(c, "_x = ").concat(r, " + ID_gridboard_thickness / 2")
},
h.init(s, t.states),
t.addConstraint(h),
h = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt3_").concat(c, "_y"),
    localId: "".concat(e, "_pt3_").concat(c, "_y_eq"),
    type: "position",
    equation: "".concat(e, "_pt3_").concat(c, "_y = ID_Y + ID_board_thickness + ID_board_thickness / 2 - DEPTH / 2 + ").concat(o, " - ").concat(Math.cos(3.1415926 * f / 180), " * ").concat(o)
},
h.init(s, t.states),
t.addConstraint(h),
h = new HSCore.Constraint.EquationConstraint,
s = {

    _des: "计算".concat(e, "_pt3_").concat(c, "_z"),
    localId: "".concat(e, "_pt3_").concat(c, "_z_eq"),
    type: "position",
    equation: "".concat(e, "_pt3_").concat(c, "_z = ID_Z + HEIGHT - ").concat(n.topOffset, " - ").concat(o, " + ").concat(Math.sin(3.1415926 * f / 180), " * ").concat(o)
},
h.init(s, t.states),
t.addConstraint(h)
}
}

function c(e, t, n, a) {

    var o = {

        _desc: n,
        localId: e,
        material: a
    },
i = HSCore.Model.PBox.create(o),
r = {

    XLength: "".concat(e, "_w"),
    YLength: "".concat(e, "_d"),
    ZLength: "".concat(e, "_h"),
    x: "".concat(e, "_x"),
    y: "".concat(e, "_y"),
    z: "".concat(e, "_z")
};
HSCore.Util.Object.bindFieldsByState(i, r, t.states),
t.addChild(i)
}

function d(e) {

    var t = Object.values(e.children).find((function(e) {

        return e instanceof HSCore.Model.PAssembly  &&  ("id_param_grid"   == =  e.metadata.localId  ||  "id_param_grid"   == =  e.localId  ||  "param drawer grid"   == =  e.metadata.contentType._types[0])
    }));
if (t) {

    var a = t.states.ID_grid_board_v_current_size;
    a.value = t.states.ID_builtin_grid_board_v_size.value;
    var d = t.states.ID_grid_board_h_current_size;
    d.value = t.states.ID_builtin_grid_board_h_size.value;
    var u = t.states.ID_gridboard_thickness;
    u  ||  ((u = new HSCore.State.State).localId = "ID_gridboard_thickness", u.__value = .01, u.name = "格子板厚度", u.isEditable = !0, t.addState(u));
    var p = t.states.ID_board_thickness;
    p = p ? p.value : .02;
    var g = e.states.ID_DBSPACE_W,
    f = e.states.ID_DBSPACE_D,
    h = e.states.ID_DBSPACE_H,
    m = e.states.ID_DBSPACE_Y,
    y = e.states.ID_DBSPACE_Z;
    if (g  &&  f  &&  h  &&  m  &&  y) {

        var _ = Math.floor(g.value / a.value);
        _ < 1  &&  (_ = 1);
        var v = Math.floor(f.value / d.value);
        v < 1  &&  (v = 1);
        var C = t.states.ID_grid_board_v_current_count,
        b = t.states.ID_grid_board_h_current_count;
        C.value = _,
        b.value = v;
        var S = function(e, t) {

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
S = S ? S.meta : null;
var w = t.states.ID_gridboard_topoffset;
w = w ? w.value : .002;
var I = 0,
M = 0,
A = {

    width: g.value,
    height: f.value,
    startX: 0,
    startY: 0,
    startZ: y.value,
    topOffset: w
};
if (b.value % 2  ==  1) {

    var T = "id_grid_h".concat(0);
    A.startY = 0,
    A.startYEQ = 0,
    o(T, t, A),
    i(T, t, A),
    c(T, t, "横板", S),
    I = a.value,
    A.evenOddGapEQ = "0",
    M = 1
} else I = a.value / 2,
A.evenOddGapEQ = "ID_grid_board_h_current_size / 2";
for (var x = M; x < b.value; x++) {

    var E = "id_grid_h".concat(x),
    k = x % 2  ==  0 ? 1 : -1;
    1   == =  M ? (A.startY = k * (I + Math.floor((x + 1) / 2) * a.value), A.startYEQ = "".concat(k, " * (").concat(A.evenOddGapEQ, " + ").concat(Math.floor((x + 1) / 2), " * ID_grid_board_h_current_size)")) : (A.startY = k * (I + Math.floor(x / 2) * a.value), A.startYEQ = "".concat(k, " * (").concat(A.evenOddGapEQ, " + ").concat(Math.floor(x / 2), " * ID_grid_board_h_current_size)")),
    o(E, t, A),
    i(E, t, A),
    c(E, t, "横板", S)
}
A.startX = 0,
A.startY = m.value + f.value / 2,
A.startZ = h.value / 2,
M = 0;
var P = t.states.ID_gridboard_v_circle_segment,
H = 0;
if (P  &&  P.value ? (H = parseInt(P.value, 10), P = !0) : P = !1, C.value % 2  ==  1) {

    var D = "id_grid_v".concat(0);
    A.startX = 0,
    A.startXEQ = 0,
    o(D, t, A),
    P ? (s(D, t, A, H), l(D, t, 0, S, H)) : (r(D, t, A), c(D, t, "竖板", S)),
    I = d.value,
    A.evenOddGapEQ = "0",
    M = 1
} else I = d.value / 2,
A.evenOddGapEQ = "ID_grid_board_v_current_size / 2";
for (var R = M; R < C.value; R++) {

    var z = "id_grid_v".concat(R),
    B = R % 2  ==  0 ? 1 : -1;
    1   == =  M ? (A.startX = B * (I + Math.floor((R + 1) / 2) * a.value), A.startXEQ = "".concat(B, " * (").concat(A.evenOddGapEQ, " + ").concat(Math.floor((R + 1) / 2), " * ID_grid_board_v_current_size)")) : (A.startX = B * (I + Math.floor(R / 2) * a.value), A.startXEQ = "".concat(B, " * (").concat(A.evenOddGapEQ, " + ").concat(Math.floor(R / 2), " * ID_grid_board_v_current_size)")),
    o(z, t, A),
    P ? (s(z, t, A, H), l(z, t, 0, S, H)) : (r(z, t, A), c(z, t, "竖板", S))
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
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.adjustGrid = function(e, t) {

    if (!(e instanceof HSCore.Model.PAssembly)) return !1;
    var n = function(e) {

        function t(e) {

            return e instanceof HSCore.Model.PAssembly  &&  ("id_param_grid"   == =  e.metadata.localId  ||  "id_param_grid"   == =  e.localId  ||  "param drawer grid"   == =  e.metadata.contentType._types[0])
        }
    if (t(e)) return e;
    var n = Object.values(e.children).find((function(e) {

        return t(e)
    }));
return n
}(e);
if (!n) return !1;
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
a = ["id_grid_h",
    "id_grid_v"];
Object.values(e.states).forEach((function(e) {

    a.forEach((function(t) {

        0   == =  e.localId.toLowerCase().indexOf(t)  &&  n.push(e)
    }))
}));
var o = [];
Object.values(e.constraints).forEach((function(e) {

    a.forEach((function(t) {

        0   == =  e.localId.toLowerCase().indexOf(t)  &&  o.push(e)
    }))
})),
n.forEach((function(t) {

    return e.removeState(t)
})),
o.forEach((function(t) {

    return e.removeConstraint(t)
})),
e.dirtyGeometry()
}(n);
return d(e),
!0
},
t.gridPostProcessor = function(e, t) {

    d(t)
}
}
