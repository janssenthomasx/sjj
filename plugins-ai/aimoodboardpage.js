/**
 * Module: AiMoodboardPage
 * Original ID: 486127
 * Exports: AiMoodboardPage
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AiMoodboardPage = void 0;
var o = a(n(797560)),
i = a(n(416996)),
r = n(304883),
l = a(n(189947)),
s = n(644971),
c = n(183771),
u = a(n(756379));

function p(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function d(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
n(949703);
t.AiMoodboardPage = (0, r.forwardRef)((function(e, t) {

    var n = e.getContainerHeight,
    a = e.getPreConfig,
    o = (0, r.useRef)(null),
    p = (0, r.useState)({

        isLoading: !0,
        items: [],
        total: 0
    }),
g = (0, i.default)(p, 2),
f = g[0],
m = g[1],
h = f.isLoading,
y = f.items,
v = f.total,
C = (0, r.useRef)({

    sceneType: 6
}),
_ = function() {

    return m((function(e) {

        return d(d({
        }, e), {
    }, {

    isLoading: !0
})
})), S().then((function(e) {

m({

    isLoading: !1,
    items: e.items  ||  [],
    total: e.total  ||  0
}), w()
}))
};
(0, r.useEffect)((function() {

    a ? a().then((function(e) {

        C.current = e, _()
    })) : _()
}), []);
var S = function() {

    var e = d({

        offset: 20 * ((arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 1) - 1),
        limit: 20
    }, C.current);
return u.default.queryAiImageList(e).then((function(e) {

    var t = e.data;
    if (e  &&  e.ret  &&  e.ret[0]  &&  e.ret[0].includes("SUCCESS")  &&  t) {

        var n = t.items  ||  [],
        a = t.traceIds  ||  {
        };
    return n.forEach((function(e) {

        e.traceIds = a
    })), t
}
return Promise.reject(e)
}))
},
b = (0, r.useState)(0),
M = (0, i.default)(b, 2),
P = M[0],
x = M[1],
w = function() {

    var e = n();
    x(e)
};
(0, r.useImperativeHandle)(t, (function() {

    return {

        getInitData: _
    }
}), []);
return React.createElement("div", {

    className: "ai-moodboard-page",
    ref: o
}, P > 0 ? React.createElement(l.default.InfiniteLoaderContainer, {

isLoading: h,
requestLimit: 20,
items: y,
itemHeight: 198,
itemWidth: 244,
getData: function(e) {

    return S(e).then((function(e) {

        return e.items  ||  []
    }))
},
changeHeight: w,
containerHeight: P,
total: v,
noResultHint: ResourceManager.getString("ai_moodboard_empty_result").replace("{
    ai
}", "AI Moodboard"),
noResultHintAction: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog);
    e  &&  e.openPagePanel(s.AIPagePanelId.AiMoodboard)
}
}, (function(e) {

return e.map((function(e) {

    return React.createElement(c.AiMoodboardItem, {

        item: e,
        showViewer: function() {

            return function(e) {

                HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).showMoodboardImageViewer({

                    taskId: e.taskId,
                    subTaskId: e.subTaskId
                }), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Catalog, "ai_moodboard_viewer_event")
        }(e)
}
})
}))
})) : React.createElement(l.default.Loading, null))
}))
}
