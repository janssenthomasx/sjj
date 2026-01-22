/**
 * Module: module_788573
 * Original ID: 788573
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(796219)),
i = o(n(751224)),
r = o(n(684190)),
l = o(n(999944)),
s = o(n(408125)),
c = o(n(325289)),
u = n(734093),
d = n(500992),
p = n(635589),
g = o(n(873185));
t.default = function() {

    return (0, l.default)((function e(t) {

        var n = this;
        (0, r.default)(this, e), this._app = void 0, this._currentIndex = void 0, this._targetSpace = void 0, this._previousData = void 0, this._anchorContent = void 0, this._allContentsDataMap = void 0, this.signalRecommendAccessoriesToLog = void 0, this._isContentExist = function(e) {

            return e.some((function(e) {

                return e  &&  e.isFlagOn  &&  !e.isFlagOn(p.HSCore.Model.EntityFlagEnum.removed)
            }))
    }, this.startRecommendProcess = function(e) {

    var t = n._app;
    n.showLoading(), n._targetSpace = HSApp.Util.Recommend.getTargetSpace(e);
    var o = HSApp.Util.Recommend.getDesignStyle();
    n._previousData = [], n._anchorContent  &&  n._anchorContent.id  ! ==   e.id ? n._allContentsDataMap.clear() : n._allContentsDataMap.forEach((function(e) {

        n._isContentExist(e)  &&  (n._previousData = n._previousData.concat(e))
    })), n._anchorContent = e, n.signalRecommendAccessoriesToLog.dispatch({

    type: "recommendAccessories"
});
var a = s.default.prepareRecommendData(n._targetSpace, e, o),
i = c.default.uuid(),
r = {

    house_id: t.designMetadata.get("designId"),
    room_id: a.id,
    plat_id: e.seekId,
    plat_entity: e.id,
    house_data: {
    },
room_data: a,
layout_number: 2,
propose_number: 3,
layout_mode: 20,
requestId: i
};
NWTK.mtop.Recommend.getAccessories({

    data: r,
    options: {

        timeout: 15e3
    }
}).then((function(t) {

if (!(t  &&  t.data  &&  t.data.group_scheme  &&  t.data.group_scheme.length)) return Promise.reject(t.ret  ||  "getAccessories-error");
var o = t.data.group_scheme;
n._getDataAndExecuteCmd(e, o[0], n._previousData, !1, 0).then((function() {

    o.length > 1  &&  n._showTryOtherSchemeLiveHint(o, e)
}))
})).catch((function(e) {

n.hideLoading(), LiveHint.show(ResourceManager.getString("recommend_error"), 3e3, null, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
}))
}, this._app = t, this.signalRecommendAccessoriesToLog = new p.HSCore.Util.Signal
}), [{

    key: "init",
    value: function() {

        this._currentIndex = 0, this._targetSpace = void 0, this._previousData = [], this._allContentsDataMap = new Map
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

key: "_getDataAndExecuteCmd",
value: function(e, t, n, o) {

    var a = this,
    i = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : 0,
    r = g.default.cloneDeep(t);
    if (e.isFlagOn(p.HSCore.Model.EntityFlagEnum.removed)) LiveHint.show(ResourceManager.getString("recommend_error_content_has_been_removed"), 3e3, null, {

        status: LiveHint.statusEnum.warning,
        canclose: !0
    });
else {

    var l = r.some((function(e) {

        var t = e  &&  e.type,
        n = t  &&  t.split("/");
        if (n.length  >=  2) return p.HSCatalog.ContentTypeEnum.ext_SoftCloth.includes(n[1].trim())
    })),
s = function(e, t, n, o, r) {

    var s = HSApp.App.getApp().cmdManager,
    c = s.createCommand(HSFPConstants.CommandType.CmdAddRecommendAccessories, [e, t, n, o, r]);
    a._previousData = s.execute(c), l  &&  a.hideLoading(), r ? a._allContentsDataMap.clear() : a._allContentsDataMap.set(i, a._previousData)
};
if (!o) return new Promise((function(e) {

    var t = p.HSCatalog.Manager.instance(),
    n = [];
    r.forEach((function(e) {

        n = n.concat(a._getSeekIds(e))
    })), e(t.getProductsBySeekIds(n))
})).then((function(t) {

return a._getSoftClothData(t, r, e)
})).then((function(t) {

if (!t) return Promise.reject();
var i = t.productData,
r = t.algorithmData;
return s(e, r, i, n, o), a.hideLoading(), Promise.resolve()
})).catch((function(e) {

return console.error(e), a.hideLoading(), Promise.reject(e)
}));
s(e, [], [], n, o)
}
}
}, {

key: "_getSoftClothData",
value: (e = (0, i.default)(a.default.mark((function e(t, n, o) {

    var i, r, l, s, c;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (e.prev = 0, !o.contentType  ||  !o.contentType.getTypeString().includes("window")) {

                e.next = 1;
                break
            }
        return e.abrupt("return", {

            productData: t,
            algorithmData: n
        });
    case 1:
    for (i = [], r = 0; r < n.length; r++) l = n[r], (s = t[l.id]).contentType  &&  s.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_SoftCloth)  &&  ((c = p.HSCore.Model.SoftCloth.create(s)).x = l.position[0], c.y = l.position[1], c.z = l.position[2], c.XScale = l.scale[0], c.YScale = l.scale[1], c.ZScale = l.scale[2], c.XRotation = l.rotation[0], c.YRotation = l.rotation[1], c.ZRotation = l.rotation[2], i.push([r, HSApp.Util.SoftCloth.getSoftClothData(c, o, {

            host: o
        })]), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "accessories_soft_cloth_event", {

    sCategory: o.contentType.getTypeString()
}));
if (!(i.length > 0)) {

    e.next = 3;
    break
}
return e.next = 2, Promise.all(i.map((function(e) {

    return e[1]
})));
case 2:
return e.sent.forEach((function(e, t) {

    n[i[t][0]].softClothData = e
})), e.abrupt("return", {

productData: t,
algorithmData: n
});
case 3:
return e.abrupt("return", {

    productData: t,
    algorithmData: n
});
case 4:
e.next = 6;
break;
case 5:
return e.prev = 5, e.catch(0), e.abrupt("return", null);
case 6:
case "end":
return e.stop()
}
}), e, null, [
[0, 5]
])
}))), function(t, n, o) {

return e.apply(this, arguments)
})
}, {

key: "_getSeekIds",
value: function(e) {

    var t = this,
    n = [];
    return n.push(e.id), e.sub_list  &&  e.sub_list.forEach((function(e) {

        n = n.concat(t._getSeekIds(e))
    })), n
}
}, {

key: "_showTryOtherSchemeLiveHint",
value: function(e, t) {

    var n = this;
    this._currentIndex = 1;
    var o = [function() {

            if (s.default.isDefaultEnv()) {

                if (!HSApp.Util.Recommend.isRoomExist(n._targetSpace)) return void LiveHint.hide();
                var e = [];
                if (n._isContentExist(n._previousData)) e = n._previousData;
                else
                for (var o = n._allContentsDataMap, a = o.size, i = o.values(), r = [], l = 0; l < a; l++)
                if (r = i.next().value, n._isContentExist(r)) {

                    e = r;
                    break
                }
            n._getDataAndExecuteCmd(t, [], e, !0), n.signalRecommendAccessoriesToLog.dispatch({

                type: "reset"
            }), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "accessories_live_hint_reset_event")
    }
LiveHint.hide()
}, function() {

if (s.default.isDefaultEnv()) {

    if (!HSApp.Util.Recommend.isRoomExist(n._targetSpace)) return void LiveHint.hide();
    n.showLoading(), n._getDataAndExecuteCmd(t, e[n._currentIndex], n._previousData, !1, n._currentIndex), n._currentIndex++, n._currentIndex > e.length - 1  &&  (n._currentIndex = 0), n.signalRecommendAccessoriesToLog.dispatch({

        type: "changeScheme"
    }), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Recommendation, "accessories_live_hint_try_another_event")
} else LiveHint.hide()
}],
a = "".concat(ResourceManager.getString("recommend_try_another_recommend")),
i = "&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-normal-button'>".concat(ResourceManager.getString("recommend_reset"), "</span>&nbsp;
&nbsp;
<span class='action auto-recommend-live-hint-button auto-recommend-live-hint-active-button'>").concat(ResourceManager.getString("recommend_change_scheme"), "</span>");
LiveHint.show(a, void 0, o, {

    canclose: !0,
    closeCallback: function() {

        var e, t = HSApp.Util.EventTrack.instance();
        t.track(HSApp.Util.EventGroupEnum.Recommendation, "accessories_live_hint_close_event");
        var n = (0, u.FeedbackDialogFactory)(u.FEEDBACK_TYPE_ENUM.ACCESSORIES, (function() {

            e  &&  e.close().then((function() {

                return d.Message.success(ResourceManager.getString("recommend_thanks_for_feedback"))
            }))
    }), (function() {

    t.track(HSApp.Util.EventGroupEnum.Recommendation, "design_rating_satisfied_event", {

        source: "一键摆饰"
    })
}), (function() {

t.track(HSApp.Util.EventGroupEnum.Recommendation, "design_rating_unsatisfied_event", {

    source: "一键摆饰"
})
}));
e = d.Message.notice(n, {

    always: !0,
    className: "feedback-notice-wrapper"
})
},
append: i
})
}
}]);
var e
}()
}
