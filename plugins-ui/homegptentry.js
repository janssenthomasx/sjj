/**
 * Module: HomeGPTEntry
 * Original ID: 282290
 * Exports: HomeGPTEntry
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HomeGPTEntry = void 0;
var a = i(n(796219)),
r = i(n(332541)),
s = i(n(797560)),
l = i(n(420799)),
c = i(n(751224)),
u = i(n(416996));
n(528856);
var d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
p = i(n(590149)),
h = n(500992),
f = n(465202),
g = n(664366),
m = n(15263),
v = n(901869),
y = n(463412),
b = n(538639),
_ = n(873185),
C = i(n(707540)),
k = i(n(897730)),
x = i(n(769520)),
S = i(n(794667)),
w = i(n(975875)),
T = n(509328),
M = i(n(325289)),
P = n(635589),
E = n(231063),
A = i(n(871652)),
H = i(n(262182));

function I(e, t) {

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

function R(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? I(Object(n), !0).forEach((function(t) {

        (0, s.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : I(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var D = "home_copilot_new_tooltip",
z = 42,
F = {

    width: 240,
    height: 442,
    minHeight: 5,
    inputHeight: 40
};
Object.freeze(F);
var O = {

    width: 188,
    expandWidth: 224,
    uploadImageWidth: 199,
    initialRight: 267,
    initialBottom: 47
};
Object.freeze(O);
var L = function(e) {

    return e[e.None = 0] = "None",
    e[e.Both = 1] = "Both",
    e[e.Left = 2] = "Left",
    e[e.Right = 3] = "Right",
    e
}(L  ||  {
});
t.HomeGPTEntry = function() {

    var e = E.HistoryMsgManager.getInstance(),
    t = "https://3d-assets.homestyler.com/v2/image/logo/default_avatar.png",
    n = {

        avatar: w.default
    },
i = {

    avatar: k.default,
    content: "",
    isHost: !0
},
o = (0, d.useState)(!1),
s = (0, u.default)(o, 2),
I = s[0],
N = s[1],
B = (0, d.useState)(!1),
V = (0, u.default)(B, 2),
G = V[0],
U = V[1],
j = (0, d.useState)(""),
W = (0, u.default)(j, 2),
q = W[0],
X = W[1],
Z = (0, d.useState)({

    x: 0,
    y: 0
}),
K = (0, u.default)(Z, 2),
Y = K[0],
Q = K[1],
$ = (0, d.useState)(L.Right),
J = (0, u.default)($, 2),
ee = J[0],
te = J[1],
ne = (0, d.useState)(-1),
ie = (0, u.default)(ne, 2),
oe = ie[0],
ae = ie[1],
re = (0, d.useState)(!1),
se = (0, u.default)(re, 2),
le = se[0],
ce = se[1],
ue = (0, d.useState)(""),
de = (0, u.default)(ue, 2),
pe = de[0],
he = de[1],
fe = (0, d.useState)(y.RecommendedOperationTypes[y.OperationId.Others].map((function(e) {

    return e.replace(/_/g, " ")
}))),
ge = (0, u.default)(fe, 2),
me = ge[0],
ve = ge[1],
ye = (0, d.useState)(g.VoiceStatus.Done),
be = (0, u.default)(ye, 2),
_e = be[0],
Ce = be[1],
ke = (0, d.useState)(!1),
xe = (0, u.default)(ke, 2),
Se = xe[0],
we = xe[1],
Te = (0, d.useState)(!1),
Me = (0, u.default)(Te, 2),
Pe = Me[0],
Ee = Me[1],
Ae = (0, d.useState)(0),
He = (0, u.default)(Ae, 2),
Ie = He[0],
Re = He[1],
De = (0, d.useState)(!1),
ze = (0, u.default)(De, 2),
Fe = ze[0],
Oe = ze[1],
Le = (0, d.useState)(!1),
Ne = (0, u.default)(Le, 2),
Be = Ne[0],
Ve = Ne[1],
Ge = (0, d.useRef)(null),
Ue = (0, d.useRef)(null),
je = (0, d.useRef)(null),
We = (0, d.useRef)(null),
qe = (0, d.useRef)(null),
Xe = (0, d.useState)([]),
Ze = (0, u.default)(Xe, 2),
Ke = Ze[0],
Ye = Ze[1],
Qe = function(e) {

    return !(G  ||  !e  ||  Fe  ||  _e  ! ==   g.VoiceStatus.Done)
},
$e = function(e) {

    return !!Qe(e)  &&  (et(!0, ""), Je(e, gt), !0)
},
Je = function() {

    var e = (0, c.default)(a.default.mark((function e(i, o) {

        var r, s, c, u;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                (0, T.markAutomatedStart)(), (0, T.markAutomatedInfo)(T.HomeGptStateEnum.Running, ""), r = oe < 0  ||  Date.now() - oe > 3e5, s = [], c = Ke[Ke.length - 1], s = c  &&  c.isHost  &&  (c.isTemporary  ||  c.isProcess)  &&  !Be ? [].concat((0, l.default)(Ke.filter((function(e) {

                    return !e.isTemporary  &&  !e.isProcess
                }))), [{

                    avatar: n.avatar,
                    content: ResourceManager.getString("homegpt_operation_terminate"),
                    isHost: !0,
                    interaction: {
                    },
                timestamp: Date.now()
            }]) : (0, l.default)(Ke), u = {

        avatar: adskUser.photo  ||  t,
        content: i,
        isHost: !1,
        interaction: {
        },
    timestamp: Date.now(),
    isUserReq: !0,
    isShowtime: r
}, r  &&  ae(Date.now()), o  &&  (o.value = ""), Ye([].concat((0, l.default)(s), [u]));
case 1:
case "end":
return e.stop()
}
}), e)
})));
return function(t, n) {

    return e.apply(this, arguments)
}
}(),
et = function(e, t) {

    U(e),
    X(t)
},
tt = function() {

    var e = Ke.length;
    e > 0  &&  Ye((function(t) {

        var n = (0, l.default)(t);
        return n[e - 1].isBlocked = !0, n
    }))
},
nt = function() {

    var t = (0, c.default)(a.default.mark((function t(n) {

        var i, o, r, s, l, c, u;
        return a.default.wrap((function(t) {

            for (;;) switch (t.prev = t.next) {

                case 0:
                return t.next = 1, (0, v.getDesignInfo)();
                case 1:
                i = t.sent, o = (0, v.getSelectedInfo)(), r = (0, v.getLangType)(), s = HSApp.App.getApp(), l = {

                    type: "AIDesignCopilotMiniV2",
                    query: n,
                    async: !1,
                    inputs: R(R({

                        floorPlanInfo: i
                    }, o), {
                }, {

                lang: r,
                unit: s.floorplan.displayLengthUnit,
                tenant: s.appParams.tenant,
                historyQuery: e.getHistoryMsg("historyQuery"),
                historyQueryOpType: e.getHistoryMsg("historyQueryOpType")
            }),
        conversationId: ""
    }, c = M.default.uuid();
try {

    (0, v.trackLog)("Home.Copilot.Query", "用户输入", {

        query: n,
        AITraceId: c
    })
} catch (e) {
}
return t.next = 2, NWTK.mtop.HomeGPT.chatDialogue({

    data: l
});
case 2:
return u = t.sent, t.abrupt("return", R(R({
}, u), {
}, {

AITraceId: c
}));
case 3:
case "end":
return t.stop()
}
}), t)
})));
return function(e) {

    return t.apply(this, arguments)
}
}(),
it = function() {

    var e = (0, c.default)(a.default.mark((function e(t) {

        var n, i, o, r, s, l, c;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, NWTK.mtop.HomeGPT.uploadImageTo3DModel({

                    data: {

                        originalText: t,
                        version: "V1",
                        fromSource: 2
                    }
            });
        case 1:
        o = e.sent, pt(!1), null  !=  (r = null  ==  o  ||  null   == =  (n = o.ret)  ||  void 0   == =  n ? void 0 : n[0])  &&  r.includes("SUCCESS")  &&  null  !=  o  &&  null  ! ==   (i = o.data)  &&  void 0  ! ==   i  &&  i.queueId ? (l = [{

                avatar: w.default,
                content: ResourceManager.getString("homegpt_Image_To_Model_sumbit_success"),
                customedCompData: {

                    type: "link",
                    text: ResourceManager.getString("homegpt_description_Image_To_Model"),
                    onClick: function() {

                        adskUser.enterpriseId ? HSApp.Catalog.Manager.showPageByCategoryId({

                            menuId: HSApp.Catalog.DataConfig.MenuIdEnum.enterpriseModelLibrary,
                            selectCategoryId: "aimodeler",
                            refreshNum: Date.now()
                        }) : HSApp.Catalog.Manager.showPageByCategoryId({

                        custAttr: HSApp.Catalog.DataConfig.CustomAttributeIdEnum.aiResult,
                        menuId: HSApp.Catalog.DataConfig.MenuIdEnum.myModelLibrary,
                        subPageId: HSApp.Catalog.DataConfig.CustomAttributeIdEnum.aiModeler,
                        refreshNum: Date.now()
                    })
            }
    },
isHost: !0,
isShowtime: !0,
interaction: {
},
timestamp: Date.now()
}], dt(l), Ve(!1), (0, v.trackLog)("Home.Copilot.ImageTo3DModel.Text.Done", "文字生成3D模型成功", {

queueId: null  ==  o  ||  null   == =  (s = o.data)  ||  void 0   == =  s ? void 0 : s.queueId
})) : (c = ResourceManager.getString("homegpt_Image_To_Model_sumbit_failed"), r.includes("FAIL_BIZ_NO_BENEFIT") ? (c = ResourceManager.getString("homegpt_no_grade_tip"), (0, v.bugAIModelerPopup)()) : r.includes("FAIL_BIZ_NO_ENOUGH_BENEFIT") ? (c = ResourceManager.getString("homegpt_Image_To_Model_sumbit_failed_grade"), (0, v.bugAIModelerPopup)()) : r.includes("FAIL_BIZ_PHOTO_STATUS_FAIL")  &&  (c = ResourceManager.getString("homegpt_Image_To_Model_sumbit_failed_detect")), pt(!1), dt([{

    avatar: w.default,
    content: c,
    isHost: !0,
    isShowtime: !0,
    interaction: {
    },
timestamp: Date.now()
}]), Ve(!1));
case 2:
case "end":
return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}(),
ot = function() {

    var e = Ge.current;
    if (e) {

        var t = e.clientHeight,
        n = document.querySelector(".homeGPT-dialog-content-scroll");
        n  &&  (n.scrollTop = t - n.clientHeight)
    }
},
at = function(e) {

    ve(y.RecommendedOperationTypes[e].map((function(e) {

        return e.replace(/_/g, " ")
    })))
},
rt = function() {

    var e = vt(Y, I);
    Q(e)
};
(0, d.useEffect)((function() {

    ot();
    var t = Ke.length;
    if (t > 0  &&  Ke[t - 1].isUserReq) {

        Ke[t - 1].isUserReq = !1;
        var i = Ke[t - 1].content;
        if (Be)(0, v.createCancellablePromise)(it(i));
        else(0, v.createCancellablePromise)(nt(i)).then((function(t) {

            ! function(t, i) {

                new Promise((0, c.default)(a.default.mark((function o() {

                    var r, s, c, u, d, p, h, f, g, b, _, C, x, S, w, M;
                    return a.default.wrap((function(o) {

                        for (;;) switch (o.prev = o.next) {

                            case 0:
                            if (f = {

                                avatar: n.avatar,
                                content: ResourceManager.getString("homegpt_error_message"),
                                isHost: !0,
                                interaction: {
                                },
                            timestamp: Date.now()
                        }, g = null  !=  i  &&  null  ! ==   (r = i.data)  &&  void 0  ! ==   r  &&  r.model ? null  ==  i  ||  null   == =  (s = i.data)  ||  void 0   == =  s  ||  null   == =  (s = s.model)  ||  void 0   == =  s ? void 0 : s.message : null  ==  i  ||  null   == =  (c = i.data)  ||  void 0   == =  c ? void 0 : c.message, b = null  !=  i  &&  null  ! ==   (u = i.data)  &&  void 0  ! ==   u  &&  u.model ? null  ==  i  ||  null   == =  (d = i.data)  ||  void 0   == =  d  ||  null   == =  (d = d.model)  ||  void 0   == =  d ? void 0 : d.totalBenefit : null  ==  i  ||  null   == =  (p = i.data)  ||  void 0   == =  p ? void 0 : p.totalBenefit, _ = null  ==  i  ||  null   == =  (h = i.ret)  ||  void 0   == =  h ? void 0 : h[0], C = null  ==  i ? void 0 : i.AITraceId, _.includes("SUCCESS")  &&  g) {

                        o.next = 1;
                        break
                    }
                _.includes("FAIL_BIZ_NO_BENEFIT_TODAY") ? (Re(0), f.content = ResourceManager.getString("homegpt_grade_limit_tip"), (0, v.bugGradePopup)("ai-design-copilot")) : _.includes("FAIL_BIZ_NO_BENEFIT_WHITE_USER") ? (Re(0), f.content = ResourceManager.getString("homegpt_grade_limit_done_tip"), (0, v.bugGradePopup)("ai-design-copilot")) : _.includes("FAIL_BIZ_NO_BENEFIT") ? (Re(0), f.content = ResourceManager.getString("homegpt_no_grade_tip"), (0, v.bugGradePopup)("ai-design-copilot")) : _.includes("FAIL_BIZ_NO_QUOTA_TODAY")  &&  (Re(0), f.content = ResourceManager.getString("homegpt_quota_limit_tip")), Ye([].concat((0, l.default)(Ke), [f])), et(!1, "");
                try {

                    (0, v.trackLog)("Home.Copilot.API.Output", "AI接口返回结果", {

                        AITraceId: C,
                        query: t,
                        result: i,
                        message: g,
                        apiCode: _
                    })
            } catch (e) {

            console.error(e)
        }
    return o.abrupt("return");
    case 1:
    if (Re(b  ||  0), x = function(t, i, o, a) {

        var r, s;
        (0, T.markAutomatedInfo)(T.HomeGptStateEnum.AllFinished, {

            isFinish: t,
            status: i,
            feedbackMessage: o,
            messageObj: a
        }), Ye((function(e) {

        var t = e.filter((function(e) {

            return !e.isTemporary  &&  !e.isProcess
        }));
    return t.push({

        avatar: n.avatar,
        content: o,
        isHost: !0,
        interaction: {
        },
    timestamp: Date.now()
}), t
})), null  !=  a  &&  a.isFuncDone  &&  (e.setHistoryMsg("historyQuery", a.operationType), e.setHistoryMsg("historyQueryOpType", a.operationType)), t  &&  et(!1, ""), (null  ==  a  ||  null   == =  (r = a.recommendedOperationTypes)  ||  void 0   == =  r ? void 0 : r.length) > 0  &&  (te(L.Right), ve(null  ==  a ? void 0 : a.recommendedOperationTypes.map((function(e) {

return e.replace(/_/g, " ")
})))), Ve(!1);
try {

    (0, v.trackLog)("Home.Copilot.Finish.Reply", "完成回复消息", {

        status: i,
        msg: o,
        messageObj: a,
        AITraceId: C
    })
} catch (e) {

console.error(e)
}
Ue  &&  (null  ==  Ue  ||  null   == =  (s = Ue.current)  ||  void 0   == =  s  ||  null   == =  (s = s.resizableTextArea)  ||  void 0   == =  s ? void 0 : s.textArea).focus()
}, S = function(e, t, i, o) {

Ye((function(a) {

    var r = (0, l.default)(a),
    s = r[a.length - 1];
    return s.isTemporary  ||  s.isProcess  ||  s.isHost ? r[a.length - 1] = {

        avatar: n.avatar,
        content: e,
        isHost: !0,
        timestamp: Date.now(),
        isTemporary: !0,
        interaction: {

            selectionItem: t,
            customComponentData: o,
            selectionCallback: i
        }
} : r.push({

avatar: n.avatar,
content: e,
isHost: !0,
timestamp: Date.now(),
isTemporary: !0,
interaction: {

    selectionItem: t,
    customComponentData: o,
    selectionCallback: i
}
}), r
})), U(!1)
}, w = function(e) {

Ye((function(t) {

    var n = t.filter((function(e) {

        return !e.isTemporary  &&  !e.isProcess
    }));
return n.push({

    avatar: k.default,
    content: e,
    isProcess: !0,
    isHost: !0,
    interaction: {
    },
timestamp: Date.now()
}), n
})), U(!1)
}, M = (0, v.parseParams)(g), "fp"  ! ==   HSApp.Config.TENANT  ||  (null  ==  M ? void 0 : M.operationType)  ! ==   y.OperationId.ImageTo3DModel) {

o.next = 3;
break
}
return Ve(!0), o.next = 2, lt();
case 2:
o.next = 4;
break;
case 3:
Ve(!1);
case 4:
m.MessageMgr.execute(g, (function(e) {

    et(!0, e)
}), x, S, w);
case 5:
case "end":
return o.stop()
}
}), o)
}))))
}(i, t)
})).catch((function(e) {
}))
}
}), [Ke]),
(0, d.useEffect)((function() {

    We  &&  (We.current.scrollLeft = 0)
}), [me]),
(0, d.useEffect)((function() {

    I  &&  rt()
}), [I]);
var st = function() {

    var e,
    t;
    we(!(null   == =  (e = adskUser.checkBenefit("AIModeler"))  ||  void 0   == =  e  ||  !e.useful)  ||  (null   == =  (t = adskUser)  ||  void 0   == =  t ? void 0 : t.isEnterprise))
},
lt = function() {

    var e = (0, c.default)(a.default.mark((function e() {

        var t, n, i, o;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return adskUser.aigcBeifits = {

                    totalCount: 0,
                    aiModelerCount: 0
                }, e.next = 1, NWTK.mtop.HomeGPT.getAIGCBenifits();
            case 1:
            null  !=  (n = e.sent)  &&  null  ! ==   (t = n.ret)  &&  void 0  ! ==   t  &&  null  ! ==   (t = t[0])  &&  void 0  ! ==   t  &&  t.includes("SUCCESS")  &&  (o = null  ==  n ? void 0 : n.data, adskUser.aigcBeifits = {

                totalCount: null  ==  o ? void 0 : o.totalCount,
                aiModelerCount: null  ==  o  ||  null   == =  (i = o.aigcCostRatio)  ||  void 0   == =  i ? void 0 : i.aimodeler
            });
        case 2:
        case "end":
        return e.stop()
    }
}), e)
})));
return function() {

    return e.apply(this, arguments)
}
}();
(0, d.useEffect)((function() {

    var t = HSApp.App.getApp(),
    n = new P.HSCore.Util.SignalHook,
    i = t.pluginManager.getPlugin("hsw.brand.ezhome.firstlogin.Plugin");
    return n.listen(t.signalOpenNewDocument, (function() {

        e.clearHistoryMsg()
    })).listen(t.environmentManager.signalEnvironmentActivated, (function(e) {

    var t = e.data.newEnvironmentId;
    t   == =  HSFPConstants.Environment.Render ? at(y.OperationId.RenderSubmit) : t   == =  HSFPConstants.Environment.Default  &&  at(y.OperationId.Others)
})).listen(t.transManager.signalRedone, (function() {

if (me.length > 0  &&  !me.includes(y.OperationId.Undo)) {

    var e = [].concat((0, l.default)(me), [y.OperationId.Undo]);
    ve(e)
}
})).listen(t.transManager.signalUndone, (function() {

if (me.length > 0  &&  !me.includes(y.OperationId.Redo)) {

    var e = [].concat((0, l.default)(me), [y.OperationId.Redo]);
    ve(e)
}
})).listen(null  ==  i ? void 0 : i.signalUserRightsCompleted, (function() {

var e, t, n;
st(), t = adskUser.checkBenefit("homeCopilot"), n = (null  ==  t  ||  null   == =  (e = t.payload)  ||  void 0   == =  e ? void 0 : e.amount)  ||  0, Re(n)
})).listen(null  ==  i ? void 0 : i.signalUserMemberShipCompleted, (function() {

Ee((0, v.isMemberGradeFunc)())
})), window.addEventListener("resize", rt),
function() {

    n.unlistenAll(), window.removeEventListener("resize", rt)
}
}), []);
var ct = (0, _.debounce)((function() {

    if (Ue) {

        var e;
        ce((null  ==  Ue  ||  null   == =  (e = Ue.current)  ||  void 0   == =  e  ||  null   == =  (e = e.resizableTextArea)  ||  void 0   == =  e  ||  null   == =  (e = e.textArea)  ||  void 0   == =  e ? void 0 : e.clientHeight) / 17  >=  3)
    }
}), 50),
ut = function() {

    var e;
    localStorage.setItem(D, "true"),
    null  ==  qe  ||  null   == =  (e = qe.current)  ||  void 0   == =  e  ||  e.close()
},
dt = function(e) {

    Ye((function(t) {

        var n = t.filter((function(e) {

            return !e.isTemporary  &&  !e.isProcess
        }));
    return n.push.apply(n, (0, l.default)(e)), n
}))
},
pt = function(e) {

    U(e)
},
ht = function(e) {

    Oe(e)
},
ft = (0, v.truncateTextIfNeeded)(ResourceManager.getString("homegpt_input_placeholder"));
I  &&  (ft = ResourceManager.getString("homegpt_input_placeholder"), _e   == =  g.VoiceStatus.Recording ? ft = ResourceManager.getString("homegpt_voice_recording") : _e   == =  g.VoiceStatus.Translate  &&  (ft = ResourceManager.getString("homegpt_voice_translate_text")));
var gt = d.default.createElement("div", {

    className: "homeGPT-dialog-input ".concat(le  &&  I ? "multiline" : "")
}, d.default.createElement(b.Input.TextArea, {

ref: Ue,
id: "homeGPT-textarea-widget",
placeholder: ft,
autoFocus: !0,
maxLength: 512,
allowClear: !1,
disabled: G  ||  _e  ! ==   g.VoiceStatus.Done  ||  Fe,
bordered: !1,
autoSize: I ? {

    minRows: 1,
    maxRows: 3
} : {

minRows: 1,
maxRows: 1
},
value: pe,
onKeyDown: function(e) {

    13   == =  e.keyCode  &&  (e.preventDefault(), $e(pe), he(""), ct())
},
onClick: function() {

    I  ||  (N(!0), st(), Ee((0, v.isMemberGradeFunc)()), ut(), (0, v.trackLog)("Home.Copilot.showPanel", "打开design copilot面板"))
},
onChange: function(e) {

    var t;
    he(null  ==  Ue  ||  null   == =  (t = Ue.current)  ||  void 0   == =  t  ||  null   == =  (t = t.resizableTextArea)  ||  void 0   == =  t  ||  null   == =  (t = t.textArea)  ||  void 0   == =  t ? void 0 : t.value), ct()
}
}), d.default.createElement("div", {

className: "homeGPT-send-icon-area"
}, d.default.createElement("div", {

className: "homeGPT-send-icon-bg ".concat(I ? "" : "sleep"),
onClick: function() {

    I ? $e(pe.trim())  &&  (he(""), ct()) : (st(), Ee((0, v.isMemberGradeFunc)()))
}
}, d.default.createElement(h.IconfontView, {

customClass: "homeGPT-send-icon",
showType: "send",
customStyle: {

    fontSize: "22px"
}
})), d.default.createElement("div", {

id: "homeGPT-logo-icon",
className: "".concat(I ? "button-logo-off" : "button-logo-on")
}, d.default.createElement("img", {

src: k.default
})), d.default.createElement("div", {

id: "homeGPT-logo-icon",
className: "".concat(I ? Ke.length > 0 ? "expand-and-fade" : "expand" : "")
}, d.default.createElement("img", {

src: k.default
})), d.default.createElement("div", {

className: "homeGPT-voice-icon"
}, (0, v.isAIMode)()  &&  I  &&  !pe  &&  d.default.createElement(g.VoiceRecorder, {

onVoiceProcess: function(e) {

    Ce(e)
},
onVoiceDone: function(e) {

    !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1] ? (he(""), $e(e)) : he(e), Ce(g.VoiceStatus.Done)
}
}))));
"true"  ! ==   localStorage.getItem(D)  &&  (gt = d.default.createElement(h.Tooltip, {

    overlayClassName: "home-copilot-tool-tip",
    placement: "top",
    trigger: "new",
    title: d.default.createElement("div", {

        className: "tool-tip-area"
    }, d.default.createElement("div", {

    className: "tool-tip-title"
}, ResourceManager.getString("homegpt_copilot_online_tip")), d.default.createElement(h.IconfontView, {

showType: "hs_xian_guanbi",
iconOnclick: ut,
customStyle: {

    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.3)"
}
})),
ref: qe,
getPopupContainer: function(e) {

    return e.parentElement
}
}, gt));
var mt = function(e) {

    if (We  &&  e) {

        var t = We.current.clientWidth,
        n = We.current.children,
        i = We.current.scrollLeft,
        o = i + t,
        a = 0,
        r = -1;
        if (e > 0) {

            r = n.length - 1;
            for (var s = 0; s < n.length; ++s)
            if ((a  +=  6 + n[s].clientWidth) > o) {

                a  -=  n[s].clientWidth,
                r = s;
                break
            }
    } else {

    for (var l = 0; l < n.length; ++l)
    if ((a  +=  6 + n[l].clientWidth)  >=  i) {

        a  -=  t - 20,
        r = l;
        break
    } - 1  ==  r  &&  (a = 0)
}
a = Math.max(0, a),
a = Math.min(a, We.current.scrollWidth - t),
We.current.scrollLeft = a
}
},
vt = function(e, t) {

    var n = 0;
    if (je) {

        var i = je.current.getBoundingClientRect();
        n = t ? Math.min(0, i.top - F.height + F.inputHeight - z) : Math.min(0, i.top - z)
    }
return {

    x: e.x,
    y: e.y - n
}
},
yt = function(e) {

    var t = window.innerHeight,
    n = window.innerWidth,
    i = 0,
    o = 0;
    return e  ||  I ? (o = O.initialRight + F.width - n + z, i = O.initialBottom + F.height - t + z) : (o = O.initialRight + O.width - n + z, i = O.initialBottom + F.inputHeight - t + z),
    {

        left: o,
        top: i,
        bottom: 0,
        right: O.initialRight - z
    }
},
bt = Ke.length,
_t = 0  ==  bt ? d.default.createElement("div", {

    className: "homeGPT-dialog-empty-content"
}, d.default.createElement("div", {

className: "homeGPT-logo-center"
}), d.default.createElement("div", {

className: "homeGPT-logo-text"
}, ResourceManager.getString("homegpt_start_assistant_tip"))) : d.default.createElement(h.Scroll, {

className: "homeGPT-dialog-content-scroll"
}, d.default.createElement("div", {

className: "homeGPT-dialog-content",
ref: Ge
}, Ke.map((function(e, n) {

var i, o;
return n  ==  bt - 1  &&  e.isHost ? d.default.createElement(f.Dialogue, (0, r.default)({

    key: n
}, e, {

onUserInput: $e,
newestUserReq: null   == =  (o = Ke[n - 1])  ||  void 0   == =  o ? void 0 : o.content,
disableInteraction: !1,
uiRefresh: ot,
onCommit: tt,
setDialogueDataList: dt,
setLoading: pt,
setTextInputingFunc: ht,
setIsCurrentAIModeler: Ve
})) : d.default.createElement(f.Dialogue, (0, r.default)({

key: n
}, e, {

onUserInput: $e,
newestUserReq: e.isHost ? null   == =  (i = Ke[n - 1])  ||  void 0   == =  i ? void 0 : i.content : "",
disableInteraction: n  ! ==   bt - 1,
avatar: e.isHost ? w.default : adskUser.photo  ||  t
}))
})), G  &&  d.default.createElement(f.Dialogue, Object.assign({
}, i, {

content: q,
interaction: {
},
timestamp: Date.now(),
isLoading: !0,
onDialogueTerminate: function() {

    var e, t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.HomeGPT);
    null  ==  t  ||  null   == =  (e = t.queryTerminate())  ||  void 0   == =  e  ||  e.dispatch(), U(!1), Ye((0, l.default)(G ? [].concat((0, l.default)(Ke.filter((function(e) {

        return !e.isTemporary  &&  !e.isProcess
    }))), [{

        avatar: n.avatar,
        content: ResourceManager.getString("homegpt_operation_terminate"),
        isHost: !0,
        interaction: {
        },
    timestamp: Date.now()
}]) : (0, l.default)(Ke)))
}
})))),
Ct = d.default.createElement("div", {

    className: "homeGPT-dialog",
    style: {

        width: F.width
    }
}, d.default.createElement("img", {

className: "homeGPT-dialog-bg-decoration",
src: C.default
}), d.default.createElement("div", {

className: "homeGPT-dialog-title"
}, d.default.createElement("div", {

className: "homeGPT-dialog-drag-handler"
}, d.default.createElement(h.IconfontView, {

showType: "hs_motaihua_tuozhuai",
customStyle: {

    fontSize: "20px",
    opacity: .4
}
})), d.default.createElement("div", {

className: "homeGPT-dialog-title-area"
}, d.default.createElement("div", {

className: "homeGPT-dialog-title-text"
}, d.default.createElement("img", {

className: "name",
src: "fp"   == =  HSApp.Config.TENANT ? x.default : S.default
})), d.default.createElement("div", {

className: "homeGPT-dialog-title-privacy"
}, d.default.createElement("div", {

className: "homeGPT-dialog-privacy"
}, d.default.createElement(h.Tooltip, {

overlayClassName: "home-copilot-privacy-tip",
placement: "top",
trigger: "hover",
color: "dark",
title: ResourceManager.getString("homegpt_privacy_content")
}, d.default.createElement("div", null, ResourceManager.getString("homegpt_privacy_name")))), d.default.createElement("div", {

className: "homeGPT-dialog-fold",
onClick: function() {

    N(!1), (0, v.trackLog)("Home.Copilot.hidePanel", "收起design copilot面板")
}
}, d.default.createElement(h.IconfontView, {

showType: "hs_xiao_danjiantou_xia",
customStyle: {

    fontSize: "14px"
}
})))), d.default.createElement("div", {

className: "subtitle-bg ".concat(Pe ? "subtitle-bg-memberGrade" : "", " ").concat("ezhome"   == =  HSApp.Config.TENANT ? "subtitle-bg-hidden" : "")
}, d.default.createElement("span", {

className: "remaining-user-count"
}, Pe ? "".concat(ResourceManager.getString("homegpt_membergrade_remaining_count").replace("{
count
}", String(Ie))) : "".concat(Ie, " ").concat(ResourceManager.getString("homegpt_free_trial"))), !Pe  &&  d.default.createElement("span", {

className: "upgrade-icon",
onClick: function() {

    (0, v.bugGradePopup)("ai-design-copilot")
}
}, d.default.createElement("img", {

src: H.default
}), d.default.createElement("span", {

className: "upgrade-text"
}, ResourceManager.getString("plugin_spark_pic_upgrade"))))), d.default.createElement("div", {

className: "homeGPT-dialog-body"
}, _t, d.default.createElement("div", {

className: "overlay-container"
})), d.default.createElement("div", {

className: "homeGPT-dialog-footer ".concat(Se ? "" : "homeGPT-dialog-footer-grade")
}, d.default.createElement("div", {

className: "homeGPT-dialog-tip-bar"
}, d.default.createElement("div", {

className: "homeGPT-dialog-tips",
ref: We,
onScroll: function() {

    var e = We.current;
    e.scrollWidth  <=  e.clientWidth ? te(L.None) : 0  ==  e.scrollLeft ? te(L.Right) : e.scrollLeft + e.clientWidth  ==  e.scrollWidth ? te(L.Left) : te(L.Both)
}
}, me.map((function(e, t) {

if ("ezhome"   == =  HSApp.Config.TENANT  &&  e   == =  y.OperationId.ImageTo3DModel) return null;
var n = e.replace(/\s/g, "_"),
i = ResourceManager.getString("homegpt_description_".concat(n)),
o = d.default.createElement(d.default.Fragment, null, i);
return e  ! ==   y.OperationId.ImageTo3DModel  ||  Se  ||  (o = d.default.createElement(d.default.Fragment, null, d.default.createElement("span", null, i), d.default.createElement("span", {

    className: "tip-grade-icon"
}, d.default.createElement("img", {

src: A.default
})))), d.default.createElement("span", {

className: G  ||  _e  ! ==   g.VoiceStatus.Done  ||  Fe ? "tip-item disable" : "tip-item",
key: "".concat(t, "_").concat(e),
onClick: function() {

    return o = n, a = e, void(Qe(t = i)  &&  (a  ! ==   y.OperationId.ImageTo3DModel  ||  Se ? (et(!0, ""), Je(t, null)) : (0, v.bugAIModelerPopup)(), (0, v.trackLog)("Home.Copilot.Tips", "点击快捷标签输入", {

        key: o,
        name: t
    })));
var t, o, a
}
}, o)
}))), d.default.createElement("div", {

className: "homeGPT-dialog-tip-block-l ".concat(I  &&  [L.Both, L.Left].includes(ee) ? "active" : ""),
onClick: function() {

    mt(-1)
}
}, d.default.createElement(h.IconfontView, {

customClass: "homeGPT-dialog-tip-arrow-l",
showType: "hs_xiao_shuangjiantou_zuo",
customStyle: {

    fontSize: "12px"
}
})), d.default.createElement("div", {

className: "homeGPT-dialog-tip-block-r ".concat(I  &&  [L.Both, L.Right].includes(ee) ? "active" : ""),
onClick: function() {

    mt(1)
}
}, d.default.createElement(h.IconfontView, {

customClass: "homeGPT-dialog-tip-arrow-r",
showType: "hs_xiao_shuangjiantou_you",
customStyle: {

    fontSize: "12px"
}
}))), d.default.createElement("div", {

className: "homeGPT-dialog-input ".concat(le  &&  I ? "multiline" : "")
}, d.default.createElement("div", {

className: "homeGPT-textarea-widget-placeholder"
}))));
return d.default.createElement(d.default.Fragment, null, d.default.createElement(p.default, {

    defaultClassName: "homeGPT-entry homeGPT-dialog-frame ".concat(I ? "full" : ""),
    handle: ".homeGPT-dialog-drag-handler",
    position: Y,
    bounds: R({
    }, yt(!0)),
onDrag: function(e, t) {

    Q(t)
}
}, d.default.createElement("div", null, d.default.createElement("div", {

className: "homeGPT-dialog-main"
}, Ct))), d.default.createElement(p.default, {

defaultClassName: "homeGPT-entry homeGPT-floating ".concat(I  &&  le ? "multi" : ""),
disabled: I,
position: Y,
bounds: R({
}, yt(!1)),
onDrag: function(e, t) {

    Q(t)
}
}, d.default.createElement("div", {

className: "homeGPT-dialog",
style: {

    width: I ? O.expandWidth : O.width
},
ref: je
}, d.default.createElement("div", {

className: "homeGPT-dialog-footer"
}, gt))))
}
}
