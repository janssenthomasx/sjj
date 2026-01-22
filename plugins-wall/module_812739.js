/**
 * Module: module_812739
 * Original ID: 812739
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getMoldingItemsV2 = function(e, t, n) {

    var o,
    l;
    if (e) {

        var s = e.getMaster();
        if (!(s instanceof a.HSCore.Model.Wall  ||  s instanceof a.HSCore.Model.NCustomizedStructure  ||  s instanceof a.HSCore.Model.NCustomizedBeam)) return [];
        n.faceType = s.getFaceType(e);
        var c = n.faceType;
        if (![a.HSCore.Model.WallFaceType.left, a.HSCore.Model.WallFaceType.right, a.HSCore.Model.WallFaceType.front, a.HSCore.Model.WallFaceType.back].includes(c)) return []
    }
var u = n.entity,
d = [],
p = n.getMoldingParam(void 0, u);
d.push({

    id: "wallline-first-level-parameter",
    label: ResourceManager.getString("plugin_propertybar_parameter_setting"),
    type: HSFPConstants.PropertyBarType.FirstLevelNode,
    items: [],
    order: 1,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}, {

id: "wallline-first-level-style",
label: ResourceManager.getString("plugin_propertybar_style_setting"),
type: HSFPConstants.PropertyBarType.FirstLevelNode,
items: [],
order: 2
}),
d.push({

    id: "wallline-base-property",
    parentId: "wallline-first-level-parameter",
    label: ResourceManager.getString("plugin_propertybar_base_property"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: [],
    resetItem: {

        text: ResourceManager.getString("plugin_scalecontent_recover"),
        onResetClick: function() {

            var e = u,
            t = HSApp.App.getApp().cmdManager,
            n = t.createCommand(HSFPConstants.CommandType.ResetWallMolding, [e]);
            t.execute(n), t.receive("changeWidth", e.XLength), t.receive("changeHeight", e.YLength), t.complete()
        }
},
order: 1,
uiMode: [HSFPConstants.UIMode.layoutDesignMode]
}, {

id: "wallline-base-property-width",
parentId: "wallline-base-property",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 240,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
data: {

    label: r(t, "moldingWidth"),
    options: {

        rules: {

            range: {

                min: a.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                max: a.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: !1
},
value: u.thickness,
onValueChangeStart: function() {

    (0, i.executeCmd)(n.cmdMgr, HSFPConstants.CommandType.ChangeMoldingWidth, u)
},
onValueChange: function(e) {

    n.cmdMgr.receive("changeWidth", e.detail.value)
},
onValueChangeEnd: function() {

    n.cmdMgr.complete()
}
}
}, {

id: "wallline-base-property-height",
parentId: "wallline-base-property",
type: HSFPConstants.PropertyBarType.SliderInput,
order: 260,
uiMode: [HSFPConstants.UIMode.layoutDesignMode],
data: {

    label: r(t, "moldingHeight"),
    options: {

        rules: {

            range: {

                min: a.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MIN_HEIGHT,
                max: a.HSConstants.Constants.DEFAULT_MOLDING_PARAM.MAX_HEIGHT
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: !1
},
value: u.height,
onValueChangeStart: function() {

    (0, i.executeCmd)(n.cmdMgr, HSFPConstants.CommandType.ChangeMoldingHeight, u)
},
onValueChange: function(e) {

    n.cmdMgr.receive("changeHeight", e.detail.value)
},
onValueChangeEnd: function() {

    n.cmdMgr.complete()
}
}
}),
t.isCornice  &&  d.push({

    id: "applyCorniceToAllWalls",
    parentId: "wallline-base-property",
    type: HSFPConstants.PropertyBarType.Button,
    order: 270,
    uiMode: [HSFPConstants.UIMode.layoutDesignMode],
    data: {

        text: ResourceManager.getString("plugin_wallstyle_applyAll_cornice"),
        onClick: function(e) {

            n.applyToAll(a.HSCore.Model.MoldingTypeEnum.Cornice), e  &&  e.stopPropagation()
        }
}
});
t.isBaseboard  &&  d.push({

    id: "baseboardActions-apply",
    type: HSFPConstants.PropertyBarType.MultiSelectButton,
    parentId: "wallline-base-property",
    order: 271,
    data: {

        type: 1,
        theme: "normal",
        placement: "top",
        list: [{

                id: "applyBaseboardToAllWalls",
                label: ResourceManager.getString("plugin_wallstyle_applyAll_cur_room_baseboard"),
                level: 1,
                order: 1,
                onClick: function() {

                    n.applyToAll(a.HSCore.Model.MoldingTypeEnum.Baseboard)
                }
        }, {

        id: "applyBaseboardToAllRoomWalls",
        label: ResourceManager.getString("plugin_wallstyle_applyAll_all_room_baseboard"),
        level: 1,
        order: 2,
        onClick: function() {

            n.applyToAllRooms(a.HSCore.Model.MoldingTypeEnum.Baseboard)
        }
}]
}
}, {

id: "baseboardActions-clear",
type: HSFPConstants.PropertyBarType.MultiSelectButton,
parentId: "wallline-base-property",
order: 272,
data: {

    type: 1,
    theme: "normal",
    placement: "top",
    list: [{

            id: "clearBaseboardToAllWalls",
            label: ResourceManager.getString("plugin_wallstyle_clearAll_cur_room_baseboard"),
            level: 1,
            order: 1,
            onClick: function() {

                n.clearToAll(a.HSCore.Model.MoldingTypeEnum.Baseboard)
            }
    }, {

    id: "clearBaseboardToAllRoomWalls",
    label: ResourceManager.getString("plugin_wallstyle_clearAll_all_room_baseboard"),
    level: 1,
    order: 2,
    onClick: function() {

        n.clearToAllRooms(a.HSCore.Model.MoldingTypeEnum.Baseboard)
    }
}]
}
}, {

id: "wallline-base-installation-style",
parentId: "wallline-base-style",
type: HSFPConstants.PropertyBarType.RadioButton,
label: ResourceManager.getString("customized_products_generate_draw_install_type"),
order: 5,
data: {

    label: ResourceManager.getString("customized_products_generate_draw_install_type"),
    defaultValue: u.offset > 0 ? "plugin_wallstyle_embedded" : "plugin_wallstyle_protrude",
    values: ["plugin_wallstyle_protrude", "plugin_wallstyle_embedded"],
    disabled: !1,
    onChange: function(e) {

        var t = "plugin_wallstyle_embedded"   == =  e.detail.value ? u.thickness : 0;
        (0, i.executeCmd)(n.cmdMgr, HSFPConstants.CommandType.ChangeMoldingOffset, n.entity, u), n.cmdMgr.receive("changeOffset", t), n.cmdMgr.complete()
    }
}
});
return d.push({

    id: "wallline-base-style",
    parentId: "wallline-first-level-style",
    label: ResourceManager.getString("plugin_propertybar_base_style"),
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    items: [],
    order: 1
}, {

id: "wallline-base-style-style",
parentId: "wallline-base-style",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_customizedcabinet_style"),
order: 10,
items: [{

        id: "wallline-base-style-style-imageButton",
        parentId: "wallline-base-style-style",
        type: HSFPConstants.PropertyBarType.ImageButton,
        order: 1,
        data: {

            src: t.isBaseboard ? p.baseboardType : p.gypsum,
            meta: u.metadata,
            onClick: function() {

                n.changeWallMoldingType(u)
            }
    }
}]
}, {

id: "wallline-base-style-material",
parentId: "wallline-base-style",
type: HSFPConstants.PropertyBarType.ThirdLevelNode,
label: ResourceManager.getString("plugin_customizedcabinet_material"),
order: 20,
items: [{

        id: "wallline-base-style-material-imageButton",
        parentId: "wallline-base-style-material",
        type: HSFPConstants.PropertyBarType.ImageButton,
        order: 1,
        data: {

            asyncParam: t.isBaseboard ? p.baseboardTexture : p.gypsumTexture,
            color: t.isBaseboard ? p.baseboardColor : p.gypsumColor,
            seekId: u.getMaterial().seekId,
            onClick: function() {

                n.cmdMgr.cancel();
                var o = t.isBaseboard ? a.HSCore.Model.MoldingTypeEnum.Baseboard : a.HSCore.Model.MoldingTypeEnum.Cornice;
                (0, i.executeCmd)(n.cmdMgr, HSFPConstants.CommandType.ChangeFaceMoldingTexture, e, n.faceType, o, u)
            },
        disableIcon: !1,
        icon: "hs_shuxingmianban_xuanzhuan45",
        onIconClick: function() {

            var e = HSApp.App.getApp().cmdManager,
            t = e.createCommand(HSFPConstants.CommandType.RotateMoldingTexture, [u]);
            e.execute(t), e.complete(t)
        },
    jid: null  ==  u ? void 0 : u.seekId,
    materialId: null  ==  u  ||  null   == =  (o = u.material)  ||  void 0   == =  o ? void 0 : o.seekId,
    categoryId: null  ==  u  ||  null   == =  (l = u.metadata)  ||  void 0   == =  l ? void 0 : l.categories[0]
}
}]
}),
d
};
var i = n(674479),
a = n(635589),
o = {

    moldingWidth: {

        default: "plugin_right_propertybar_walldecoration_molding_width",
        baseBoard: "plugin_right_propertybar_walldecoration_molding_thickness",
        mitre: "plugin_walldecoration_molding_width_title_1"
    },
moldingHeight: {

    default: "plugin_right_propertybar_walldecoration_molding_height",
    baseBoard: "plugin_right_propertybar_walldecoration_molding_height",
    mitre: "plugin_walldecoration_molding_width_title_2"
}
};

function r(e, t) {

    var n = o[t],
    i = n.default;
    return e.isBaseboard  &&  (i = n.baseBoard),
    e.isMitre  &&  (i = n.mitre),
    ResourceManager.getString(i)
}
}
