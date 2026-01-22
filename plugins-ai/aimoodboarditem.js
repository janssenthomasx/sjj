/**
 * Module: AiMoodboardItem
 * Original ID: 183771
 * Exports: AiMoodboardItem
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AiMoodboardItem = void 0;
var o = a(n(416996)),
i = n(304883),
r = a(n(189947)),
l = a(n(756379));
t.AiMoodboardItem = function(e) {

    var t = e.item,
    n = e.showViewer,
    a = (0, i.useState)(t.processSchedule),
    s = (0, o.default)(a, 2),
    c = s[0],
    u = s[1],
    p = (0, i.useState)(t.processStatus),
    d = (0, o.default)(p, 2),
    g = d[0],
    f = d[1],
    m = (0, i.useState)(t.imageUrl),
    h = (0, o.default)(m, 2),
    y = h[0],
    v = h[1];
    (0, i.useEffect)((function() {

        return [0, 1].includes(t.processStatus)  &&  b(),
        function() {

            _()
        }
}), [t.processStatus]);
var C = (0, i.useRef)(),
_ = function() {

    clearInterval(C.current)
},
S = function() {

    return l.default.queryAiMoodboardSchedule({

        taskId: t.taskId,
        sceneType: 6
    }).then((function(e) {

    var t, n = e.data;
    if (null  !=  e  &&  null  ! ==   (t = e.ret)  &&  void 0  ! ==   t  &&  null  ! ==   (t = t[0])  &&  void 0  ! ==   t  &&  t.includes("SUCCESS")  &&  n) {

        var a = e.data.imageResultList[0]  ||  {
        },
    o = a.processSchedule,
    i = a.processStatus,
    r = a.imageUrl;
    return o  &&  u(o), {

        percent: o,
        status: i,
        coverImageUrl: r,
        taskId: e.taskId
    }
}
return Promise.reject(e)
}))
},
b = function() {

    S().then((function(t) {

        [0, 1].includes(t.status)  &&  (C.current = setInterval((function() {

            S().then((function(t) {

                var n;
                2  ! ==   t.status  &&  100  ! ==   t.percent  ||  (_(), u(100), v(t.coverImageUrl), f(t.status), null   == =  (n = e.stopPolling)  ||  void 0   == =  n  ||  n.call(e))
            }))
    }), 5e3))
}))
},
M = e.item,
P = M.subTaskId,
x = M.imageName;
return 2   == =  g  &&  y ? React.createElement("div", {

    className: "ai-moodboard-item",
    key: P
}, React.createElement("div", {

className: "ai-moodboard-img-block"
}, React.createElement("img", {

className: "ai-moodboard-img",
src: y,
alt: x
}), React.createElement("div", {

className: "ai-moodboard-item-mask"
}, React.createElement(r.default.IconfontView, {

showType: "hs_xian_sousuo",
customStyle: {

    fontSize: "26px",
    color: "#fff"
},
customClass: "ai-moodboard-search-icon",
iconOnclick: n
}))), React.createElement("p", {

className: "ai-moodboard-item-name"
}, x)) : [3,
4,
5].includes(g) ? React.createElement("div", {

className: "ai-moodboard-item",
key: P
}, React.createElement("div", {

className: "ai-moodboard-img-block ai-moodboard-failed-item"
}, React.createElement(r.default.IconfontView, {

showType: "shibai",
customStyle: {

    fontSize: "36px"
},
customClass: "ai-moodboard-search-icon"
}), React.createElement("div", {

className: "failed-text"
}, ResourceManager.getString("render_hdr_process_fail")))) : React.createElement("div", {

className: "ai-moodboard-item",
key: P
}, React.createElement("div", {

className: "ai-moodboard-img-block ai-moodboard-processing-item"
}, React.createElement("div", {

className: "processing-percent"
}, c ? "".concat(c, "%") : ""), React.createElement("div", {

className: "processing-text"
}, ResourceManager.getString("ai_moodboard_uploading"))), React.createElement("p", {

className: "ai-moodboard-item-name"
}, x))
}
}
