/**
 * Module: Handler
 * Original ID: 275156
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var o = a(n(684190)),
i = a(n(999944));
n(516664);
var r = a(n(979440)),
l = a(n(629749)),
s = a(n(45426)),
c = n(678797),
u = a(n(805013)),
p = "hsw.plugin.contenttag",
d = n(427829),
g = n(833606),
f = "room";
t.Handler = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this.tagCategories = {

            memo: {

                id: "memo",
                label: ResourceManager.getString("right_property_tag_category_memo")
            },
        cowallInsulation: {

            id: "cowallInsulation",
            label: ResourceManager.getString("right_property_tag_category_cowall_insulation")
        },
    mainStructure: {

        id: "mainStructure",
        label: ResourceManager.getString("right_property_tag_category_main_structure")
    },
ceilingType: {

    id: "ceilingType",
    label: ResourceManager.getString("right_property_tag_category_ceiling_type")
},
border: {

    id: "border",
    label: ResourceManager.getString("right_property_tag_category_border")
},
electricalAssembly: {

    id: "electricalAssembly",
    label: ResourceManager.getString("right_property_tag_category_electrical_assembly")
},
chargeForReform: {

    id: "chargeForReform",
    label: ResourceManager.getString("right_property_tag_category_charge_for_reform")
},
window: {

    id: "window",
    label: ResourceManager.getString("right_property_tag_category_window")
},
windowHole: {

    id: "windowHole",
    label: ResourceManager.getString("right_property_tag_window_hole_deal")
},
door: {

    id: "door",
    label: ResourceManager.getString("right_property_tag_category_door")
}
}
}), [{

    key: "init",
    value: function(e, t) {

        var n = e.app;
        this._app = n;
        var a = t[HSFPConstants.PluginType.ContextualTools];
        this._propertyBarPlugin = t[HSFPConstants.PluginType.PropertyBar], this._contextualToolsPlugin = a, this.commonUI = t[HSFPConstants.PluginType.CommonUI], this._conditionExecutor = new r.default;
        var o = new HSCore.Util.SignalHook(this);
        this._signalHook = o, o.listen(this._propertyBarPlugin.signalPopulatePropertyBar, this._onPopulatePropertyBarV2)
    }
}, {

key: "_getTagRules",
value: function() {

    return [{

            contentTypesAndCondition: {

                contentTypes: [HSCatalog.ContentTypeEnum.FloorDrain],
                condition: "isDefaultEnvironment"
            },
        initContentTypesAndCondition: {

            contentTypes: [],
            condition: ""
        },
    tagGroups: [{

            condition: "",
            tags: [{

                    tagFieldName: "floor_drain_tag",
                    category: this.tagCategories.memo.id,
                    tagOptions: [{

                            optionValue: "mingzhuang",
                            dispName: ResourceManager.getString("right_property_tag_field_mingzhuang"),
                            needInput: !0,
                            inputField: "floor_drain_degree",
                            inputFieldLabel: ResourceManager.getString("right_property_tag_field_floor_drain_degree"),
                            inputValue: 0,
                            inputValidRegex: "",
                            inputUnit: "%",
                            needOriginValue: !0
                        }, {

                        optionValue: "ancang",
                        dispName: ResourceManager.getString("right_property_tag_field_ancang"),
                        needInput: !0,
                        inputField: "floor_drain_degree",
                        inputFieldLabel: ResourceManager.getString("right_property_tag_field_floor_drain_degree"),
                        inputValue: 0,
                        inputValidRegex: "",
                        inputUnit: "%",
                        needOriginValue: !0
                    }],
            tagOptionType: s.default.Single,
            selectKeys: ["mingzhuang"]
        }]
}]
}, {

contentTypesAndCondition: {

    contentTypes: [HSCatalog.ContentTypeEnum.Window],
    condition: "isDefaultEnvironment"
},
initContentTypesAndCondition: {

    contentTypes: [],
    condition: ""
},
tagGroups: [{

        condition: "",
        tags: [{

                tagFieldName: "window_hole_tag",
                category: this.tagCategories.windowHole.id,
                tagOptions: [{

                        optionValue: "none",
                        dispName: ResourceManager.getString("right_property_tag_field_none")
                    }, {

                    optionValue: "widen_window_hole",
                    dispName: ResourceManager.getString("right_property_tag_field_widen_window_hole"),
                    needInput: !0,
                    inputField: "window_hole_height",
                    inputFieldLabel: ResourceManager.getString("right_property_tag_field_window_hole_height"),
                    inputValue: .002,
                    inputValidRegex: "",
                    inputUnit: "auto"
                }],
        tagOptionType: s.default.Single,
        selectKeys: ["none"]
    }, {

    tagFieldName: "window_tag",
    category: this.tagCategories.window.id,
    tagOptions: [{

            optionValue: "none",
            dispName: ResourceManager.getString("right_property_tag_field_none")
        }, {

        optionValue: "window_stone",
        dispName: ResourceManager.getString("right_property_tag_field_window_stone")
    }, {

    optionValue: "window_with_wood",
    dispName: ResourceManager.getString("right_property_tag_field_window_with_wood")
}, {

optionValue: "window_with_wood_and_cushion",
dispName: ResourceManager.getString("right_property_tag_field_window_with_wood_and_cushion")
}],
tagOptionType: s.default.Single,
selectKeys: ["window_stone"],
icon: d
}, {

tagFieldName: "curtain_tag",
category: this.tagCategories.memo.id,
tagOptions: [{

        optionValue: "none",
        dispName: ResourceManager.getString("right_property_tag_field_none")
    }, {

    optionValue: "hidden_curtain_box",
    dispName: ResourceManager.getString("right_property_tag_field_hidden_curtain_box"),
    needInput: !0,
    inputField: "curtain_box_height",
    inputFieldLabel: ResourceManager.getString("right_property_tag_field_curtain_box_height"),
    inputValue: 0,
    inputValidRegex: "",
    inputUnit: "auto"
}],
tagOptionType: s.default.Single,
selectKeys: ["none"]
}]
}]
}, {

contentTypesAndCondition: {

    contentTypes: [HSCatalog.ContentTypeEnum.SewerPipeRound, HSCatalog.ContentTypeEnum.SewerPipeSquare, HSCatalog.ContentTypeEnum.Flue, HSCatalog.ContentTypeEnum.Riser],
    condition: "isHouseRemodelingEnvironment"
},
initContentTypesAndCondition: {

    contentTypes: [],
    condition: ""
},
tagGroups: [{

        condition: "isArchitecturalInfoPlanMode",
        tags: [{

                tagFieldName: "pipe_tag",
                category: this.tagCategories.memo.id,
                tagOptions: [{

                        optionValue: "none",
                        dispName: ResourceManager.getString("right_property_tag_field_none")
                    }, {

                    optionValue: "fenqipipe",
                    dispName: ResourceManager.getString("right_property_tag_field_fenqipipe")
                }],
        tagOptionType: s.default.Single,
        selectKeys: ["fenqipipe"]
    }]
}]
}, {

contentTypesAndCondition: {

    contentTypes: [HSCatalog.ContentTypeEnum.CustomizedCeiling, HSCatalog.ContentTypeEnum.SmartCustomizedCeiling],
    condition: "isDefaultEnvironment"
},
initContentTypesAndCondition: {

    contentTypes: [HSCatalog.ContentTypeEnum.CustomizedCeiling, HSCatalog.ContentTypeEnum.SmartCustomizedCeiling],
    condition: "isDefaultEnvironment"
},
tagGroups: [{

        condition: "",
        tags: [{

                tagFieldName: "ceiling_bone_tag",
                category: this.tagCategories.mainStructure.id,
                tagOptions: [{

                        optionValue: "none",
                        dispName: ResourceManager.getString("right_property_tag_field_none")
                    }, {

                    optionValue: "light_bone",
                    dispName: ResourceManager.getString("right_property_tag_field_light_bone_fire_prevention")
                }, {

                optionValue: "wood_bone",
                dispName: ResourceManager.getString("right_property_tag_field_wood_bone_fire_prevention")
            }],
    tagOptionType: s.default.Single,
    selectKeys: ["light_bone"],
    icon: d
}, {

tagFieldName: ["ceiling_make_type", "ceiling_stacking_tag"],
category: this.tagCategories.ceilingType.id,
tagOptions: [
    [{

            optionValue: "ceiling_straight_line",
            dispName: ResourceManager.getString("right_property_tag_field_ceiling_straight_line")
        }, {

        optionValue: "ceiling_arc_surface",
        dispName: ResourceManager.getString("right_property_tag_field_ceiling_arc_surface")
    }],
[{

        optionValue: "none",
        dispName: ResourceManager.getString("right_property_tag_field_none")
    }, {

    optionValue: "ceiling_first_level",
    dispName: ResourceManager.getString("right_property_tag_field_ceiling_first_level")
}, {

optionValue: "ceiling_second_level",
dispName: ResourceManager.getString("right_property_tag_field_ceiling_second_level")
}, {

optionValue: "ceiling_first_level_one_stack",
dispName: ResourceManager.getString("right_property_tag_field_ceiling_first_level_one_stack")
}, {

optionValue: "ceiling_second_level_one_stack",
dispName: ResourceManager.getString("right_property_tag_field_ceiling_second_level_one_stack")
}]
],
tagOptionType: s.default.Single,
selectKeys: ["ceiling_straight_line", "none"],
icon: d
}, {

tagFieldName: "ceiling_border_tag",
category: this.tagCategories.border.id,
tagOptions: [{

        optionValue: "l_border",
        dispName: ResourceManager.getString("right_property_tag_field_l_border")
    }, {

    optionValue: "t_border",
    dispName: ResourceManager.getString("right_property_tag_field_t_border")
}, {

optionValue: "none_border",
dispName: ResourceManager.getString("right_property_tag_field_none_border")
}],
tagOptionType: s.default.Multi,
selectKeys: [],
icon: d
}]
}]
}, {

contentTypesAndCondition: {

    contentTypes: [HSCatalog.ContentTypeEnum.Socket],
    condition: "isDefaultEnvironment"
},
initContentTypesAndCondition: {

    contentTypes: [],
    condition: ""
},
tagGroups: [{

        condition: "",
        initCondition: "",
        tags: [{

                tagFieldName: "socket_tag",
                category: this.tagCategories.memo.id,
                tagOptions: [{

                        optionValue: "new_add",
                        dispName: ResourceManager.getString("right_property_tag_field_switch_new_add")
                    }, {

                    optionValue: "existed",
                    dispName: ResourceManager.getString("right_property_tag_field_switch_existed")
                }],
        tagOptionType: s.default.Single,
        selectKeys: ["new_add"]
    }]
}]
}, {

contentTypesAndCondition: {

    contentTypes: [],
    condition: "isRoomAndDefault"
},
initContentTypesAndCondition: {

    contentTypes: [],
    condition: ""
},
tagGroups: [{

        condition: "",
        tags: [{

                tagFieldName: "room_heat_tag",
                category: this.tagCategories.electricalAssembly.id,
                tagOptions: [{

                        optionValue: "none",
                        dispName: ResourceManager.getString("right_property_tag_field_none")
                    }, {

                    optionValue: "floor_heat",
                    dispName: ResourceManager.getString("right_property_tag_field_room_floor_heat")
                }],
        tagOptionType: s.default.Single,
        selectKeys: ["none"],
        icon: d
    }, {

    tagFieldName: "room_fill_cement_mortar_tag",
    category: this.tagCategories.memo.id,
    tagOptions: [{

            optionValue: "none",
            dispName: ResourceManager.getString("right_property_tag_field_none")
        }, {

        optionValue: "room_fill_cement_mortar",
        dispName: ResourceManager.getString("right_property_tag_field_room_fill_cement_mortar")
    }],
tagOptionType: s.default.Single,
selectKeys: ["none"]
}]
}]
}, {

contentTypesAndCondition: {

    contentTypes: [],
    condition: "isRoomAndHouseRemodelingAndArchInfoMode"
},
initContentTypesAndCondition: {

    contentTypes: [],
    condition: ""
},
tagGroups: [{

        condition: "",
        initCondition: "",
        tags: [{

                tagFieldName: "room_tag",
                category: this.tagCategories.memo.id,
                tagOptions: [{

                        optionValue: "none",
                        dispName: ResourceManager.getString("right_property_tag_field_none")
                    }, {

                    optionValue: "fill_region",
                    dispName: ResourceManager.getString("right_property_tag_field_room_fill_region")
                }],
        tagOptionType: s.default.Single,
        selectKeys: ["none"]
    }]
}]
}, {

contentTypesAndCondition: {

    contentTypes: [f, HSCatalog.ContentTypeEnum.WallOpening, HSCatalog.ContentTypeEnum.AdjustableArchWallOpening, HSCatalog.ContentTypeEnum.Door],
    condition: "isRoomAndDoorAndHouseRemodelingAndDemolitionMode"
},
initContentTypesAndCondition: {

    contentTypes: [],
    condition: ""
},
tagGroups: [{

        condition: "",
        initCondition: "",
        tags: [{

                tagFieldName: "room_add_tag",
                category: this.tagCategories.memo.id,
                tagOptions: [],
                tagOptionType: s.default.Input,
                selectKeys: []
            }]
}]
}, {

contentTypesAndCondition: {

    contentTypes: [HSCatalog.ContentTypeEnum.WallOpening, HSCatalog.ContentTypeEnum.AdjustableArchWallOpening, HSCatalog.ContentTypeEnum.Door],
    condition: "isHoleAndHouseRemodelingEnvironment"
},
initContentTypesAndCondition: {

    contentTypes: [],
    condition: ""
},
tagGroups: [{

        condition: "isArchitecturalInfoPlanMode",
        initCondition: "",
        tags: [{

                tagFieldName: ["door_hole_tag", "door_hole_material_tag"],
                category: this.tagCategories.door.id,
                tagOptions: [
                    [{

                            optionValue: "none",
                            dispName: ResourceManager.getString("right_property_tag_field_none")
                        }, {

                        optionValue: "repair_door_hole",
                        dispName: ResourceManager.getString("right_property_tag_field_repair_door_hole")
                    }],
            [{

                    optionValue: "none",
                    dispName: ResourceManager.getString("right_property_tag_field_none")
                }, {

                optionValue: "ousongban_door_hole",
                dispName: ResourceManager.getString("right_property_tag_field_ousongban_door_hole")
            }, {

            optionValue: "daruiban_door_hole",
            dispName: ResourceManager.getString("right_property_tag_field_daruiban_door_hole")
        }]
],
tagOptionType: s.default.Single,
selectKeys: ["none", "none"]
}]
}]
}, {

contentTypesAndCondition: {

    contentTypes: [],
    condition: "isWallAndHouseRemodelingAndArchInfoOrDefaultMode"
},
initContentTypesAndCondition: {

    contentTypes: [],
    condition: ""
},
tagGroups: [{

        condition: "isArchitecturalInfoPlanOrDefaultMode",
        initCondition: "",
        tags: [{

                tagFieldName: "cowall_insulation_tag",
                category: this.tagCategories.cowallInsulation.id,
                tagOptions: [{

                        optionValue: "none",
                        dispName: ResourceManager.getString("right_property_tag_field_none")
                    }, {

                    optionValue: "insulation_to_the_top",
                    dispName: ResourceManager.getString("right_property_tag_field_insulation_to_the_top")
                }],
        tagOptionType: s.default.Single,
        selectKeys: ["none"]
    }]
}]
}, {

contentTypesAndCondition: {

    contentTypes: [f, HSCatalog.ContentTypeEnum.WallOpening, HSCatalog.ContentTypeEnum.AdjustableArchWallOpening, HSCatalog.ContentTypeEnum.Door, HSCatalog.ContentTypeEnum.Window],
    condition: "isWindowAndHouseRemodelingAndDemolitionMode"
},
initContentTypesAndCondition: {

    contentTypes: [],
    condition: ""
},
tagGroups: [{

        condition: "",
        initCondition: "",
        tags: [{

                tagFieldName: "remodel_window_hole_tag",
                category: this.tagCategories.windowHole.id,
                tagOptions: [{

                        optionValue: "none",
                        dispName: ResourceManager.getString("right_property_tag_field_none")
                    }, {

                    optionValue: "remodel_widen_window_hole",
                    dispName: ResourceManager.getString("right_property_tag_field_widen_window_hole"),
                    needInput: !0,
                    inputField: "remodel_window_hole_height",
                    inputFieldLabel: ResourceManager.getString("right_property_tag_field_window_hole_height"),
                    inputValue: .002,
                    inputValidRegex: "",
                    inputUnit: "auto"
                }],
        tagOptionType: s.default.Single,
        selectKeys: ["none"]
    }]
}]
}]
}
}, {

key: "initFloorplan",
value: function(e, t, n) {

    var a = this,
    o = this._getTagRules(),
    i = function(e) {

        for (var i = 0; i < o.length; i++) {

            var r = o[i];
            r.initContentTypesAndCondition  &&  a._isInitContentAndCondition(e, r.initContentTypesAndCondition, t, n)  &&  r.tagGroups.forEach((function(o) {

                var i = !1;
                (o.initCondition  &&  ""  !=  o.initCondition  &&  a._conditionExecutor.evalInitCondition(o.initCondition, e, t, n)  ||  !o.initCondition  ||  o.initCondition  &&  ""  ==  o.initCondition)  &&  (i = !0), i  &&  o.tags.forEach((function(t) {

                    if (e.userDefined  ||  (e.userDefined = {
                    }), e.userDefined[p]  ||  (e.userDefined[p] = {
                }), !e.userDefined[p][t.tagFieldName])
            if (t.tagOptionType  ==  s.default.Single) 1  ==  t.selectKeys.length  &&  (e.userDefined[p][t.tagFieldName] = t.selectKeys[0]);
            else if (t.tagOptionType  ==  s.default.Multi  &&  0  !=  t.selectKeys.length) {

                for (var n = "", a = 0; a < t.selectKeys.length; a++) 0  !=  a  &&  (n  +=  ", "), n  +=  t.selectKeys[a];
                e.userDefined[p][t.tagFieldName] = n
            }
    }))
}))
}
};
e  &&  (e.forEachContent((function(e) {

    i(e)
})), e.forEachRoom((function(e) {

i(e)
})))
}
}, {

key: "_onPopulatePropertyBarV2",
value: function(e) {

    var t = this,
    n = e.data,
    a = this._app.selectionManager.selected(),
    o = this;
    if (!(1  ! ==   a.length  ||  a[0].contentType  &&  a[0].contentType.isTypeOf(HSCatalog.ContentTypeEnum.SmartCustomizedCeiling)))
    for (var i = this._getTagRules(), r = this._app.activeEnvironment, l = this._app.is3DViewActive(), c = function() {

        var e = i[d],
        c = a[0];
        if (e.contentTypesAndCondition  &&  o._isThatContentAndCondition(c, e.contentTypesAndCondition, r, "", l)) {

            var f = [],
            m = [];
            if (e.tagGroups.forEach((function(e) {

                var t = !1;
                (e.condition  &&  ""  !=  e.condition  &&  o._conditionExecutor.evalCondition(e.condition, c, r, "", l)  ||  !e.condition  ||  e.condition  &&  ""  ==  e.condition)  &&  (t = !0), e.tags.forEach((function(e) {

                    var n = {

                        tagFieldName: e.tagFieldName,
                        category: e.category,
                        label: o.tagCategories[e.category].label,
                        tagOptions: e.tagOptions,
                        tagOptionType: e.tagOptionType,
                        selectKeys: e.selectKeys,
                        icon: e.icon
                    };
                if (t  &&  m.push(n), c.userDefined  &&  c.userDefined[p]  &&  Array.isArray(e.tagFieldName)) {

                    var a = {

                        id: e.category,
                        label: o.tagCategories[e.category].label,
                        hasTagField: !0,
                        items: []
                    };
                n.selectKeys = [];
                var i = !0;
                e.tagFieldName.forEach((function(t, o) {

                    c.userDefined[p][t]  &&  e.tagOptions[o].forEach((function(e) {

                        e.optionValue  ==  c.userDefined[p][t]  &&  (n.selectKeys.push(e.optionValue), i  &&  a.items.push(e), "door_hole_tag"  ==  t  &&  "none"  ==  c.userDefined[p][t]  &&  (i = !1))
                    }))
            })), a.items.length ? f.push(a) : n.selectKeys = e.selectKeys
    }
if (c.userDefined  &&  c.userDefined[p]  &&  c.userDefined[p][e.tagFieldName])
if (e.tagOptionType  ==  s.default.Single) e.tagOptions.forEach((function(t) {

    if (t.optionValue  ==  c.userDefined[p][e.tagFieldName]) {

        t.needInput  &&  c.userDefined[p][t.inputField]  &&  (t.inputValue = c.userDefined[p][t.inputField]);
        var a = {

            id: e.category,
            label: o.tagCategories[e.category].label,
            hasTagField: !0,
            items: [t]
        };
    n.selectKeys = [], n.selectKeys = [t.optionValue], f.push(a)
}
t.needInput  &&  (t.inputValue ? t.needOriginValue ? t.textExpression = t.inputValue : t.textExpression = HSApp.Util.UnitFormater.toLengthDisplayString(t.inputValue, o._app.floorplan.displayLengthUnit, o._app.floorplan.displayLengthPrecisionDigits, !1) : t.textExpression = "0")
}));
else if (e.tagOptionType  ==  s.default.Multi) {

    var r = c.userDefined[p][e.tagFieldName].split(", "),
    l = {

        id: e.category,
        label: o.tagCategories[e.category].label,
        hasTagField: !0,
        items: []
    };
n.selectKeys = [], r.forEach((function(t) {

    e.tagOptions.forEach((function(e) {

        e.optionValue  ==  t  &&  (n.selectKeys.push(e.optionValue), l.items.push(e))
    }))
})), f.push(l)
} else if (e.tagOptionType  ==  s.default.Input) {

var u = {

    id: e.category,
    label: o.tagCategories[e.category].label,
    hasTagField: !1,
    items: [c.userDefined[p][e.tagFieldName]]
};
n.tagFieldValue = c.userDefined[p][e.tagFieldName], f.push(u)
}
}))
})), m  &&  m.length > 0) {

var h = {

    placement: "top",
    trigger: "hover",
    imageUrl: "ezhome"   == =  HSApp.Config.TENANT  &&  g,
    text: ResourceManager.getString("right_propertybar_content_tag_help_tip")
},
y = {

    items: f,
    emptyDesc: ResourceManager.getString("right_property_tag_no_add_info")
};
n.push({

    id: "contentTag",
    parentId: "parameter-setting-first-level",
    order: 100,
    type: HSFPConstants.PropertyBarType.SecondLevelNode,
    label: ResourceManager.getString("right_property_tag_add_info"),
    resetItem: {

        text: ResourceManager.getString("right_property_tag_title_edit"),
        onResetClick: function() {

            o._show(m)
        }
},
customizedTitleContent: t.getHelpInfo(h),
items: [{

        id: "tagItems",
        type: HSFPConstants.PropertyBarType.TagItems,
        order: 10,
        getRenderItem: function() {

            return React.createElement(u.default, {

                data: y
            })
    }
}]
})
}
return 1
}
}, d = 0; d < i.length  &&  !c(); d++);
}
}, {

key: "getHelpInfo",
value: function(e) {

    return React.createElement(HSApp.UI.Popover.Heavy, {

        placement: e.placement,
        trigger: e.trigger,
        delay: e.delay,
        delayOpen: e.delayOpen,
        delayClose: e.delayClose,
        imageUrl: e.imageUrl,
        videoUrl: e.videoUrl,
        text: e.text,
        showBtn: e.showBtn,
        onBtnClick: e.onBtnClick,
        btnText: e.btnText,
        linkText: e.linkText,
        linkUrl: e.linkUrl
    }, React.createElement("div", {

    className: "content-tag-help"
}, React.createElement(c.IconfontView, {

showType: "hs_shuxingmianban_jieshi",
hoverType: "hs_shuxingmianban_jieshihover"
})))
}
}, {

key: "_show",
value: function(e) {

    var t, n, a, o = this.commonUI.createDropdownMenu,
    i = {

        items: e,
        selectChange: this._onSelectChange.bind(this)
    },
r = !1;
e.forEach((function(e) {

    e.icon  &&  (r = !0, a = g)
}));
var s = ResourceManager.getString("content_tag_popup_help_tip");
n = {

    windowname: "contentTagDialog",
    title: ResourceManager.getString("right_property_tag_dialog_title_edit"),
    contents: React.createElement(l.default, {

        data: i,
        dropdown: o
    }),
width: 500,
cancellabel: ResourceManager.getString("cancel"),
oklabel: ResourceManager.getString("right_property_tag_dialog_btn_save"),
submitcall: this._applyContentTag.bind(this),
cancelcall: this._cancelCallback.bind(this),
hasHelp: r,
tooltip: "<div><img src='".concat(a, "' class='contentTagTooltip'/><div class='contentTagTooltipText'>").concat(s, "<div></div>"),
popover: {

    placement: "rightT",
    trigger: "hover",
    imageUrl: a,
    text: s
}
}, t = this.commonUI.createPopupwindow(n), this.contentTagMap = {
}, this.activeWindow = ReactDOM.render(t, document.querySelector(".popupcontainer")), this._addLog({

triggerType: "start"
})
}
}, {

key: "_addLog",
value: function(e) {

    var t, n = e.triggerType,
    a = e.validOperation,
    o = this._app.selectionManager.selected()[0],
    i = HSCore.Model,
    r = HSFPConstants.LogGroupTypes.ContentOperation;
    o instanceof i.Opening  ||  o instanceof i.ParametricWindow ? t = "opening" : o instanceof i.Wall ? (t = "wall", r = HSFPConstants.LogGroupTypes.WallOperation) : t = o instanceof i.CustomizedModel ? "diy1.0" : "others";
    var l = {

        description: "编辑附加信息",
        group: r,
        type: t
    };
void 0  ! ==   a  &&  (l.validOperation = a), o instanceof i.Wall  &&  (l.activeSection = HSFPConstants.LogGroupTypes.WallOperation, l.activeSectionName = "墙体操作", l.clicksRatio = {

    id: "editInfo",
    name: "编辑"
}), this._app.userTrackLogger.push("editInfo", l, {

triggerType: n
})
}
}, {

key: "_applyContentTag",
value: function() {

    var e = this._app.selectionManager.selected();
    if (1  ==  e.length) {

        var t = e[0];
        if (!t) return;
        t.userDefined  ||  (t.userDefined = {
        }), t.userDefined[p]  ||  (t.userDefined[p] = {
    });
for (var n = 0, a = Object.keys(this.contentTagMap); n < a.length; n++) {

    var o = a[n],
    i = this.contentTagMap[o],
    r = "";
    if ("number"  ==  typeof i) r = i;
    else if ("string"  ==  typeof i) r = Number.isInteger(i) ? parseInt(i) : i;
    else
    for (var l = 0; l < i.length; l++) 0  !=  l  &&  (r  +=  ", "), r  +=  i[l];
    t.userDefined[p][o] = r
}
}
this._app.signalContextualtoolRefresh.dispatch(), this._app.signalPropertyBarRefresh.dispatch(), this._addLog({

    triggerType: "end",
    validOperation: !0
})
}
}, {

key: "_cancelCallback",
value: function() {

    this._addLog({

        triggerType: "end",
        validOperation: !1
    })
}
}, {

key: "_onSelectChange",
value: function(e, t) {

    this.contentTagMap  ||  (this.contentTagMap = {
    }), this.contentTagMap[e] = t
}
}, {

key: "_isThatContentAndCondition",
value: function(e, t, n, a, o) {

    return this._isThatContent(e, t.contentTypes)  &&  (!t.condition  ||  ""  ==  t.condition  ||  ""  !=  t.condition  &&  this._conditionExecutor.evalCondition(t.condition, e, n, a, o))
}
}, {

key: "_isThatContent",
value: function(e, t) {

    var n = [];
    if (t.forEach((function(e) {

        e  ==  f ? f : n.push(e)
    })), 0  ==  n.length  &&  !e.contentType) return !0;
if (n.length > 0  &&  !e.contentType) return !1;
if (0  ==  n.length  &&  e.contentType) return !1;
var a = !1;
return n.forEach((function(t) {

    e.contentType.isTypeOf(t)  &&  (a = !0)
})), a
}
}, {

key: "_isInitContentAndCondition",
value: function(e, t, n, a) {

    return (0  !=  t.contentTypes.length  ||  null  !=  t.condition  &&  ""  !=  t.condition)  &&  (this._isThatContent(e, t.contentTypes)  &&  (!t.condition  ||  ""  ==  t.condition  ||  ""  !=  t.condition  &&  this._conditionExecutor.evalInitCondition(t.condition, e, n, a)))
}
}])
}()
}
