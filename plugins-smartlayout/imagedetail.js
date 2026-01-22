/**
 * Module: ImageDetail
 * Original ID: 706356
 * Exports: ImageDetail
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageDetail = void 0;
var a = o(n(420799)),
i = o(n(416996)),
r = n(304883),
l = o(n(166861)),
s = n(500992),
c = n(678797);
n(171523);
var u = n(30744),
d = n(88305),
p = n(188311),
g = n(634988),
m = n(943454),
h = n(699072),
f = {

    processStatus: 0,
    processSchedule: 0,
    processRemainingDuration: 10
};
t.ImageDetail = function(e) {

    var t,
    n = e.data,
    o = e.dataList,
    v = e.task,
    y = e.handleClose,
    b = e.handleDelete,
    _ = e.handleViewed,
    S = (0, r.useState)(o.filter((function(e) {

        return !!e.imageUrl
    }))),
w = (0, i.default)(S, 2),
C = w[0],
k = w[1],
x = (0, r.useState)(!1),
P = (0, i.default)(x, 2),
E = P[0],
T = (P[1], (0, r.useState)(!1)),
M = (0, i.default)(T, 2),
A = M[0],
R = M[1],
H = C.length;
if (H  <=  0  ||  !n) return React.createElement("div", null);
var I = (0, r.useRef)(C.findIndex((function(e) {

    return e.subTaskId   == =  n.subTaskId
}))),
D = (0, r.useState)(!1),
O = (0, i.default)(D, 2),
L = O[0],
B = O[1],
F = (0, r.useRef)(),
N = (0, r.useState)(f),
z = (0, i.default)(N, 2),
U = z[0],
V = z[1],
j = (0, r.useState)(n),
W = (0, i.default)(j, 2),
G = W[0],
q = W[1],
K = G.imageName,
$ = G.imageUrl,
Z = G.picWight,
X = G.picHeight,
Y = G.proportionWidth,
J = G.proportionHeight,
Q = G.roomTypeName,
ee = G.styleTypeName,
te = [{

        name: ResourceManager.getString("plugin_render_optionprompt_size"),
        value: "".concat(Z, " * ").concat(X)
    },
{

    name: ResourceManager.getString("plugin_render_aspect_ratio"),
    value: "".concat(Y, " : ").concat(J)
},
{

    name: ResourceManager.getString("plugin_spark_pic_room_type"),
    value: Q
},
{

    name: ResourceManager.getString("save_genre"),
    value: ee
}],
ne = !(null   == =  (t = adskUser.benefits)  ||  void 0   == =  t  ||  null   == =  (t = t.noWatermark)  ||  void 0   == =  t  ||  !t.useful),
oe = d.Action.isMemberGrade(),
ae = [{

        name: ResourceManager.getString("plugin_spark_pic_image_generate"),
        icon: "hs_xian_lingtuji",
        handleClick: function() {

            return ie(G)
        },
    disable: !0
},
{

    name: ResourceManager.getString("plugin_spark_pic_remove_watermark_tip"),
    icon: "hs_mian_qushuiyin",
    handleClick: function() {

        return re()
    },
showVip: !oe,
toolTipCom: function() {

    return React.createElement(h.BuyMemberContainer, {

        hasBenefit: oe,
        sourcePage: "sparkpic_detail_watermark"
    })
},
unable: !ne,
disable: "fp"  ! ==   HSApp.Config.TENANT
},
{

    name: ResourceManager.getString("plugin_export2d_download_title"),
    icon: "hs_mian_xiazai",
    handleClick: function() {

        return d.Action.downloadImage(G)
    }
},
{

    name: ResourceManager.getString("share_event"),
    icon: "hs_mian_fenxiang",
    handleClick: function() {

        return d.Action.showShareModal(G)
    }
},
{

    name: ResourceManager.getString("project_dnstool_delete_event"),
    icon: "hs_mian_shanchu",
    handleClick: function() {

        return le(G)
    }
},
{

    name: ResourceManager.getString("plugin_spark_pic_image_Feed_back"),
    icon: "hs_mian_moxingmanyidu",
    handleClick: function() {

        return d.Action.showFeedBackEntry(G)
    },
disable: adskUser.hideFeedback
}],
ie = function(e) {

    d.Action.submitByImage(e, v, (function() {

        y(!0)
    }))
},
re = function() {

    ne  &&  (G.includeWatermark ? d.Action.removeWatermark([G], "sparkpic_detail_watermark").then((function(e) {

        if ((null  ==  e ? void 0 : e.code)   == =  d.ENUM_CODE.Success) {

            var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
            null  ==  t  ||  t.refreshBenefits(), G.processStatus = g.RenderJobStatusCode.PENDING, se([G], !0), R(!0)
        }
    LiveHint.show(ResourceManager.getString(null  ==  e ? void 0 : e.msg), 2e3, null, {

        status: LiveHint.statusEnum.completed,
        canclose: !0
    })
})) : LiveHint.show(ResourceManager.getString("plugin_spark_pic_img_no_watermark"), 3e3, null, {

status: LiveHint.statusEnum.completed,
canclose: !0
}))
},
le = function(e) {

    d.Action.deleteRender(e, (function() {

        var t = C.filter((function(e) {

            return e.subTaskId  ! ==   G.subTaskId
        }));
    b(e), t.length ? (k(t), q(t[Math.min(I.current, t.length - 1)])) : pe()
}))
},
se = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    F.current = setInterval((function() {

        d.Action.refreshJobs(e).then((function(e) {

            ce(e[0], t)
        })).catch((function() {

        ue()
    }))
}), 1e3)
},
ce = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1],
    n = e.processStatus,
    o = e.processSchedule,
    i = e.processRemainingDuration;
    if (n  ! ==   g.RenderJobStatusCode.DISPATCHED  &&  n  ! ==   g.RenderJobStatusCode.PENDING) {

        ue();
        var r = [e];
        t  &&  ((r = (0, a.default)(C))[I.current] = e),
        k(r),
        q(e),
        n   == =  g.RenderJobStatusCode.FAILED  &&  LiveHint.show(ResourceManager.getString("plugin_spark_pic_image_upgrade_faild"), 3e3, null, {

            status: LiveHint.statusEnum.warning,
            canclose: !0
        })
} else V({

processStatus: n,
processSchedule: o,
processRemainingDuration: i
})
},
ue = function() {

    F.current  &&  (clearInterval(F.current), F.current = null),
    B(!1),
    V(f)
};
(0, r.useEffect)((function() {

    return function() {

        ue()
    }
}), []);
var de = "fp"   == =  HSApp.Config.TENANT ? window.innerWidth - 500 : window.innerWidth - 650,
pe = function() {

    y(E  ||  A, E ? void 0 : A ? v : void 0)
};
return React.createElement("div", {

    className: "spark-pic-image-detail"
}, React.createElement("div", {

className: "mask"
}), React.createElement(u.PinchZoomPan, {

customClassName: L ? "zoom_disable" : "",
minScale: "auto",
maxScale: 4,
position: "center",
initialScale: "auto",
zoomButtons: !0,
doubleTapBehavior: "reset",
initialLeft: 0,
initialTop: 0,
imageUrl: $
}, React.createElement("img", {

src: $,
alt: "loaded"
})), L ? U.processStatus   == =  g.RenderJobStatusCode.PENDING ? React.createElement("div", {

className: "queue-card-tip"
}, ResourceManager.getString("project_render_pendding"), "...") : React.createElement(p.ProgressContainer, {

customClassName: "process_area",
processRemainingDuration: U.processRemainingDuration,
processSchedule: U.processSchedule
}) : null, React.createElement("div", {

className: "icons"
}, React.createElement("div", {

className: "header"
}, React.createElement("div", {

className: "left"
}, React.createElement("div", {

className: "name",
style: {

    maxWidth: "".concat(de, "px")
}
}, K), React.createElement("div", {

className: "ai-params"
}, React.createElement("div", {

className: "text"
}, ResourceManager.getString("AI_params")), React.createElement("span", {

className: "expand-arrow"
}), React.createElement("div", {

className: "detail-container-wrap"
}, te.map((function(e) {

return React.createElement("div", {

    className: "item"
}, React.createElement("div", {

className: "key"
}, e.name, ": "), React.createElement("div", {

className: "value"
}, e.value))
}))))), React.createElement("div", {

className: "right",
onClick: pe
}, React.createElement(s.IconfontView, {

customStyle: {

    color: "white"
},
showType: "hs_xian_guanbi"
}))), React.createElement("div", {

className: (0, l.default)("arrow", {

    arrow_disable: L
})
}, React.createElement("div", {

className: "icon-container left",
onClick: function() {

    var e = (I.current - 1 + H) % H;
    I.current = e;
    var t = C[e];
    q(t), d.Action.viewedImage(t.subTaskId), null  ==  _  ||  _(t)
}
}, React.createElement(c.IconfontView, {

showType: "hs_icon_tucejiantouzuo",
customStyle: {

    fontSize: "40px",
    color: "#fff"
}
})), React.createElement("div", {

className: "icon-container right",
onClick: function() {

    var e = (I.current + 1) % H;
    I.current = e;
    var t = C[e];
    q(t), d.Action.viewedImage(t.subTaskId), null  ==  _  ||  _(t)
}
}, React.createElement(c.IconfontView, {

showType: "hs_icon_tucejiantouzuo",
customStyle: {

    fontSize: "40px",
    color: "#fff"
}
}))), React.createElement("div", {

className: (0, l.default)("bottom", {

    bottom_disable: L
})
}, React.createElement(m.ActionContainer, {

actionList: ae
}))))
}
}
