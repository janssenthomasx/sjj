/**
 * Module: module_471313
 * Original ID: 471313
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
    u = i(n(160802)),
    d = n(55766);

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

        return (0, o.default)(this, t),
        p(this, t, [{

                name: "ezhome floor plan collection plugin",
                description: "provide floor plan collection for user to use when they start to design",
                dependencies: [HSFPConstants.PluginType.Toolbar]
            }])
}
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, o, a, r, c;
            (i = t, o = "onActive", a = this, r = 3, c = (0, l.default)((0, s.default)(1 & r ? i.prototype : i), o, a), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(a, e)
            } : c)([e, n]), this.toolbarPlugin = n[HSFPConstants.PluginType.Toolbar], this.app = e.app, this.show = this.show.bind(this), this.injectToolbar(), $("#plugin-container").append('<div id="fpcollectiondoms"></div>'), $("#fpcollectiondoms").addClass("hide")
    }
}, {

key: "injectToolbar",
value: function() {

    var e = this,
    t = this.toolbarPlugin.getItem("toolBar_file");
    "ezhome"  ! ==   HSApp.Config.TENANT  ||  (0, d.isHXRR)()  ||  t.add({

        label: ResourceManager.getString("toolBar_fpCollection"),
        name: "toolBar_fpCollection",
        icon: "plugin/toolbar/res/ImgToolBar/menu/new_from_library.svg",
        order: 200,
        enable: !0,
        onclick: function() {

            e.show({

                entry: "toolbar"
            })
    }
})
}
}, {

key: "show",
value: function(e) {

    this.app.cmdManager.cancel(), $("#fpcollectiondoms").removeClass("hide");
    var t = this.getTrackData(e);
    ReactDOM.render(React.createElement(u.default, {

        onCloseHandler: this.onCloseFormHandler,
        trackData: t
    }), document.querySelector("#fpcollectiondoms")), this._trackLogger(t)
}
}, {

key: "getTrackData",
value: function(e) {

    var t = e.entry,
    n = t  ||  "welcomePanel",
    i = "欢迎面板";
    switch (t) {

        case "catalog":
        i = "目录";
        break;
        case "toolbar":
        i = "工具栏"
    }
return {

    id: n,
    description: "从" + i + "打开户型库弹窗"
}
}
}, {

key: "_trackLogger",
value: function(e) {

    var t = e.id,
    n = e.description;
    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_fpCollection_event"), this.app.userTrackLogger.push("floorplan.Design.floorplanCollection", {

        description: n,
        group: HSFPConstants.LogGroupTypes.OpenDesign,
        type: "floorplan",
        activeSection: "floorplanCollection",
        activeSectionName: "户型库搜索功能",
        clicksRatio: {

            id: t,
            name: n
        }
})
}
}, {

key: "hide",
value: function(e) {

    try {

        this.onCloseFormHandler(e)
    } catch (e) {
}
}
}, {

key: "onCloseFormHandler",
value: function(e) {

    $("#collectionFrame").addClass(" md-effect-1"), setTimeout((function() {

        ReactDOM.unmountComponentAtNode(document.querySelector("#fpcollectiondoms")), $("#fpcollectiondoms").addClass("hide")
    }), 300), e  &&  e.stopPropagation(), localStorage.removeItem("open"), HSApp.App.getApp().userTrackLogger.push("floorplan.Design", {

    description: "从户型库新建--户型库搜索页面关闭，未找到合适的户型",
    group: HSFPConstants.LogGroupTypes.OpenDesign,
    validOperation: !1,
    type: "floorplan"
})
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.FloorplanCollection, f)
}
