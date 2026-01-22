/**
 * Module: GoogleAnalyticsObject
 * Original ID: 327378
 * Exports: GoogleAnalyticsObject
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = n(a(684190)),
o = n(a(999944));
t.default = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), [{

        key: "start",
        value: function() {

            window.adsk  ||  (window.adsk = {
            });
        var e = e  ||  [];
        window._gaq = e, adsk.drgTracker = {

            DEFAULT_GA_ID: "UA-11094119-2",
            _tracker: null,
            createTracker: function(t, a) {

                var n = document.createElement("script");
                n.type = "text/javascript", n.async = !0, n.src = ("https:"  ==  document.location.protocol ? "https://" : "http://") + "stats.g.doubleclick.net/dc.js";
                var r = document.getElementsByTagName("script")[0];
                r.parentNode.insertBefore(n, r), null  ==  t  &&  (t = this.DEFAULT_GA_ID), null  ==  adsk.drgTracker._tracker  &&  (e.push(["_setAccount", t]), e.push(["_trackPageview"]), adsk.drgTracker._tracker = e)
            },
        trackEvent: function(t, a, n, r) {

            try {

                e.push(["_trackEvent", t, a, n, r])
            } catch (e) {
        }
},
trackPageView: function(t) {

    try {

        e.push(["_trackPageview", t])
    } catch (e) {
}
},
trackOutgoingPageView: function(e) {

    var t = window.parent.location.href.toString(),
    a = "";
    a = null  ==  t  ||  t.length  <=  0 ? "/outgoing/" + e : "/outgoing/from/" + escape(t) + "/to/" + e, adsk.drgTracker.trackPageView(a)
}
}, adsk.gaTracker = {

DEFAULT_FP_GA_ID: "UA-61197319-2",
createTracker: function(e) {

    if (!window.ga) {

        var t, a, n, r, o, i;
        t = window, a = document, n = "script", r = "ga", t.GoogleAnalyticsObject = r, t[r] = t[r]  ||  function() {

            (t[r].q = t[r].q  ||  []).push(arguments)
        }, t[r].l = 1 * new Date, o = a.createElement(n), i = a.getElementsByTagName(n)[0], o.async = 1, o.src = "//www.google-analytics.com/analytics.js", i.parentNode.insertBefore(o, i);
    try {

        e = e  ||  DEFAULT_FP_GA_ID, ga("create", e, "auto")
    } catch (e) {
}
}
},
trackPageView: function() {

    try {

        ga("send", "pageview")
    } catch (e) {
}
}
}, adsk.ga4Tracker = {

createTracker: function(e) {

    if (!window.dataLayer) try {

        e = e  ||  HSApp.Config.GA4_ID;
        var t = document.createElement("script");
        t.setAttribute("src", "https://www.googletagmanager.com/gtag/js?id=".concat(e)), t.setAttribute("type", "text/javascript"), t.onload = function() {

            function t() {

                dataLayer.push(arguments)
            }
        window.dataLayer = window.dataLayer  ||  [], t("js", new Date), t("config", e)
    }, document.body.appendChild(t)
} catch (e) {
}
}
}, this.gaEventTrack()
}
}, {

key: "gaEventTrack",
value: function() {

    "fp"   == =  HSApp.Config.TENANT ? adsk.ga4Tracker.createTracker() : (adsk.drgTracker.createTracker(HSApp.Config.GA_ID), adsk.drgTracker.trackEvent("FloorPlan", "PageLoad", "FloorPlan"), adsk.gaTracker.createTracker(HSApp.Config.GA_ID), adsk.gaTracker.trackPageView())
}
}])
}()
}
