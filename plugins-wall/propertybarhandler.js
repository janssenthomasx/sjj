/**
 * Module: PropertyBarHandler
 * Original ID: 105140
 * Exports: PropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PropertyBarHandler = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(518193),
l = n(815362),
s = n(934901),
c = n(944200);
t.PropertyBarHandler = function() {

    return (0, o.default)((function e(t, n) {

        (0, a.default)(this, e), this._entities = t, this._app = void 0, this._cmdMgr = void 0, this._transManager = void 0, this._assembly = void 0, this._moveRequest = void 0, this._saved = void 0, this._defaultSizeRange = void 0, this._app = r.HSApp.App.getApp(), this._cmdMgr = this._app.cmdManager, this._transManager = this._app.transManager, this._assembly = n, this._saved = [], this._defaultSizeRange = {

            minSize: .001,
            maxSize: 9.999
        }, this._saveOriginalData()
}), [{

    key: "_saveOriginalData",
    value: function() {

        var e, t = this;
        null   == =  (e = this._entities)  ||  void 0   == =  e  ||  e.forEach((function(e) {

            t._saved.push({

                content: e,
                position: new l.Vector3(e),
                scale: new l.Vector3(e.XScale, e.YScale, e.ZScale),
                rotation: new l.Vector3(e.XRotation, e.YRotation, e.ZRotation)
            })
    }))
}
}, {

key: "_onBasicPropertyResetClick",
value: function() {

    this._moveRequest = this._transManager.createRequest(HSFPConstants.RequestType.TransformInHardDecoration, [this._saved]);
    var e = new l.Vector3(0, 0, 0);
    this._moveRequest.onReceive(s.OptionTypeEnum.Translate, {

        offset: e
    }), r.HSApp.App.getApp().signalPropertyBarRefresh.dispatch()
}
}, {

key: "_getPositionPropertyItems",
value: function() {

    var e = this,
    t = this._entities[0];
    return [{

            id: "wfa-basic-setting-plugin_elevation",
            type: PropertyBarControlTypeEnum.sliderInput,
            uiMode: [HSFPConstants.UIMode.layoutDesignMode],
            data: {

                label: ResourceManager.getString("plugin_elevation"),
                options: {

                    rules: {

                        range: {

                            min: 0,
                            max: r.HSApp.App.getApp().floorplan.scene.activeLayer.height
                        },
                    positiveOnly: !0
                },
            includeUnit: !0
        },
    value: t.z,
    onValueChangeStart: function() {

        e._moveRequest = e._transManager.createRequest(HSFPConstants.RequestType.TransformInHardDecoration, [e._saved])
    },
onValueChange: function(n) {

    var i = n.detail.value,
    a = e._saved.find((function(e) {

        return e.content   == =  t
    })).position.z;
e._moveRequest  &&  e._moveRequest.onReceive(s.OptionTypeEnum.Translate, {

    offset: new l.Vector3(0, 0, i - a)
})
},
onValueChangeEnd: function() {

    e._moveRequest = void 0
}
}
}]
}
}, {

key: "_getSizePropertyItems",
value: function() {

    var e, t = this,
    n = r.HSApp.Util.Entity.getEntityTransform(this._entities),
    i = new l.Vector3(n.XSize, n.YSize, n.ZSize),
    a = new l.Vector3(n.x, n.y, n.z),
    o = c.WallFaceAssemblyUtil.getLimitRange(this._entities, i),
    s = r.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock");
    return [{

            id: "wfa-bgs-length-input",
            type: PropertyBarControlTypeEnum.sliderInput,
            data: {

                label: ResourceManager.getString("plugin_scalecontent_length"),
                value: n.XSize,
                options: {

                    rules: {

                        range: {

                            min: o.W ? o.W[0] : this._defaultSizeRange.minSize,
                            max: o.W ? o.W[1] : this._defaultSizeRange.maxSize
                        },
                    positiveOnly: !0
                },
            includeUnit: !0,
            readOnly: o.W  &&  l.MathUtil.isNearlyEqual(o.W[0], o.W[1])  &&  !s
        },
    onValueChangeStart: function() {

        e = t._cmdMgr.createCommand(HSFPConstants.CommandType.ResizeInHardDecoration, [t._entities, l.Vector3.readonlyX(), i, a]), t._cmdMgr.execute(e), e.receive("sliderdragstart")
    },
onValueChange: function(t) {

    var i, a = t.detail.value;
    null   == =  (i = e)  ||  void 0   == =  i  ||  i.receive("sliderdragmove", {

        offset: [a - n.XSize, 0, 0]
    })
},
onValueChangeEnd: function() {

    var t;
    null   == =  (t = e)  ||  void 0   == =  t  ||  t.receive("sliderdragend")
}
}
}, {

id: "wfa-bgs-width-input",
type: PropertyBarControlTypeEnum.sliderInput,
data: {

    label: ResourceManager.getString("plugin_scalecontent_depth"),
    value: n.YSize,
    options: {

        rules: {

            range: {

                min: !s  &&  o.D ? o.D[0] : this._defaultSizeRange.minSize,
                max: !s  &&  o.D ? o.D[1] : this._defaultSizeRange.maxSize
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: o.D  &&  l.MathUtil.isNearlyEqual(o.D[0], o.D[1])  &&  !s
},
onValueChangeStart: function() {

    e = t._cmdMgr.createCommand(HSFPConstants.CommandType.ResizeInHardDecoration, [t._entities, l.Vector3.readonlyY(), i, a]), t._cmdMgr.execute(e), e.receive("sliderdragstart")
},
onValueChange: function(t) {

    var i, a = t.detail.value;
    null   == =  (i = e)  ||  void 0   == =  i  ||  i.receive("sliderdragmove", {

        offset: [0, a - n.YSize, 0]
    })
},
onValueChangeEnd: function() {

    var t;
    null   == =  (t = e)  ||  void 0   == =  t  ||  t.receive("sliderdragend")
}
}
}, {

id: "wfa-bgs-height-input",
type: PropertyBarControlTypeEnum.sliderInput,
data: {

    label: ResourceManager.getString("plugin_scalecontent_height"),
    value: n.ZSize,
    options: {

        rules: {

            range: {

                min: !s  &&  o.H ? o.H[0] : this._defaultSizeRange.minSize,
                max: !s  &&  o.H ? o.H[1] : this._defaultSizeRange.maxSize
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: o.H  &&  l.MathUtil.isNearlyEqual(o.H[0], o.H[1])  &&  !s
},
onValueChangeStart: function() {

    e = t._cmdMgr.createCommand(HSFPConstants.CommandType.ResizeInHardDecoration, [t._entities, l.Vector3.readonlyZ(), i, a]), t._cmdMgr.execute(e), e.receive("sliderdragstart")
},
onValueChange: function(t) {

    var i, a = t.detail.value;
    null   == =  (i = e)  ||  void 0   == =  i  ||  i.receive("sliderdragmove", {

        offset: [0, 0, a - n.ZSize]
    })
},
onValueChangeEnd: function() {

    var t;
    null   == =  (t = e)  ||  void 0   == =  t  ||  t.receive("sliderdragend")
}
}
}]
}
}, {

key: "getNcpBgwPropertyBarItems",
value: function() {

    var e = this;
    if (!this._entities.length) return [];
    var t = [];
    return t.push({

        type: HSFPConstants.PropertyBarType.PropertyBar,
        label: this._entities.length > 1 ? ResourceManager.getString("plugin_wallface_assembly_wallboard_group") : ResourceManager.getString("plugin_wallface_assembly_wallboard"),
        enableDetailsInfo: !1,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode]
    }, {

    id: "wfa-bgs-first-level",
    label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}, {

id: "wfa-bgs-property",
parentId: "wfa-bgs-first-level",
label: ResourceManager.getString("plugin_wallproperty_base_property"),
type: HSFPConstants.PropertyBarType.SecondLevelNode,
order: 1,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
resetItem: {

    onResetClick: function() {

        return e._onBasicPropertyResetClick()
    }
}
}, {

id: "wfa-bgs-setting-size",
label: ResourceManager.getString("plugin_propertybar_size_setting"),
parentId: "wfa-bgs-property",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
order: 3,
items: this._getSizePropertyItems(),
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}, {

id: "wfa-setting-position",
label: ResourceManager.getString("plugin_propertybar_position_setting"),
parentId: "wfa-bgs-property",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
order: 3,
items: this._getPositionPropertyItems(),
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}), t
}
}, {

key: "getWfaPropertyBarItems",
value: function(e) {

    var t = [];
    return t.push({

        id: "wfa-first-level",
        label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
        type: HSFPConstants.PropertyBarType.FirstLevelNode,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode]
    }, {

    id: "wfa-base-property",
    parentId: "wfa-first-level",
    label: ResourceManager.getString("plugin_wallproperty_base_property"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    order: 1,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}, {

id: "wfa-setting-size",
label: ResourceManager.getString("plugin_propertybar_size_setting"),
parentId: "wfa-base-property",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
order: 3,
items: [{

        id: "wfa-length-input",
        type: PropertyBarControlTypeEnum.sliderInput,
        data: {

            label: ResourceManager.getString("plugin_scalecontent_length"),
            value: e.xSize,
            disabled: !0,
            options: {

                readOnly: !0,
                rules: {

                    range: {

                        max: e.xSize
                    }
            }
    }
}
}, {

id: "wfa-width-input",
type: PropertyBarControlTypeEnum.sliderInput,
data: {

    label: ResourceManager.getString("plugin_scalecontent_depth"),
    value: e.ySize,
    disabled: !0,
    options: {

        readOnly: !0,
        rules: {

            range: {

                max: e.ySize
            }
    }
}
}
}, {

id: "wfa-height-input",
type: PropertyBarControlTypeEnum.sliderInput,
data: {

    label: ResourceManager.getString("plugin_scalecontent_height"),
    value: e.zSize,
    disabled: !0,
    options: {

        readOnly: !0,
        rules: {

            range: {

                max: e.zSize
            }
    }
}
}
}],
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}, {

id: "wfa-setting-position",
label: ResourceManager.getString("plugin_propertybar_position_setting"),
parentId: "wfa-base-property",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
order: 3,
items: [{

        id: "wfa-basic-setting-plugin_elevation",
        type: PropertyBarControlTypeEnum.sliderInput,
        uiMode: [HSFPConstants.UIMode.layoutDesignMode],
        data: {

            label: ResourceManager.getString("plugin_elevation"),
            value: e.z,
            disabled: !0,
            options: {

                readOnly: !0
            }
    }
}],
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}), t
}
}])
}()
}
