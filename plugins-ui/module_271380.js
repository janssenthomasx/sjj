/**
 * Module: module_271380
 * Original ID: 271380
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = i(n(684190)),
    a = i(n(999944)),
    r = i(n(126007)),
    s = i(n(474653)),
    l = i(n(713688)),
    c = i(n(690294)),
    u = i(n(205519)),
    d = i(n(753130));

    function p(e, t, n) {

        return t = (0, s.default)(t),
        (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var f = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = p(this, t, [{

                name: "Favorite plugin",
                description: "provide favorite component for floorplan",
                dependencies: ["hsw.plugin.signin.Plugin"]
            }]))._handler = new u.default,
    e
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, o, a, r, c;
            (i = t, o = "onActive", a = this, r = 3, c = (0, l.default)((0, s.default)(1 & r ? i.prototype : i), o, a), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(a, e)
            } : c)([e]), this._handler.init({

            app: e.app,
            dependencies: n
        })
}
}, {

key: "onDeactive",
value: function() {

    this._handler.cleanup()
}
}, {

key: "showPopupGroupPanel",
value: function(e, t, n, i) {

    return this._handler.showPopupGroupPanel(e, t, n, i)
}
}, {

key: "getUserFavorites",
value: function() {

    return this._handler.getFavoritesByUser()
}
}, {

key: "getFavoritesData",
value: function() {

    return this._handler.favoritesData
}
}, {

key: "getFavoritesTopicData",
value: function() {

    return this._handler.favoritesTopicData
}
}, {

key: "getFavoriteIds",
value: function() {

    return this._handler.getFavoriteIds()
}
}, {

key: "getFavoriteTopicIds",
value: function() {

    return this._handler.getFavoriteTopicIds()
}
}, {

key: "getStore",
value: function() {

    return this._handler.getStore()
}
}, {

key: "addFavorite",
value: function(e, t, n, i) {

    return this._handler.addFavorite(e, t, n, i)
}
}, {

key: "removeFavorite",
value: function(e) {

    return this._handler.removeFavorite(e)
}
}, {

key: "updateFavorite",
value: function(e) {

    return this._handler.updateFavorite(e)
}
}, {

key: "topicFavBatchMove",
value: function(e) {

    return this._handler.topicFavBatchMove(e)
}
}, {

key: "addFavoritesTopic",
value: function(e) {

    return this._handler.addFavoritesTopic(e)
}
}, {

key: "deleteFavoritesTopic",
value: function(e) {

    return this._handler.deleteFavoritesTopic(e)
}
}, {

key: "hiddenGroupPanelSinal",
value: function() {

    return d.default.signalHiddenGroupPanel
}
}, {

key: "getCurrentSelectedItem",
value: function(e) {

    return d.default.requestAllGroupItems(e)
}
}, {

key: "getGroupPanel",
value: function() {

    return this._handler.getGroupPanel()
}
}, {

key: "favContainer",
get: function() {

    return this._handler.favContainer
}
}, {

key: "favTopicContainer",
get: function() {

    return this._handler.favTopicContainer
}
}, {

key: "favGroupContainer",
get: function() {

    return this._handler.favGroupContainer
}
}, {

key: "getGroupListPanel",
value: function() {

    return this._handler.getGroupListPanel()
}
}, {

key: "changeTemplateFavoriteStatus",
value: function(e) {

    return this._handler.changeTemplateFavoriteStatus(e)
}
}, {

key: "getTemplateFavoriteId",
value: function(e) {

    return this._handler.getTemplateFavoriteId(e)
}
}, {

key: "initMerchantFavIds",
value: function() {

    return this._handler.initMerchantFavIds()
}
}, {

key: "handleMerchantFav",
value: function(e, t, n) {

    return this._handler.handleMerchantFav(e, t, n)
}
}, {

key: "getAllMerchantFavIds",
value: function() {

    return this._handler.allMerchantFavIds
}
}, {

key: "setCustomFavData",
value: function(e) {

    this._handler.setCustomFavData(e)
}
}, {

key: "getCustomFavData",
value: function() {

    return this._handler.customFavData
}
}, {

key: "requestAllGroupItems",
value: function(e) {

    return this._handler.requestAllGroupItems(e)
}
}, {

key: "uploaderModelWithMaterial",
value: function(e) {

    this._handler.uploaderModelWithMaterial(e)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Favorite, f)
}
