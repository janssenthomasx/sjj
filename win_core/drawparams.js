/**
 * Module: DrawParams
 * Original ID: 83
 * Exports: DrawParams
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__importDefault  ||  function(e) {

        return e  &&  e.__esModule ? e : {

            default: e
        }
}
;
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.langMode = t.DrawParams = void 0;
var i,
o = r(n(342)),
a = n(7),
s = n(1),
l = n(8),
h = n(2);
Object.defineProperty(c, "Ins", {

    get: function() {

        return c._ins = c._ins ? c._ins : new c
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "unit", {

    get: function() {

        return this._unit
    },
set: function(e) {

    var t = l.UnitConvertion.Ins.defaultDigits.get(e);
    t  &&  (this._unit = e,
    this.unitDigits = t)
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "font", {

    get: function() {

        return (!this.asSimpleView  &&  this.dimFontBold ? "bold " : "") + this.dimFontSize + "px Arial"
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "robotSize", {

    get: function() {

        return h.SystemParam.isMobileDevice ? 2 * this._robotSize : this._robotSize
    },
set: function(e) {

    this._robotSize = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "arcDummy", {

    get: function() {

        return h.SystemParam.isMobileDevice ? 2 * this._arcDummy : this._arcDummy
    },
set: function(e) {

    this._arcDummy = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "snapVertex", {

    get: function() {

        return h.SystemParam.isMobileDevice ? 2 * this._snapVertex : this._snapVertex
    },
set: function(e) {

    this._snapVertex = e
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(c.prototype, "snapEdge", {

    get: function() {

        return h.SystemParam.isMobileDevice ? 2 * this._snapEdge : this._snapEdge
    },
set: function(e) {

    this._snapVertex = e
},
enumerable: !1,
configurable: !0
}),
c.prototype.lang = function(e) {

    var t = o.default[this.langMode].get(e);
    return this.enLangMode  ||  !t ? o.default[i.en_us].get(e) : t
}
,
n = c;
function c() {

    this.roundUpShadeCounts = !1,
    this.pullingHeightMigrate = !1,
    this.disableDrag = !1,
    this.InnerEmptyTrackDetect = !1,
    this.sashMullionFixedToSashBottom = !0,
    this.slideLockType = a.LockType.Default,
    this.slideLockCode = "",
    this.slideLockName = "",
    this.displayTurningFrame = !1,
    this.withTurningFrame = !0,
    this.displayTurningFrameForSash = !1,
    this.withTurningFrameForSash = !0,
    this.fixedBeadShown = !0,
    this.sashBeadShown = !0,
    this.topViewHidden = !1,
    this.shadeDescHidden = !1,
    this.fixedBeadJointWay = h.EdgeJointWay.Default,
    this.frameEdgeJointWay = h.EdgeJointWay.Default,
    this.slideFrameEdgeJointWay = h.EdgeJointWay.Vertical,
    this.sashEdgeJointWay = h.EdgeJointWay.Default,
    this.proUpDownOpenTopView = !0,
    this.reverseInnerOuter = !1,
    this.unitDigits = 1,
    this.useBoxArea = !1,
    this.reverseOpenTowardIndicator = !1,
    this.cornerJoinersAreaX2 = !1,
    this.dimToGroundShown = !0,
    this.dimToSashShown = !1,
    this.dimToMidShown = !1,
    this.narrowScreenStyle = !0,
    this.sashOutwardOpen = !0,
    this.sashDoubleWayOpen = !1,
    this.withoutGlassSerial = !1,
    this.readonly = !1,
    this.customDimEditor = !1,
    this.europeanStandard = !1,
    this.strictWheel = !1,
    this.withoutDims = !1,
    this.asSimpleView = !1,
    this.preventScale = !1,
    this.enLangMode = !1,
    this.langMode = i.zh_cn,
    this.strokeWidth = 3,
    this.windowStrokeWidth = 3,
    this.dimFontSize = 120,
    this.dimFontH = 90,
    this.dimLineH = 30,
    this.dimPrintSizeFixed = !1,
    this.dimPrintSize = 80,
    this.dimFontBold = !0,
    this.labelFontSize = 60,
    this.hingeRatio = 3,
    this.handleRatio = 3,
    this.tvOpenDegree = 10,
    this.tvTrackMargin = 40,
    this.tvProfileSize = 40,
    this.tvMarginTop = 600,
    this.showInnerSpaceDim = !1,
    this.drawPolyType = s.DrawPolyType.standard,
    this.sashOpen = !1,
    this.sashAsDoor = !1,
    this.frameSerialShown = !1,
    this.glassSpec = new h.GlassSpec,
    this.scriptGlassSpecBased = !0,
    this.fixedSashToFixedGlass = !1,
    this.dragModifyOnFrame = !0,
    this.nonGapFrame = !1,
    this.nonGapFixedBead = !1,
    this.nonGapSash = !1,
    this.nonGapSashBead = !1,
    this.nonGapRound = 15,
    this.serials = {

        sashGlass: "A",
        screenNet: "S",
        fixedGlass: "F"
    },
this.subFrameOccupyHole = !0,
this._robotSize = 40,
this._arcDummy = 20,
this._snapVertex = 60,
this._snapEdge = 60,
this._unit = l.Unit.Millimeters
}
t.DrawParams = n,
(t = i = t.langMode  ||  (t.langMode = {
})).zh_cn = "zh-CN",
t.en_us = "en-US",
t.vi_vn = "vi-VN"
}
