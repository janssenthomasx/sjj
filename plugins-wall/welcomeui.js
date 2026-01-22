/**
 * Module: WelcomeUI
 * Original ID: 1767
 * Exports: WelcomeUI
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WelcomeUI = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = n(816098),
l = n(546568),
s = n(264375),
c = i(n(304883));
t.WelcomeUI = function() {

    return (0, o.default)((function e(t) {

        (0, a.default)(this, e), this.handler = t
    }), [{

        key: "render",
        value: function(e) {

            ReactDOM.render(c.default.createElement(r.WelcomeFrame, {

                videoCourse: e.videoCourse,
                isLogin: e.isLogin,
                onlyShowOpen: e.onlyShowOpen,
                hasUpdateNotice: e.hasUpdateNotice,
                hasWelcomeAsset: e.hasWelcomeAsset,
                hasVideoCourse: e.hasVideoCourse,
                updateNotice: e.updateNotice,
                welcomeAsset: e.welcomeAsset,
                actionOpenMyDesigns: e.actionOpenMyDesigns,
                actionLogin: e.actionLogin,
                actionNewDesign: e.actionNewDesign,
                actionOpenFPCollection: e.actionOpenFPCollection,
                actionUploadUnderlay: e.actionUploadUnderlay,
                actionOnClosed: e.actionOnClosed,
                hideNotices: e.hideNotices,
                hasDesign: e.hasDesign
            }), document.querySelector(".welcomecontainer")), this.handler.isShowing = !0
    }
}, {

key: "close",
value: function() {

    ReactDOM.unmountComponentAtNode(document.querySelector(".welcomecontainer"))
}
}, {

key: "showWalkthrough",
value: function(e) {

    var t = document.querySelector(".walkthrough-container");
    if (t) t.classList.remove("hide-walkthrough"), t.classList.remove("animate-hide");
    else {

        var n = document.querySelector("#ui-container"),
        i = document.createElement("div");
        i.className = "walkthrough-container", t = n.appendChild(i)
    }
var a = document.querySelector("#welcomediv");
return a  &&  a.classList.add("show-walkthrough"), ReactDOM.render(c.default.createElement(l.Walkthrough, {

    data: e
}), t)
}
}, {

key: "showQuestionnaire",
value: function() {

    var e = document.querySelector(".questionnaire-container");
    if (!e) {

        var t = document.querySelector("#ui-container"),
        n = document.createElement("div");
        n.className = "questionnaire-container", e = t.appendChild(n)
    }
return ReactDOM.render(c.default.createElement(s.Questionnaire, {

    close: this.closeQuestionnaire
}), e)
}
}, {

key: "closeQuestionnaire",
value: function() {

    ReactDOM.unmountComponentAtNode(document.querySelector(".questionnaire-container"))
}
}])
}()
}
