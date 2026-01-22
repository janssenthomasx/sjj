/**
 * Module: CustomizedLightSlotPropertyBarHandler
 * Original ID: 779501
 * Exports: CustomizedLightSlotPropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedLightSlotPropertyBarHandler = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(414282)),
l = a(n(873185)),
s = 100;
t.CustomizedLightSlotPropertyBarHandler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager, this.lightSlotSizeChangeSignal = new HSCore.Util.Signal(this)
    }), [{

        key: "getCustomizedLightSlotItems",
        value: function(e, t) {

            if (!e) return [];
            var n = t  &&  t.includes("manualAddLightSlot"),
            a = e.getLightSlotEntityById(t).getParameters();
            if (!a  ||  -1  ! ==   a.error) return [];
            var o = this,
            i = [],
            c = a.path,
            u = a.parameters,
            p = a.options;
            return c  &&  u  &&  p ? (i.push({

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
                value: u.width / s,
                onValueChangeStart: function(n) {

                    var a = o.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModelLightSlot, [e, t]);
                    o.cmdMgr.execute(a), o.cmdMgr.receive("ceilingchangebegin")
                },
            onValueChange: function(e) {

                var t = e.detail.value * s;
                o.lightSlotSizeChangeSignal.dispatch({

                    width: t
                });
            var n = l.default.cloneDeep(a.parameters);
            n.width = t, o.cmdMgr.receive("ceilingchanging", n)
        },
    onValueChangeEnd: function(e) {

        var t = e.detail.value * s,
        n = l.default.cloneDeep(a.parameters);
        n.width = t, o.cmdMgr.receive("ceilingchangeend", n), o.cmdMgr.complete()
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
value: u.height / s,
onValueChangeStart: function(n) {

    var a = o.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModelLightSlot, [e, t]);
    o.cmdMgr.execute(a), o.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(e) {

    var t = e.detail.value * s;
    o.lightSlotSizeChangeSignal.dispatch({

        height: t
    });
var n = l.default.cloneDeep(a.parameters);
n.height = t, o.cmdMgr.receive("ceilingchanging", n)
},
onValueChangeEnd: function(e) {

    var t = e.detail.value * s,
    n = l.default.cloneDeep(a.parameters);
    n.height = t, o.cmdMgr.receive("ceilingchangeend", n), o.cmdMgr.complete()
}
}
}],
order: 1
}), n  &&  i.push({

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
                    checked: !u.flip
                }],
        onChange: function(n, i) {

            var r = o.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModelLightSlot, [e, t]);
            o.cmdMgr.execute(r), o.cmdMgr.receive("ceilingchangebegin");
            var s = !i,
            c = l.default.cloneDeep(a.parameters);
            c.flip = s, o.cmdMgr.receive("ceilingchanging"), o.cmdMgr.receive("ceilingchangeend", c), o.cmdMgr.complete()
        }
}
}],
order: 2
}), i.push({

id: "customized-light-slot-brand",
parentId: "content-base-property",
type: HSFPConstants.PropertyBarType.Switch,
order: 3,
data: {

    label: ResourceManager.getString("plugin_manuallighting_tab_lightband"),
    checkedChildren: ResourceManager.getString("toolbar_toggleCeiling_yes"),
    unCheckedChildren: ResourceManager.getString("toolbar_toggleCeiling_no"),
    checked: u.hasLightBand,
    onChange: function(n) {

        var i = o.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedModelLightSlot, [e, t]);
        o.cmdMgr.execute(i), o.cmdMgr.receive("ceilingchangebegin");
        var r = l.default.cloneDeep(a.parameters);
        r.hasLightBand = n, o.cmdMgr.receive("ceilingchanging"), o.cmdMgr.receive("ceilingchangeend", r), o.cmdMgr.complete()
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
    parameters: u,
    isManualAddLightSlot: n,
    lightSlotSizeChangeSignal: o.lightSlotSizeChangeSignal
}))
}
}), i) : []
}
}])
}()
}
