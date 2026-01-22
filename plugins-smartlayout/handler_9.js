/**
 * Module: Handler
 * Original ID: 857405
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var i = o(n(332541)),
r = o(n(684190)),
l = o(n(999944)),
s = n(313621),
c = n(634988),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
d = n(985785),
p = o(n(276033)),
g = n(448521);
t.Handler = function() {

    return (0, l.default)((function e() {

        var t = this;
        (0, r.default)(this, e), this._app = void 0, this._catalogPlugin = void 0, this._menuPlugin = void 0, this.imageListRef = void 0, this._userInfoPlugin = void 0, this.openImageList = function(e) {

            var n, o;
            if (null   == =  (n = (o = t._app.environmentManager).setActiveScope)  ||  void 0   == =  n  ||  n.call(o, HSFPConstants.EnvScope.SparkPicImage), t._app.activeEnvironmentId  ==  HSFPConstants.Environment.Default) t._catalogPlugin.toggleCatalog(!1);
            else {

                var a = t._app.pluginManager.getPlugin(HSFPConstants.PluginType.SparkPic);
                null  ==  a  ||  a.hideAppContainer()
            }
        t.imageListRef.current.setDefaultTask(e), t.imageListRef.current.disableView(!1), t._menuPlugin.disableLeftMenu(), t._app.selectionManager.unselectAll(), t._userInfoPlugin.setTheme("black"), t._userInfoPlugin.getUpdateUserInfoSignal().dispatch({
        }), HSApp.App.getApp().userTrackLogger.push(c.userTrackId, {

        description: "进入灵图集",
        group: HSFPConstants.LogGroupTypes.SparkPicAlbum,
        param: {

            env: t._app.activeEnvironmentId
        }
}, {

triggerType: d.LogTriggerType.START
}), LiveHint.changeZIndex(6011)
}, this.quitImageList = function() {

var e, n;
if (t._app.activeEnvironmentId   == =  HSFPConstants.Environment.Default) t._userInfoPlugin.setTheme("light"), t._userInfoPlugin.getUpdateUserInfoSignal().dispatch({
}), t._catalogPlugin.toggleCatalog(!0);
else {

    var o = t._app.pluginManager.getPlugin(HSFPConstants.PluginType.SparkPic);
    null  ==  o  ||  o.showAppContainer()
}
null   == =  (e = (n = t._app.environmentManager).setActiveScope)  ||  void 0   == =  e  ||  e.call(n, ""), t._menuPlugin.enableLeftMenu(), HSApp.App.getApp().userTrackLogger.push(c.userTrackId, {

    description: "退出灵图集",
    group: HSFPConstants.LogGroupTypes.SparkPicAlbum,
    param: {

        env: t._app.activeEnvironmentId
    }
}, {

triggerType: d.LogTriggerType.END
})
}, this._app = HSApp.App.getApp()
}), [{

    key: "init",
    value: function(e) {

        this._catalogPlugin = e[HSFPConstants.PluginType.Catalog], this._menuPlugin = e[HSFPConstants.PluginType.LeftMenu], this._userInfoPlugin = e[HSFPConstants.PluginType.UserInfo], $("#plugin-container").append('<div id="'.concat(c.rootDivId, '"></div>'));
        var t = document.createElement("div");
        t.className = "image-detail", document.getElementById(c.rootDivId).appendChild(t);
        var n = document.createElement("div");
        n.className = "spark-pic-image-browser", document.getElementById(c.rootDivId).appendChild(n), this.imageListRef = (0, u.createRef)(), p.default.render(u.default.createElement(s.App, {

            quitImageList: this.quitImageList,
            ref: this.imageListRef
        }), n)
}
}, {

key: "onDeactive",
value: function() {

    p.default.unmountComponentAtNode(document.getElementById(c.rootDivId))
}
}, {

key: "imageBrowserLite",
value: function(e) {

    return u.default.createElement(g.ImageBrowserLite, (0, i.default)({
    }, e, {

    handleClick: this.openImageList
}))
}
}])
}()
}
