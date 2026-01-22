/**
 * Module: TaskViewPanel
 * Original ID: 694142
 * Exports: TaskViewPanel
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TaskViewPanel = void 0;
var a = o(n(797560)),
i = o(n(416996)),
r = n(304883),
l = n(276033),
s = n(634988),
c = n(88305),
u = n(500992),
d = n(684790),
p = n(528500),
g = n(36508),
m = n(706356),
h = n(699072),
f = o(n(955319)),
v = o(n(759209));

function y(e, t) {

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

function b(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? y(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : y(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
n(533145);
t.TaskViewPanel = function(e) {

    var t = e.show,
    n = e.updateSparkPicCoupon,
    o = e.defaultTask,
    a = (0, r.useState)([]),
    y = (0, i.default)(a, 2),
    _ = y[0],
    S = y[1],
    w = (0, r.useRef)(0),
    C = (0, r.useState)(),
    k = (0, i.default)(C, 2),
    x = k[0],
    P = k[1],
    E = (0, r.useState)([]),
    T = (0, i.default)(E, 2),
    M = T[0],
    A = T[1],
    R = (0, r.useState)(),
    H = (0, i.default)(R, 2),
    I = H[0],
    D = H[1],
    O = (0, r.useState)({
    }),
L = (0, i.default)(O, 2),
B = L[0],
F = L[1];
(0, r.useEffect)((function() {

    return t  &&  N(),
    function() {

        clearInterval(fe.current), clearInterval(me.current), P(void 0)
    }
}), [t]),
(0, r.useEffect)((function() {

    null  !=  x  &&  x.taskId ? (A(x.imageResultList), F(be(x)), ve(x.imageResultList), $(x.taskName), c.Action.viewedImage(void 0, x.taskId)) : (A([]), clearInterval(fe.current)), W(!1)
}), [x]),
(0, r.useEffect)((function() {

    Ce(ke())
}), [B]);
var N = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : o;
    clearInterval(fe.current),
    clearInterval(me.current),
    c.Action.fetchAllTaskImage({

        offset: 1,
        limit: 200
    }).then((function(t) {

    var n = t.taskList,
    o = void 0   == =  n ? [] : n;
    S(o);
    var a = e ? o.findIndex((function(t) {

        return t.taskId   == =  e.taskId
    })) : 0;
return P(o[a]), o
})).then((function(e) {

he(e)
})).then((function() {

return n()
})),
z().then((function(e) {

    D(e)
}))
},
z = function() {

    return c.Action.getTotal()
},
U = (0, r.useState)(!1),
V = (0, i.default)(U, 2),
j = V[0],
W = V[1],
G = (0, r.useState)(null  ==  x ? void 0 : x.taskName),
q = (0, i.default)(G, 2),
K = q[0],
$ = q[1],
Z = function() {

    var e = x.taskId,
    t = _.filter((function(t) {

        return t.taskId  ! ==   e
    }));
S(t);
var n = Math.min(t.length - 1, w.current);
P(t[n]),
z().then((function(e) {

    D(e)
})),
he(t)
},
X = function(e) {

    var t = M.filter((function(t) {

        return t.subTaskId  ! ==   e.subTaskId
    }));
Object.assign(x, {

    imageResultList: t
}),
t.length  <=  0 ? Z() : (A(t), F(be(x)), z().then((function(e) {

    D(e)
})))
},
Y = function(e) {

    c.Action.upgradeResolution(e).then((function(e) {

        e  &&  N()
    }))
},
J = (0, r.useState)(!1),
Q = (0, i.default)(J, 2),
ee = Q[0],
te = Q[1],
ne = (0, r.useState)(),
oe = (0, i.default)(ne, 2),
ae = oe[0],
ie = oe[1],
re = function(e) {

    te(!0),
    ie(e),
    c.Action.viewedImage(e.subTaskId)
},
le = (0, r.useState)(!1),
se = (0, i.default)(le, 2),
ce = se[0],
ue = se[1],
de = (null  ==  x ? void 0 : x.bizStatus)   == =  s.TaskBizStatusCode.DISPATCHED  ||  (null  ==  x ? void 0 : x.bizStatus)   == =  s.TaskBizStatusCode.PENDING,
pe = c.Action.isMemberGrade(),
ge = de  ||  !pe,
me = (0, r.useRef)(),
he = function(e) {

    clearInterval(me.current),
    me.current = setInterval((function() {

        c.Action.refreshTasks(e).then((function(e) {

            e.length ? S(e) : clearInterval(me.current)
        }))
}), 2e3)
},
fe = (0, r.useRef)(),
ve = function(e) {

    clearInterval(fe.current),
    fe.current = setInterval((function() {

        c.Action.refreshJobs(e).then((function(e) {

            e.length ? A(e) : clearInterval(fe.current)
        }))
}), 2e3)
},
ye = (0, r.useRef)(null),
be = function(e) {

    var t,
    n = null   == =  (t = ye.current)  ||  void 0   == =  t ? void 0 : t.getBoundingClientRect();
    if (!n) return {
    };
var o = n.width,
a = n.height,
i = e.proportionWidth / e.proportionHeight,
r = xe(e.imageResultList),
l = r.wNum,
s = r.hNum;
if (i * l / s  >=  o / a) {

    var c = o / l - 10;
    return {

        width: c,
        height: c / i
    }
}
var u = a / s - 10;
return {

    width: u * i,
    height: u
}
},
_e = (0, r.useState)({
}),
Se = (0, i.default)(_e, 2),
we = Se[0],
Ce = Se[1],
ke = function() {

    if (!document.getElementsByClassName("image-list-scroll")[0]  ||  !B.width) return {
    };
var e = xe(x.imageResultList).wNum,
t = (B.width + 10) * e;
return x.imageResultList.length  <=  4 ? {

    alignContent: "center",
    width: t
} : {

width: t
}
},
xe = function(e) {

    switch (e.length) {

        case 1:
        return {

            wNum: 1,
            hNum: 1
        };
    case 2:
    return {

        wNum: 2,
        hNum: 1
    };
default:
return {

    wNum: 2,
    hNum: 2
}
}
},
Pe = (null  ==  x ? void 0 : x.bizStatus)   == =  s.TaskBizStatusCode.SUCCESS;
return t  &&  React.createElement("div", {

    className: "task-view-panel"
}, React.createElement("div", {

className: "image-list"
}, 0  ! ==   _.length  &&  React.createElement("div", {

className: "header"
}, React.createElement("div", {

className: "left ".concat(Pe ? "" : "disabled")
}, j ? React.createElement(g.NameInput, {

value: K,
characterLimit: 15,
commitEditingName: function(e) {

    (function(e) {

        return c.Action.updateTaskInfo({

            taskId: x.taskId,
            taskName: e
        })
})(e).then((function(t) {

t.result  &&  (W(!1), Object.assign(x, {

    taskName: e
}), $(e))
}))
}
}) : React.createElement("div", {

className: "rename",
onClick: function() {

    W(!0)
}
}, React.createElement("span", {

className: "name"
}, K), React.createElement(u.Tooltip, {

title: ResourceManager.getString("catalog_menu_rename"),
color: "dark",
placement: "bottom"
}, React.createElement("div", null, React.createElement(u.IconfontView, {

showType: "hs_mian_bianji",
customStyle: {

    color: "white"
}
}))))), React.createElement("div", {

className: "right"
}, React.createElement("div", {

className: "icon repaint ".concat(de ? "disabled" : ""),
onClick: function() {

    de  ||  c.Action.reSubmitTask(x, N)
}
}, React.createElement(u.IconfontView, {

showType: "hs_xian_lingtuji",
customStyle: {

    color: "white"
}
}), ResourceManager.getString("plugin_spark_pic_repaint")), "fp"   == =  HSApp.Config.TENANT  &&  React.createElement(u.Tooltip, {

placement: "bottom",
color: "dark",
animation: !0,
title: React.createElement(h.BuyMemberContainer, {

    sourcePage: "sparkpic_group_watermark"
}),
overlayClassName: "custome-class ".concat(pe ? "hide" : "")
}, React.createElement("div", {

className: "icon repaint ".concat(ge ? "disabled" : ""),
onClick: function() {

    ge  ||  c.Action.removeWatermark(x.imageResultList, "sparkpic_group_watermark").then((function(e) {

        e.msg  &&  LiveHint.show(ResourceManager.getString(e.msg), 2e3, (function() {

            LiveHint.hide()
        }), {

        canclose: !0
    });
var t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
null  ==  t  ||  t.refreshBenefits(), N(x)
}))
}
}, React.createElement(u.IconfontView, {

showType: "hs_mian_qushuiyin",
customStyle: {

    color: "white"
}
}), ResourceManager.getString("plugin_spark_pic_remove_watermark_tip"), !pe  &&  React.createElement("div", {

className: "tag"
}, React.createElement(u.IconfontView, {

showType: "hs_zhanshi_renderingmembership_black",
customStyle: {

    fontSize: "12px"
}
}), ResourceManager.getString("plugin_spark_pic_remove_watermark_exclusive")))), React.createElement(u.Tooltip, {

title: ResourceManager.getString("project_dnstool_download"),
color: "dark",
placement: "bottom"
}, React.createElement("div", {

className: "icon ".concat(Pe ? "" : "disabled"),
onClick: function() {

    ce  ||  (ue(!0), c.Action.batchDownloadTask(x).then((function(e) {

        ue(!1)
    })))
}
}, ce ? React.createElement("div", {

className: "loading"
}) : React.createElement(u.IconfontView, {

showType: "hs_mian_xiazai",
customStyle: {

    color: "white"
}
}))), React.createElement(u.Tooltip, {

title: ResourceManager.getString("catalog_wishlist_delete"),
color: "dark",
placement: "bottom"
}, React.createElement("div", {

className: "icon ".concat(de ? "disabled" : ""),
onClick: function() {

    return c.Action.deleteTask(x, Z)
}
}, React.createElement(u.IconfontView, {

showType: "hs_mian_shanchu",
customStyle: {

    color: "white"
}
}))))), React.createElement("div", {

className: "content",
ref: ye
}, React.createElement("div", {

className: "empty-status",
style: {

    display: "".concat(0   == =  (null  ==  M ? void 0 : M.length) ? "" : "none")
}
}, React.createElement("img", {

className: "img",
src: f.default
}), React.createElement("div", {

className: "tips"
}, ResourceManager.getString("plugin_spark_pic_no_image"))), React.createElement(u.Scroll, {

scrollYTip: !0,
className: "image-list-scroll",
style: b({

    display: "".concat(0   == =  (null  ==  M ? void 0 : M.length) ? "none" : "")
}, we)
}, M.map((function(e) {

return React.createElement(d.ImageCard, {

    key: e.subTaskId,
    data: e,
    style: B,
    handleDelete: function() {

        return c.Action.deleteRender(e, X)
    },
handleUpdateResolution: Y,
viewDetail: re,
rePaint: function() {

    return c.Action.submitByImage(e, x, N)
}
})
}))))), React.createElement("div", {

className: "task-list"
}, 0   == =  _.length ? React.createElement("div", {

className: "empty-status"
}, React.createElement("img", {

className: "img",
src: v.default
}), React.createElement("div", {

className: "tips"
}, ResourceManager.getString("plugin_spark_pic_no_task"))) : React.createElement(React.Fragment, null, I  &&  React.createElement("span", {

className: "task-total",
dangerouslySetInnerHTML: {

    __html: ResourceManager.getString("plugin_spark_pic_total").replace("{
        taskCount
    }", I.taskCount).replace("{
    subTaskCount
}", I.subTaskCount)
}
}), React.createElement(u.Scroll, {

scrollYTip: !0
}, _.map((function(e, t) {

return React.createElement("div", {

    className: "task",
    onClick: function() {

        return function(e, t) {

            w.current = t, P(e)
        }(e, t)
}
}, React.createElement(p.TaskCard, {

data: e,
selected: (null  ==  x ? void 0 : x.taskId)   == =  e.taskId
}))
}))))), ee  &&  (0, l.createPortal)(React.createElement(m.ImageDetail, {

data: ae,
dataList: M,
task: x,
handleClose: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0],
    t = arguments.length > 1 ? arguments[1] : void 0;
    te(!1), e  &&  N(t)
},
handleDelete: X
}), document.getElementsByClassName("image-detail")[0]))
}
}
