/**
 * Module: module_951379
 * Original ID: 951379
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(496933);

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, i) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t))._component = e,
        a._position = n,
        a._parentPassembly = Object.values(a._component.parents)[0],
        a._app = HSApp.App.getApp(),
        a.dim = i,
        a.gizmoManager = HSApp.App.getApp().activeView.gizmoManager,
        a.isAddedComponent = a._component.localId.indexOf("id_vertical") > -1  ||  a._component.localId.indexOf("id_horizontal") > -1  ||  a._component.localId.indexOf("id_passembly_lightstrip_board") > -1,
        a
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = "",
            t = "";
            this._component.localId.split("").forEach((function(t) {

                Number.isInteger(parseInt(t))  &&  (e  +=  t)
            }));
        var n = Number.isInteger(parseInt(e)) ? e : "";
        if (t = ""   == =  n ? this._component.localId : this._component.localId.split("" + n)[0], this.componentIndex = n, this.componentNameStr = t, this._component instanceof HSCore.Model.PExtruding) {

            var i = this._getZState();
            if (i  &&  (this._parentPassembly.removeConstraintsByStateId(i.localId, !0), this._parentPassembly.removeConstraintsByStateId("".concat(i.localId, "_eq"), !0)), i) this._prePosition = {

                x: this._component.x,
                y: this._component.y,
                z: this._component.z
            }, i.value = this._position.z;
        else {

            this.isBackBoardUp = !(-1   == =  this._parentPassembly.constraints[t + n + "_pt1_z_eq"].equation.indexOf("ID_backboard_up_stdh_input")), this.isBackBoardBottom = !(-1   == =  this._parentPassembly.constraints[t + n + "_pt1_z_eq"].equation.indexOf("ID_backboard_bottom_stdh_input"));
            var o = this._position.z - this._component.paths[0].children[0].z;
            if (this.isBackBoardUp) {

                this._parentPassembly.constraints.ID_backboard_up_stdh_input_eq  &&  this._parentPassembly.removeConstraintsByStateId("ID_backboard_up_stdh_input_eq", !0);
                var a = new HSCore.Constraint.EquationConstraint;
                a.init({

                    equation: "",
                    localId: "ID_backboard_up_stdh_input_eq",
                    type: "position",
                    _des: "覆盖ID_backboard_up_stdh_input_eq"
                }, this._parentPassembly.states), this._parentPassembly.addConstraint(a), this._prePosition = {

                x: this._component.x,
                y: this._component.y,
                z: this._parentPassembly.getStateById("ID_backboard_up_stdh_input").value
            }, this._parentPassembly.getStateById("ID_backboard_up_stdh_input").value  -=  o
    } else if (this.isBackBoardBottom) {

    this._parentPassembly.constraints.ID_backboard_bottom_stdh_input_eq  &&  this._parentPassembly.removeConstraintsByStateId("ID_backboard_up_stdh_input_eq", !0);
    (new HSCore.Constraint.EquationConstraint).init({

        equation: "",
        localId: "ID_backboard_bottom_stdh_input_eq",
        type: "position",
        _des: "覆盖ID_backboard_bottom_stdh_input_eq"
    }, this._parentPassembly.states), this._prePosition = {

    x: this._component.x,
    y: this._component.y,
    z: this._parentPassembly.getStateById("ID_backboard_bottom_stdh_input").value
}, this._parentPassembly.getStateById("ID_backboard_bottom_stdh_input").value  +=  o
}
}
} else if (this._component instanceof HSCore.Model.PBox) {

if ("top"   == =  this.dim.type  ||  "bottom"   == =  this.dim.type  ||  "toFloor"   == =  this.dim.type)
if (this._prePosition = {

    x: this._component.x,
    y: this._component.y,
    z: this._component.z
}, this.isAddedComponent) {

this._parentPassembly.constraints["id_horizontal" + n + "_z_eq"]  &&  this._parentPassembly.removeConstraintsByStateId("id_horizontal" + n + "_z", !0);
var r = "id_horizontal" + n + "_distance_z",
s = this._position.z;
this.addState(r, s, "修改层板距离后新建的state, 该state为距离边框的距离，和其他层板无约束关系", this._parentPassembly);
var l = new HSCore.Constraint.EquationConstraint,
c = {

    equation: "id_horizontal" + n + "_z=id_horizontal" + n + "_distance_z",
    localId: "id_horizontal" + n + "_z_eq",
    type: "position",
    _des: "层板高度定义"
};
l.init(c, this._parentPassembly.states), this._parentPassembly.addConstraint(l)
} else {

this._parentPassembly.constraints[t + n + "_z_eq"]  &&  this._parentPassembly.removeConstraintsByStateId(t + n + "_z", !0);
var u = t + n + "_distance_z",
d = this._position.z;
this.addState(u, d, "修改层板距离后新建的state, 该state为距离边框的距离，和其他层板无约束关系", this._parentPassembly);
var p = new HSCore.Constraint.EquationConstraint,
h = {

    equation: t + n + "_z=" + t + n + "_distance_z",
    localId: t + n + "_z_eq",
    type: "position",
    _des: "层板高度定义"
};
p.init(h, this._parentPassembly.states), this._parentPassembly.addConstraint(p)
}
else if ("left"   == =  this.dim.type  ||  "right"   == =  this.dim.type)
if (this._prePosition = {

    x: this._component.x,
    y: this._component.y,
    z: this._component.z
}, this.isAddedComponent) {

this._parentPassembly.constraints["id_vertical" + n + "_x_eq"]  &&  this._parentPassembly.removeConstraintsByStateId("id_vertical" + n + "_x", !0);
var f = "id_vertical" + n + "_distance_x",
g = this._position.x;
this.addState(f, g, "修改层板距离后新建的state, 该state为距离边框的距离，和其他层板无约束关系", this._parentPassembly);
var m = new HSCore.Constraint.EquationConstraint,
v = {

    equation: "id_vertical" + n + "_x=id_vertical" + n + "_distance_x",
    localId: "id_vertical" + n + "_x_eq",
    type: "position",
    _des: "层板高度定义"
};
m.init(v, this._parentPassembly.states), this._parentPassembly.addConstraint(m)
} else {

this._parentPassembly.constraints[t + n + "_x_eq"]  &&  this._parentPassembly.removeConstraintsByStateId(t + n + "_x", !0);
var y = t + n + "_distance_x",
b = this._position.x;
this.addState(y, b, "修改层板距离后新建的state, 该state为距离边框的距离，和其他层板无约束关系", this._parentPassembly);
var _ = new HSCore.Constraint.EquationConstraint,
C = {

    equation: t + n + "_x=" + t + n + "_distance_x",
    localId: t + n + "_x_eq",
    type: "position",
    _des: "层板高度定义"
};
_.init(C, this._parentPassembly.states), this._parentPassembly.addConstraint(_)
}
} else if (this._component instanceof HSCore.Model.PAssembly  &&  ("top"   == =  this.dim.type  ||  "bottom"   == =  this.dim.type  ||  "toFloor"   == =  this.dim.type))
if (this._prePosition = {

    x: this._component.x,
    y: this._component.y,
    z: this._component.z
}, this.isAddedComponent) {

this._parentPassembly.constraints["id_passembly_lightstrip_board" + n + "_z_eq"]  &&  this._parentPassembly.removeConstraintsByStateId("id_passembly_lightstrip_board" + n + "_z", !0);
var k = "id_passembly_lightstrip_board" + n + "_distance_z",
x = this._position.z;
this.addState(k, x, "修改层板距离后新建的state, 该state为距离边框的距离，和其他层板无约束关系", this._parentPassembly);
var S = new HSCore.Constraint.EquationConstraint,
w = {

    equation: "id_passembly_lightstrip_board" + n + "_z=id_passembly_lightstrip_board" + n + "_distance_z",
    localId: "id_passembly_lightstrip_board" + n + "_z_eq",
    type: "position",
    _des: "层板高度定义"
};
S.init(w, this._parentPassembly.states), this._parentPassembly.addConstraint(S)
} else {

this._parentPassembly.constraints[t + n + "_z_eq"]  &&  this._parentPassembly.removeConstraintsByStateId(t + n + "_z", !0);
var T = t + n + "_distance_z",
M = this._position.z;
this.addState(T, M, "修改层板距离后新建的state, 该state为距离边框的距离，和其他层板无约束关系", this._parentPassembly);
var P = new HSCore.Constraint.EquationConstraint,
E = {

    equation: t + n + "_z=" + t + n + "_distance_z",
    localId: t + n + "_z_eq",
    type: "position",
    _des: "层板高度定义"
};
P.init(E, this._parentPassembly.states), this._parentPassembly.addConstraint(P)
}
this._parentPassembly.compute(), this.gizmoManager._onSelectionChanged()
}
}, {

key: "onUndo",
value: function() {

    if (this._component instanceof HSCore.Model.PExtruding) {

        var e = this._getZState();
        e ? e.value = this._prePosition.z : this.isBackBoardUp ? this._parentPassembly.getStateById("ID_backboard_up_stdh_input").value = this._prePosition.z : this.isBackBoardBottom  &&  (this._parentPassembly.getStateById("ID_backboard_bottom_stdh_input").value = this._prePosition.z)
    } else this._component instanceof HSCore.Model.PBox ? "top"   == =  this.dim.type  ||  "bottom"   == =  this.dim.type  ||  "toFloor"   == =  this.dim.type ? this.isAddedComponent ? this._parentPassembly.getStateById("id_horizontal" + this.componentIndex + "_distance_z").value = this._prePosition.z : this._parentPassembly.getStateById(this.componentNameStr + this.componentIndex + "_distance_z").value = this._prePosition.z : "left"  ! ==   this.dim.type  &&  "right"  ! ==   this.dim.type  ||  (this.isAddedComponent ? this._parentPassembly.getStateById("id_vertical" + this.componentIndex + "_distance_x").value = this._prePosition.x : this._parentPassembly.getStateById(this.componentNameStr + this.componentIndex + "_distance_x").value = this._prePosition.x) : this._component instanceof HSCore.Model.PAssembly  &&  this._changePAssemblyState(this._prePosition.z);
this._parentPassembly.compute(), this.dim.parent ? this.dim.parent.draw() : this.dim.draw(), this.gizmoManager._onSelectionChanged()
}
}, {

key: "onRedo",
value: function() {

    if (this._component instanceof HSCore.Model.PExtruding) {

        var e = this._position.z - this._component.paths[0].children[0].z,
        t = this._getZState();
        t ? t.value = this._position.z : this.isBackBoardUp ? this._parentPassembly.getStateById("ID_backboard_up_stdh_input").value  -=  e : this.isBackBoardBottom  &&  (this._parentPassembly.getStateById("ID_backboard_bottom_stdh_input").value  +=  e)
    } else this._component instanceof HSCore.Model.PBox ? "top"   == =  this.dim.type  ||  "bottom"   == =  this.dim.type  ||  "toFloor"   == =  this.dim.type ? this.isAddedComponent ? this._parentPassembly.getStateById("id_horizontal" + this.componentIndex + "_distance_z").value = this._position.z : this._parentPassembly.getStateById(this.componentNameStr + this.componentIndex + "_distance_z").value = this._position.z : "left"  ! ==   this.dim.type  &&  "right"  ! ==   this.dim.type  ||  (this.isAddedComponent ? this._parentPassembly.getStateById("id_vertical" + this.componentIndex + "_distance_x").value = this._position.x : this._parentPassembly.getStateById(this.componentNameStr + this.componentIndex + "_distance_x").value = this._position.x) : this._component instanceof HSCore.Model.PAssembly  &&  this._changePAssemblyState(this._position.z);
this._parentPassembly.compute(), this.dim.parent ? this.dim.parent.draw() : this.dim.draw(), this.gizmoManager._onSelectionChanged()
}
}, {

key: "_getZState",
value: function() {

    return this._parentPassembly.getStateById("id_shelfBoard" + this.componentIndex + "_z")  ||  this.isAddedComponent  &&  this._parentPassembly.getStateById("".concat(this._component.localId, "_z"))
}
}, {

key: "_changePAssemblyState",
value: function(e) {

    if ("top"   == =  this.dim.type  ||  "bottom"   == =  this.dim.type  ||  "toFloor"   == =  this.dim.type) {

        var t = "".concat(this.componentNameStr).concat(this.componentIndex, "_distance_z");
        this.isAddedComponent  &&  (t = "id_passembly_lightstrip_board".concat(this.componentIndex, "_distance_z"));
        var n = this._parentPassembly.getStateById(t);
        n  &&  (n.value = e)
    }
}
}, {

key: "addState",
value: function(e, t, n, i) {

    (0, c.getState)(e, t, n, i).__value = t
}
}])
}(HSCore.Transaction.Request)
}
