/**
 * Module: module_31654
 * Original ID: 31654
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.circlePathPrevProcessor = function(e, t) {

    if (!t) return;
    var r = !1,
    l = t.json ? t.json : t;
    if (!l) return;
    if (a = n, l.states) {

        var s = l.states.find((function(e) {

            return "ID_circle_path_segment"   == =  e.localId
        }));
    s  &&  !isNaN(s.value)  &&  (a = s.value)
}
l.children.forEach((function(e) {

    e.parameters  &&  e.parameters.radius  &&  (r  ||  (! function(e, t) {

        var n = 0;
        t.states.some((function(t) {

            return t.localId   == =  "".concat(e.localId, "_bump")  &&  t.value
        }))  &&  (n = 2);
    var r = a + n;
    t.states.push({

        _des: "base circle path segment",
        localId: "ID_pathSegment_count",
        isCtlParam: !1,
        value: "".concat(r)
    });
for (var l = 0; l < r; l++) t.states.push({

    _desc: "base circle point ".concat(l),
    localId: "".concat(o).concat(l),
    type: "point",
    value: {

        x: "".concat(o).concat(l, "_x"),
        y: "".concat(o).concat(l, "_y"),
        z: "".concat(o).concat(l, "_z")
    }
}), t.states.push({

_des: "base circle point ".concat(o).concat(l, "_x"),
localId: "".concat(o).concat(l, "_x"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "base circle point ".concat(o).concat(l, "_y"),
localId: "".concat(o).concat(l, "_y"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "base circle point ".concat(o).concat(l, "_z"),
localId: "".concat(o).concat(l, "_z"),
isCtlParam: !1,
value: 0
});
t.constraints.push({

    _des: "计算pt0_x",
    localId: "".concat(o, "0_x_eq"),
    type: "position",
    equation: "".concat(o, "0_x = ID_body_flip * (ID_W / 2 - ID_board_thickness)")
}), t.constraints.push({

_des: "计算pt0_y",
localId: "".concat(o, "0_y_eq"),
type: "position",
equation: "".concat(o, "0_y = ID_D / 2 - ID_board_thickness")
}), t.constraints.push({

_des: "计算pt0_z",
localId: "".concat(o, "0_z_eq"),
type: "position",
equation: "".concat(o, "0_z = ").concat(e.parameters.pointz)
}), t.constraints.push({

_des: "计算pt1_x",
localId: "".concat(o, "1_x_eq"),
type: "position",
equation: "".concat(o, "1_x = (ID_body_flip  ==  1) ? -ID_W / 2 : (-ID_W / 2 + ID_board_thickness)")
}), t.constraints.push({

_des: "计算pt1_y",
localId: "".concat(o, "1_y_eq"),
type: "position",
equation: "".concat(o, "1_y = (ID_body_flip  ==  1) ? (ID_D / 2 - ID_board_thickness) : (-ID_D / 2)")
}), t.constraints.push({

_des: "计算pt1_z",
localId: "".concat(o, "1_z_eq"),
type: "position",
equation: "".concat(o, "1_z = ").concat(e.parameters.pointz)
}), 2   == =  n  &&  (t.constraints.push({

_des: "计算pt2_x",
localId: "".concat(o, "2_x_eq"),
type: "position",
equation: "".concat(o, "2_x = (ID_body_flip  ==  1) ? -ID_W / 2 : (ID_circle_x - ID_circle_r)")
}), t.constraints.push({

_des: "计算pt2_y",
localId: "".concat(o, "2_y_eq"),
type: "position",
equation: "".concat(o, "2_y = (ID_body_flip  ==  1) ? (ID_circle_y + ID_circle_r) : (-ID_D / 2)")
}), t.constraints.push({

_des: "计算pt2_z",
localId: "".concat(o, "2_z_eq"),
type: "position",
equation: "".concat(o, "2_z = ").concat(e.parameters.pointz)
}));
for (var s = 2 + n / 2; s < a + n / 2 - 1; s++) {

    var c = 90 * (s - 2 - n / 2) / (a - 4),
    d = {

        _des: "计算pt".concat(s, "_x"),
        localId: "".concat(o).concat(s, "_x_eq"),
        type: "position",
        equation: "".concat(o).concat(s, "_x = (ID_body_flip  ==  1) ? (ID_circle_x - ").concat(Math.cos(i(c)), " * ID_circle_r) : (ID_circle_x + ").concat(Math.sin(i(c)), " * ID_circle_r)")
    };
2   == =  n  &&  (d.equation = "".concat(o).concat(s, "_x = (ID_body_flip  ==  1) ? (ID_circle_x + ").concat(Math.sin(i(c)), " * ID_circle_r) : (ID_circle_x - ").concat(Math.cos(i(c)), " * ID_circle_r)")), t.constraints.push(d);
var u = {

    _des: "计算pt".concat(s, "_y"),
    localId: "".concat(o).concat(s, "_y_eq"),
    type: "position",
    equation: "".concat(o).concat(s, "_y = (ID_body_flip  ==  1) ? (ID_circle_y - ").concat(Math.sin(i(c)), " * ID_circle_r) : (ID_circle_y - ").concat(Math.cos(i(c)), " * ID_circle_r)")
};
2   == =  n  &&  (u.equation = "".concat(o).concat(s, "_y = (ID_body_flip  ==  1) ? (ID_circle_y + ").concat(Math.cos(i(c)), " * ID_circle_r) : (ID_circle_y + ").concat(Math.sin(i(c)), " * ID_circle_r)")), t.constraints.push(u), t.constraints.push({

    _des: "计算pt".concat(s, "_z"),
    localId: "".concat(o).concat(s, "_z_eq"),
    type: "position",
    equation: "".concat(o).concat(s, "_z = ").concat(e.parameters.pointz)
})
}
2   == =  n  &&  (t.constraints.push({

    _des: "计算pt".concat(r - 2, "_x"),
    localId: "".concat(o).concat(r - 2, "_x_eq"),
    type: "position",
    equation: "".concat(o).concat(r - 2, "_x = (ID_body_flip  ==  1) ? (ID_circle_x + ID_circle_r) : ID_W / 2")
}), t.constraints.push({

_des: "计算pt".concat(r - 2, "_y"),
localId: "".concat(o).concat(r - 2, "_y_eq"),
type: "position",
equation: "".concat(o).concat(r - 2, "_y = (ID_body_flip  ==  1) ? (-ID_D / 2) : (ID_circle_y + ID_circle_r)")
}), t.constraints.push({

_des: "计算pt".concat(r - 2, "_z"),
localId: "".concat(o).concat(r - 2, "_z_eq"),
type: "position",
equation: "".concat(o).concat(r - 2, "_z = ").concat(e.parameters.pointz)
}));
t.constraints.push({

    _des: "计算pt".concat(r - 1, "_x"),
    localId: "".concat(o).concat(r - 1, "_x_eq"),
    type: "position",
    equation: "".concat(o).concat(r - 1, "_x = (ID_body_flip  ==  1) ? (ID_W / 2 - ID_board_thickness) : ID_W / 2")
}), t.constraints.push({

_des: "计算pt".concat(r - 1, "_y"),
localId: "".concat(o).concat(r - 1, "_y_eq"),
type: "position",
equation: "".concat(o).concat(r - 1, "_y = (ID_body_flip  ==  1) ? -ID_D / 2 : (ID_D / 2 - ID_board_thickness)")
}), t.constraints.push({

_des: "计算pt".concat(r - 1, "_z"),
localId: "".concat(o).concat(r - 1, "_z_eq"),
type: "position",
equation: "".concat(o).concat(r - 1, "_z = ").concat(e.parameters.pointz)
})
}(e, l), r = !0), e.parameters.loop ? function(e, t) {

var n = e.localId;
e.parameters.paths = [
    []
];
for (var o = 0; o < 2 * a - 2; o++) e.parameters.paths[0].push("".concat(n, "_pt").concat(o));
for (var r = 0; r < 2 * a - 2; r++) t.states.push({

    _desc: "circle point ".concat(r),
    localId: "".concat(n, "_pt").concat(r),
    type: "point",
    value: {

        x: "".concat(n, "_pt").concat(r, "_x"),
        y: "".concat(n, "_pt").concat(r, "_y"),
        z: "".concat(n, "_pt").concat(r, "_z")
    }
}), t.states.push({

_des: "circle point ".concat(n, "_pt_").concat(r, "_x"),
localId: "".concat(n, "_pt").concat(r, "_x"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "circle point ".concat(n, "_pt_").concat(r, "_y"),
localId: "".concat(n, "_pt").concat(r, "_y"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "circle point ".concat(n, "_pt").concat(r, "_z"),
localId: "".concat(n, "_pt").concat(r, "_z"),
isCtlParam: !1,
value: 0
});
t.constraints.push({

    _des: "计算pt0_x",
    localId: "".concat(n, "_pt0_x_eq"),
    type: "position",
    equation: "".concat(n, "_pt0_x = (ID_body_flip  ==  1) ? (-ID_W / 2 + ID_board_thickness) : ID_W / 2")
}), t.constraints.push({

_des: "计算pt0_y",
localId: "".concat(n, "_pt0_y_eq"),
type: "position",
equation: "".concat(n, "_pt0_y = ID_D / 2 - ID_board_thickness")
}), t.constraints.push({

_des: "计算pt0_z",
localId: "".concat(n, "_pt0_z_eq"),
type: "position",
equation: "".concat(n, "_pt0_z = ").concat(e.parameters.pointz)
}), t.constraints.push({

_des: "计算pt1_x",
localId: "".concat(n, "_pt1_x_eq"),
type: "position",
equation: "".concat(n, "_pt1_x = (ID_body_flip  ==  1) ? -ID_W / 2 : (ID_W / 2 - ID_board_thickness)")
}), t.constraints.push({

_des: "计算pt1_y",
localId: "".concat(n, "_pt1_y_eq"),
type: "position",
equation: "".concat(n, "_pt1_y = ID_D / 2 - ID_board_thickness")
}), t.constraints.push({

_des: "计算pt1_z",
localId: "".concat(n, "_pt1_z_eq"),
type: "position",
equation: "".concat(n, "_pt1_z = ").concat(e.parameters.pointz)
});
for (var l = a - 4, s = 2; s < a - 1; s++) {

    var c = 90 * (s - 2) / l;
    t.constraints.push({

        _des: "计算pt".concat(s, "_x"),
        localId: "".concat(n, "_pt").concat(s, "_x_eq"),
        type: "position",
        equation: "".concat(n, "_pt").concat(s, "_x = (ID_body_flip  ==  1) ? (ID_circle_x - ").concat(Math.cos(i(c)), " * ID_circle_r) : (ID_circle_x + ").concat(Math.cos(i(c)), " * (ID_circle_r - ID_board_thickness))")
    }), t.constraints.push({

    _des: "计算pt".concat(s, "_y"),
    localId: "".concat(n, "_pt").concat(s, "_y_eq"),
    type: "position",
    equation: "".concat(n, "_pt").concat(s, "_y = (ID_body_flip  ==  1) ? (ID_circle_y - ").concat(Math.sin(i(c)), " * ID_circle_r) : (ID_circle_y - ").concat(Math.sin(i(c)), " * (ID_circle_r - ID_board_thickness))")
}), t.constraints.push({

_des: "计算pt".concat(s, "_z"),
localId: "".concat(n, "_pt").concat(s, "_z_eq"),
type: "position",
equation: "".concat(n, "_pt").concat(s, "_z = ").concat(e.parameters.pointz)
})
}
t.constraints.push({

    _des: "计算pt".concat(a - 1, "_x"),
    localId: "".concat(n, "_pt").concat(a - 1, "_x_eq"),
    type: "position",
    equation: "".concat(n, "_pt").concat(a - 1, "_x = (ID_body_flip  ==  1) ? (ID_W / 2 - ID_board_thickness) : (-ID_W / 2 + ID_board_thickness)")
}), t.constraints.push({

_des: "计算pt".concat(a - 1, "_y"),
localId: "".concat(n, "_pt").concat(a - 1, "_y_eq"),
type: "position",
equation: "".concat(n, "_pt").concat(a - 1, "_y = (ID_body_flip  ==  1) ? -ID_D / 2 : (-ID_D / 2 + ID_board_thickness)")
}), t.constraints.push({

_des: "计算pt".concat(a - 1, "_z"),
localId: "".concat(n, "_pt").concat(a - 1, "_z_eq"),
type: "position",
equation: "".concat(n, "_pt").concat(a - 1, "_z = ").concat(e.parameters.pointz)
}), t.constraints.push({

_des: "计算pt".concat(a, "_x"),
localId: "".concat(n, "_pt").concat(a, "_x_eq"),
type: "position",
equation: "".concat(n, "_pt").concat(a, "_x = (ID_body_flip  ==  1) ? (ID_W / 2 - ID_board_thickness) : (-ID_W / 2 + ID_board_thickness)")
}), t.constraints.push({

_des: "计算pt".concat(a, "_y"),
localId: "".concat(n, "_pt").concat(a, "_y_eq"),
type: "position",
equation: "".concat(n, "_pt").concat(a, "_y = (ID_body_flip  ==  1) ? (-ID_D / 2 + ID_board_thickness) : -ID_D / 2")
}), t.constraints.push({

_des: "计算pt".concat(a, "_z"),
localId: "".concat(n, "_pt").concat(a, "_z_eq"),
type: "position",
equation: "".concat(n, "_pt").concat(a, "_z = ").concat(e.parameters.pointz)
});
for (var d = 0, u = a + 1; u < 2 * a - 2; u++) {

    var p = 90 * (1 - d / l);
    d++, t.constraints.push({

        _des: "计算pt".concat(u, "_x"),
        localId: "".concat(n, "_pt").concat(u, "_x_eq"),
        type: "position",
        equation: "".concat(n, "_pt").concat(u, "_x = (ID_body_flip  ==  1) ? (ID_circle_x - ").concat(Math.cos(i(p)), " * (ID_circle_r - ID_board_thickness)) : (ID_circle_x + ").concat(Math.cos(i(p)), " * ID_circle_r)")
    }), t.constraints.push({

    _des: "计算pt".concat(u, "_y"),
    localId: "".concat(n, "_pt").concat(u, "_y_eq"),
    type: "position",
    equation: "".concat(n, "_pt").concat(u, "_y = (ID_body_flip  ==  1) ? (ID_circle_y - ").concat(Math.sin(i(p)), " * (ID_circle_r - ID_board_thickness)) : (ID_circle_y - ").concat(Math.sin(i(p)), " * ID_circle_r)")
}), t.constraints.push({

_des: "计算pt".concat(u, "_z"),
localId: "".concat(n, "_pt").concat(u, "_z_eq"),
type: "position",
equation: "".concat(n, "_pt").concat(u, "_z = ").concat(e.parameters.pointz)
})
}
}(e, l) : function(e, t) {

var n = e.localId;
e.parameters.paths = [
    []
];
var i = 0;
t.states.some((function(t) {

    return t.localId   == =  "".concat(e.localId, "_bump")  &&  t.value
}))  &&  (i = 2);
for (var r = a + i, l = 0; l < r; l++) e.parameters.paths[0].push("".concat(n, "_pt").concat(l));
for (var s = 0; s < r; s++) t.states.push({

    _desc: "circle point ".concat(s),
    localId: "".concat(n, "_pt").concat(s),
    type: "point",
    value: {

        x: "".concat(o).concat(s, "_x"),
        y: "".concat(o).concat(s, "_y"),
        z: "".concat(n, "_pt").concat(s, "_z")
    }
}), t.states.push({

_des: "circle point ".concat(n, "_pt_").concat(s, "_x"),
localId: "".concat(o).concat(s, "_x"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "circle point ".concat(n, "_pt_").concat(s, "_y"),
localId: "".concat(o).concat(s, "_y"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "circle point ".concat(n, "_pt").concat(s, "_z"),
localId: "".concat(n, "_pt").concat(s, "_z"),
isCtlParam: !1,
value: 0
});
for (var c = 0; c < r; c++) t.constraints.push({

    _des: "计算pt".concat(c, "_z"),
    localId: "".concat(n, "_pt").concat(c, "_z_eq"),
    type: "position",
    equation: "".concat(n, "_pt").concat(c, "_z = ").concat(e.parameters.pointz)
})
}(e, l))
}))
},
t.circlePathPrevProcessorForChildren = function(e, t) {

    if (!t  ||  !t.children) return;
    for (var n = t.children.length, o = 0, i = ["luradius", "ldradius", "ruradius", "rdradius"], s = function() {

        var e = t.children[c];
        i.some((function(t) {

            return t in e.parameters
        }))  &&  (e.parameters.paths = [
        []
    ], o = function(e, t, n) {

    t.states.push({

        _des: "base circle path segment",
        localId: "ID_pathSegment_count",
        isCtlParam: !1,
        value: "".concat(a)
    });
var o = [{

        x: "id_leftup_x",
        y: "id_leftup_y",
        r: "id_leftup_r"
    }, {

    x: "id_leftdown_x",
    y: "id_leftdown_y",
    r: "id_leftdown_r"
}, {

x: "id_rightdown_x",
y: "id_rightdown_y",
r: "id_rightdown_r"
}, {

x: "id_rightup_x",
y: "id_rightup_y",
r: "id_rightup_r"
}];
l(e, t, n++, {

    x: "0",
    y: "ID_D/2"
}), e.parameters.luradius ? n = r(e, t, n, {

start: 90,
end: 180
}, o[0]) : l(e, t, n++, {

x: "-ID_W/2",
y: "ID_D/2"
});
l(e, t, n++, {

    x: "-ID_W/2",
    y: "0"
}), e.parameters.ldradius ? n = r(e, t, n, {

start: 180,
end: 270
}, o[1]) : l(e, t, n++, {

x: "-ID_W/2",
y: "-ID_D/2"
});
l(e, t, n++, {

    x: "0",
    y: "-ID_D/2"
}), e.parameters.rdradius ? n = r(e, t, n, {

start: 270,
end: 360
}, o[2]) : l(e, t, n++, {

x: "ID_W/2",
y: "-ID_D/2"
});
l(e, t, n++, {

    x: "ID_W/2",
    y: "0"
}), e.parameters.ruradius ? n = r(e, t, n, {

start: 0,
end: 90
}, o[3]) : l(e, t, n++, {

x: "ID_W/2",
y: "ID_D/2"
});
return l(e, t, n++, {

    x: "0",
    y: "ID_D/2"
}), n
}(e, t, o))
}, c = 0; c < n; c++) s()
};
var n = 16,
a = n,
o = "id_circle_base_pt";

function i(e) {

    return e * Math.PI / 180
}

function r(e, t, n, r, l) {

    for (var s = r.end - r.start, c = e.localId, d = 0; d < a - 2; d++) {

        var u = "_".concat(c, "_").concat(n);
        t.states.push({

            _desc: "base circle point".concat(u),
            localId: "".concat(o).concat(u),
            type: "point",
            value: {

                x: "".concat(o).concat(u, "_x"),
                y: "".concat(o).concat(u, "_y"),
                z: "".concat(o).concat(u, "_z")
            }
    }),
t.states.push({

    _des: "base circle point".concat(o).concat(u, "_x"),
    localId: "".concat(o).concat(u, "_x"),
    isCtlParam: !1,
    value: 0
}),
t.states.push({

    _des: "base circle point".concat(o).concat(u, "_y"),
    localId: "".concat(o).concat(u, "_y"),
    isCtlParam: !1,
    value: 0
}),
t.states.push({

    _des: "base circle point".concat(o).concat(u, "_z"),
    localId: "".concat(o).concat(u, "_z"),
    isCtlParam: !1,
    value: 0
});
var p = r.start + d * s / (a - 3);
t.constraints.push({

    _des: "计算pt".concat(u, "_x"),
    localId: "".concat(o).concat(u, "_x_eq"),
    type: "position",
    equation: "".concat(o).concat(u, "_x = (").concat(l.x, " + ").concat(Math.cos(i(p)), " * ").concat(l.r, ")")
}),
t.constraints.push({

    _des: "计算pt".concat(u, "_y"),
    localId: "".concat(o).concat(u, "_y_eq"),
    type: "position",
    equation: "".concat(o).concat(u, "_y = (").concat(l.y, " + ").concat(Math.sin(i(p)), " * ").concat(l.r, ")")
}),
t.constraints.push({

    _des: "计算pt".concat(u, "_z"),
    localId: "".concat(o).concat(u, "_z_eq"),
    type: "position",
    equation: "".concat(o).concat(u, "_z = ").concat(e.parameters.pointz)
}),
e.parameters.paths[0].push("".concat(o).concat(u)),
n++
}
return n
}

function l(e, t, n, a) {

    var i = e.localId,
    r = "_".concat(i, "_").concat(n);
    t.states.push({

        _desc: "base circle point".concat(r),
        localId: "".concat(o).concat(r),
        type: "point",
        value: {

            x: "".concat(o).concat(r, "_x"),
            y: "".concat(o).concat(r, "_y"),
            z: "".concat(o).concat(r, "_z")
        }
}),
t.states.push({

    _des: "base circle point ".concat(o).concat(r, "_x"),
    localId: "".concat(o).concat(r, "_x"),
    isCtlParam: !1,
    value: 0
}),
t.states.push({

    _des: "base circle point ".concat(o).concat(r, "_y"),
    localId: "".concat(o).concat(r, "_y"),
    isCtlParam: !1,
    value: 0
}),
t.states.push({

    _des: "base circle point ".concat(o).concat(r, "_z"),
    localId: "".concat(o).concat(r, "_z"),
    isCtlParam: !1,
    value: 0
}),
t.constraints.push({

    _des: "计算pt".concat(r, "_x"),
    localId: "".concat(o).concat(r, "_x_eq"),
    type: "position",
    equation: "".concat(o).concat(r, "_x = (").concat(a.x, ")")
}),
t.constraints.push({

    _des: "计算pt".concat(r, "_y"),
    localId: "".concat(o).concat(r, "_y_eq"),
    type: "position",
    equation: "".concat(o).concat(r, "_y = (").concat(a.y, ")")
}),
t.constraints.push({

    _des: "计算pt".concat(r, "_z"),
    localId: "".concat(o).concat(r, "_z_eq"),
    type: "position",
    equation: "".concat(o).concat(r, "_z = ").concat(e.parameters.pointz)
}),
e.parameters.paths[0].push("".concat(o).concat(r))
}
}
