/**
 * Module: module_154412
 * Original ID: 154412
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944));
n(549865);
var r = o(n(793870)),
l = o(n(636662)),
s = n(635589);
t.default = function() {

    return (0, i.default)((function e(t, n, o, i) {

        (0, a.default)(this, e), this._handler = t, this._catalogPlugin = o, this._catalogManager = n, this._contextualToolPlugin = i
    }), [{

        key: "initPropertyBarItemsV2",
        value: function(e, t) {

            var n = [],
            o = e.getMaterialData().values().next().value  ||  new s.HSCore.Material.Material;
            if (t.is3DView()) n.push({

                id: "beamMaterial",
                parentId: "content-base-property",
                type: HSFPConstants.PropertyBarType.ThirdLevelNode,
                label: ResourceManager.getString("plugin_right_propertybar_material"),
                order: 100,
                items: [{

                        id: "obstacleMaterialButton",
                        order: 10,
                        type: HSFPConstants.PropertyBarType.ImageButton,
                        data: {

                            src: o.iconSmallURI ? HSApp.Util.Url.getCNameURL(o.iconSmallURI) : "",
                            color: o.color,
                            seekId: this._handler.getMaterialSeekId(),
                            onClick: function(e) {

                                this._handler.onObstacleMaterialClicked(), this._handler.refreshPropertyBarV2()
                            }.bind(this)
                    }
            }]
});
else {

    var a = {

        edge: r.default,
        center: l.default
    },
i = Object.keys(s.HSCore.Model.AlignToWallTypeEnum).map((function(e) {

    var t = a[e],
    n = "align_to_wall_type_" + e;
    return {

        id: e,
        label: ResourceManager.getString(n),
        icon: t
    }
}));
n.push({

    id: "beamProperty",
    parentId: "content-base-property",
    type: HSFPConstants.PropertyBarType.ThirdLevelNode,
    label: ResourceManager.getString("common_attribute"),
    order: 100,
    items: [{

            id: "alignToWallTypeDropdown",
            order: 10,
            type: HSFPConstants.PropertyBarType.DropdownList,
            data: {

                prompt: "",
                options: i,
                defaultKey: e.alignToWallType,
                className: "alignToWallTypeDropdown",
                title: ResourceManager.getString("plugin_right_propertybar_align_to_wall_type"),
                onchange: function(t) {

                    e.alignToWallType = t, HSApp.App.getApp().signalContextualtoolRefresh.dispatch()
                }
        }
}]
})
}
return n
}
}, {

key: "initRightMenuItems",
value: function(e) {

    var t = this,
    n = [],
    o = HSApp.App.getApp();
    if (o  &&  o.is3DViewActive()  &&  s.HSCore.Util.Content.isRoofObstacle(e)) {

        if (e instanceof s.HSCore.Model.NCustomizedStructure  ||  e instanceof s.HSCore.Model.NCustomizedBeam) return n;
        n.push({

            id: "replacematerial",
            type: PropertyBarControlTypeEnum.imageButton,
            order: 101,
            src: "replace_material",
            label: ResourceManager.getString("mixpaint_replace_material"),
            onClick: function(e) {

                t._handler.onObstacleMaterialClicked(), t._handler.refreshStatusBar()
            }
    })
}
return n
}
}])
}()
}
