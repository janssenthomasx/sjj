/**
 * Module: module_705722
 * Original ID: 705722
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = n(a(563782)),
l = n(a(633512));
a(631802);
var c = a(734093),
s = a(500992),
u = a(55766),
d = "close-auto-recommend-count",
p = "enable-dynamic-auto-recommend",
f = 0,
m = 1,
g = 2;
t.default = function() {

    return (0, o.default)((function e() {

        var t = this;
        (0, r.default)(this, e), this.activeToolbarAssistant = function() {

            var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar),
            t = e  &&  e.getItem("toolBar_assistant");
            t  &&  (t.setPressed(!0), t.setShowDynamicTooltip({

                placement: "bottom",
                title: ResourceManager.getString("plugin_auto_recommend_in_tools"),
                trigger: "new",
                delayClose: 2e3,
                isShow: !0,
                type: "darkly"
            }), setTimeout((function() {

            t.setPressed(!1), t.setShowDynamicTooltip({

                isShow: !1
            })
    }), 2e3))
}, this.startRecommendProcess = function() {

if (LiveHint.hide(), l.default.isDefaultEnv()) {

    var e = t._targetSpace;
    if (HSApp.Util.Recommend.isRoomExist(e)) {

        var a = HSApp.Util.Recommend.getRoomContents(e),
        n = a.contentsIncludeGroup,
        r = a.decorativeContents;
        t.originalContents = n;
        var o = function(e) {

            return e instanceof HSCore.Model.DAssembly  ||  e instanceof HSCore.Model.DContent  ||  e instanceof HSCore.Model.DExtruding  ||  e instanceof HSCore.Model.DMolding  ||  e instanceof HSCore.Model.DSweep
        };
    t.originalContentsData = n.map((function(e) {

        return {

            id: e.id,
            metadata: e.metadata,
            position: [e.x, e.y, e.z],
            rotation: [e.XRotation, e.YRotation, e.ZRotation],
            scale: [e.XScale, e.YScale, e.ZScale],
            host: e.getHost(),
            materialMap: t.getMaterialMap(e),
            isCustomizedCabinetProducts: o(e)
        }
})), t._autoRecommendRequestData = l.default.prepareRecommendData(e, n, r, t._designStyle), t.showLoading();
var i = "".concat(HSApp.PartnerConfig.EZHOME_SSJ_API_SERVER, "analyzemw/api/v2.0/layoutAlgorithm"),
c = {

    house_id: "",
    room_id: t._autoRecommendRequestData.id,
    house_data: {
    },
room_data: t._autoRecommendRequestData,
layout_number: 2,
propose_number: 3,
sample_house: "",
sample_room: "",
data_idx: 0,
data_url: "",
scene_url: "",
image_url: ""
};
NWTK.ajax.post(i, c).then((function(e) {

    if (t.hideLoading(), e  &&  e.layoutData  &&  e.layoutData.layout_scheme) {

        var a = e.layoutData.layout_scheme[t._autoRecommendRequestData.id];
        if (Array.isArray(a)) {

            var n = a.filter((function(e) {

                return e.length > 0
            }));
        n.length > 0 ? (t.placeRecommendProduct(n), n.length > 1  &&  t.showTryOtherSchemeLiveHint(n)) : LiveHint.show(ResourceManager.getString("liveHint_recommend_failed"), 3e3, null, {

            status: LiveHint.statusEnum.warning,
            canclose: !0
        })
} else LiveHint.show(ResourceManager.getString("liveHint_recommend_failed"), 3e3, null, {

status: LiveHint.statusEnum.warning,
canclose: !0
})
}
})).catch((function(e) {

LiveHint.show(ResourceManager.getString("liveHint_recommend_failed"), 3e3, null, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
}), t.hideLoading()
}))
}
}
}
}), [{

    key: "init",
    value: function(e) {

        var t = e.app,
        a = e.dependencies;
        this._loadingFeedbackPlugin = a["hsw.plugin.loadingfeedback.Plugin"], this._app = t, this._targetSpace = void 0, this._selectedContent = void 0, this._signalHook = new HSCore.Util.SignalHook(this), this._cmdMgr = t.cmdManager, this._currentIndex = 0, this._designStyle = "", this._autoRecommendRequestData = void 0, this._startTriggerType = f;
        var n = HSApp.Util.Url.getQueryStrings();
        this._hideRecommendEntry = "string"  ==  typeof n.env  &&  "icbu"   == =  n.env, this.signalRecommendModelToLog = new HSCore.Util.Signal, this._signalHook.listen(this._cmdMgr.signalCommandTerminated, this.onDragItemEnd), this.injectDefaultToolbar(), this.autoRecommendLocalStorage = new HSApp.Util.Storage(HSFPConstants.PluginType.AutoRecommend)
    }
}, {

key: "dispose",
value: function() {

    this._signalHook.dispose()
}
}, {

key: "injectDefaultToolbar",
value: function() {

    var e = this;
    if (!this._hideRecommendEntry) {

        var t = this._app.pluginManager.getPlugin(HSFPConstants.PluginType.Toolbar).getItem("toolBar_assistant");
        "ezhome"  ! ==   HSApp.Config.TENANT  ||  (0, u.isHXRR)()  ||  t.add({

            name: "toolBar_auto_recommend",
            label: ResourceManager.getString("plugin_auto_recommend"),
            order: 300,
            onclick: function() {

                e._targetSpace = void 0, e._designStyle = "", e._selectedContent = "", e._startTriggerType = m;
                var t = e._app;
                t.switchTo2DView();
                var a;
                if (t.appSettings.isSingleRoomMode) return a = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.SingleRoom).getTargetRoom(), void(HSApp.Util.Recommend.isSupportedSpace(a.roomType) ? e.startRecommendFromToolbar(a) : LiveHint.show(ResourceManager.getString("liveHint_only_room"), void 0, void 0, {

                    canclose: !0
                }));
            var n = t.selectionManager.selected()[0];
            n instanceof HSCore.Model.Ceiling  &&  (n = HSCore.Util.Ceiling.getCeilingFloor(n));
            var r = function() {

                var a = e._cmdMgr,
                n = [t.pluginManager.getPlugin(HSFPConstants.PluginType.AutoRecommend), a],
                r = a.createCommand(HSFPConstants.CommandType.CmdSelectRoomForAutoRecommend, n);
                a.execute(r)
            };
        if (n instanceof HSCore.Model.Floor) r(), e._cmdMgr.receive("gizmo.click", {

            room: n
        });
    else {

        var o = [];
        if (HSCore.Util.Layer.getActiveLayer().forEachRoom((function(e) {

            return o.push(e)
        })), 1   == =  o.length) {

        var i = HSApp.Util.Recommend.getRoomContents(o[0]).contentsIncludeGroup;
        HSApp.Util.Recommend.isSupportedSpace(o[0].roomType)  ||  !o[0].roomType  &&  i.some((function(e) {

            return HSApp.Util.Recommend.isAnchorContent(e)
        })) ? e.startRecommendFromToolbar(o[0]) : LiveHint.show(ResourceManager.getString("liveHint_only_room"), void 0, void 0, {

        canclose: !0
    })
} else o.length > 1  &&  (LiveHint.show(ResourceManager.getString("liveHint_select_space"), 3e3, void 0, {

canclose: !0
}), r())
}
},
logGroup: HSFPConstants.LogGroupTypes.SmartCollocation
})
}
}
}, {

key: "startRecommendFromToolbar",
value: function(e) {

    if (this._targetSpace = e, this._targetSpace) {

        var t = this._targetSpace.roomType,
        a = {

            description: "智能搭配:菜单栏开始",
            group: HSFPConstants.LogGroupTypes.SmartCollocation,
            roomId: this._targetSpace.id,
            roomType: t
        };
    this._app.userTrackLogger.push("smartCollocation", a);
    for (var n = HSApp.Util.Recommend.getRoomContents(this._targetSpace).contentsIncludeGroup, r = 0, o = n.length, i = 0; i < o; i++) {

        if (HSApp.Util.Recommend.isAnchorContentInCorrespondingSpace(n[i], t)) {

            r++;
            break
        }
    if (HSApp.Util.Recommend.isAnchorContent(n[i])) {

        r++;
        break
    }
}
0   == =  r ? this.showDesignStyleDialog() : this.startRecommendProcess()
}
}
}, {

key: "startRecommendFromRecommendPopup",
value: function(e, t) {

    this._selectedContent = t, this._targetSpace = e, this._designStyle = HSApp.Util.Recommend.getDesignStyle(), this._startTriggerType = g, this.startRecommendProcess(), this.signalRecommendModelToLog.dispatch({

        type: "autoRecommend"
    })
}
}, {

key: "showLiveHint",
value: function(e, t) {

    var a = this;
    this._selectedContent = t, this._targetSpace = e, this._designStyle = HSApp.Util.Recommend.getDesignStyle(), this._startTriggerType = f;
    LiveHint.show("试试为您推荐的智能搭配？", void 0, this.startRecommendProcess, {

        canclose: !0,
        append: '<span class="action">试一试</span>',
        closeCallback: function() {

            var e;
            "string"  ==  typeof(e = a.autoRecommendLocalStorage.get(d))  &&  (e = parseFloat(e, 10)), Number.isFinite(e)  ||  (e = 0), e++, a.autoRecommendLocalStorage.set(d, e), e  >=  3 ? a.showLiveHintForCloseDynamicAutoRecommend() : a.activeToolbarAssistant(), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "close_recommend_button_event")
        }
})
}
}, {

key: "onDragItemEnd",
value: function(e) {

    var t = HSApp.Util.Url.getQueryStrings();
    if ("fp"  ! ==   HSApp.Config.TENANT  &&  "true"  ! ==   t.hxrr) {

        var a = this.autoRecommendLocalStorage.get(p);
        if ((a  ||  null   == =  a)  &&  !this._hideRecommendEntry) {

            var n = e  &&  e.data  &&  e.data.cmd  &&  e.data.cmd.type,
            r = e  &&  e.data  &&  e.data.status;
            if (n   == =  HSFPConstants.CommandType.PlaceProduct  &&  "complete"   == =  r) {

                var o = e.data.cmd.output;
                if (!o) return;
                var i = HSApp.Util.Recommend.getTargetSpace(o);
                if (!HSApp.Util.Recommend.isNeedToRecommend(i, o)) return;
                this.showLiveHint(i, o)
            }
    }
}
}
}, {

key: "showLiveHintForCloseDynamicAutoRecommend",
value: function() {

    var e = this,
    t = function() {

        l.default.isDefaultEnv()  &&  e.autoRecommendLocalStorage.set(d, 0), LiveHint.hide()
    },
a = [t, function() {

        if (l.default.isDefaultEnv()) {

            var t = ResourceManager.getString("plugin_auto_recommend_close");
            LiveHint.show(t, 3e3, a, {

                canclose: !1
            }), e.autoRecommendLocalStorage.set(p, !1), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "close_dynamic_recommend_button_event")
    } else LiveHint.hide()
}],
n = "".concat(ResourceManager.getString("plugin_auto_recommend_if_close"), "&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-normal-button'>").concat(ResourceManager.getString("cancel"), "</span>&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-active-button'>").concat(ResourceManager.getString("confirm"), "</span>");
LiveHint.show(n, void 0, a, {

    canclose: !0,
    closeCallback: t
})
}
}, {

key: "getMaterialMap",
value: function(e) {

    var t = new Map;
    return e.getMaterialList().forEach((function(e) {

        t.set(e[0], e[1]  &&  e[1].clone())
    })), t
}
}, {

key: "placeRecommendProduct",
value: function(e) {

    this._executeAddRecommendContentsCmd(e[0], this.originalContents, this._targetSpace, !1), this._eventTrackOfApplyAutoRecommend(0)
}
}, {

key: "_executeAddRecommendContentsCmd",
value: function(e, t, a, n) {

    var r = this._cmdMgr,
    o = {

        group: HSFPConstants.LogGroupTypes.SmartCollocation,
        roomId: a.id
    };
if (n) {

    o.description = "智能搭配:一键还原", o.type = "restore", this._app.userTrackLogger.push("smartCollocation", o);
    var i = r.createCommand(HSFPConstants.CommandType.AddRecommendContents, [e, t, a, n]);
    r.execute(i)
} else {

o.description = "智能搭配:换一套", o.type = "change", this._app.userTrackLogger.push("smartCollocation", o);
var c = l.default.getAllSeekIds(e);
new Promise((function(e) {

    e(HSCatalog.Manager.instance().getProductsBySeekIds(c))
})).then((function(o) {

var i = r.createCommand(HSFPConstants.CommandType.AddRecommendContents, [e, t, a, n, o]);
r.execute(i)
}))
}
}
}, {

key: "_eventTrackOfApplyAutoRecommend",
value: function(e) {

    var t = HSApp.Util.EventTrack.instance(),
    a = this._autoRecommendRequestData;
    t.track(HSApp.Util.EventGroupEnum.Recommendation, "apply_recommend_button_event", {

        sTriggerType: this._startTriggerType,
        sRoomName: a  &&  a.type  ||  "",
        sHouseStyle: a  &&  a.style  ||  "",
        softDecoPlanIndex: e,
        sModelId: this._selectedContent  &&  this._selectedContent.seekId  ||  "",
        sDesignId: this._app.designMetadata.get("designId")
    })
}
}, {

key: "showDesignStyleDialog",
value: function() {

    var e = this;
    LiveHint.hide();
    var t = {

        confirmClick: function(t) {

            e._designStyle = t;
            var a = {

                description: "智能搭配:选择设计风格",
                group: HSFPConstants.LogGroupTypes.SmartCollocation,
                designStyle: t
            };
        e._app.userTrackLogger.push("smartCollocation", a), e.startRecommendProcess()
    },
cancelClick: function() {
}
},
a = document.querySelector("#plugin-container"),
n = a  &&  a.getElementsByClassName("design-style-dialog")[0];
if (!n) {

    var r = document.createElement("div");
    r.className = "design-style-dialog", n = a.appendChild(r)
}
ReactDOM.render(React.createElement(i.default, {

    data: t
}), n)
}
}, {

key: "showLoading",
value: function() {

    HSApp.UI.FullScreenLoading.show(ResourceManager.getString("autoRecommend_loading"))
}
}, {

key: "hideLoading",
value: function() {

    HSApp.UI.FullScreenLoading.hide()
}
}, {

key: "showTryOtherSchemeLiveHint",
value: function(e) {

    var t = this,
    a = this;
    this._currentIndex = 1;
    var n = [function() {

            if (l.default.isDefaultEnv()) {

                if (!HSApp.Util.Recommend.isRoomExist(a._targetSpace)) return void LiveHint.hide();
                var e = HSApp.App.getApp(),
                n = HSApp.Util.Recommend.getRoomContents(a._targetSpace).contentsIncludeGroup;
                t._executeAddRecommendContentsCmd(a.originalContentsData, n, t._targetSpace, !0), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "restore_recommend_button_event", {

                    sDesignId: e.designMetadata.get("designId")
                }), t.signalRecommendModelToLog.dispatch({

                type: "reset"
            }), t.activeToolbarAssistant()
    }
LiveHint.hide()
}, function() {

if (l.default.isDefaultEnv()) {

    HSApp.App.getApp();
    var n = a._currentIndex - 1;
    if (n < 1  &&  (n = 0), !HSApp.Util.Recommend.isRoomExist(a._targetSpace)) return void LiveHint.hide();
    var r = HSApp.Util.Recommend.getRoomContents(a._targetSpace).contentsIncludeGroup;
    t._executeAddRecommendContentsCmd(e[a._currentIndex], r, t._targetSpace, !1), t._eventTrackOfApplyAutoRecommend(a._currentIndex), a._currentIndex++, a._currentIndex > e.length - 1  &&  (a._currentIndex = 0), t.signalRecommendModelToLog.dispatch({

        type: "changeScheme"
    })
} else LiveHint.hide()
}],
r = "".concat(ResourceManager.getString("recommend_try_another_recommend")),
o = "&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-normal-button'>".concat(ResourceManager.getString("recommend_reset"), "</span>&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-active-button'>").concat(ResourceManager.getString("recommend_change_scheme"), "</span>");
LiveHint.show(r, void 0, n, {

    canclose: !0,
    closeCallback: function() {

        var e;
        l.default.isDefaultEnv()  &&  t.activeToolbarAssistant();
        var a = (0, c.FeedbackDialogFactory)(c.FEEDBACK_TYPE_ENUM.AUTORECOMMEND, (function() {

            e  &&  e.close().then((function() {

                return s.Message.success(ResourceManager.getString("recommend_thanks_for_feedback"))
            }))
    }), (function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "design_rating_satisfied_event", {

        source: "智能搭配"
    })
}), (function() {

HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "design_rating_unsatisfied_event", {

    source: "智能搭配"
})
}));
e = s.Message.notice(a, {

    always: !0,
    className: "feedback-notice-wrapper"
})
},
append: o
})
}
}])
}()
}
