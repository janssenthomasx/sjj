/**
 * Module: PreviewCard
 * Original ID: 224094
 * Exports: PreviewCard
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PreviewCard = void 0;
var a = o(n(304883)),
i = n(528500),
r = n(538639),
l = n(500992),
s = n(634988),
c = n(88305);
t.PreviewCard = function(e) {

    var t = e.isNew,
    n = e.data,
    o = e.refresh,
    u = e.onClick,
    d = n.bizStatus  ! ==   s.TaskBizStatusCode.DISPATCHED  &&  n.bizStatus  ! ==   s.TaskBizStatusCode.PENDING;
    return a.default.createElement(r.Badge, {

        dot: t
    }, a.default.createElement(i.TaskCard, {

    data: e.data,
    selected: !1
}), d  &&  a.default.createElement(a.default.Fragment, null, a.default.createElement("div", {

className: "hover-mask"
}), n.bizStatus   == =  s.TaskBizStatusCode.SUCCESS  &&  a.default.createElement("div", {

className: "click-view-more",
onClick: function() {

    return u(e.data)
}
}, ResourceManager.getString("plugin_spark_pic_view_detail")), a.default.createElement("div", {

className: "delete-btn",
onClick: function() {

    return c.Action.deleteTask(e.data, o)
}
}, a.default.createElement(l.IconfontView, {

showType: "hs_mian_shanchu",
customStyle: {

    fontSize: "16px"
},
hoverColor: "#396efe"
}))))
}
}
