/**
 * Module: AxisColorEnum
 * Original ID: 44182
 * Exports: RotationScaleFactor, RotationColor, ResizeBoxColor, MoveArrowScaleFactor, MoveArrowColor, ConstantVector, AxisScaleFactor, AxisColorEnum
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RotationScaleFactor = t.RotationColor = t.ResizeBoxColor = t.MoveArrowScaleFactor = t.MoveArrowColor = t.ConstantVector = t.AxisScaleFactor = t.AxisColorEnum = void 0;
var i = n(815362);
t.RotationScaleFactor = {

    FPScale: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 5,
    OrbitScale: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10,
    OrthScale: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10
},
t.RotationColor = {

    normalArcColor_xy: 3309055,
    normalArcColor: 3309055,
    hoverArcColor: 24063,
    normalOpacity_xy: .75,
    normalOpacity: .5,
    hoverOpacity: 1
},
t.ConstantVector = {

    xyAngleZeroDir: i.Vector3.readonlyY(),
    yzAngleZeroDir: i.Vector3.readonlyZ(),
    xzAngleZeroDir: i.Vector3.readonlyX(),
    xyNormal: i.Vector3.readonlyZ(),
    yzNormal: i.Vector3.readonlyX(),
    xzNormal: i.Vector3.readonlyY()
},
t.AxisScaleFactor = {

    FPScale: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 5,
    OrbitScale: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10,
    OrthScale: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE
},
t.AxisColorEnum = function(e) {

    return e[e.AxisXColor = 16206924] = "AxisXColor",
    e[e.AxisYColor = 3309055] = "AxisYColor",
    e[e.AxisZColor = 5293848] = "AxisZColor",
    e
}({
}),
t.MoveArrowColor = {

    normalRed: 16206924,
    hoverRed: 15999008,
    normalBlue: 3309055,
    hoverBlue: 24063,
    normalGreen: 5293848,
    hoverGreen: 4445184,
    normalOpacity: .75,
    hoverOpacity: 1
},
t.MoveArrowScaleFactor = {

    FPScaleX: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10,
    FPScaleY: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 6,
    FPScaleRadius: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 4,
    OrbitScaleX: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 20,
    OrbitScaleY: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 12,
    OrbitScaleRadius: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 8,
    OrthScaleX: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 10,
    OrthScaleY: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 6,
    OrthScaleRadius: HSApp.View.T3d.Constants.CONTENT_ROTATION_INDICATOR_SIZE / 4
},
t.ResizeBoxColor = {

    NormalColor: 255,
    WaringColor: 16711680
}
}
