/**
 * Module: module_460920
 * Original ID: 460920
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.unGroupButtonEvent = t.showAllEvent = t.rotateXYPlaneEvent = t.replaceEvent = t.lockEvent = t.hideEvent = t.groupButtonEvent = t.flipEvent = t.favButtonEvent = t.duplicateEvent = t.deleteEvent = void 0;
var i = n(635589),
a = n(903596);
t.replaceEvent = function(e) {

    var t = e.entities,
    n = e.app,
    i = e.openOption,
    a = void 0   == =  i ? {
    } : i,
r = t[0],
o = n.cmdManager,
s = function() {

    var e = o.createCommand(HSFPConstants.CommandType.SmartReplaceContent, [r, a]);
    o.execute(e)
};
HSApp.PaintPluginHelper.Util.MixPaintUtil.disconnectFaceGroupWithPrompt([r], void 0, s.bind(undefined))  ||  s()
},
t.flipEvent = function(e) {

    var t = e.entities,
    n = e.app.cmdManager,
    i = n.createCommand(HSFPConstants.CommandType.FlipContent, [t[0]]);
    n.execute(i)
},
t.duplicateEvent = function(e) {

    var t = e.app;
    a.Utils.showDuplicateTip();
    var n = t.cmdManager,
    i = n.createCommand(HSFPConstants.CommandType.Duplicate, [{
        }]);
n.execute(i)
},
t.lockEvent = function(e) {

    var t = e.entities,
    n = HSApp.App.getApp(),
    a = n.transManager,
    r = t.map((function(e) {

        return a.createRequest(HSConstants.RequestType.ChangeFlag, [e, i.HSCore.Model.EntityFlagEnum.freezed, !e.isFlagOn(i.HSCore.Model.EntityFlagEnum.freezed)])
    }), []),
o = a.createRequest(HSConstants.RequestType.Composite, [r]);
a.commit(o),
n.selectionManager.unselectAll()
},
t.hideEvent = function(e) {

    var t = e.entities,
    n = e.app.cmdManager,
    i = n.createCommand(HSFPConstants.CommandType.DisplayContents, [t, !1]);
    n.execute(i),
    n.complete(i)
},
t.deleteEvent = function(e) {

    e.app.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput).actions.deleteSelectedItems()
},
t.favButtonEvent = function(e) {

    var t = e.entities,
    n = e.seekId,
    i = null  ==  t ? void 0 : t[0],
    r = HSApp.App.getApp(),
    o = r.pluginManager.getPlugin(HSFPConstants.PluginType.Favorite),
    s = a.Utils.getFavoriteInfo(i, n),
    l = s.materialChanged,
    u = s.hasSeekId,
    c = s.favAddFlag;
    adskUser.sid ? (l ? o.uploaderModelWithMaterial(i) : u ? o.removeFavorite(n) : o.showPopupGroupPanel(n), r.userTrackLogger.push("favorite.Content", {

        description: "".concat(c ? "取消" : "收藏", "模型seekId: ").concat(n),
        activeSection: "leftmenu",
        type: c ? "remove" : "add",
        group: HSFPConstants.LogGroupTypes.ContentOperation
    }, {
})) : adskUser.openLoginWindow()
},
t.unGroupButtonEvent = function(e) {

    var t = e.entities,
    n = e.app.cmdManager,
    i = n.createCommand(HSFPConstants.CommandType.RemoveGroup, [t[0]]);
    n.execute(i)
},
t.groupButtonEvent = function(e) {

    var t = e.entities,
    n = e.app,
    i = n.cmdManager,
    a = n.selectionManager,
    r = i.createCommand(HSFPConstants.CommandType.AddGroup, [t]);
    i.execute(r);
    var o = r.output;
    o  &&  a.select(o)
},
t.rotateXYPlaneEvent = function(e) {

    var t = e.entities,
    n = e.app.cmdManager,
    a = t[0];
    if (a instanceof i.HSCore.Model.Entity) {

        var r = n.createCommand(HSFPConstants.CommandType.RotateContent, [a, "xy", !1]);
        n.execute(r),
        n.receive("hotkey", {

            delta: 90
        }),
    n.complete()
}
},
t.showAllEvent = function(e) {

    var t = e.app;
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Rightmenu, "toolbar_toggleShowAll", {
    });
var n = t.cmdManager,
i = n.createCommand(HSFPConstants.CommandType.DisplayAllContent);
n.execute(i)
}
}
