/**
 * Module: ImageViewer
 * Original ID: 693103
 * Exports: ImageViewer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageViewer = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = n(304883),
l = a(n(756379)),
s = n(500992);
n(888315);
t.ImageViewer = function(e) {

    var t = e.close,
    n = e.taskId,
    a = e.subTaskId,
    c = function(e) {

        if (e.data) {

            var n = HSApp.Util.EventTrack.instance();
            switch (e.data.eType) {

                case "closePopup":
                t(),
                n.track(HSApp.Util.EventGroupEnum.Catalog, "ai_moodboard_viewer_close_event");
                break;
                case "applyDesign":
                p(),
                n.track(HSApp.Util.EventGroupEnum.Catalog, "ai_moodboard_apply_event")
            }
    }
};
(0, r.useEffect)((function() {

    return window.addEventListener("message", c, !1),
    function() {

        window.removeEventListener("message", c, !1)
    }
}), []);
var u = (0, r.useMemo)((function() {

    return "https://".concat(HSApp.Config.EZHOME_HOST, "/ai-mood-board/viewer?taskId=").concat(n)
}), [n]),
p = function() {

    var e = (0, i.default)(o.default.mark((function e() {

        var n;
        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.next = 1, l.default.submitMoodParseModel({

                    subTaskId: a
                }).then((function(e) {

                return !!(e  &&  e.ret  &&  e.ret[0].includes("SUCCESS"))  ||  (e  &&  e.ret  &&  e.ret[0].includes("FAIL_BIZ_AI_MOOD_BOARD_ROOM_TYPE_NOT_SUPPORT") ? (s.Message.error(ResourceManager.getString("ai_mood_board_room_type_not_support")), !1) : (s.Message.error(ResourceManager.getString("ai.modeler.upload.picture.error.tip")), !1))
            }));
        case 1:
        if (e.sent) {

            e.next = 2;
            break
        }
    return e.abrupt("return");
    case 2:
    t(), null  ==  (n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.StartUpAction))  ||  n.executeAction("applyAIMoodBoard", {

        templateId: a
    });
case 3:
case "end":
return e.stop()
}
}), e)
})));
return function() {

    return e.apply(this, arguments)
}
}();
return React.createElement("div", {

    className: "image-viewer-content"
}, React.createElement("iframe", {

style: {

    width: "100%",
    height: "100%"
},
src: u
}))
}
}
