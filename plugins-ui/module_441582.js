/**
 * Module: module_441582
 * Original ID: 441582
 * Dependencies: 关闭
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = i(n(797560)),
    a = i(n(684190)),
    r = i(n(999944)),
    s = i(n(126007)),
    l = i(n(474653)),
    c = i(n(713688)),
    u = i(n(690294)),
    d = n(522015),
    p = n(500992);

    function h(e, t) {

        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {

            var i = Object.getOwnPropertySymbols(e);
            t  &&  (i = i.filter((function(t) {

                return Object.getOwnPropertyDescriptor(e, t).enumerable
            }))),
        n.push.apply(n, i)
    }
return n
}

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var m = function(e) {

    function t() {

        return (0, a.default)(this, t),
        f(this, t, [{

                name: "Historical Version plugin",
                description: "test for Historical Version ",
                dependencies: [HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.CommonUI, HSFPConstants.PluginType.Persistence]
            }])
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var i, o, a, r, s, u = this;
            (i = t, o = "onActive", a = this, r = 3, s = (0, c.default)((0, l.default)(1 & r ? i.prototype : i), o, a), 2 & r  &&  "function"  ==  typeof s ? function(e) {

                return s.apply(a, e)
            } : s)([e, n]), this.app = e.app, this.toolbarPlugin = n[HSFPConstants.PluginType.Toolbar], this.persistPlugin = n[HSFPConstants.PluginType.Persistence], $("#plugin-container").append('<div id="historicalverisondoms"></div>'), this.show = this.show.bind(this), this.injectToobar(), HSApp.View.Base.LoadingTaskManager.instance().signalFlushEnd.listen((function(t) {

            var n;
            t.data.firstFlush  &&  (e.app.designMetadata.get("versionId")  &&  (u.currentversion = e.app.designMetadata.get("versionId"), u.versions  &&  (n = u.versions.find((function(e) {

                return e.versionId   == =  u.currentversion
            }))), void 0  ! ==   n  &&  function(e) {

            LiveHint.show(ResourceManager.getString("history_version_tip").replace("{
                datetime
            }", e.displayName), void 0, null, {

            canclose: !0,
            effect: "shake"
        })
}(n)))
}))
}
}, {

key: "injectToobar",
value: function() {

    var e = this;
    this.toolbarPlugin.getItem("toolBar_file").add({

        label: ResourceManager.getString("toolBar_load_historical_version"),
        name: "toolBar_load_historical_version",
        order: 1100,
        icon: "plugin/toolbar/res/ImgToolBar/menu/view_history.svg",
        onclick: function() {

            HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Toolbar, "toolBar_load_historical_version_event"), e.app.userTrackLogger.push("historyVersion.Design", {

                description: "工具栏-查看历史版本",
                group: HSFPConstants.LogGroupTypes.OpenDesign,
                type: "historyVersion",
                typeName: "历史版本"
            }), e.open()
    }
})
}
}, {

key: "open",
value: function() {

    var e = this.app.designMetadata.get("designId");
    this.show(e)
}
}, {

key: "show",
value: function(e) {

    var t = this,
    n = function(e) {

        t.app.userTrackLogger.push("historyVersion.Design", {

            description: "恢复历史版本弹框--点击".concat(e  ||  "取消", "按钮"),
            group: HSFPConstants.LogGroupTypes.OpenDesign,
            type: "historyVersion",
            typeName: "历史版本"
        })
};
p.Modal.simple({

    title: ResourceManager.getString("history_version_recover"),
    className: "historical-version-modal",
    content: React.createElement(d.HistoricalVersionFrame, {

        getListData: function(n) {

            return t.persistPlugin.getHistoriesByPage(function(e) {

                for (var t = 1; t < arguments.length; t++) {

                    var n = null  !=  arguments[t] ? arguments[t] : {
                    };
                t % 2 ? h(Object(n), !0).forEach((function(t) {

                    (0, o.default)(e, t, n[t])
                })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
            }))
    }
return e
}({

designId: e
}, n)).then((function(e) {

return {

    list: e.items.map((function(e) {

        var t = new Date(+e.createdAt),
        n = t.getHours(),
        i = t.getMinutes(),
        o = t.getSeconds();
        n  >=  0  &&  n  <=  9  &&  (n = "0".concat(n)), i  >=  0  &&  i  <=  9  &&  (i = "0".concat(i)), o  >=  0  &&  o  <=  9  &&  (o = "0".concat(o));
        var a = ResourceManager.getString("date_time_format").replace("{
            year
        }", t.getFullYear()).replace("{
        month
    }", t.getMonth() + 1).replace("{
    day
}", t.getDate()).replace("{
hour
}", n).replace("{
minute
}", i).replace("{
second
}", o);
return {

    versionId: e.versionId,
    createdAt: a,
    image: e.image,
    saveType: e.saveType,
    modelTag: e.modelTag,
    magic: e.magic,
    auditTag: e.fromSource   == =  HSFPConstants.DesignVersionType.HiddenVersionType
}
})),
total: e.total
}
}))
},
onOpen: function(n) {

    t.app.appSettings.layoutDesignMode  &&  HSApp.Catalog.Manager.showPageByCategoryId({

        categoryId: HSApp.Catalog.DataConfig.MenuIdEnum.draw,
        menuId: HSApp.Catalog.DataConfig.MenuIdEnum.draw
    }), t.persistPlugin.openDesign(e, n), t.app.userTrackLogger.push("open.Design", {

    description: "恢复designId: ".concat(e, "-version:").concat(n, "历史版本"),
    group: HSFPConstants.LogGroupTypes.OpenDesign,
    type: "historyVersion",
    typeName: "历史版本"
}, {

triggerType: "start"
})
},
onCancel: n
}),
showFooter: !1,
enableCheckbox: !1,
onClose: function() {

    n("关闭")
}
})
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.historicalversion.Plugin", m)
}
