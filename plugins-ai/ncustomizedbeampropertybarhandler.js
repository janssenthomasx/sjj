/**
 * Module: NCustomizedBeamPropertyBarHandler
 * Original ID: 745068
 * Exports: NCustomizedBeamPropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedBeamPropertyBarHandler = void 0;
var o = a(n(684190)),
i = a(n(999944));
t.NCustomizedBeamPropertyBarHandler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.app = void 0, this.catalogPlugin = void 0, this.cmdMgr = void 0, this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager
    }), [{

        key: "getNCustomizedBeamItems",
        value: function(e) {

            var t = this;
            if (!e) return [];
            var n = [];
            return n.push({

                id: "ncustomized-beam-type",
                parentId: "content-base-property",
                label: ResourceManager.getString("common_attribute"),
                type: HSFPConstants.PropertyBarType.ThirdLevelNode,
                items: [{

                        id: "ncustomized-beam-type-choose",
                        parentId: "ncustomized-beam-type",
                        type: HSFPConstants.PropertyBarType.RadioButton,
                        order: 240,
                        data: {

                            label: ResourceManager.getString("plugin_beam_type"),
                            defaultValue: e.isPrimary() ? "plugin_beam_type_primary" : "plugin_beam_type_secondary",
                            values: ["plugin_beam_type_primary", "plugin_beam_type_secondary"],
                            disabled: !1,
                            onChange: function(n) {

                                var a, o, i = "plugin_beam_type_primary"   == =  n.detail.value;
                                a = HSFPConstants.CommandType.ChangeBeamType, o = t.cmdMgr.createCommand(a, [e, a]), t.cmdMgr.execute(o, {

                                    isPrimaryBeam: i
                                }), t.cmdMgr.complete()
                        }
                }
        }],
order: 1
}), n
}
}])
}()
}
