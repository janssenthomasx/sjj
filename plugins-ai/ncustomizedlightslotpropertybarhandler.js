/**
 * Module: NCustomizedLightSlotPropertyBarHandler
 * Original ID: 138673
 * Exports: NCustomizedLightSlotPropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedLightSlotPropertyBarHandler = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(137425));
t.NCustomizedLightSlotPropertyBarHandler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.app = void 0, this.catalogPlugin = void 0, this.cmdMgr = void 0, this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager
    }), [{

        key: "getNCustomizedLightSlotItems",
        value: function(e, t) {

            if (!e) return [];
            var n = this.getLightSlotEntityById(e, t),
            a = null  ==  n ? void 0 : n.parameters,
            o = null  ==  n ? void 0 : n.path;
            if (!a) return [];
            var i = this,
            l = [];
            l.push({

                id: "customized-light-slot-size",
                parentId: "content-base-property",
                label: ResourceManager.getString("plugin_propertybar_size_setting"),
                type: HSFPConstants.PropertyBarType.ThirdLevelNode,
                items: [{

                        id: "customized-light-slot-size-width",
                        parendId: "customized-light-slot-size",
                        type: HSFPConstants.PropertyBarType.SliderInput,
                        order: 1,
                        data: {

                            label: ResourceManager.getString("plugin_customizedModeling_lightslot_a_label"),
                            options: {

                                displayDigits: 0,
                                includeUnit: !0,
                                rules: {

                                    range: {

                                        min: .04,
                                        max: .5
                                    },
                                positiveOnly: !0
                            }
                    },
                value: a.bLength,
                onValueChangeStart: function() {

                    var n = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedModelLightSlot, [e, t]);
                    i.cmdMgr.execute(n), i.cmdMgr.receive("ceilingchangebegin")
                },
            onValueChange: function(e) {

                var t = e.detail.value;
                i.cmdMgr.receive("ceilingchanging", {

                    bLength: t
                })
        },
    onValueChangeEnd: function(e) {

        var t = e.detail.value;
        i.cmdMgr.receive("ceilingchangeend", {

            bLength: t
        }), i.cmdMgr.complete()
}
}
}, {

id: "customized-light-slot-size-height",
parendId: "customized-light-slot-size",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 2,
data: {

    label: ResourceManager.getString("plugin_customizedModeling_lightslot_b_label"),
    options: {

        displayDigits: 0,
        includeUnit: !0,
        rules: {

            range: {

                min: .02,
                max: .5
            },
        positiveOnly: !0
    }
},
value: a.aLength,
onValueChangeStart: function() {

    var n = i.cmdMgr.createCommand(HSFPConstants.CommandType.EditNCustomizedModelLightSlot, [e, t]);
    i.cmdMgr.execute(n), i.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(e) {

    var t = e.detail.value;
    i.cmdMgr.receive("ceilingchanging", {

        aLength: t
    })
},
onValueChangeEnd: function(e) {

    var t = e.detail.value;
    i.cmdMgr.receive("ceilingchangeend", {

        aLength: t
    }), i.cmdMgr.complete()
}
}
}],
order: 1
}), l.push({

id: "customized-light-slot-position",
parentId: "content-base-property",
label: ResourceManager.getString("plugin_propertybar_position_setting"),
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
items: [{

        id: "customized-light-slot-position-flip",
        parentId: "customized-light-slot-position",
        type: HSFPConstants.PropertyBarType.CheckBlock,
        data: {

            label: ResourceManager.getString("plugin_customizedModeling_lightband_flip"),
            blocks: [{

                    icon: "hs_shuxingmianban_zhouneifanzhuan",
                    checked: !1
                }],
        onChange: function() {

            var e = i.cmdMgr.createCommand(HSFPConstants.CommandType.FlipNCustomizedLightSlot, [n]);
            i.cmdMgr.execute(e)
        }
}
}],
order: 2
});
var s = n.getSelfHostLightBand(),
c = HSApp.Util.NCustomizedFeatureModel.getCoedgesPosition(o, e);
return l.push({

    id: "customized-light-slot-brand",
    parentId: "content-base-property",
    type: HSFPConstants.PropertyBarType.Switch,
    order: 3,
    data: {

        label: ResourceManager.getString("plugin_manuallighting_tab_lightband"),
        checkedChildren: ResourceManager.getString("toolbar_toggleCeiling_yes"),
        unCheckedChildren: ResourceManager.getString("toolbar_toggleCeiling_no"),
        checked: !!s.length,
        onChange: function(e) {

            var t = i.cmdMgr.createCommand(HSFPConstants.CommandType.ToggleSelfHostLightBand, [n, e]);
            i.cmdMgr.execute(t), i.cmdMgr.complete()
        }
}
}, {

id: "customized-light-slot-position-panel",
parentId: "content-base-property",
type: "",
order: 4,
getRenderItem: function() {

    var e = Math.random().toString();
    return React.createElement("div", {

        className: "rightpropertybar-light-slot-panel"
    }, React.createElement(r.default, {

    key: e,
    lightSlot: n,
    parameters: a,
    hasSelsHostLightBands: !!s.length,
    isFlip: 2  ! ==   c
}))
}
}), l
}
}, {

key: "getLightSlotEntityById",
value: function(e, t) {

    return Object.values(e.children).find((function(e) {

        return e.lightSlotId   == =  t
    }))
}
}])
}()
}
