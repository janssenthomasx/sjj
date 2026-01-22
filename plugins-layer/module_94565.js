/**
 * Module: module_94565
 * Original ID: 94565
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.wainScot = t.customizedPMInstanceModel = t.customizedModel = void 0;
var a = i(n(797560)),
r = n(230269),
o = n(635589),
s = n(82652),
l = n(903596),
u = n(460920);

function c(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function d(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? c(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.wainScot = {

    name: "wainScot",
    isApplied: function(e) {

        return e.some((function(e) {

            return e  &&  e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)
        }))
},
getItems: function(e) {

    return e.entities.length > 1 ? [] : [(0, r.getDuplicateItem)(e),
        (0, r.getLockItem)(e),
        (0, r.getHideItem)(e),
        (0, r.getDeleteItem)(e),
        d(d({
        }, (0, r.getReplaceItem)(e)), {
    }, {

    onClick: function() {

        (0, u.replaceEvent)(d(d({
        }, e), {
    }, {

    openOption: {

        isWainScot: !0
    }
}))
}
}),
(0, r.getFlipItem)(e)]
}
},
t.customizedModel = {

    name: "customizedModel",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof o.HSCore.Model.CustomizedModel
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.app,
    i = t[0],
    a = [(0, r.getLockItem)(e),
        (0, r.getHideItem)(e),
        (0, r.getDeleteItem)(e)];
    return i.isFlagOff(o.HSCore.Model.EntityFlagEnum.freezed)  &&  a.push((0, r.getDuplicateItem)(e)),
    t.length > 1  ||  (i.isFlagOff(o.HSCore.Model.EntityFlagEnum.freezed)  &&  (i  &&  i.metadata  &&  i.metadata.categories  &&  0  ! ==   i.metadata.categories.length  &&  a.push(d(d({
    }, (0, r.getReplaceItem)(e)), {
}, {

onClick: function() {

    (0, u.replaceEvent)(d(d({
    }, e), {
}, {

openOption: {

    customizedmodel: !0
}
}))
}
})), a.push((0, r.getFlipItem)(e))), !l.Utils.isMoldingSelected()  &&  a.push({

id: "editMaterialButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 10,
src: "edit_material",
label: ResourceManager.getString("customizedtiles_edit_material"),
onClick: function() {

    n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedModeling).onUIAddMaterialBtnClk()
}
}), (i.contentType  &&  i.metadata.creator   == =  adskUser.uid  ||  i.creator   == =  adskUser.uid)  &&  a.push(d(d({
}, r.favoriteRemove), {
}, {

id: "saveCustomizedModelButton",
onClick: function() {

    var e = n.selectionManager.selected(!0)[0],
    t = n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedModeling);
    t  &&  t.uploadCustomizedContent(e)
}
})), !l.Utils.isMoldingSelected()  &&  !l.Utils.isParametricopeningSelected()  &&  a.push({

id: "editFeatureWallButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 20,
src: s.SvgMap.editModeling,
label: ResourceManager.getString("plugin_right_propertybar_edit_model"),
onClick: function() {

    n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedModeling).onUIEditBtnClk()
}
})),
a
}
},
t.customizedPMInstanceModel = {

    name: "customizedPMInstanceModel",
    isApplied: function(e) {

        return e.some((function(e) {

            return e instanceof o.HSCore.Model.CustomizedPMInstanceModel
        }))
},
getItems: function(e) {

    var t = e.entities,
    n = e.app,
    i = t[0],
    a = [(0, r.getLockItem)(e),
        (0, r.getHideItem)(e),
        (0, r.getDeleteItem)(e)];
    return i.isFlagOff(o.HSCore.Model.EntityFlagEnum.freezed)  &&  a.push(d(d({
    }, r.duplicate), {
}, {

onClick: function() {

    l.Utils.showDuplicateTip();
    var e = n.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput),
    i = n.cmdManager.createCommand(HSFPConstants.CommandType.CopyCustomizedPMInstanceModel, [t, "leftmenu", e]);
    n.cmdManager.execute(i)
}
})),
t.length > 1  ||  ((i.contentType  &&  i.metadata.creator   == =  adskUser.uid  ||  i.creator   == =  adskUser.uid)  &&  a.push(d(d({
}, r.favoriteRemove), {
}, {

id: "saveCustomizedModelButton",
onClick: function() {

    var e = n.selectionManager.selected(!0)[0],
    t = n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedPm);
    t  &&  t.uploadCustomizedContent(e)
}
})), !l.Utils.isMoldingSelected()  &&  !l.Utils.isParametricopeningSelected()  &&  a.push({

id: "editFeatureWallButton",
type: PropertyBarControlTypeEnum.imageButton,
order: 20,
src: s.SvgMap.editModeling,
label: ResourceManager.getString("plugin_right_propertybar_edit_model"),
onClick: function() {

    n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedPm).onUIEditBtnClk()
},
getBenefitAmount: function() {

    var e, t = n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedPm);
    return null  ==  t  ||  null   == =  (e = t.getBenefitAmount)  ||  void 0   == =  e ? void 0 : e.call(t)
},
showMarketModal: function() {

    var e, t = n.pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedPm);
    return null  ==  t  ||  null   == =  (e = t.showMarketModal)  ||  void 0   == =  e ? void 0 : e.call(t)
}
})),
a
}
}
}
