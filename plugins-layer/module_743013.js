/**
 * Module: module_743013
 * Original ID: 743013
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = n(858122),
a = n(635589);

function r(e) {

    var t,
    n,
    a = e.triggerType,
    r = void 0   == =  a ? "start" : a,
    o = e.templateDesignId,
    s = void 0   == =  o ? "" : o,
    l = e.isHelpDesign,
    u = void 0  ! ==   l  &&  l,
    c = e.applyContentType,
    d = e.isWholeHouse,
    p = void 0   == =  d  ||  d,
    f = e.targetRoomType,
    h = void 0   == =  f ? "" : f,
    g = e.targetRoomId,
    y = void 0   == =  g ? "" : g,
    v = e.templateRoomType,
    m = void 0   == =  v ? "" : v,
    S = e.templateRoomId,
    C = void 0   == =  S ? "" : S,
    _ = e.status,
    M = e.useConstraintLayout;
    switch (r) {

        case "start":
        t = "样板间应用功能状态:开始";
        break;
        case "end":
        t = "样板间应用功能状态:结束",
        n = !0,
        "cancel"   == =  _ ? (t = "样板间应用功能状态:取消", n = !1) : "fail"   == =  _  &&  (t = "样板间应用功能状态:失败", n = !1);
        break;
        default:
        t = "样板间应用功能状态:一键还原"
    }
var P = {

    description: t,
    argInfo: {

        entryType: u ? "帮我设计" : "目录",
        isWholeHouse: p
    },
group: HSFPConstants.LogGroupTypes.TemplateDesign,
type: c,
templateDesignId: s
};
return void 0  ! ==   n  &&  (P.validOperation = n),
p  ||  (P.argInfo.targetRoomType = h, P.argInfo.targetRoomId = y, P.argInfo.templateRoomId = C, P.argInfo.templateRoomType = m),
void 0  ! ==   M  &&  (P.argInfo.useConstraintLayout = M),
"restore"   == =  r ? [(0, i.createLogData)("templateDesign.Apply", P, !1)] : [(0, i.createLogData)("templateDesign.Apply", P, !1, r)]
}

function o(e) {

    var t = e.triggerType,
    n = e.status,
    a = e.queryResult,
    r = e.originData,
    o = {

        triggerType: t
    };
if ("end"   == =  t)
if (o.status = n, a  &&  a[0]  &&  a[0].ret  &&  a[0].ret[0]  &&  a[0].ret[0].includes("SUCCESS")) {

    if ("success"   == =  n) {

        var s = !1,
        l = !1,
        u = [];
        a.forEach((function(e) {

            u.push(e.data.result)
        })),
    r.forEach((function(e) {

        void 0  ! ==   e.roomCount ? s = !0 : l = !0
    })),
s  &&  l ? (o.createMode = "both", o.wholeDesignId = u.shift(), o.singleRoomDesignIds = u) : s ? (o.createMode = "onlyWhole", o.wholeDesignId = u.shift()) : (o.createMode = "onlySingle", o.singleRoomDesignIds = u)
}
} else o.status = "fail";
return function(e) {

    var t,
    n,
    a = e.triggerType,
    r = e.createMode,
    o = e.wholeDesignId,
    s = e.singleRoomDesignIds,
    l = e.status;
    "start"   == =  a ? t = "样板间创建功能状态:开始" : (t = "样板间创建功能状态:结束", n = !0, "fail"   == =  l ? (t = "样板间创建功能状态:失败", n = !1) : "cancel"   == =  l  &&  (t = "样板间创建功能状态:取消", n = !1));
    var u = {

        description: t,
        group: HSFPConstants.LogGroupTypes.TemplateDesign
    };
if (r  &&  (u.type = r), o  ||  s) {

    var c = {
    };
o  &&  (c.wholeDesignId = o),
s  &&  (c.singleRoomDesignIds = s),
u.argInfo = c
}
return void 0  ! ==   n  &&  (u.validOperation = n),
[(0, i.createLogData)("templateDesign.Create", u, !1, a)]
}(o)
}
t.default = [{

        getListenSignal: function() {

            return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler).signalTemplateDesignToLog
        },
    listen: function(e) {

        try {

            var t = e.data;
            if ("apply"   == =  t.logType) return "restore"   == =  t.data.triggerType ? function(e) {

                var t = e.trackLoggerRelativeData,
                n = e.targetRoom,
                i = e.extraData,
                o = t.templateDesignData,
                s = o.customizedRoom,
                l = {

                    triggerType: "restore",
                    templateDesignId: o.id,
                    isHelpDesign: t.isHelpDesign,
                    applyContentType: "restore",
                    isWholeHouse: !!o.contentType.isTypeOf(a.HSCatalog.ContentTypeEnum.FullRoom)
                };
            return n  &&  (l.targetRoomId = n.id, l.targetRoomType = n.roomType),
            s  &&  (l.templateRoomId = s.roomId, l.templateRoomType = s.roomType),
            i  &&  (l.useConstraintLayout = i.useConstraintLayout),
            r(l)
        }(t.data) : function(e) {

        var t = e.triggerType,
        n = e.stylerTemplate,
        i = e.targetRoom,
        a = e.isHelpDesign,
        o = e.isWholeHouse,
        s = e.status,
        l = {

            triggerType: t,
            templateDesignId: n.id,
            isHelpDesign: a,
            applyContentType: n.apply,
            isWholeHouse: o,
            status: s
        };
    i  &&  (l.targetRoomId = i.id, l.targetRoomType = i.roomType);
    var u = n.customizedRoom;
    return u  &&  (l.templateRoomId = u.roomId, l.templateRoomType = u.roomType),
    r(l)
}(t.data);
if ("create"   == =  t.logType) return o(t.data)
} catch (e) {
}
}
}]
}
