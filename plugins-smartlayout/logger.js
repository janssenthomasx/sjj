/**
 * Module: Logger
 * Original ID: 42642
 * Exports: Logger
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Logger = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(673813),
l = n(466280),
s = n(739696),
c = n(380377);
t.Logger = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "articleViewOpen",
        value: function(e) {

            var t, n, o = e.data;
            (0, l.log)({

                actionType: "plugin.tutorial.ArticleView.open",
                description: "打开教程内容",
                clicksRatio: {

                    id: "tutorial",
                    name: "教程",
                    subItem: {

                        id: (null   == =  (t = o.from)  ||  void 0   == =  t ? void 0 : t.id)  ||  "",
                        name: (null   == =  (n = o.from)  ||  void 0   == =  n ? void 0 : n.name)  ||  "",
                        subItem: {

                            id: o.articleUrl,
                            name: o.articleTitle
                        }
                }
        }
}), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.TeachingAbility, "select_tutorial_event", {

tutorial_id: o.id
})
}
}, {

key: "showModel",
value: function() {

    (0, l.log)({

        actionType: "plugin.tutorial.show",
        description: "打开教程弹框",
        clicksRatio: {

            id: "tutorial",
            name: "教程"
        }
}), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.TeachingAbility, "open_tutorial_pannel_event")
}
}, {

key: "pagePush",
value: function(e) {

    e.data
}
}, {

key: "onActive",
value: function() {

    r.signalArticleViewOpen.listen(this.articleViewOpen), s.signalShowModel.listen(this.showModel), c.signalPagePush.listen(this.pagePush)
}
}, {

key: "onDeactive",
value: function() {

    r.signalArticleViewOpen.unlistenAll(), s.signalShowModel.unlistenAll(), c.signalPagePush.unlistenAll()
}
}])
}()
}
