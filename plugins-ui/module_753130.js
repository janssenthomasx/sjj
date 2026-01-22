/**
 * Module: module_753130
 * Original ID: 753130
 */

function(e, t, n) {

    var i = n(796219),
    o = n(751224);
    e.exports = {

        signalHiddenGroupPanel: new HSCore.Util.Signal(this),
        signalAddGroup: new HSCore.Util.Signal(this),
        parseURL: function(e) {

            var t = "res/" + e;
            return /\.(gif|jpg|jpeg|png|svg|SVG|GIF|JPG|PNG)$/.test(e)  &&  (t = "res/img/" + e),
            ResourceManager.parseURL(t, "./plugin/favorite/")
        },
    getEACustomScopeId: function() {

        var e = "";
        if ("tpzz"   == =  HSApp.App.getApp().environmentManager.activeEnvironmentId) {

            var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts);
            e = t  &&  t.getLibraryId()
        }
    return e
},
getLimitedFavFolders: function(e, t, n, i) {

    var o = this.getEACustomScopeId(),
    a = {

        type: e,
        pageNum: t,
        pageSize: n,
        sourceId: i,
        whetherDefault: 3
    };
return a = o ? Object.assign(a, {

    scopeId: o
}) : a,
NWTK.mtop.Catalog.getFavFolders({

    data: a
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t  &&  t.items  &&  t.total ? t : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
},
requestAllGroupItems: function(e) {

    var t = this,
    n = 1e3;
    return this.getLimitedFavFolders(2, 1, n, e).then(function() {

        var e = o(i.mark((function e(o) {

            var a, r, s, l, c, u, d, p;
            return i.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (a = o.items, r = o.total, s = a, !(r > n)) {

                        e.next = 6;
                        break
                    }
                l = Math.ceil(r / n), c = 2;
                case 1:
                if (!(c  <=  l)) {

                    e.next = 6;
                    break
                }
            return e.prev = 2, e.next = 3, t.getLimitedFavFolders(2, c, n);
            case 3:
            u = e.sent, d = u.items, s = s.concat(d), e.next = 5;
            break;
            case 4:
            return e.prev = 4, p = e.catch(2), e.abrupt("return", Promise.reject(p));
            case 5:
            c++, e.next = 1;
            break;
            case 6:
            return e.abrupt("return", s);
            case 7:
            case "end":
            return e.stop()
        }
}), e, null, [
[2, 4]
])
})));
return function(t) {

    return e.apply(this, arguments)
}
}())
},
addGroupItem: function(e) {

    return NWTK.mtop.Catalog.addFavFolder({

        data: {

            name: e,
            type: 2
        }
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
},
deleteGroup: function(e) {

    return NWTK.mtop.Catalog.deleteFavFolder({

        data: {

            favoritesId: e
        }
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
},
updateGroup: function(e, t) {

    return NWTK.mtop.Catalog.updateFavFolder({

        data: {

            favoritesId: e,
            name: t
        }
}).then((function(e) {

var t = e.data;
return e  &&  e.ret[0].includes("SUCCESS")  &&  t ? t : Promise.reject(t)
})).catch((function(e) {

return Promise.reject(e)
}))
},
isDuplicateInName: function(e, t, n) {

    return e.some((function(e) {

        var i = e.name;
        return (t   == =  i  ||  t   == =  ResourceManager.getString("favorite_all_group"))  &&  t  ! ==   n
    }))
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
dataURLtoFile: function(e) {

    for (var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "file", n = e.split(", "), i = n[0].match(/:(.*?);/)[1], o = i.split("/")[1], a = atob(n[1]), r = a.length, s = new Uint8Array(r); r--;) s[r] = a.charCodeAt(r);
    return new File([s], "".concat(t, ".").concat(o), {

        type: i
    })
}
}
}
