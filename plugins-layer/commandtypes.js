/**
 * Module: CommandTypes
 * Original ID: 579007
 * Exports: CommandTypes
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CommandTypes = void 0;
var a = i(n(797560));
t.CommandTypes = (0, a.default)((0, a.default)((0, a.default)((0, a.default)({
}, HSFPConstants.CommandType.MoveNGWall, !0), HSFPConstants.CommandType.MoveCamera3D, {

getParams: function(e, t) {

    var n, i = HSApp.View.ViewModeEnum.FirstPerson,
    a = HSApp.View.ViewModeEnum.OrbitView;
    if (![i, a].includes(e.primaryViewMode)) return {

        notUseful: !0
    };
var r = null  ==  t  ||  null   == =  (n = t.cmd)  ||  void 0   == =  n ? void 0 : n.args,
o = null  ==  r ? void 0 : r.find((function(e) {

    return e.event
}));
if (!o) return {

    notUseful: !0
};
if (e.primaryViewMode   == =  i) {

    if (o.event instanceof WheelEvent) return {

        actionType: "".concat(HSFPConstants.CommandType.MoveCamera3D, ".").concat(i, ".WheelEvent"),
        description: "3D漫游视图滚轮画布"
    };
if (o.event instanceof KeyboardEvent  ||  o.event instanceof MouseEvent) return {

    actionType: "".concat(HSFPConstants.CommandType.MoveCamera3D, ".").concat(i, ".ExplorerView"),
    description: "3D漫游视图浏览视图"
}
} else {

if (o.event instanceof WheelEvent) return {

    actionType: "".concat(HSFPConstants.CommandType.MoveCamera3D, ".").concat(a, ".WheelEvent"),
    description: "3D鸟瞰视图滚轮画布"
};
if (o.event instanceof KeyboardEvent  ||  o.event instanceof MouseEvent) return {

    actionType: "".concat(HSFPConstants.CommandType.MoveCamera3D, ".").concat(a, ".ExplorerView"),
    description: "3D鸟瞰视图浏览画布"
}
}
return {

    notUseful: !0
}
}
}), HSFPConstants.CommandType.MoveContent, {

getParams: function(e, t) {

    return e.is2DViewActive() ? {

        actionType: "".concat(HSFPConstants.CommandType.MoveContent, "2D"),
        description: "2D移动模型"
    } : {

    actionType: "".concat(HSFPConstants.CommandType.MoveContent, "3D"),
    description: "3D移动模型"
}
}
}), HSFPConstants.CommandType.RotateContent, {

getParams: function(e, t) {

    return e.is2DViewActive() ? {

        actionType: "".concat(HSFPConstants.CommandType.RotateContent, "2D"),
        description: "2D旋转模型"
    } : {

    actionType: "".concat(HSFPConstants.CommandType.RotateContent, "3D"),
    description: "3D旋转模型"
}
}
})
}
