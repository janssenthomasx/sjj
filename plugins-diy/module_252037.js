/**
 * Module: module_252037
 * Original ID: 252037
 */

(e, t) => {

    "use strict";

    function n(e, t) {

        var n = e.parameters.auxiliary,
        o = e.parameters.paths[0];
        e.parameters.auxreverse  &&  o.reverse();
        var i = o[0],
        r = "".concat(i, "_z"),
        l = t.states.find((function(e) {

            return e.localId   == =  r
        }));
    l  ||  (l = t.states.find((function(e) {

        return e.localId   == =  i
    })))  &&  l.value  &&  l.value.z  &&  (r = l.value.z),
n.forEach((function(e) {

    var n, i, l = e.id,
    s = e.tangent,
    c = e.segment,
    d = o.indexOf(l);
    n = 0  ! ==   d ? o[d - 1] : o[o.length - 1], i = d   == =  o.length - 1 ? o[0] : o[d + 1], t.states.push({

        _des: "".concat(l, "_angle helper"),
        localId: "".concat(l, "_angle_helper"),
        isCtlParam: !1,
        value: 0
    }), t.states.push({

    _des: "".concat(l, "_angle helper_abs"),
    localId: "".concat(l, "_angle_helper_abs"),
    isCtlParam: !1,
    value: 0
}), t.states.push({

_des: "".concat(l, "_angle"),
localId: "".concat(l, "_angle"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_vector_x"),
localId: "".concat(l, "_vector_x"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_vector_y"),
localId: "".concat(l, "_vector_y"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_vector_mod"),
localId: "".concat(l, "_vector_mod"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_circle_point_vector_x"),
localId: "".concat(l, "_circle_point_vector_x"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_circle_point_vector_y"),
localId: "".concat(l, "_circle_point_vector_y"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_circle_point_vector_mod"),
localId: "".concat(l, "_circle_point_vector_mod"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_circle_point_x"),
localId: "".concat(l, "_circle_point_x"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_circle_point_y"),
localId: "".concat(l, "_circle_point_y"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_circle_r"),
localId: "".concat(l, "_circle_r"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_circle_center_helper"),
localId: "".concat(l, "_circle_center_helper"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_prev_vector_mod"),
localId: "".concat(l, "_prev_vector_mod"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_next_vector_mod"),
localId: "".concat(l, "_next_vector_mod"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_interpolation_helper_point x"),
localId: "".concat(l, "_interpolation_helper_point_x"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_interpolation_helper_point y"),
localId: "".concat(l, "_interpolation_helper_point_y"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_tagent_flag"),
localId: "".concat(l, "_tagent_flag"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_tagent_flag_helper"),
localId: "".concat(l, "_tagent_flag_helper"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_angle_start"),
localId: "".concat(l, "_angle_start"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_angle_end"),
localId: "".concat(l, "_angle_end"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_angle_start_helper"),
localId: "".concat(l, "_angle_start_helper"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(l, "_angle_end_helper"),
localId: "".concat(l, "_angle_end_helper"),
isCtlParam: !1,
value: 0
}), t.constraints.push({

_des: "计算".concat(l, "_angle_start_helper"),
localId: "".concat(l, "_angle_start_helper_eq"),
type: "position",
equation: "".concat(l, "_angle_start_helper = Math.atan2(").concat(n, "_y - ").concat(l, "_y, ").concat(n, "_x - ").concat(l, "_x) * 180 / ").concat(Math.PI)
}), t.constraints.push({

_des: "计算".concat(l, "_angle_end_helper"),
localId: "".concat(l, "_angle_end_helper_eq"),
type: "position",
equation: "".concat(l, "_angle_end_helper = Math.atan2(").concat(i, "_y - ").concat(l, "_y, ").concat(i, "_x - ").concat(l, "_x) * 180 / ").concat(Math.PI)
}), t.constraints.push({

_des: "计算".concat(l, "_angle_start"),
localId: "".concat(l, "_angle_start_eq"),
type: "position",
equation: "".concat(l, "_angle_start = ").concat(l, "_angle_start_helper < 0 ? (").concat(l, "_angle_start_helper + 360) : ").concat(l, "_angle_start_helper")
}), t.constraints.push({

_des: "计算".concat(l, "_angle_end"),
localId: "".concat(l, "_angle_end_eq"),
type: "position",
equation: "".concat(l, "_angle_end = ").concat(l, "_angle_end_helper < 0 ? (").concat(l, "_angle_end_helper + 360) : ").concat(l, "_angle_end_helper")
}), t.constraints.push({

_des: "计算".concat(l, "_angle_helper"),
localId: "".concat(l, "_angle_helper_eq"),
type: "position",
equation: "".concat(l, "_angle_helper = ").concat(l, "_angle_start - ").concat(l, "_angle_end")
}), t.constraints.push({

_des: "计算".concat(l, "_angle_helper_abs"),
localId: "".concat(l, "_angle_helper_abs_eq"),
type: "position",
equation: "".concat(l, "_angle_helper_abs = Math.abs(").concat(l, "_angle_helper)")
}), t.constraints.push({

_des: "计算".concat(l, "_angle"),
localId: "".concat(l, "_angle_eq"),
type: "position",
equation: "".concat(l, "_angle = ").concat(l, "_angle_helper_abs > 180 ? (360 - ").concat(l, "_angle_helper_abs) : ").concat(l, "_angle_helper_abs")
}), t.constraints.push({

_des: "计算".concat(l, "_tagent_flag_helper"),
localId: "".concat(l, "_tagent_flag_helper_eq"),
type: "position",
equation: "".concat(l, "_tagent_flag_helper = ").concat(l, "_angle_helper > 0 ? 1 : -1")
}), t.constraints.push({

_des: "计算".concat(l, "_tagent_flag"),
localId: "".concat(l, "_tagent_flag_eq"),
type: "position",
equation: "".concat(l, "_tagent_flag = (").concat(l, "_angle_helper_abs > 180) ? -").concat(l, "_tagent_flag_helper : ").concat(l, "_tagent_flag_helper")
}), t.constraints.push({

_des: "计算".concat(l, "_vector_x"),
localId: "".concat(l, "_vector_x_eq"),
type: "position",
equation: "".concat(l, "_vector_x = ").concat(n, "_x - ").concat(l, "_x + ").concat(i, "_x - ").concat(l, "_x")
}), t.constraints.push({

_des: "计算".concat(l, "_vector_y"),
localId: "".concat(l, "_vector_y_eq"),
type: "position",
equation: "".concat(l, "_vector_y = ").concat(n, "_y - ").concat(l, "_y + ").concat(i, "_y - ").concat(l, "_y")
}), t.constraints.push({

_des: "计算".concat(l, "_vector_mod"),
localId: "".concat(l, "_vector_mod_eq"),
type: "position",
equation: "".concat(l, "_vector_mod = Math.sqrt(").concat(l, "_vector_x * ").concat(l, "_vector_x + ").concat(l, "_vector_y * ").concat(l, "_vector_y)")
}), t.constraints.push({

_des: "计算".concat(l, "_prev_vector_mod"),
localId: "".concat(l, "_prev_vector_mod_eq"),
type: "position",
equation: "".concat(l, "_prev_vector_mod = Math.sqrt((").concat(n, "_x - ").concat(l, "_x) * (").concat(n, "_x - ").concat(l, "_x) + (").concat(n, "_y - ").concat(l, "_y) * (").concat(n, "_y - ").concat(l, "_y))")
}), t.constraints.push({

_des: "计算".concat(l, "_next_vector_mod"),
localId: "".concat(l, "_next_vector_mod_eq"),
type: "position",
equation: "".concat(l, "_next_vector_mod = Math.sqrt((").concat(i, "_x - ").concat(l, "_x) * (").concat(i, "_x - ").concat(l, "_x) + (").concat(i, "_y - ").concat(l, "_y) * (").concat(i, "_y - ").concat(l, "_y))")
}), t.constraints.push({

_des: "计算".concat(l, "_circle_point_vector_x"),
localId: "".concat(l, "_circle_point_vector_x_eq"),
type: "position",
equation: "".concat(l, "_circle_point_vector_x = (").concat(n, "_x - ").concat(l, "_x) / ").concat(l, "_prev_vector_mod + (").concat(i, "_x - ").concat(l, "_x) / ").concat(l, "_next_vector_mod")
}), t.constraints.push({

_des: "计算".concat(l, "_circle_point_vector_y"),
localId: "".concat(l, "_circle_point_vector_y_eq"),
type: "position",
equation: "".concat(l, "_circle_point_vector_y = (").concat(n, "_y - ").concat(l, "_y) / ").concat(l, "_prev_vector_mod + (").concat(i, "_y - ").concat(l, "_y) / ").concat(l, "_next_vector_mod")
}), t.constraints.push({

_des: "计算".concat(l, "_circle_point_vector_mod"),
localId: "".concat(l, "_circle_point_vector_mod_eq"),
type: "position",
equation: "".concat(l, "_circle_point_vector_mod = Math.sqrt(").concat(l, "_circle_point_vector_x * ").concat(l, "_circle_point_vector_x + ").concat(l, "_circle_point_vector_y * ").concat(l, "_circle_point_vector_y)")
}), t.constraints.push({

_des: "计算".concat(l, "_circle_point_x"),
localId: "".concat(l, "_circle_point_x_eq"),
type: "position",
equation: "".concat(l, "_circle_point_x = ").concat(l, "_x + ").concat(l, "_circle_center_helper * ").concat(l, "_circle_point_vector_x / ").concat(l, "_circle_point_vector_mod")
}), t.constraints.push({

_des: "计算".concat(l, "_circle_point_y"),
localId: "".concat(l, "_circle_point_y_eq"),
type: "position",
equation: "".concat(l, "_circle_point_y = ").concat(l, "_y + ").concat(l, "_circle_center_helper * ").concat(l, "_circle_point_vector_y / ").concat(l, "_circle_point_vector_mod")
}), t.constraints.push({

_des: "计算".concat(l, "_circle_center_helper"),
localId: "".concat(l, "_circle_center_helper_eq"),
type: "position",
equation: "".concat(l, "_circle_center_helper = ").concat(s, " / Math.cos(").concat(l, "_angle * ").concat(Math.PI, " / 180 / 2)")
});
var u = [];
u.push("".concat(l, "_1")), a("".concat(l, "_1"), t), t.constraints.push({

    _des: "计算".concat(l, "_1_x"),
    localId: "".concat(l, "_1_x_eq"),
    type: "position",
    equation: "".concat(l, "_1_x = ").concat(l, "_x + ").concat(s, " * (").concat(n, "_x - ").concat(l, "_x) / ").concat(l, "_prev_vector_mod")
}), t.constraints.push({

_des: "计算".concat(l, "_1_y"),
localId: "".concat(l, "_1_y_eq"),
type: "position",
equation: "".concat(l, "_1_y = ").concat(l, "_y + ").concat(s, " * (").concat(n, "_y - ").concat(l, "_y) / ").concat(l, "_prev_vector_mod")
}), t.constraints.push({

_des: "计算".concat(l, "_1_z"),
localId: "".concat(l, "_1_z_eq"),
type: "position",
equation: "".concat(l, "_1_z = ").concat(r)
}), t.constraints.push({

_des: "计算".concat(l, "_interpolation_helper_point_x"),
localId: "".concat(l, "_interpolation_helper_point_x_eq"),
type: "position",
equation: "".concat(l, "_interpolation_helper_point_x = ").concat(l, "_1_x - ").concat(l, "_circle_point_x")
}), t.constraints.push({

_des: "计算".concat(l, "_interpolation_helper_point_y"),
localId: "".concat(l, "_interpolation_helper_point_y_eq"),
type: "position",
equation: "".concat(l, "_interpolation_helper_point_y = ").concat(l, "_1_y - ").concat(l, "_circle_point_y")
});
for (var p = 2; p  <=  c; p++) u.push("".concat(l, "_").concat(p));
u.push("".concat(l, "_").concat(c + 1)), a("".concat(l, "_").concat(c + 1), t), t.constraints.push({

    _des: "计算".concat(l, "_").concat(c + 1, "_x"),
    localId: "".concat(l, "_").concat(c + 1, "_x_eq"),
    type: "position",
    equation: "".concat(l, "_").concat(c + 1, "_x = ").concat(l, "_x + ").concat(s, " * (").concat(i, "_x - ").concat(l, "_x) / ").concat(l, "_next_vector_mod")
}), t.constraints.push({

_des: "计算".concat(l, "_").concat(c + 1, "_y"),
localId: "".concat(l, "_").concat(c + 1, "_y_eq"),
type: "position",
equation: "".concat(l, "_").concat(c + 1, "_y = ").concat(l, "_y + ").concat(s, " * (").concat(i, "_y - ").concat(l, "_y) / ").concat(l, "_next_vector_mod")
}), t.constraints.push({

_des: "计算".concat(l, "_").concat(c + 1, "_z"),
localId: "".concat(l, "_").concat(c + 1, "_z_eq"),
type: "position",
equation: "".concat(l, "_").concat(c + 1, "_z = ").concat(r)
}), o.splice.apply(o, [d, 1].concat(u)), u.pop(), u.shift();
var g = 1;
u.forEach((function(e) {

    a(e, t), t.constraints.push({

        _des: "计算".concat(e, "_x"),
        localId: "".concat(e, "_x_eq"),
        type: "position",
        equation: "".concat(e, "_x = (").concat(l, "_tagent_flag > 0) ? (").concat(l, "_interpolation_helper_point_x * Math.cos((180 - ").concat(l, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(c, ") - ").concat(l, "_interpolation_helper_point_y * Math.sin((180 - ").concat(l, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(c, ") + ").concat(l, "_circle_point_x) : (").concat(l, "_interpolation_helper_point_x * Math.cos((180 - ").concat(l, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(c, ") + ").concat(l, "_interpolation_helper_point_y * Math.sin((180 - ").concat(l, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(c, ") + ").concat(l, "_circle_point_x)")
    }), t.constraints.push({

    _des: "计算".concat(e, "_y"),
    localId: "".concat(e, "_y_eq"),
    type: "position",
    equation: "".concat(e, "_y = (").concat(l, "_tagent_flag > 0) ? (").concat(l, "_interpolation_helper_point_x * Math.sin((180 - ").concat(l, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(c, ") + ").concat(l, "_interpolation_helper_point_y * Math.cos((180 - ").concat(l, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(c, ") + ").concat(l, "_circle_point_y) : (-1 * ").concat(l, "_interpolation_helper_point_x * Math.sin((180 - ").concat(l, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(c, ") + ").concat(l, "_interpolation_helper_point_y * Math.cos((180 - ").concat(l, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(c, ") + ").concat(l, "_circle_point_y)")
}), t.constraints.push({

_des: "计算".concat(e, "_z"),
localId: "".concat(e, "_z_eq"),
type: "position",
equation: "".concat(e, "_z = ").concat(r)
}), g++
}))
})),
e.parameters.auxreverse  &&  o.reverse()
}

function a(e, t) {

    t.states.push({

        _desc: "interpolation circle point ".concat(e),
        localId: "".concat(e),
        type: "point",
        value: {

            x: "".concat(e, "_x"),
            y: "".concat(e, "_y"),
            z: "".concat(e, "_z")
        }
}),
t.states.push({

    _des: "interpolation ".concat(e, "_x"),
    localId: "".concat(e, "_x"),
    isCtlParam: !1,
    value: 0
}),
t.states.push({

    _des: "interpolation ".concat(e, "_y"),
    localId: "".concat(e, "_y"),
    isCtlParam: !1,
    value: 0
}),
t.states.push({

    _des: "interpolation ".concat(e, "_z"),
    localId: "".concat(e, "_z"),
    isCtlParam: !1,
    value: 0
})
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.default = function(e, t) {

    if (!t) return;
    var o = t.json ? t.json : t;
    if (!o) return;
    o.children.forEach((function(e) {

        !e.processed  &&  e.parameters  &&  e.parameters.auxiliary  &&  (e.parameters.auxoffset ? n(e, o) : function(e, t) {

            var n = e.parameters.auxiliary,
            o = e.parameters.paths[0];
            e.parameters.auxreverse  &&  o.reverse();
            var i = o[0];
            n.forEach((function(e) {

                var n = e.id,
                r = e.tangent,
                l = e.segment,
                s = o.indexOf(n),
                c = o[s - 1],
                d = o[s + 1];
                t.states.push({

                    _des: "".concat(n, "_angle helper"),
                    localId: "".concat(n, "_angle_helper"),
                    isCtlParam: !1,
                    value: 0
                }), t.states.push({

                _des: "".concat(n, "_angle helper_abs"),
                localId: "".concat(n, "_angle_helper_abs"),
                isCtlParam: !1,
                value: 0
            }), t.states.push({

            _des: "".concat(n, "_tagent_flag"),
            localId: "".concat(n, "_tagent_flag"),
            isCtlParam: !1,
            value: 0
        }), t.states.push({

        _des: "".concat(n, "_angle"),
        localId: "".concat(n, "_angle"),
        isCtlParam: !1,
        value: 0
    }), t.states.push({

    _des: "".concat(n, "_vector_x"),
    localId: "".concat(n, "_vector_y"),
    isCtlParam: !1,
    value: 0
}), t.states.push({

_des: "".concat(n, "_vector_y"),
localId: "".concat(n, "_vector_z"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_vector_mod"),
localId: "".concat(n, "_vector_mod"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_circle_point_vector_y"),
localId: "".concat(n, "_circle_point_vector_y"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_circle_point_vector_z"),
localId: "".concat(n, "_circle_point_vector_z"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_circle_point_vector_mod"),
localId: "".concat(n, "_circle_point_vector_mod"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_circle_point_y"),
localId: "".concat(n, "_circle_point_y"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_circle_point_z"),
localId: "".concat(n, "_circle_point_z"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_circle_r"),
localId: "".concat(n, "_circle_r"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_circle_center_helper"),
localId: "".concat(n, "_circle_center_helper"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_prev_vector_mod"),
localId: "".concat(n, "_prev_vector_mod"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_next_vector_mod"),
localId: "".concat(n, "_next_vector_mod"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_interpolation_helper_point y"),
localId: "".concat(n, "_interpolation_helper_point_y"),
isCtlParam: !1,
value: 0
}), t.states.push({

_des: "".concat(n, "_interpolation_helper_point z"),
localId: "".concat(n, "_interpolation_helper_point_z"),
isCtlParam: !1,
value: 0
}), t.constraints.push({

_des: "计算".concat(n, "_angle_helper"),
localId: "".concat(n, "_angle_helper_eq"),
type: "position",
equation: "".concat(n, "_angle_helper = Math.atan2(").concat(c, "_z - ").concat(n, "_z, ").concat(c, "_y - ").concat(n, "_y) * 180 / ").concat(Math.PI, " - Math.atan2(").concat(d, "_z - ").concat(n, "_z, ").concat(d, "_y - ").concat(n, "_y) * 180 / ").concat(Math.PI)
}), t.constraints.push({

_des: "计算".concat(n, "_angle_helper_abs"),
localId: "".concat(n, "_angle_helper_abs_eq"),
type: "position",
equation: "".concat(n, "_angle_helper_abs = Math.abs(").concat(n, "_angle_helper)")
}), t.constraints.push({

_des: "计算".concat(n, "_angle"),
localId: "".concat(n, "_angle_eq"),
type: "position",
equation: "".concat(n, "_angle = ").concat(n, "_angle_helper_abs > 180 ? (360 - ").concat(n, "_angle_helper_abs) : ").concat(n, "_angle_helper_abs")
}), t.constraints.push({

_des: "计算".concat(n, "_tagent_flag"),
localId: "".concat(n, "_tagent_flag_eq"),
type: "position",
equation: "".concat(n, "_tagent_flag = (").concat(n, "_angle_helper_abs > 180  ||  ").concat(n, "_angle_helper > 0) ? 1 : -1")
}), t.constraints.push({

_des: "计算".concat(n, "_vector_y"),
localId: "".concat(n, "_vector_y_eq"),
type: "position",
equation: "".concat(n, "_vector_y = ").concat(c, "_y - ").concat(n, "_y + ").concat(d, "_y - ").concat(n, "_y")
}), t.constraints.push({

_des: "计算".concat(n, "_vector_z"),
localId: "".concat(n, "_vector_z_eq"),
type: "position",
equation: "".concat(n, "_vector_z = ").concat(c, "_z - ").concat(n, "_z + ").concat(d, "_z - ").concat(n, "_z")
}), t.constraints.push({

_des: "计算".concat(n, "_vector_mod"),
localId: "".concat(n, "_vector_mod_eq"),
type: "position",
equation: "".concat(n, "_vector_mod = Math.sqrt(").concat(n, "_vector_y * ").concat(n, "_vector_y + ").concat(n, "_vector_z * ").concat(n, "_vector_z)")
}), t.constraints.push({

_des: "计算".concat(n, "_prev_vector_mod"),
localId: "".concat(n, "_prev_vector_mod_eq"),
type: "position",
equation: "".concat(n, "_prev_vector_mod = Math.sqrt((").concat(c, "_y - ").concat(n, "_y) * (").concat(c, "_y - ").concat(n, "_y) + (").concat(c, "_z - ").concat(n, "_z) * (").concat(c, "_z - ").concat(n, "_z))")
}), t.constraints.push({

_des: "计算".concat(n, "_next_vector_mod"),
localId: "".concat(n, "_next_vector_mod_eq"),
type: "position",
equation: "".concat(n, "_next_vector_mod = Math.sqrt((").concat(d, "_y - ").concat(n, "_y) * (").concat(d, "_y - ").concat(n, "_y) + (").concat(d, "_z - ").concat(n, "_z) * (").concat(d, "_z - ").concat(n, "_z))")
}), t.constraints.push({

_des: "计算".concat(n, "_circle_point_vector_y"),
localId: "".concat(n, "_circle_point_vector_y_eq"),
type: "position",
equation: "".concat(n, "_circle_point_vector_y = (").concat(c, "_y - ").concat(n, "_y) / ").concat(n, "_prev_vector_mod + (").concat(d, "_y - ").concat(n, "_y) / ").concat(n, "_next_vector_mod")
}), t.constraints.push({

_des: "计算".concat(n, "_circle_point_vector_z"),
localId: "".concat(n, "_circle_point_vector_z_eq"),
type: "position",
equation: "".concat(n, "_circle_point_vector_z = (").concat(c, "_z - ").concat(n, "_z) / ").concat(n, "_prev_vector_mod + (").concat(d, "_z - ").concat(n, "_z) / ").concat(n, "_next_vector_mod")
}), t.constraints.push({

_des: "计算".concat(n, "_circle_point_vector_mod"),
localId: "".concat(n, "_circle_point_vector_mod_eq"),
type: "position",
equation: "".concat(n, "_circle_point_vector_mod = Math.sqrt(").concat(n, "_circle_point_vector_y * ").concat(n, "_circle_point_vector_y + ").concat(n, "_circle_point_vector_z * ").concat(n, "_circle_point_vector_z)")
}), t.constraints.push({

_des: "计算".concat(n, "_circle_point_y"),
localId: "".concat(n, "_circle_point_y_eq"),
type: "position",
equation: "".concat(n, "_circle_point_y = ").concat(n, "_y + ").concat(n, "_circle_center_helper * ").concat(n, "_circle_point_vector_y / ").concat(n, "_circle_point_vector_mod")
}), t.constraints.push({

_des: "计算".concat(n, "_circle_point_z"),
localId: "".concat(n, "_circle_point_z_eq"),
type: "position",
equation: "".concat(n, "_circle_point_z = ").concat(n, "_z + ").concat(n, "_circle_center_helper * ").concat(n, "_circle_point_vector_z / ").concat(n, "_circle_point_vector_mod")
}), t.constraints.push({

_des: "计算".concat(n, "_circle_center_helper"),
localId: "".concat(n, "_circle_center_helper_eq"),
type: "position",
equation: "".concat(n, "_circle_center_helper = ").concat(r, " / Math.cos(").concat(n, "_angle * ").concat(Math.PI, " / 180 / 2)")
});
var u = [];
u.push("".concat(n, "_1")), a("".concat(n, "_1"), t), t.constraints.push({

    _des: "计算".concat(n, "_1_x"),
    localId: "".concat(n, "_1_x_eq"),
    type: "position",
    equation: "".concat(n, "_1_x = ").concat(i, "_x")
}), t.constraints.push({

_des: "计算".concat(n, "_1_y"),
localId: "".concat(n, "_1_y_eq"),
type: "position",
equation: "".concat(n, "_1_y = ").concat(n, "_y + ").concat(r, " * (").concat(c, "_y - ").concat(n, "_y) / ").concat(n, "_prev_vector_mod")
}), t.constraints.push({

_des: "计算".concat(n, "_1_z"),
localId: "".concat(n, "_1_z_eq"),
type: "position",
equation: "".concat(n, "_1_z = ").concat(n, "_z + ").concat(r, " * (").concat(c, "_z - ").concat(n, "_z) / ").concat(n, "_prev_vector_mod")
}), t.constraints.push({

_des: "计算".concat(n, "_interpolation_helper_point_y"),
localId: "".concat(n, "_interpolation_helper_point_y_eq"),
type: "position",
equation: "".concat(n, "_interpolation_helper_point_y = ").concat(n, "_1_y - ").concat(n, "_circle_point_y")
}), t.constraints.push({

_des: "计算".concat(n, "_interpolation_helper_point_z"),
localId: "".concat(n, "_interpolation_helper_point_z_eq"),
type: "position",
equation: "".concat(n, "_interpolation_helper_point_z = ").concat(n, "_1_z - ").concat(n, "_circle_point_z")
});
for (var p = 2; p  <=  l; p++) u.push("".concat(n, "_").concat(p));
u.push("".concat(n, "_").concat(l + 1)), a("".concat(n, "_").concat(l + 1), t), t.constraints.push({

    _des: "计算".concat(n, "_").concat(l + 1, "_x"),
    localId: "".concat(n, "_").concat(l + 1, "_x_eq"),
    type: "position",
    equation: "".concat(n, "_").concat(l + 1, "_x = ").concat(i, "_x")
}), t.constraints.push({

_des: "计算".concat(n, "_").concat(l + 1, "_y"),
localId: "".concat(n, "_").concat(l + 1, "_y_eq"),
type: "position",
equation: "".concat(n, "_").concat(l + 1, "_y = ").concat(n, "_y + ").concat(r, " * (").concat(d, "_y - ").concat(n, "_y) / ").concat(n, "_next_vector_mod")
}), t.constraints.push({

_des: "计算".concat(n, "_").concat(l + 1, "_z"),
localId: "".concat(n, "_").concat(l + 1, "_z_eq"),
type: "position",
equation: "".concat(n, "_").concat(l + 1, "_z = ").concat(n, "_z + ").concat(r, " * (").concat(d, "_z - ").concat(n, "_z) / ").concat(n, "_next_vector_mod")
}), o.splice.apply(o, [s, 1].concat(u)), u.pop(), u.shift();
var g = 1;
u.forEach((function(e) {

    a(e, t), t.constraints.push({

        _des: "计算".concat(e, "_x"),
        localId: "".concat(e, "_x_eq"),
        type: "position",
        equation: "".concat(e, "_x = ").concat(i, "_x")
    }), t.constraints.push({

    _des: "计算".concat(e, "_y"),
    localId: "".concat(e, "_y_eq"),
    type: "position",
    equation: "".concat(e, "_y = (").concat(n, "_tagent_flag > 0) ? (").concat(n, "_interpolation_helper_point_y * Math.cos((180 - ").concat(n, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(l, ") - ").concat(n, "_interpolation_helper_point_z * Math.sin((180 - ").concat(n, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(l, ") + ").concat(n, "_circle_point_y) : (").concat(n, "_interpolation_helper_point_y * Math.cos((180 - ").concat(n, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(l, ") + ").concat(n, "_interpolation_helper_point_z * Math.sin((180 - ").concat(n, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(l, ") + ").concat(n, "_circle_point_y)")
}), t.constraints.push({

_des: "计算".concat(e, "_z"),
localId: "".concat(e, "_z_eq"),
type: "position",
equation: "".concat(e, "_z = (").concat(n, "_tagent_flag > 0) ? (").concat(n, "_interpolation_helper_point_y * Math.sin((180 - ").concat(n, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(l, ") + ").concat(n, "_interpolation_helper_point_z * Math.cos((180 - ").concat(n, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(l, ") + ").concat(n, "_circle_point_z) : (-1 * ").concat(n, "_interpolation_helper_point_y * Math.sin((180 - ").concat(n, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(l, ") + ").concat(n, "_interpolation_helper_point_z * Math.cos((180 - ").concat(n, "_angle) * (").concat(Math.PI, " / 180) * ").concat(g, " / ").concat(l, ") + ").concat(n, "_circle_point_z)")
}), g++
}))
})), e.parameters.auxreverse  &&  o.reverse()
}(e, o), e.processed = !0)
})),
o.shelfBoards  &&  o.shelfBoards.auxoffset  &&  n({

    parameters: o.shelfBoards
}, o.shelfBoards)
}
}
