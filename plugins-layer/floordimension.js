/**
 * Module: FloorDimension
 * Original ID: 516926
 * Exports: FloorDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FloorDimension = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
u = i(n(690294)),
c = n(635589),
d = n(518193);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function h(e, t, n, i) {

    var a = (0, l.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.FloorDimension = function(e) {

    function t(e, n, i) {

        var r;
        return (0, a.default)(this, t),
        (r = p(this, t, [e, n, i])).type = "hsw.view.svg.gizmo.RoomDimension",
        r.kMinScreenLengthToShowDim = 12.5,
        r._labelPositionCache = void 0,
        r.options = {

            fontFamily: "'Frutiger Next LT W1G', Calibri, Arial, Helvetica, sans-serif",
            fontColor: "#202020",
            fontWeight: 600,
            areaLabel: {

                fontSize: 12
            },
        roomType: {

            fontSize: 14
        }
},
r._refreshShowDimensionTimerId = void 0,
r._eventHooks = [],
r
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "setMinScreenLength",
        value: function(e) {

            this.kMinScreenLengthToShowDim = e
        }
}, {

key: "onActivate",
value: function() {

    var e = this;
    this.signalHook.listen(this.entity.signalDirty, (function() {

        this.dirty = !0
    })), this.signalHook.listen(this.entity.signalFlagChanged, (function(e) {

    var t = e.data.flag;
    t  ! ==   c.HSCore.Model.EntityFlagEnum.hidden  &&  t  ! ==   c.HSCore.Model.RoomFlagEnum.dimensionOff  &&  t  ! ==   c.HSCore.Model.RoomFlagEnum.roomtypeOff  ||  (this.dirty = !0)
})), this.signalHook.listen(this.entity.signalFieldChanged, (function(e) {

var t = e.data.fieldName;
"roomType"  ! ==   t  &&  "roomTypeDisplayName"  ! ==   t  ||  (this.dirty = !0)
})), this.signalHook.listen(this.entity.parent.slabBuilder.signalDirty, (function() {

e._labelPositionCache = void 0
}));
var n = this.context.application;
this.signalHook.listen(n.signalViewActivated, (function() {

    this.dirty = !0
}));
var i = this.context.document,
a = this.getCanvas();
this.signalHook.listen(i.signalFieldChanged, (function(e) {

    var t = e.target.fieldName;
    "displayLengthUnit"  ! ==   t  &&  "displayLengthPrecisionDigits"  ! ==   t  ||  (this.dirty = !0)
})).listen(a.signalViewBoxChanged, (function(t) {

t.data  &&  t.data.scaleChanged  &&  e.hideElement()
}));
var r = n.appSettings;
this.signalHook.listen(r.signalValueChanged, this._onAppSettingsChanged);
var o = n.floorplan.scene;
this.signalHook.listen(o.signalActiveLayerChanged, (function() {

    this.dirty = !0
})), h(t, "onActivate", this, 3)([])
}
}, {

key: "hideElement",
value: function() {

    var e, t = this;
    this._refreshShowDimensionTimerId  &&  clearTimeout(this._refreshShowDimensionTimerId), null   == =  (e = this.element)  ||  void 0   == =  e  ||  e.forEach((function(e) {

        return e.hide()
    })), this._refreshShowDimensionTimerId = setTimeout((function() {

    t.dirty = !0
}), 400)
}
}, {

key: "onDeactivate",
value: function() {

    this.unlistenAllEvents(), h(t, "onDeactivate", this, 3)([])
}
}, {

key: "onCleanup",
value: function() {

    this._unbindCommand(), this.element  &&  (this.element.forEach((function(e) {

        e  &&  (this.layer.removeChild(e), e.remove())
    }), this), this.element = [], h(t, "onCleanup", this, 3)([]))
}
}, {

key: "canDraw",
value: function() {

    if (this.context.auxOptions  &&  this.context.auxOptions.isCeilingEnv) return !1;
    var e = this.entity;
    if (!e) return !1;
    if (e.isFlagOn(c.HSCore.Model.EntityFlagEnum.hidden)) return !1;
    var t = this._getRoomGeometry();
    return !!t  &&  (this.geometry = t.outer, this.area = c.HSCore.Util.TgWall.getArea([e.rawPath2d]), this.area < HSConstants.Constants.MINIMUM_ROOMSIZE ? (this.element  &&  this.element.forEach((function(e) {

        return e.hide()
    })), !1) : (this.massProps = e.getMassProps(), !(!this.massProps  ||  isNaN(this.massProps[1])  ||  isNaN(this.massProps[2]))))
}
}, {

key: "_getCanvasChangeRatio",
value: function() {

    return 1 / this.context.getScaleFactor() / (this.context.application.is2DViewActive() ? 1 : 1.2)
}
}, {

key: "draw",
value: function() {

    this.canDraw()  &&  this.onDraw(), h(t, "draw", this, 3)([])
}
}, {

key: "onDraw",
value: function() {

    var e = function(e, t, n, i, a) {

        e.attr("x")   == =  n  &&  e.attr("y")   == =  i  &&  e.attr("font-size")   == =  a  ||  e.attr({

            x: n,
            y: i,
            "font-size": a + "px"
        }), e.text()  ! ==   t  &&  (e.plain  &&  e.plain(t), e.attr({

        "alignment-baseline": "middle"
    })), e.node.setAttribute("class", "unselectable"), e.node.style.textShadow = "-1.5px -1.5px 0 #f3f3f3, -1.5px 1.5px 0 #f3f3f3, 1.5px -1.5px 0 #f3f3f3, 1.5px 1.5px 0 #f3f3f3"
};
if (this._isDimensionVisible()) {

    var n = this.entity,
    i = this.context,
    a = i.application;
    if (d.HSApp.View.SVG.Util.ModelToScreenFactor(this.context) < this.kMinScreenLengthToShowDim) this.element  &&  this.element.forEach((function(e) {

        return e.hide()
    }));
else {

    var r = a.appSettings.getViewItem("roomAreaVisible")  &&  n.isFlagOff(c.HSCore.Model.RoomFlagEnum.dimensionOff)  &&  a.is2DViewActive(),
    o = a.appSettings.getViewItem("roomTypeVisible")  &&  n.isFlagOff(c.HSCore.Model.RoomFlagEnum.roomtypeOff),
    s = this._getCanvasChangeRatio(),
    l = this.options.areaLabel.fontSize * s,
    u = this.options.roomType.fontSize * s;
    this._labelPositionCache  ||  (this._labelPositionCache = this._getLabelPosition());
    var p, f = this._labelPositionCache,
    g = o ? f.y + (u / 2 + 2) : f.y,
    y = r ? f.y - (l / 2 + 2) : f.y,
    v = i.document.displayAreaUnit,
    m = i.document.displayAreaPrecisionDigits;
    p = d.HSApp.Util.UnitFormater.toAreaDisplayString(this.area, v, m, !0);
    var S = n.roomType ? d.HSApp.Util.Room.getRoomTypeDisplayName(n)  ||  ResourceManager.getString("model_roomtype_" + n.roomType) : ResourceManager.getString("model_roomtype_none");
    if (!this.element) {

        var C = i.text("").attr({

            fill: this.options.fontColor,
            "font-family": this.options.fontFamily,
            "font-weight": this.options.fontWeight
        }),
    _ = i.text("").attr({

        fill: this.options.fontColor,
        "font-family": this.options.fontFamily,
        "font-weight": this.options.fontWeight
    });
this.element = [C, _], this.element.forEach((function(e) {

    e.node.setAttribute("pointer-events", "none"), this.layer.appendChild(e)
}), this), this.bindCommand()
}
var M = this.element[0],
P = this.element[1];
e(P, p, f.x, g, l), e(M, S, f.x, y, u), r ? P.show() : P.hide(), o ? M.show() : M.hide(), h(t, "onDraw", this, 3)([])
}
} else this.element  &&  this.element.forEach((function(e) {

e.hide()
}))
}
}, {

key: "_bindCommand",
value: function() {

    this.element  &&  this.element.forEach((function(e) {

        var t = new d.HSApp.View.SVG.Events.Hook(e, void 0, this.context, !0);
        this._eventHooks.push(t), t.mouseover((function(e) {

            context.cursorStatus.setCurrentStatus(d.HSApp.View.CursorEnum.default)
        })).mouseout((function(e) {
    }))
}), this)
}
}, {

key: "_unbindCommand",
value: function() {

    this.element  &&  (this._eventHooks.forEach((function(e) {

        e.unlistenAll()
    })), this._eventHooks = [])
}
}, {

key: "_onAppSettingsChanged",
value: function(e) {

    var t = e.data.fieldName;
    "roomTypeVisible"  ! ==   t  &&  "roomAreaVisible"  ! ==   t  ||  (this.dirty = !0)
}
}, {

key: "_getRoomGeometry",
value: function() {

    return this.context.application.geometryManager.getFaceGeometry(this.entity)
}
}, {

key: "_getLabelPosition",
value: function() {

    var e = c.HSCore.Util.Room.getProperCenterPositionWithHoles(this.entity.rawGeometry);
    return d.HSApp.View.SVG.Util.ModelPointToCanvas(e)
}
}, {

key: "_isDimensionVisible",
value: function() {

    var e = this.entity.getMaster();
    if (!(e instanceof c.HSCore.Model.Slab)) return !1;
    var t = e.getBaseLayer();
    return !!t  &&  !(!c.HSCore.Util.Layer.isActiveLayer(t)  &&  t  ! ==   this.context.application.floorplan.scene.outdoorLayer)
}
}])
}(d.HSApp.View.SVG.Gizmo)
}
