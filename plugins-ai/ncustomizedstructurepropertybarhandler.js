/**
 * Module: NCustomizedStructurePropertyBarHandler
 * Original ID: 506246
 * Exports: NCustomizedStructurePropertyBarHandler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedStructurePropertyBarHandler = void 0;
var o = a(n(684190)),
i = a(n(999944));
t.NCustomizedStructurePropertyBarHandler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.app = void 0, this.catalogPlugin = void 0, this.cmdMgr = void 0, this.app = HSApp.App.getApp(), this.catalogPlugin = this.app.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog), this.cmdMgr = this.app.cmdManager
    }), [{

        key: "getNCustomizedStructureItems",
        value: function(e) {

            var t = this;
            if (!e) return [];
            var n = [];
            return n.push({

                id: "ncustomized-structure-mode",
                parentId: "content-base-property",
                label: ResourceManager.getString("common_attribute"),
                type: HSFPConstants.PropertyBarType.ThirdLevelNode,
                items: [{

                        id: "ncustomized-structure-mode-choose",
                        parentId: "ncustomized-structure-mode",
                        type: HSFPConstants.PropertyBarType.RadioButton,
                        order: 240,
                        data: {

                            label: ResourceManager.getString("plugin_structure_mode"),
                            defaultValue: e.isWallPart() ? "plugin_structure_mode_wallpart" : "plugin_structure_mode_independent",
                            values: ["plugin_structure_mode_wallpart", "plugin_structure_mode_independent"],
                            disabled: !1,
                            onChange: function(n) {

                                var a, o, i = "plugin_structure_mode_wallpart"   == =  n.detail.value;
                                a = HSFPConstants.CommandType.ChangeStructureMode, o = t.cmdMgr.createCommand(a, [e, a]), t.cmdMgr.execute(o, {

                                    wallpartmode: i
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
