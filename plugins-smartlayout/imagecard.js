/**
 * Module: ImageCard
 * Original ID: 684790
 * Exports: ImageCard
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageCard = void 0;
var a = o(n(304883)),
i = n(634988),
r = n(500992),
l = n(188311),
s = n(30397),
c = n(88305);
n(738185);
t.ImageCard = function(e) {

    switch (e.data.processStatus) {

        case i.RenderJobStatusCode.FAILED:
        return a.default.createElement(d, e);
        case i.RenderJobStatusCode.DISPATCHED:
        return a.default.createElement(p, e);
        case i.RenderJobStatusCode.PENDING:
        return a.default.createElement(g, e);
        case i.RenderJobStatusCode.SUCCESS:
        default:
        return a.default.createElement(u, e)
    }
};
var u = function(e) {

    var t = e.data,
    n = e.style,
    o = e.handleDelete,
    i = (e.handleUpdateResolution, e.viewDetail),
    l = e.rePaint,
    u = t.imageUrl,
    d = (t.upgradeResolutionTag, [{

            key: s.ActionKey.Generate,
            icon: "hs_xian_lingtuji",
            title: "plugin_spark_pic_image_generate",
            callback: l,
            disable: !0
        }, {

        key: s.ActionKey.Download,
        icon: "hs_mian_xiazai",
        title: "project_dnstool_download",
        callback: function() {

            return c.Action.downloadImage(t)
        }
}, {

key: s.ActionKey.Share,
icon: "hs_mian_fenxiang",
title: "project_dnstool_share",
callback: function() {

    return c.Action.showShareModal(t)
}
}, {

key: s.ActionKey.Delete,
icon: "hs_mian_shanchu",
title: "project_dnstool_delete",
callback: function() {

    return o(t)
}
}]);
return adskUser.hideFeedback  ||  d.push({

    key: s.ActionKey.FeedBack,
    icon: "hs_mian_moxingmanyidu",
    title: "plugin_spark_pic_image_Feed_back",
    callback: function() {

        return c.Action.showFeedBackEntry(t)
    }
}),
a.default.createElement("div", {

    className: "image-card completed",
    style: n,
    onClick: function() {

        return i(t)
    }
}, a.default.createElement("img", {

className: "img",
src: u
}), a.default.createElement(r.Button, {

type: "primary",
className: "check-more"
}, ResourceManager.getString("plugin_render_view_detail")), a.default.createElement(s.CardTooltip, {

tooltipItems: d
}))
},
d = function(e) {

    var t = e.data,
    n = e.style,
    o = e.handleDelete,
    i = [{

            key: s.ActionKey.Delete,
            icon: "hs_mian_shanchu",
            title: "project_dnstool_delete",
            callback: function() {

                return o(t)
            }
    }];
return a.default.createElement("div", {

    className: "image-card failed",
    style: n
}, a.default.createElement(r.IconfontView, {

showType: "hs_mian_liebiaoxiangqing",
customClass: "failed-icon",
customStyle: {

    fontSize: "14px"
}
}), ResourceManager.getString("project_render_failed"), a.default.createElement(s.CardTooltip, {

tooltipItems: i
}))
},
p = function(e) {

    var t = e.style,
    n = e.data,
    o = n.processSchedule,
    i = n.processRemainingDuration;
    return a.default.createElement("div", {

        className: "image-card rendering",
        style: t
    }, a.default.createElement("div", null, ResourceManager.getString("slab_edit_sketch_applying")), a.default.createElement(l.ProgressContainer, {

    customClassName: "progress-area",
    processSchedule: o,
    processRemainingDuration: i
}))
},
g = function(e) {

    var t = e.style;
    return a.default.createElement("div", {

        className: "image-card queueing",
        style: t
    }, ResourceManager.getString("project_render_pendding"))
}
}
