/**
 * Module: TaskCard
 * Original ID: 528500
 * Exports: TaskCard
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TaskCard = void 0;
var a = o(n(304883)),
i = n(634988),
r = n(188311);
n(582823);
t.TaskCard = function(e) {

    switch (e.data.bizStatus) {

        case i.TaskBizStatusCode.DISPATCHED:
        return a.default.createElement(l, e, a.default.createElement(c, e));
        case i.TaskBizStatusCode.PENDING:
        return a.default.createElement(l, e, a.default.createElement(u, e));
        case i.TaskBizStatusCode.FAILED:
        return a.default.createElement(l, e, a.default.createElement(d, e));
        case i.TaskBizStatusCode.SUCCESS:
        default:
        return a.default.createElement(l, e, a.default.createElement(s, e))
    }
};
var l = function(e) {

    var t = e.data,
    n = e.selected,
    o = e.children,
    i = t.imageResultList.length;
    return a.default.createElement("div", {

        className: "task-card ".concat(n ? "selected" : "")
    }, a.default.createElement(a.default.Fragment, null, function(e) {

    for (var t = e - 1  >=  2 ? 2 : e - 1, n = [], o = 0; o < t; o++) n.unshift(a.default.createElement("div", {

        className: "box shadow index-".concat(o)
    }));
return n
}(i)), a.default.createElement("div", {

className: "box image-container"
}, o, a.default.createElement("div", {

className: "img-num"
}, i, ResourceManager.getString("plugin_render_total_extend"))))
},
s = function(e) {

    var t = e.data.coverImageUrl;
    return a.default.createElement("img", {

        className: "img",
        src: t
    })
},
c = function(e) {

    var t = e.data.processSchedule;
    return a.default.createElement(r.ProgressContainer, {

        customClassName: "progress-area",
        mode: r.ProgressModeEnum.Simple,
        processSchedule: t
    })
},
u = function(e) {

    return a.default.createElement("div", null, ResourceManager.getString("project_render_pendding"))
},
d = function(e) {

    return a.default.createElement("div", null, ResourceManager.getString("project_render_failed"))
}
}
