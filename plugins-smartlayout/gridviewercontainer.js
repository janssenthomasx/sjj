/**
 * Module: GridViewerContainer
 * Original ID: 360251
 * Exports: GridViewerContainer
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GridViewerContainer = void 0;
var a = o(n(797560)),
i = o(n(420799)),
r = o(n(416996)),
l = n(304883),
s = n(538639),
c = n(873185),
u = n(88305),
d = n(634988),
p = n(150071),
g = n(706356),
m = n(276033),
h = n(30397),
f = n(668295),
v = n(439033),
y = n(308562),
b = n(500992),
_ = n(699072);

function S(e, t) {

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

function w(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? S(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : S(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
n(831947);
t.GridViewerContainer = function(e) {

    var t = e.updateSparkPicCoupon,
    o = (0, l.useRef)(),
    a = (0, l.useState)([]),
    S = (0, r.default)(a, 2),
    C = S[0],
    k = S[1],
    x = (0, l.useState)([]),
    P = (0, r.default)(x, 2),
    E = P[0],
    T = P[1],
    M = (0, l.useState)(!1),
    A = (0, r.default)(M, 2),
    R = A[0],
    H = A[1],
    I = (0, l.useState)(!1),
    D = (0, r.default)(I, 2),
    O = D[0],
    L = D[1],
    B = (0, l.useState)(),
    F = (0, r.default)(B, 2),
    N = F[0],
    z = F[1],
    U = (0, l.useState)(),
    V = (0, r.default)(U, 2),
    j = V[0],
    W = V[1],
    G = (0, l.useState)(0),
    q = (0, r.default)(G, 2),
    K = q[0],
    $ = q[1],
    Z = (0, l.useState)(0),
    X = (0, r.default)(Z, 2),
    Y = X[0],
    J = X[1],
    Q = 48,
    ee = (0, l.useState)({
    }),
te = (0, r.default)(ee, 2),
ne = te[0],
oe = te[1];
(0, l.useEffect)((function() {

    return e.show ? (se(Y, Q), Promise.all([y.FetchData.getPageInfo(), y.FetchData.getJSONFromOss(y.FetchData.getRoomTypeMappingUrl())]).then((function(e) {

        W(w({
        }, e[0]))
}))) : (Ce(), J(1), oe({
}), H(!1), T([])),
function() {

    Ce()
}
}), [e.show]);
var ae,
ie,
re,
le,
se = function(t, n) {

    var o = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    };
Ce(),
u.Action.fetchAllImage(w({

    limit: n,
    offset: t
}, o), !0).then((function(t) {

var n = t.items,
o = t.offset,
a = t.total;
k(n  ||  []), J(o  ||  1), $(a  ||  0), H(!1), T([]), e.show  &&  we(n)
}))
},
ce = function(e) {

    var n = [];
    return e.processStatus   == =  d.RenderJobStatusCode.SUCCESS ? (n.push.apply(n, [{

            key: h.ActionKey.Generate,
            icon: "hs_xian_lingtuji",
            title: "plugin_spark_pic_image_generate",
            callback: function() {

                return function(e) {

                    u.Action.submitByImage(e, void 0, (function() {

                        se(Y, Q), t()
                    }))
            }(e)
    },
disable: !0
}, {

key: h.ActionKey.Download,
icon: "hs_mian_xiazai",
title: "project_dnstool_download",
callback: function() {

    return u.Action.downloadImage(e)
}
}, {

key: h.ActionKey.Share,
icon: "hs_mian_fenxiang",
title: "project_dnstool_share",
callback: function() {

    return u.Action.showShareModal(e)
}
}, {

key: h.ActionKey.Delete,
icon: "hs_mian_shanchu",
title: "project_dnstool_delete",
callback: function() {

    return u.Action.deleteRender(e, de)
}
}]), adskUser.hideFeedback  ||  n.push({

key: h.ActionKey.FeedBack,
icon: "hs_mian_moxingmanyidu",
title: "plugin_spark_pic_image_Feed_back",
callback: function() {

    return u.Action.showFeedBackEntry(e)
}
})) : e.processStatus   == =  d.RenderJobStatusCode.FAILED  &&  n.push({

key: h.ActionKey.Delete,
icon: "hs_mian_shanchu",
title: "project_dnstool_delete",
callback: function() {

    return u.Action.deleteRender(e, de)
}
}),
n
},
ue = function(e) {

    u.Action.viewedImage(e.subTaskId)
},
de = function() {

    1   == =  C.length  &&  Y > 1 ? se(Y - 1, Q, ne) : se(Y, Q, ne)
},
pe = (0, l.useState)(!1),
ge = (0, r.default)(pe, 2),
me = ge[0],
he = ge[1],
fe = u.Action.isMemberGrade(),
ve = function(e) {

    if (fe) return 0   == =  e.length ? LiveHint.show(ResourceManager.getString("plugin_spark_pic_select_image"), 2e3, (function() {

        LiveHint.hide()
    }), {

    canclose: !0
}) : void
function(e) {

    u.Action.removeWatermark(e, "sparkpic_all_watermark").then((function(e) {

        e.msg  &&  LiveHint.show(ResourceManager.getString(e.msg), 2e3, (function() {

            LiveHint.hide()
        }), {

        canclose: !0
    });
var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
null  ==  t  ||  t.refreshBenefits(), se(Y, Q, ne)
}))
}(e)
},
ye = function(e) {

    var t = [];
    t = E.map((function(e) {

        return e.subTaskId
    })).includes(e.subTaskId) ? E.filter((function(t) {

    return t.subTaskId  ! ==   e.subTaskId
})) : [].concat((0, i.default)(E), [e]),
C.length  &&  C.length   == =  t.length ? H(!0) : H(!1),
T(t)
},
be = function() {

    return Math.ceil(K / Q)
},
_e = function() {

    return Y
},
Se = function(e) {

    return e.filter((function(e) {

        return e.processStatus  ! ==   d.RenderJobStatusCode.SUCCESS  &&  e.processStatus  ! ==   d.RenderJobStatusCode.FAILED  &&  e.processStatus  ! ==   d.RenderJobStatusCode.NOPERMISSION
    })).length
},
we = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [];
    Se(e)  &&  (o.current = setInterval((function() {

        u.Action.refreshJobs(e).then((function(t) {

            if (Se(t)  ||  Ce(), t.length) {

                var n = e.map((function(e) {

                    var n = t.find((function(t) {

                        return t.subTaskId   == =  e.subTaskId
                    }));
                return n  ||  e
            }));
        k(n)
    }
}))
}), 1e3))
},
Ce = function() {

    clearInterval(o.current),
    o.current = null
};
return e.show  &&  React.createElement("div", {

    className: "grid-viewer-wrapper"
}, ReactDOM.createPortal(React.createElement("div", {

className: "left"
}, React.createElement("span", {

style: {

    paddingLeft: 4,
    paddingRight: 4
}
}, "|"), React.createElement("p", {

className: "pic-count"
}, ResourceManager.getString("plugin_spark_pic_count").replace("{
num
}", K)), React.createElement("p", {

className: "pic-count"
}, React.createElement("span", {

style: {

    paddingLeft: 4,
    paddingRight: 4
}
}, "|"), ResourceManager.getString("plugin_spark_pic_selected_count").replace("{
num
}", E.length)), !!C.filter((function(e) {

return [d.RenderJobStatusCode.SUCCESS, d.RenderJobStatusCode.FAILED].includes(e.processStatus)
})).length  &&  React.createElement(s.Checkbox, {

checked: R,
onChange: function(e) {

    e.target.checked ? (T(C.filter((function(e) {

        return e.processStatus   == =  d.RenderJobStatusCode.SUCCESS
    }))), H(!0)) : (T([]), H(!1))
}
}, ResourceManager.getString("select_all"))), document.getElementsByClassName("image-browser-left-portal")[0]), ReactDOM.createPortal(React.createElement("div", {

className: "right"
}, React.createElement(v.FilterPanel, {

show: e.show,
filterItems: (ae = {

    code: "all",
    name: ResourceManager.getString("plugin_spark_pic_all_room_type")
}, ie = {

code: "all",
name: ResourceManager.getString("plugin_spark_pic_all_styler")
}, re = [ae].concat((0, i.default)((null  ==  j ? void 0 : j.roomTypeList)  ||  [])), le = [ie].concat((0, i.default)((null  ==  j ? void 0 : j.stylerList)  ||  [])), [{

    type: v.FilterType.RoomType,
    list: re
}, {

type: v.FilterType.Styler,
list: le
}]),
callback: function(e) {

    se(1, Q, e), oe(e)
}
}), React.createElement("div", {

className: "select-all-images"
}, React.createElement("div", {

className: "images-btn delete-btn",
onClick: function() {

    return function(e) {

        if (0   == =  e.length) return LiveHint.show(ResourceManager.getString("plugin_spark_pic_select_image"), 2e3, (function() {

            LiveHint.hide()
        }), {

        canclose: !0
    });
u.Action.deleteRenders(e, (function() {

    e.length   == =  C.length  &&  Y > 1 ? se(Y - 1, Q, ne) : se(Y, Q, ne), H(!1), T([])
}))
}(E)
}
}, ResourceManager.getString("delete")), React.createElement("div", {

className: "images-btn download-btn",
onClick: function() {

    return function(e) {

        if (0   == =  e.length) return LiveHint.show(ResourceManager.getString("plugin_spark_pic_select_image"), 2e3, (function() {

            LiveHint.hide()
        }), {

        canclose: !0
    });
me  ||  (he(!0), u.Action.batchDownloadSubTasks(e).then((function(e) {

    H(!1), T([]), he(!1)
})))
}(E)
}
}, me ? React.createElement(React.Fragment, null, React.createElement("div", {

className: "loading"
}), ResourceManager.getString("plugin_manuallighting_real_time_lighting_loading_tip")) : ResourceManager.getString("plugin_render_download")), "fp"   == =  HSApp.Config.TENANT  &&  React.createElement(b.Tooltip, {

placement: "bottomRight",
color: "dark",
animation: !0,
title: React.createElement(_.BuyMemberContainer, {

    hasBenefit: fe,
    sourcePage: "sparkpic_all_watermark"
}),
overlayClassName: "custome-class ".concat(fe ? "hide" : "")
}, React.createElement("div", {

className: "images-btn watermark-btn ".concat(fe ? "" : "disable"),
onClick: function() {

    return ve(E)
}
}, ResourceManager.getString("plugin_spark_pic_remove_watermark_tip"), !fe  &&  React.createElement("div", {

className: "tag"
}, React.createElement(b.IconfontView, {

showType: "hs_zhanshi_renderingmembership_black",
customStyle: {

    fontSize: "12px"
}
}), ResourceManager.getString("plugin_spark_pic_remove_watermark_exclusive")))))), document.getElementsByClassName("image-browser-bottom-portal")[0]), React.createElement("div", {

className: "grid-area"
}, !!C.length  &&  C.map((function(e) {

var t, n = e.subTaskId,
o = e.imageUrl,
a = e.viewState,
i = e.processStatus,
r = e.processSchedule,
l = e.processRemainingDuration,
s = ce(e),
c = E.map((function(e) {

    return e.subTaskId
})).includes(e.subTaskId);
switch (i) {

    case d.RenderJobStatusCode.DISPATCHED:
    t = React.createElement(p.RenderingCard, {

        key: n,
        item: e,
        src: o,
        processSchedule: r,
        processRemainingDuration: l,
        tooltipItems: s
    });
break;
case d.RenderJobStatusCode.PENDING:
t = React.createElement(p.QueueingCard, {

    key: n,
    item: e,
    src: o,
    tooltipItems: s
});
break;
case d.RenderJobStatusCode.SUCCESS:
t = React.createElement(p.CompleteCard, {

    key: "".concat(n).concat(i),
    item: e,
    src: o,
    isNew: 0   == =  a,
    checked: c,
    onCheckedChange: ye,
    handleClick: function() {

        return ue(t = e), L(!0), z(t), void HSApp.App.getApp().userTrackLogger.push(d.userTrackId, {

            description: "查看大图",
            group: HSFPConstants.LogGroupTypes.SparkPicAlbum,
            param: {

                subTaskId: t.subTaskId
            }
    }, {
});
var t
},
tooltipItems: s
});
break;
case d.RenderJobStatusCode.FAILED:
t = React.createElement(p.FailedCard, {

    key: n,
    src: o,
    item: e,
    tooltipItems: s
})
}
return React.createElement("div", {

    className: "grid-viewer-card-wrapper"
}, t)
})), !C.length  &&  React.createElement("div", {

className: "grid-no-images"
}, React.createElement("img", {

src: n(955319)
}), React.createElement("p", null, "".concat(ResourceManager.getString("plugin_spark_pic_no_image"))))), React.createElement("div", {

className: "grid-viewer-pagination-wrapper"
}, React.createElement(f.Pagination, {

total: K,
offset: (Y - 1) * Q,
limit: Q,
jumpToPrevPage: function() {

    1  ! ==   _e()  &&  (0, c.debounce)((function() {

        return se(Y - 1, Q, ne)
    }), 100)()
},
jumpToNextPage: function() {

    _e()  ! ==   be()  &&  (0, c.debounce)((function() {

        return se(Y + 1, Q, ne)
    }), 100)()
},
jumpToPage: function(e) {

    var t = e.target.innerHTML;
    (0, c.debounce)((function() {

        return se(t, Q, ne)
    }), 100)()
}
})), O  &&  C.length  &&  (0, m.createPortal)(React.createElement(g.ImageDetail, {

data: N,
dataList: C,
handleClose: function(t) {

    L(!1), t  &&  (se(Y, Q), e.updateSparkPicCoupon())
},
handleDelete: de,
handleViewed: ue
}), document.getElementsByClassName("image-detail")[0]))
}
}
