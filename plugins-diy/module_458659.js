/**
 * Module: module_458659
 * Original ID: 458659
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.metaMiniProcess = function(e, t) {

    if (!e.contentType.isTypeOf(n)) return;
    if (!t.isUserUpload) return;
    var a = ResourceManager.getString("catalog_menu_edit"),
    o = ResourceManager.getString("catalog_menu_rename"),
    i = ResourceManager.getString("catalog_menu_delete");
    e.contextmenu = {

        name: a,
        items: [{

                id: "rename",
                name: o,
                icon: "res/svgs/tiles_modify.svg",
                onclick: function(e, t) {

                    NSMeta.action.edit(e, t)
                }
        },
    {

        id: "delete",
        name: i,
        icon: "res/svgs/tiles_delete.svg",
        onclick: function(t) {

            NSMeta.action.delete(t, e.contentType)
        }
}]
}
},
t.metaProcess = function(e, t) {

    if (!e.contentType.isTypeOf(n)) return e;
    var a = e.userFreeData;
    delete e.userFreeData;
    var o = HSCatalog.Util.getAttribute(t, "CustomizedProductTagUrl");
    if (o  &&  1   == =  o.length) e.customizedProductUrl = o[0];
    else if (a  &&  a.modelInfo  &&  a.model3d) {

        var i = a.modelInfo;
        e.unit = i.unit  ||  "m";
        var r = {

            XLength: HSCore.Util.Unit.ConvertToMeter(e.unit, i.XLength),
            YLength: HSCore.Util.Unit.ConvertToMeter(e.unit, i.YLength),
            ZLength: HSCore.Util.Unit.ConvertToMeter(e.unit, i.ZLength)
        };
    Object.assign(e, r),
    e.webCADDocument = a.model3d,
    a.materialMap  &&  (e.materialMap = a.materialMap, HSCore.Model.CustomizedModel.migrateMetaMaterialMap(e))
} else a  &&  a.parameters  &&  (e.parameters = a.parameters);
e.isScalable = !0;
var l = ResourceManager.getString("catalog_menu_edit"),
s = ResourceManager.getString("catalog_menu_delete");
t.isUserUpload  &&  (e.contextmenu = {

    name: l,
    items: [{

            id: "delete",
            name: s,
            icon: "res/svgs/tiles_delete.svg",
            onclick: function(t) {

                NSMeta.action.delete(t, e.contentType)
            }
    }]
});
return e
};
var n = [HSCatalog.ContentTypeEnum.NewDIYCustomizedFeaturewall,
    HSCatalog.ContentTypeEnum.NewDIYCustomizedCeiling]
}
