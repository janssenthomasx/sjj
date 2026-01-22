/**
 * Module: Handler
 * Original ID: 304067
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = o(n(684190)),
i = o(n(999944));
t.Handler = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e), this.app = void 0
    }), [{

        key: "init",
        value: function(e) {

            this.app = e.context.app;
            var t = e.dependencies[HSFPConstants.PluginType.ContextualTools];
            t  &&  t.signalPopulateStatusBar.listen(this.onPopulateStatusBar, this)
        }
}, {

key: "onPopulateStatusBar",
value: function(e) {

    var t = e.data;
    if ([HSFPConstants.Environment.Default, HSFPConstants.Environment.NCustomizedBackgroundWall, HSFPConstants.Environment.NCustomizedCeilingModel, HSFPConstants.Environment.NCustomizedPlatform, HSFPConstants.Environment.AddRoofEnv].includes(this.app.activeEnvironmentId)) {

        var n = t.rightItems,
        o = this.initStatusBarItems();
        n.xInsertCollection(0, o)
    }
}
}, {

key: "initStatusBarItems",
value: function() {

    var e = this;
    return [{

            id: "sizeLimitWidget",
            type: StatusBarItemTypeEnum.SizeLimitWidget,
            order: 10,
            data: {

                id: "sizeLimitButton",
                className: "size-limit-button",
                position: "rightFloat",
                getValue: function() {

                    return e.app.designMetadata.get("sizeLimitUnlock")
                },
            getImgStr: function() {

                return e.app.designMetadata.get("sizeLimitUnlock") ? "hs_mian_jiesuo" : "hs_mian_suoguanbi"
            },
        getText: function() {

            return e.app.designMetadata.get("sizeLimitUnlock") ? ResourceManager.getString("size_limit_unlock") : ResourceManager.getString("size_limit_lock")
        },
    onClick: function() {

        var t = e.app.designMetadata.get("sizeLimitUnlock");
        e.app.designMetadata.set("sizeLimitUnlock", !t), e.app.selectionManager.unselectAll(), e.app.userTrackLogger.push("size.limit.unlock", {

            activeSection: HSApp.Util.EventGroupEnum.Statusbar,
            activeSectionName: "状态栏",
            description: "属性栏-尺寸限制",
            argInfo: {

                isSizeLimitUnlock: !t
            }
    }, {
})
}
}
}]
}
}])
}()
}
