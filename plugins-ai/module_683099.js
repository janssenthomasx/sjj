/**
 * Module: module_683099
 * Original ID: 683099
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(420799)),
i = a(n(797560)),
r = a(n(416996)),
l = n(518193),
s = n(635589),
c = n(500992);

function u(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}
t.default = function(e) {

    return function(t) {

        var n = (0, r.default)(t, 3),
        a = n[0],
        p = n[1],
        d = void 0   == =  p ? {
        } : p,
    g = n[2],
    f = function(e) {

        for (var t = 1; t < arguments.length; t++) {

            var n = null  !=  arguments[t] ? arguments[t] : {
            };
        t % 2 ? u(Object(n), !0).forEach((function(t) {

            (0, i.default)(e, t, n[t])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : u(Object(n)).forEach((function(t) {

        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
    }))
}
return e
}({

excludeType: HSCatalog.CategoryTypeEnum.SC_Replace_Exclude,
customerCategories: [],
query: {
}
}, d),
m = function() {

    return l.HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.ConcealedWorkV2
},
h = function(e) {

    return [s.HSCore.Model.DAssembly,
        s.HSCore.Model.DContent,
        s.HSCore.Model.DExtruding,
        s.HSCore.Model.DSweep,
        s.HSCore.Model.DMolding].some((function(t) {

        return e instanceof t
    }))  ||  e instanceof s.HSCore.Model.Group  &&  e.members.some(h)
},
y = function(e) {

    var t,
    n;
    return !!e  &&  (e instanceof s.HSCore.Model.Content  &&  (!!s.HSCore.Util.Content.isFurnitureLight(e)  ||  !(e instanceof s.HSCore.Model.PModel  ||  e instanceof s.HSCore.Model.PAssembly)  &&  (!h(e)  &&  (!e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.BuildElement, HSCatalog.ContentTypeEnum.ext_ncustomized, HSCatalog.ContentTypeEnum.ext_customized, HSCatalog.ContentTypeEnum.BackgroundWallUnit])  &&  !(s.HSCore.Util.Content.isDiy1Content(e)  ||  s.HSCore.Util.Content.isConcealedWorkContent(e)  ||  s.HSCore.Util.Content.isCustomizedFeatureModel(e)  ||  s.HSCore.Util.Content.isOpening(e)  ||  s.HSCore.Util.Content.isWindow(e)  ||  s.HSCore.Util.Content.isKnob(e)  ||  null  ! ==   (t = (n = s.HSCore.Util.Content).isParametricOpening)  &&  void 0  ! ==   t  &&  t.call(n, null  ==  e ? void 0 : e.metadata))))))
};
if (a  &&  a.metadata  &&  a.metadata.categories) {

    var v = a.metadata.categories[0],
    C = a.metadata.seekId  ||  a.metadata.id,
    _ = {

        height: Number(a.metadata.ZLength).toFixed(3),
        length: Number(a.metadata.XLength).toFixed(3),
        width: Number(a.metadata.YLength).toFixed(3)
    };
Object.assign(f, {

    customerCategories: [],
    query: {

        categoryId: v,
        seekId: C
    },
sceneType: null  !=  f  &&  f.sceneType ? f.sceneType : m() ? l.HSApp.Catalog.DataConfig.SceneType.Concealedwork : l.HSApp.Catalog.DataConfig.SceneType.Model,
mydata: {

    types: [HSCatalog.CategoryTypeEnum.UploadModel3D, HSCatalog.CategoryTypeEnum.MyFavorites, "aimodeler"],
    modelSearchFilter: {

        sceneType: m() ? l.HSApp.Catalog.DataConfig.SceneType.Concealedwork : l.HSApp.Catalog.DataConfig.SceneType.Model
    }
},
modelSize: _
}),
a.contentType.isTypeOf([HSCatalog.ContentTypeEnum.Electric, HSCatalog.ContentTypeEnum.Water]) ? Object.assign(f, {

    types: HSCatalog.CategoryTypeEnum.ext_replace_water_electric
}) : Object.assign(f, {

excludeType: HSCatalog.CategoryTypeEnum.SC_Replace_Exclude
});
var S = l.HSApp.Catalog.DataConfig.TreeIdEnum;
s.HSCore.Util.Content.isConcealedWorkContent(a) ? g = l.HSApp.Config.CONCEALEDWORK_CATEGORY_TREE_ID : (!g  ||  g   == =  S.GeneralCategoryRoot  ||  a instanceof s.HSCore.Model.ParametricOpening  ||  a instanceof s.HSCore.Model.NCPBackgroundWallUnit  ||  a instanceof s.HSCore.Model.NCustomizedParametricBackgroundWall  ||  a instanceof s.HSCore.Model.ParametricContentBase)  &&  Object.assign(f, {

    replaceScene: "general"
}),
a instanceof s.HSCore.Model.ParametricOpening  &&  (a.metadata.isFromEnterprise ? f.sceneType = "hardcover_params_backdrop_product" : f.entFolderListSceneType = "hardcover_params_backdrop_hide")
}
var b = function(e) {

    return e  &&  e._host  &&  e._host instanceof s.HSCore.Model.PAssembly
},
M = function(e, t, n) {

    if (!y(a)) return !1;
    var i = function(e) {

        var t = l.HSApp.App.getApp().floorplan.scene.activeLayer,
        n = e.seekId,
        a = Object.values(t.children  ||  []).filter((function(e) {

            return e.seekId   == =  n
        })),
    o = e.id;
    return a.filter((function(e) {

        return e.id  ! ==   o
    }))
}(e);
return i.length > 0  &&  (MessageBox.create().show(void 0, {

    title: ResourceManager.getString("furnish_replace_to_same_models"),
    content: ResourceManager.getString("furnish_replace_to_same_models_tips"),
    enableCheckbox: !1,
    okButtonContent: ResourceManager.getString("setting_ok"),
    cancelButtonContent: ResourceManager.getString("cancel"),
    hideCancelButton: !1,
    mask: !1,
    onOk: function() {

        i.forEach((function(e) {

            var a = n.createRequest(HSFPConstants.RequestType.ReplaceProduct, [e].concat((0, o.default)(t)));
            n.commit(a)
        })), P(i, t[0])
}
}), !0)
},
P = function(e, t, n) {

    if (!x(e, t, n)) {

        var a = ResourceManager.getString("successfully_replace");
        c.Message.success(a, {

            duration: 4e3
        })
}
},
x = function(e, t, n) {

    if (!l.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock")) {

        if (!(n  &&  n instanceof s.HSCore.Model.ParametricContentBase)) {

            if (a instanceof s.HSCore.Model.NCPBackgroundWallUnit  ||  a instanceof s.HSCore.Model.NCustomizedParametricBackgroundWall) try {

                for (var o = 0; o < e.length; o++) {

                    var i,
                    r,
                    c,
                    u,
                    p = e[o],
                    d = p.parameters.isAutoFit,
                    g = p.parameters.targetFaceInfo,
                    f = d ? null  ==  g  ||  null   == =  (i = g.outer)  ||  void 0   == =  i ? void 0 : i.slice(0) : null  ==  g  ||  null   == =  (r = g.newOuter)  ||  void 0   == =  r ? void 0 : r.slice(0);
                    if (!f) return !1;
                    var m = p.getInfoByOuter(f, void 0),
                    h = {

                        W: null  ==  m  ||  null   == =  (c = m.wdh)  ||  void 0   == =  c ? void 0 : c.W,
                        H: null  ==  m  ||  null   == =  (u = m.wdh)  ||  void 0   == =  u ? void 0 : u.H,
                        D: d ? void 0 : 1e3 * p.YSize
                    };
                return a.isSizeInRangeByMeta(t, h)  ||  LiveHint.show(ResourceManager.getString("plugin_parametric_background_limittip"), 5e3, void 0, {

                    canclose: !0,
                    status: LiveHint.statusEnum.warning
                }),
            !0
        }
} catch (e) {
}
return !1
}
var y = e[0],
v = {

    W: 1e3 * y.XSize,
    D: 1e3 * y.YSize,
    H: 1e3 * y.ZSize
};
n.isSizeInRange(v)  ||  LiveHint.show(ResourceManager.getString("plugin_parametric_background_limittip"), 5e3, void 0, {

    canclose: !0,
    status: LiveHint.statusEnum.warning
})
}
},
w = {

    productSelectedHandler: function(e, t) {

        var n = e,
        o = t.selectionManager,
        i = o.selected()[0],
        r = !b(a);
        if ((i  &&  r  &&  (a = i), e.data  &&  s.HSCore.Util.Content.isParametricOpening(e.data))  &&  (n = e.data, i instanceof s.HSCore.Model.ParametricOpening  &&  s.HSCore.Model.ParametricOpening.getWindowType(n)  ! ==   i.getWallType())) {

            var c = ResourceManager.getString("plugin_parametricopening_replace_type_differance");
            return void LiveHint.show(c, 5e3, void 0, {

                status: "warning"
            })
    }
a.setFlagOff(s.HSCore.Model.ContentFlagEnum.replace, !0);
var u = t.transManager,
p = {

    isSmartReplace: !0
};
s.HSCore.Util.Content.isParametricOpening(n)  &&  (p.depMates = e.depMates);
var d = u.createRequest(HSFPConstants.RequestType.ReplaceProduct, [a, n, p]),
g = u.commit(d);
if (g  &&  r) {

    var f = M(a, [n, p], u);
    a = g,
    o.select(a),
    a.setFlagOn(s.HSCore.Model.ContentFlagEnum.replace, !0),
    f  ||  P([i], n, a)
}
if (g) {

    var m = d.getRemovedSoftCloth();
    if (m.length > 0) MessageBox.create(ResourceManager.getString("plugin_contextualtools_msgbox_simulate_confirm"), [ResourceManager.getString("cancel"), ResourceManager.getString("messageDialog_OK")], 1, {

        title: ResourceManager.getString("plugin_contextualtools_msgbox_simulate_title")
    }).show((function(e) {

    0   == =  e  &&  m.forEach((function(e) {

        l.HSApp.Util.SoftCloth.simulateCloth(e, {

            host: g
        })
}))
}))
}
},
panelShownHandler: function() {

    var t = l.HSApp.App.getApp().selectionManager.selected()[0];
    t  &&  !b(a)  &&  (a = t),
    a.setFlagOn(s.HSCore.Model.ContentFlagEnum.replace, !0);
    var n = e.getStatusBarControlById("replaceButton");
    n  &&  n.update({

        isActive: !0
    })
},
panelHiddenHandler: function() {

    var t = l.HSApp.App.getApp().selectionManager,
    n = t.selected()[0];
    n  &&  !b(a)  &&  (a = n),
    a.setFlagOff(s.HSCore.Model.ContentFlagEnum.replace, !0);
    var o = e.getStatusBarControlById("replaceButton");
    o  &&  o.update({

        isActive: !1
    }),
t.unselect(a)
},
undoRedoHandler: function(e, t) {

    if (e  &&  e.type   == =  HSFPConstants.RequestType.ReplaceProduct) {

        var n = l.HSApp.App.getApp().selectionManager;
        a = t ? e.result : e.oldContent,
        n.select(a),
        a.setFlagOn(s.HSCore.Model.ContentFlagEnum.replace, !0)
    }
}
};
return y(a)  &&  (f.unclosedAreaElements = [".homestyler-modal-content-wrapper"]),
[f,
    w,
    g]
}
}
}
