/**
 * Module: module_742749
 * Original ID: 742749
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(578106);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t() {

        return (0, a.default)(this, t),
        u(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "getRemindSignalList",
        value: function() {

            return [{

                    getSignal: function() {

                        var e, t;
                        return null   == =  (e = HSApp.App.getApp())  ||  void 0   == =  e  ||  null   == =  (e = e.pluginManager)  ||  void 0   == =  e  ||  null   == =  (t = e.getPlugin)  ||  void 0   == =  t  ||  null   == =  (t = t.call(e, HSFPConstants.PluginType.Catalog))  ||  void 0   == =  t ? void 0 : t.signalUploadModelClick
                    },
                listen: function(e) {

                    var t, n;
                    if ("search"   == =  (null  ==  e  ||  null   == =  (t = e.data)  ||  void 0   == =  t ? void 0 : t.type));
                    else if ("upload"   == =  (null  ==  e  ||  null   == =  (n = e.data)  ||  void 0   == =  n ? void 0 : n.type)) return {

                        key: "catalog.uploadModel"
                    }
            }
    }, {

    getSignal: function() {

        return HSApp.Catalog.CatalogSignalManager.getInstance().signalCatalogToLog
    },
listen: function(e) {

    if (null  !=  e  &&  e.data) {

        var t = e.data;
        return "search"   == =  t.logType  &&  "text"   == =  t.searchType  &&  "model"   == =  t.targetType ? {

            key: "catalog.searchModel"
        } : void 0
}
}
}, {

getSignal: function() {

    var e;
    return null   == =  (e = HSApp)  ||  void 0   == =  e  ||  null   == =  (e = e.Catalog)  ||  void 0   == =  e  ||  null   == =  (e = e.CatalogSignalManager)  ||  void 0   == =  e  ||  null   == =  (e = e.getInstance())  ||  void 0   == =  e ? void 0 : e.signalMenuItemClick
},
listen: function(e) {

    var t, n, o, a;
    return null  !=  e  &&  null  ! ==   (t = e.data)  &&  void 0  ! ==   t  &&  null  ! ==   (t = t.subMenu)  &&  void 0  ! ==   t  &&  t.id ? {

        key: "catalog.menuItem." + (null  ==  e  ||  null   == =  (o = e.data)  ||  void 0   == =  o  ||  null   == =  (o = o.subMenu)  ||  void 0   == =  o ? void 0 : o.id)
    } : null  !=  e  &&  null  ! ==   (n = e.data)  &&  void 0  ! ==   n  &&  null  ! ==   (n = n.selectCategory)  &&  void 0  ! ==   n  &&  n.id ? {

    key: "catalog.selectCategory." + (null  ==  e  ||  null   == =  (a = e.data)  ||  void 0   == =  a  ||  null   == =  (a = a.selectCategory)  ||  void 0   == =  a ? void 0 : a.id)
} : void 0
}
}]
}
}])
}(c.RemindSignalHandle)
}
