/**
 * Module: FavGroup
 * Original ID: 903370
 * Exports: FavGroup
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.FavGroup = void 0;
var o = i(n(304883)),
a = n(948579),
r = i(n(904624)),
s = i(n(797563)),
l = n(579490);
var c = t.FavGroup = (0, a.connect)((function(e) {

    return {

        defaultFavoriteGroups: e.groupItems
    }
}))((function(e) {

var t = e.defaultFavoriteGroups,
n = e.dispatch,
i = e.handleClick,
a = t.slice(0),
r = {

    fid: void 0,
    name: ResourceManager.getString("new_catalog_all_category"),
    type: 2,
    whetherDefault: 0
};
return a.unshift(r), o.default.createElement(s.default, {

    favoriteGroups: a,
    addFolder: function(e) {

        return HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "create_favorate_folder"), n((0, l.addGroup)(e))
    },
updateName: function(e, t) {

    return n((0, l.updateGroup)(e, t))
},
deleteFolder: function(e, t) {

    return n((0, l.deleteGroup)(e, t))
},
handleClick: i,
favInputMaxLength: 30
})
}));
t.default = function(e) {

    return o.default.createElement(a.Provider, {

        store: r.default
    }, o.default.createElement(c, e))
}
}
