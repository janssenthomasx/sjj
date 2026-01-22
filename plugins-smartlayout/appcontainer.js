/**
 * Module: AppContainer
 * Original ID: 453423
 * Exports: AppContainer
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AppContainer = void 0;
var a = o(n(796219)),
i = o(n(332541)),
r = (o(n(747480)), o(n(797560))),
l = o(n(751224)),
s = o(n(684190)),
c = o(n(999944)),
u = o(n(126007)),
d = o(n(474653)),
p = o(n(690294)),
g = n(304883),
m = n(538639),
h = o(n(166861)),
f = n(269094),
v = n(419895),
y = n(880026),
b = n(775848),
_ = n(449689),
S = n(554926),
w = n(308562),
C = n(32071),
k = n(109926);
n(413707);
var x = n(73420),
P = n(518193);

function E(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function T(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? E(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : E(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function M(e, t, n) {

    return t = (0, d.default)(t),
    (0, u.default)(e, A() ? Reflect.construct(t, n  ||  [], (0, d.default)(e).constructor) : t.apply(e, n))
}

function A() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (A = function() {

    return !!e
})()
}
var R = m.Layout.Sider,
H = m.Layout.Content,
I = m.Layout.Footer,
D = function(e) {

    function t(e) {

        var n;
        return (0, s.default)(this, t),
        (n = M(this, t, [e])).leftPanelRef = void 0,
        n.frameRef = void 0,
        n.rightPanelRef = void 0,
        n.authorizeManager = void 0,
        n.updateSelectedRoomType = function() {

            var e,
            t,
            o,
            a = n.state,
            i = a.pageInfo,
            r = a.roomTypeMapping,
            l = (0, C.getRoomCameraIn)();
            if (null  !=  l  &&  l.roomType  &&  null  !=  i  &&  i.roomTypeList) {

                n.checkRoomsInfo(l);
                var s = null  ==  i  ||  null   == =  (e = i.roomTypeList)  ||  void 0   == =  e ? void 0 : e.find((function(e) {

                    var t;
                    return null   == =  (t = r[e.code])  ||  void 0   == =  t ? void 0 : t.includes(l.roomType)
                })),
            c = (null   == =  (t = n.leftPanelRef)  ||  void 0   == =  t  ||  null   == =  (t = t.current)  ||  void 0   == =  t ? void 0 : t.getCustomizedData()).stylerSelect;
            (i.styleDisableRoomList  &&  i.styleDisableRoomList[c.code]  ||  []).includes(null  ==  s ? void 0 : s.code)  ||  s  &&  (null   == =  (o = n.leftPanelRef)  ||  void 0   == =  o  ||  null   == =  (o = o.current)  ||  void 0   == =  o  ||  o.setSelectedRoomType(s))
        }
},
n.headerBackClick = function() {

    (0, n.props.quitEnv)()
},
n.authorize = function(e) {

    n.authorizeManager.authorize(e)
},
n.proportionOnChange = function(e) {

    e  &&  n.setState({

        proportion: {

            width: e.proportionWidth,
            height: e.proportionHeight
        }
})
},
n.renderAIImage = (0, l.default)(a.default.mark((function e() {

    var t, o;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (!0  ! ==   n.state.isSubmit) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        if ((o = null   == =  (t = n.leftPanelRef)  ||  void 0   == =  t  ||  null   == =  (t = t.current)  ||  void 0   == =  t ? void 0 : t.getCustomizedData()).proportionSelect) {

            e.next = 2;
            break
        }
    return e.abrupt("return");
    case 2:
    return e.next = 3, n.checkSaveBeforeSubmit();
    case 3:
    if (e.sent) {

        e.next = 4;
        break
    }
return e.abrupt("return");
case 4:
n.setState({

    isSubmit: !0
}, (function() {

P.HSApp.App.getApp().userTrackLogger.push(S.userTrackId, {

    description: "点击立刻成图按钮",
    group: HSFPConstants.LogGroupTypes.SparkPic
}, {
}), n.getDataToRenderImg(o)
}));
case 5:
case "end":
return e.stop()
}
}), e)
}))),
n.checkSaveBeforeSubmit = function() {

    return P.HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.persistence.Plugin").ensureSaved(null, null, !1).then((function(e) {

        return e
    })).catch((function(e) {

    return !1
}))
},
n.getDataToRenderImg = function() {

    var e = (0, l.default)(a.default.mark((function e(t) {

        var o, i, r, l, s, c, u, d, p, g, m, h, f, v, y, b;
        return a.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                if (o = t.proportionSelect, i = t.resolutionRatioSelect, r = t.imageCountSelect, l = t.imageReferenceStrengthSelect, s = t.stylerSelect, c = t.roomTypeSelect, !(i.privilegeCount  <=  0)) {

                    e.next = 1;
                    break
                }
            return null   == =  (u = n.leftPanelRef)  ||  void 0   == =  u  ||  null   == =  (u = u.current)  ||  void 0   == =  u  ||  u.showWarnModel(i), n.setState({

                isSubmit: !1
            }), e.abrupt("return");
        case 1:
        return e.next = 2, (0, C.getclipImg)(n.state.frameBound);
        case 2:
        return d = e.sent, p = (0, C.getRoomCameraIn)(), g = (0, C.getRoomInfo)(p), e.next = 3, Promise.all([w.FetchData.uploadImgToUrl(d), w.FetchData.putHouseDataToOss(g)]);
        case 3:
        return m = e.sent, h = {

            proportion: null  ==  o ? void 0 : o.code,
            resolutionRatio: null  ==  i ? void 0 : i.code,
            imageCount: r,
            imageReferenceStrength: l,
            styler: null  ==  s ? void 0 : s.code,
            roomType: null  ==  c ? void 0 : c.code,
            originImageUrl: m[0],
            designId: P.HSApp.App.getApp().designMetadata.get("designId"),
            roomInfoUrl: m[1]
        }, e.next = 4, w.FetchData.renderAIImage(h);
    case 4:
    if (!(f = e.sent).code) {

        e.next = 5;
        break
    }
return n.showErrMsg(f, {

    resolutionRatioSelect: i
}), n.setState({

isSubmit: !1
}), e.abrupt("return");
case 5:
return v = P.HSApp.App.getApp(), y = v.designMetadata.get("designId"), null  !=  f  &&  f.result  &&  y  &&  (n.runAnimation(h.originImageUrl), n.setState({

    data: {

        renderNumber: h.imageCount,
        mockImage: h.originImageUrl
    },
isSubmit: !1,
keepSelect: !0
})), e.next = 6, w.FetchData.getPageInfo();
case 6:
(b = e.sent).code  ||  n.setState({

    pageInfo: T({
    }, b)
});
case 7:
case "end":
return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}(),
n.showConfirmModel = function() {

    var e = m.Modal.confirm({

        title: null,
        centered: !0,
        content: (0, C.getString)("plugin_spark_pic_queue_is_full"),
        okText: (0, C.getString)("plugin_spark_pic_model_confirm_ok"),
        cancelText: function() {

            return null
        },
    icon: null,
    closable: !0,
    className: "model_container",
    onOk: function(t) {

        t(), e.destroy()
    }
})
},
n.state = {

    visible: !1,
    isSubmit: !1,
    pageInfo: void 0,
    keepSelect: !1,
    data: {
    },
roomTypeMapping: {
},
proportion: {

    width: 1,
    height: 1
}
},
n.authorizeManager = new k.AuthorizeManager,
n.leftPanelRef = (0, g.createRef)(),
n.frameRef = (0, g.createRef)(),
n.rightPanelRef = (0, g.createRef)(),
n
}
return (0, p.default)(t, e),
(0, c.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            Promise.all([w.FetchData.getPageInfo(), w.FetchData.getJSONFromOss(w.FetchData.getRoomTypeMappingUrl())]).then((function(t) {

                e.setState({

                    pageInfo: T({
                    }, t[0]),
                roomTypeMapping: t[1]
            })
    }))
}
}, {

key: "updateView",
value: function(e) {

    var t = this,
    n = !(arguments.length > 1  &&  void 0  ! ==   arguments[1])  ||  arguments[1];
    this.setState({

        visible: e
    }), e  ||  this.setState({

    data: {
    }
}), n  &&  e  &&  w.FetchData.getPageInfo().then((function(e) {

var n;
if (e.code) t.showErrMsg(e);
else {

    var o = null   == =  (n = e.proportionList)  ||  void 0   == =  n ? void 0 : n[0];
    t.setState({

        pageInfo: T({
        }, e),
    keepSelect: !1,
    proportion: {

        width: o.proportionWidth,
        height: o.proportionHeight
    }
}, (function() {

t.updateSelectedRoomType()
}))
}
}))
}
}, {

key: "checkRoomsInfo",
value: function(e) {

    var t, n = localStorage.getItem(S.CHECK_ROOMS_INFO);
    if (!n  &&  (null   == =  (t = P.HSApp.Util.ImportUtil.getContentsInRoom(e))  ||  void 0   == =  t ? void 0 : t.length)  <=  0) {

        var o = '<span class="action">'.concat((0, C.getString)("plugin_spark_pic_no_more_reminders"), "</span>");
        LiveHint.show((0, C.getString)("plugin_spark_pic_reminders"), 3e3, (function() {

            localStorage.setItem(S.CHECK_ROOMS_INFO, "true"), LiveHint.hide()
        }), {

        canclose: !0,
        append: o,
        customizedClassName: "spark-pic-live-hint"
    })
}
}
}, {

key: "runAnimation",
value: function(e) {

    $(".spark-pic-clip-image").remove(), $(document.body).append("<div class='spark-pic-clip-image'></div>");
    try {

        var t = this.frameRef.current.state.style,
        n = t.top,
        o = t.width,
        a = t.height;
        $(".spark-pic-clip-image").css({

            top: "".concat(n, "px"),
            width: "".concat(o, "px"),
            height: "".concat(a, "px"),
            "background-image": "url(".concat(e, ")"),
            position: "fixed",
            left: 200,
            "background-size": "cover",
            "background-repeat": "no-repeat"
        });
    var i = document.querySelector(".image-browser-icon"),
    r = i.getBoundingClientRect();
    $(".spark-pic-clip-image").css({

        top: "42px",
        left: "".concat(r.left, "px"),
        width: "30px",
        height: "30px",
        zIndex: "1003",
        opacity: 0,
        transform: "translate3d(0, 0, 0)",
        transition: "top 0.5s ease-in-out, left 0.5s ease-in-out, width 0.5s ease-in-out, height 0.5s ease-in-out, opacity 0.5s ease-in-out"
    }), setTimeout((function() {

    i.classList.add("submitingAnimation"), setTimeout((function() {

        i.classList.remove("submitingAnimation")
    }), 510)
}), 500), setTimeout((function() {

$(".spark-pic-clip-image").remove()
}), 500)
} catch (e) {

$(".spark-pic-clip-image").remove()
}
}
}, {

key: "render",
value: function() {

    var e, t = this,
    o = this.state,
    a = o.visible,
    i = o.pageInfo,
    r = o.data,
    l = o.isSubmit,
    s = o.proportion,
    c = o.keepSelect,
    u = null   == =  (e = adskUser.checkBenefit("whiteLabel", "hideOfficialCourse"))  ||  void 0   == =  e ? void 0 : e.useful;
    return React.createElement(m.Layout, {

        className: (0, h.default)("spark_pic_Layout", {

            layout_invisible: !a
        })
}, React.createElement(f.Header, {

onBackClick: this.headerBackClick,
data: r,
title: (0, C.getString)("render_ribp_finish"),
showBrowserLite: a,
showTeachingBtn: !u,
customClass: "spark_pic"
}), React.createElement(m.Layout, null, React.createElement(R, {

className: "sider sider_left",
width: "280"
}, React.createElement(b.LeftPanelContainer, {

pageInfo: i,
ref: this.leftPanelRef,
authorize: this.authorize,
proportionOnChange: this.proportionOnChange,
keepSelect: c
})), React.createElement(m.Layout, null, React.createElement(H, null, React.createElement(x.CaptureFrame, {

proportion: s,
ref: this.frameRef,
setBound: function(e) {

    return t.setState({

        frameBound: e
    })
}
})), React.createElement(I, {

className: "footer"
}, React.createElement(y.SwitchView, null), React.createElement("div", {

className: (0, h.default)("ai_pic_btn", {

    ai_pic_submit: l
}),
onClick: this.renderAIImage
}, l ? React.createElement("img", {

className: "loading_icon",
src: n(844282),
alt: ""
}) : ResourceManager.getString("plugin_spark_pic_render_ai_image")), React.createElement(v.CameraBar, null))), React.createElement(R, {

className: "sider sider_right",
width: "240"
}, React.createElement(_.RightPanelContainer, {

ref: this.rightPanelRef,
visible: this.state.visible,
frameBound: this.state.frameBound
}))))
}
}, {

key: "showErrMsg",
value: function(e, t) {

    var n;
    switch (e.code) {

        case w.TMtopCode.FAIL_BIZ_NO_BENEFIT:
        null   == =  (n = this.leftPanelRef)  ||  void 0   == =  n  ||  null   == =  (n = n.current)  ||  void 0   == =  n  ||  n.showWarnModel(t.resolutionRatioSelect);
        break;
        case w.TMtopCode.FAIL_BIZ_QUEUE_IS_FULL:
        this.showConfirmModel();
        break;
        case w.TMtopCode.FAIL_BIZ_GREATER_QUEUEABLE_QUANTITY:
        case w.TMtopCode.FAIL_SYS_HSF_INVOKE_ERROR:
        LiveHint.show(e.msg, 2e3, null, {

            status: LiveHint.statusEnum.warning,
            canclose: !0
        })
}
}
}])
}(g.Component);
t.AppContainer = (0, g.forwardRef)((function(e, t) {

    var n = (0, g.useRef)(null);
    return (0, g.useImperativeHandle)(t, (function() {

        return {

            updateView: function(e, t) {

                return n.current.updateView(e, t)
            },
        updateSelectedRoomType: function() {

            n.current.updateSelectedRoomType()
        }
}
}), []), React.createElement(D, (0, i.default)({
}, e, {

ref: n
}))
}))
}
