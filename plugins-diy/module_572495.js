/**
 * Module: module_572495
 * Original ID: 572495
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t)).params = e  ||  {
        },
    n
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "canUndoRedo",
        value: function() {

            return !1
        }
}, {

key: "onExecute",
value: function() {

    this._saveViewSettings(), this._clearSelection(), this._moveRoomDimensionOnTopLayer(), this._updateView(this.params)
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "parametersChanged":
        return void this._updateView(n);
        case "export":
        return void this._export(n.params, n.callback);
        default:
        log("export floorplan command: ".concat(e)), (a = t, o = "onReceive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

            return c.apply(i, e)
        } : c)([e, n])
}
var a, o, i, r, c
}
}, {

key: "onCleanup",
value: function() {

    this._restoreViewSettings(), this._restoreSelection(), this._restoreRoomDimensionLayer()
}
}, {

key: "_updateView",
value: function(e) {

    var t = HSApp.App.getApp(),
    n = t.appSettings;
    Object.keys(e).forEach((function(a) {

        var o, i = e[a];
        switch (a) {

            case "cameraVisible":
            n.setViewItem("cameraVisible", i);
            break;
            case "gridVisible":
            n.setViewItem("gridVisible", i);
            break;
            case "cabinetDoorVisible":
            n.setViewItem("cabinetDoorVisible", i);
            break;
            case "drawerPanelVisible":
            n.setViewItem("drawerPanelVisible", i);
            break;
            case "backgroundVisible":
            n.setViewItem("backgroundVisible", i), null   == =  (o = t.floorplan.scene.activeLayer.underlay)  ||  void 0   == =  o  ||  o.showBackground(i), t.getActive2DView().signalUnderlayChanged.dispatch({

                opacity: 1
            });
        break;
        case "dimensionVisible":
        n.setViewItem("dimensionVisiable", i);
        break;
        case "roomAreaVisible":
        n.setViewItem("roomAreaVisible", i);
        break;
        case "roomTypeVisible":
        n.setViewItem("roomTypeVisible", i);
        break;
        case "furnitureVisible":
        n.setViewSetting([{

                key: "furnitureVisible",
                value: i
            }, {

            key: "ceilingLightVisible",
            value: i
        }, {

        key: "ceilingVisible",
        value: i
    }]);
break;
case "customizedFurnitureVisible":
n.setViewSetting([{

        key: "customizedFurnitureVisible",
        value: i
    }, {

    key: "ceilingLightVisible",
    value: i
}, {

key: "ceilingVisible",
value: i
}]);
break;
case "customizedAccessoryVisible":
n.setViewSetting([{

        key: "customizedAccessoryVisible",
        value: i
    }, {

    key: "ceilingLightVisible",
    value: i
}, {

key: "ceilingVisible",
value: i
}])
}
})), t.updateDocumentWithViewOptions()
}
}, {

key: "_export",
value: function(e, t) {

    HSApp.App.getApp().saveDocument("thumbnail 2d", {

        format: e.format,
        width: e.width,
        height: e.height,
        center: e.center
    }, t)
}
}, {

key: "_getAffectedSettingKeys",
value: function() {

    return ["cameraVisible", "gridVisible", "cabinetDoorVisible", "drawerPanelVisible", "backgroundVisible", "dimensionVisiable", "roomAreaVisible", "roomTypeVisible", "furnitureVisible", "customizedFurnitureVisible", "customizedAccessoryVisible", "ceilingLightVisible", "ceilingVisible"]
}
}, {

key: "_saveViewSettings",
value: function() {

    var e = HSApp.App.getApp(),
    t = e.appSettings,
    n = {
    };
this._getAffectedSettingKeys().forEach((function(e) {

    t.key  &&  (n[e] = t[e])
}));
var a = e.getActive2DView();
n.viewBox = a.getViewBox(), a.fit(), this._savedViewSettings = n
}
}, {

key: "_restoreViewSettings",
value: function() {

    var e, t = HSApp.App.getApp(),
    n = t.appSettings,
    a = this._savedViewSettings  ||  {
    };
this._getAffectedSettingKeys().forEach((function(e) {

    a.key  &&  (n[e] = a[e])
})), t.updateDocumentWithViewOptions();
var o = a.viewBox;
t.getActive2DView().setViewBox(o.x, o.y, o.width, o.height), null   == =  (e = t.floorplan.scene.activeLayer.underlay)  ||  void 0   == =  e  ||  e.showBackground(!0), t.getActive2DView().signalUnderlayChanged.dispatch({

    opacity: .6
})
}
}, {

key: "_clearSelection",
value: function() {

    var e = HSApp.Selection.Manager;
    this._savedSelection = e.selected(), e.unselectAll()
}
}, {

key: "_restoreSelection",
value: function() {

    var e = HSApp.Selection.Manager;
    (this._savedSelection  ||  []).forEach((function(t) {

        e.select(t)
    })), this._savedSelection = []
}
}, {

key: "_moveRoomDimensionOnTopLayer",
value: function() {

    var e = HSApp.App.getApp().getActive2DView(),
    t = e.displayLayers.temp;
    e.gizmoManager.getAllGizmos().forEach((function(n) {

        "hsw.view.svg.gizmo.RoomDimension"   == =  n.type  &&  (e.removeElementFromLayer(n), n.layer = t, e.addElementToLayer(n))
    }))
}
}, {

key: "_restoreRoomDimensionLayer",
value: function() {

    var e = HSApp.App.getApp().getActive2DView(),
    t = e.displayLayers.floor;
    e.gizmoManager.getAllGizmos().forEach((function(n) {

        "hsw.view.svg.gizmo.RoomDimension"   == =  n.type  &&  (e.removeElementFromLayer(n), n.layer = t, e.addElementToLayer(n))
    }))
}
}])
}(HSApp.Cmd.Command)
}
