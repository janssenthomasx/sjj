/**
 * Module: Utils
 * Original ID: 936885
 * Exports: Utils
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Utils = void 0;
var a = n(635589),
o = n(118374),
i = new Map,
r = [],
l = t.Utils = {

    setRoomAttribute: function(e, t) {

        this[e] = t
    },
getRoomNameAttribute: function(e, t) {

    if (this[e]) {

        var n;
        return (n = this[e].values.find((function(e) {

            if (e.id   == =  t) return !0
        })))  &&  n.value  ||  t
}
},
setPublicStylerFilter: function(e, t) {

    i[e] = t
},
getPublicStylerFilter: function(e) {

    return i[e]
},
findCategoryById: function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    a = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    if (t  &&  e)
    for (var o = function(e) {

        if (e.id   == =  t) return e;
        var i = e.categories;
        if (i)
        for (var r = 0; r < i.length; r++) {

            if (!n  &&  i[r].attributes) {

                var l = i[r].attributes.filter((function(e) {

                    return "attr-aliance"   == =  e.id
                }));
            if (l  &&  l.length > 0) continue
        }
    if (!a  &&  i[r].attributes) {

        var s = i[r].attributes.filter((function(e) {

            return "attr-activity-pool-id"   == =  e.id  ||  "attr-activity-pool-id"   == =  e.typeId
        }));
    if (s  &&  s.length > 0) continue
}
var c = o(i[r]);
if (c) return c
}
}, i = 0; i < e.length; i++) {

if (!a) {

    var r = e[i].attributes  &&  e[i].attributes.filter((function(e) {

        return "attr-activity"   == =  e.id
    }));
if (r  &&  r.length > 0) continue
}
var l = o(e[i]);
if (l) return l
}
},
getSelectedCategoryV1: function(e) {

    var t = [];
    return this.getSelectedCategoryPathV1(null  ==  e ? void 0 : e[0], t),
    t
},
getSelectedCategoryPathV1: function(e, t) {

    return e  &&  t.push(e),
    !!(null  !=  e  &&  e.categories  &&  (null  ==  e ? void 0 : e.categories.length) > 0)  &&  (this.getSelectedCategoryPathV1(e.categories[0], t), !0)
},
filterCategories: function(e, t) {

    var n = this,
    a = t  &&  t.notFilter ? e : this.filterByTypes(e),
    o = this.getSelectedCategory(a[0], t),
    i = [];
    return a.forEach((function(e) {

        var a = e.length > 0 ? n.getRelatedCategories(o, t, e) : e;
        i.push(a)
    })),
{

    categoriesResult: i,
    selectedCategory: o
}
},
filterByTypes: function(e) {

    var t = this,
    n = [];
    return e.forEach((function(e) {

        r = [], e.forEach(t.filterAndBuildCategories), n.push(r)
    })),
n
},
filterAndBuildCategories: function(e) {

    e.categories  &&  "55d5456e-a5d9-4725-970d-1404f8a8f6ab"  ! ==   e.id  &&  !e.categoryTypes.includes(a.HSCatalog.CategoryTypeEnum.NewProductPage)  &&  (r = r.concat(0   == =  e.categories.length  ||  e.categoryTypes.includes(a.HSCatalog.CategoryTypeEnum.MyFavorites)  &&  1  ! ==   e.categories.length  ||  e.categoryTypes.includes(a.HSCatalog.CategoryTypeEnum.Merchant)  ||  e.categoryTypes.includes(a.HSCatalog.CategoryTypeEnum.PrivateCatalog) ? e : e.categories))
},
getRelatedCategories: function(e, t, n) {

    var a,
    o,
    i = HSApp.App.getApp(),
    r = i.cmdManager.current,
    s = i.activeEnvironmentId,
    c = [],
    u = e.length;
    (l.isReplaceModelCmd()  ||  s   == =  HSFPConstants.Environment.CustomizedModeling)  &&  u  >=  2  &&  (c = e[u - 2].categories),
    0   == =  (null   == =  (a = c)  ||  void 0   == =  a ? void 0 : a.length)  &&  u > 0  &&  "hsw.cmd.customizemodel.CmdChangeParametricOpeningMeta"   == =  (null  ==  r ? void 0 : r.type)  &&  (c = [null  ==  e ? void 0 : e[u - 1]]),
    0   == =  (null   == =  (o = c)  ||  void 0   == =  o ? void 0 : o.length)  &&  u > 0  &&  "hsw.cmd.customizemodel.CmdChangeParametricOpeningMeta"   == =  (null  ==  r ? void 0 : r.type)  &&  (c = [null  ==  e ? void 0 : e[u - 1]]);
    var p = this.getRelatedCategoriesRes(e, c);
    return p.length ? p : n
},
getRelatedCategoriesRes: function(e, t) {

    var n = t;
    if ("u6tklt3u60yg"   == =  HSCore.Doc.FloorplanMeta.magic) {

        var a = e.filter((function(e) {

            return "5be1accc-34b8-314e-9992-4b6c2e281b84"   == =  e.id
        }));
    null  !=  a  &&  a.length  &&  (n = t.filter((function(e) {

        return "43b5283e-18c8-3f39-9203-f00d281a1e3c"  ! ==   (null  ==  e ? void 0 : e.id)
    })))
}
return n
},
getSelectedCategory: function(e, t) {

    var n = [];
    return e instanceof Array  ||  (e = [e]),
    t  &&  t.query  &&  t.query.categoryId  &&  this.getEntryCategoryById(t.query.categoryId, e, n),
    n
},
getEntryCategoryById: function(e, t, n) {

    if (e) {

        for (var a = t.length, o = 0; o < a; o++) {

            var i = t[o];
            if (i  &&  i.id   == =  e) return n.push(i),
            !0;
            if (i  &&  i.categories  &&  i.categories.length > 0) {

                if (n.push(i), this.getEntryCategoryById(e, i.categories, n)) return !0;
                n.pop(i)
            }
    }
return !1
}
},
getUserSessionId: function() {

    var e = adskUser.getUserSessionId();
    return e ? Promise.resolve(e) : Promise.reject("not loggedin")
},
getRefRect: function(e, t) {

    return e  &&  e.current ? e.current.getBoundingClientRect()[t] : 0
},
calcHeight: function(e, t, n) {

    for (var a = 0, o = 0, i = 0; i < t.length; i++) a  +=  this.getRefRect(t[i], e);
    for (var r = 0; r < n.length; r++) o  +=  this.getRefRect(n[r], e);
    return a - o
},
addFavoriteTopic: function(e) {

    return NWTK.mtop.Catalog.addFavoriteTopic({

        data: {

            sourceId: e,
            favoritesType: 4
        }
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t  ||  {
} : Promise.reject()
})).catch((function(e) {

return Promise.reject(e)
}))
},
getFavTopicFolderId: function() {

    return NWTK.mtop.Catalog.getFavTopicFolderId({

        data: {

            whetherDefault: 0,
            favoritesType: 4
        }
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t : Promise.reject()
})).catch((function(e) {

return Promise.reject(e)
}))
},
isReplaceModelCmd: function() {

    var e = HSApp.App.getApp().cmdManager.current,
    t = null  ==  e ? void 0 : e.type;
    return t   == =  HSFPConstants.CommandType.SmartReplaceContent  ||  "hsw.cmd.customizemodel.CmdChangeSmartMoldingType"   == =  t  ||  "hsw.cmd.customizemodel.CmdChangeMoldingType"   == =  t
},
getModelRecovery: function() {

    return l.isReplaceModelCmd()  &&  HSApp.App.getApp().activeEnvironmentId   == =  HSFPConstants.Environment.Default
},
showMakeCustomMenuRedPoint: function() {

    return "true"   == =  (localStorage.getItem(o.HSCatalogMenuRecordKey.NEW_STATUS_FOR_CUSTOMIZE_CW)  ||  "true")
},
showMenuItemNewIcon: function(e) {

    return "true"   == =  (localStorage.getItem(e)  ||  "true")
},
recordHideMenuItemNewIcon: function(e) {

    localStorage.setItem(e, "false")
}
}
}
