/**
 * Module: Handler
 * Original ID: 768916
 * Exports: Handler
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var r = n(a(684190)),
o = n(a(999944)),
i = a(741157),
l = n(a(304883)),
c = n(a(276033));
t.Handler = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e), this.aidaRef = l.default.createRef()
    }), [{

        key: "init",
        value: function() {

            var e = document.querySelector("#ui-container"),
            t = document.querySelector(".aida-container");
            t  ||  ((t = document.createElement("div")).className = "aida-container", e.appendChild(t)), c.default.render(l.default.createElement(i.AIDA, {

                ref: this.aidaRef,
                visible: !1
            }), document.querySelector(".aida-container"))
    }
}, {

key: "canShow",
value: function() {

    return !adskUser.isEnterprise
}
}, {

key: "showAIDAEntry",
value: function() {

    var e;
    this.canShow()  &&  (null   == =  (e = this.aidaRef)  ||  void 0   == =  e  ||  null   == =  (e = e.current)  ||  void 0   == =  e  ||  e.show())
}
}, {

key: "hideAIDAEntry",
value: function() {

    var e;
    null   == =  (e = this.aidaRef)  ||  void 0   == =  e  ||  null   == =  (e = e.current)  ||  void 0   == =  e  ||  e.hide()
}
}, {

key: "openAIDA",
value: function(e) {

    var t = HSApp.Config.AIDA_URL;
    t = HSApp.Util.Url.addParam(t, "autoContribute", "true");
    var a = HSApp.Util.Url.getQueryStrings();
    a.lang  &&  (t = HSApp.Util.Url.addParam(t, "lang", a.lang)), window.open(t, "_blank"), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, "open_aida_event", {

        src: e
    })
}
}])
}()
}
