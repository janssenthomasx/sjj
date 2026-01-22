/**
 * Module: module_799819
 * Original ID: 799819
 */

(e, t, n) => {

    "use strict";
    var a,
    o = n(283673),
    i = o(n(526209)),
    r = o(n(186503)),
    l = (o(n(970102)), n(424414)),
    s = o(n(281986)),
    c = o(n(994303)),
    d = o(n(967235)),
    u = "plugin_customizedModeling_tutorial_cookie",
    p = (0, r.default)({

        propTypes: {

            next: i.default.func.isRequired
        },
    getInitialState: function() {

        return this.data = [{

                icon: "userguide/res/video/tutorial_welcome.mp4",
                tip: "plugin_customizedModeling_userguide_welcome",
                tipColor: "white"
            }, {

            icon: "userguide/res/video/tutorial_workflow.mp4",
            tip: "plugin_customizedModeling_userguide_workflow",
            tipColor: "#555555"
        }, {

        icon: "userguide/res/video/tutorial_lightband.mp4",
        tip: "plugin_customizedModeling_userguide_lightband",
        tipColor: "#555555"
    }, {

    icon: "userguide/res/video/tutorial_material.mp4",
    tip: "plugin_customizedModeling_userguide_material",
    tipColor: "#555555"
}, {

icon: "userguide/res/video/tutorial_trymore.mp4",
tip: "plugin_customizedModeling_userguide_trymore",
tipColor: "#555555",
getMoreLink: HSApp.PartnerConfig.EZHOME_HELP_CENTER
}], {

currentGuideIndex: 0
}
},
pageUp: function() {

    this.state.currentGuideIndex > 0  &&  this.setState({

        currentGuideIndex: this.state.currentGuideIndex - 1
    })
},
pageDown: function() {

    if (this.state.currentGuideIndex < this.data.length - 1) {

        var e = {

            currentGuideIndex: this.state.currentGuideIndex + 1
        };
    this.setState(e)
}
},
render: function() {

    var e = this,
    t = this.state.currentGuideIndex  <=  0,
    n = this.state.currentGuideIndex  >=  this.data.length - 1,
    a = this.data[this.state.currentGuideIndex];
    return React.createElement("div", {

        className: "userguide"
    }, React.createElement("div", {

    className: "guideContainer"
}, this.data.map((function(t, n) {

if (n   == =  e.state.currentGuideIndex) return React.createElement("div", {

    key: "video-" + n,
    className: "pageitem videoctn"
}, React.createElement("video", {

width: "636px",
height: "358px",
poster: d.default,
autoPlay: "autoplay",
loop: "loop",
className: "pvideo"
}, React.createElement("source", {

src: (HSApp.PartnerConfig.RES_BASEPATH  ||  HSApp.Config.RES_BASEPATH  ||  "") + t.icon,
type: "video/mp4"
})))
})), React.createElement("div", {

className: "arrowLeft",
style: {

    backgroundImage: 'url("'.concat(s.default, '")')
},
onClick: this.pageUp,
disabled: t
}), React.createElement("div", {

className: "arrowRight",
style: {

    backgroundImage: 'url("'.concat(c.default, '")')
},
onClick: this.pageDown,
disabled: n
}), React.createElement("div", {

className: "guide stateGroupContainer",
ref: "guide"
}, React.createElement("ul", {

className: "stateGroup"
}, this.data.map((function(t, n) {

var a = n   == =  e.state.currentGuideIndex ? "active" : "";
return React.createElement("li", {

    key: n,
    className: a
})
}))))), React.createElement("div", {

className: "guideTipContainer"
}, React.createElement("div", {

className: "tip",
style: {

    color: a.tipColor
}
}, ResourceManager.getString(a.tip)), React.createElement("a", {

href: a.getMoreLink,
target: "_blank"
}, a.getMoreLink ? ResourceManager.getString("toolBar_evr_message_conncat") : "")), React.createElement("div", {

className: "footer"
}, React.createElement("button", {

type: "button",
onClick: this.props.next,
disabled: !1,
className: "btn btn-primary actionButton"
}, ResourceManager.getString("userStrings_gotittext"))))
}
}),
g = (0, r.default)({

    propTypes: {

        callback: i.default.func
    },
cancel: function() {

    HSApp.Util.Core.define("hsw.plugin.customizedmodeling").UI.focusEditFrame()
},
close: function() {

    this.refs.root.handleCancelClick(), this.cancel()
},
readed: function() {

    this.props.callback  &&  this.props.callback(), this.close()
},
render: function() {

    var e = React.createElement(p, {

        next: this.readed
    });
return React.createElement(l.PopupWindow, {

    ref: "root",
    windowname: "createtutorialwishlist",
    class: "createtutorialwishlist",
    headername: ResourceManager.getString("plugin_customizedModeling_tutorial_title"),
    contents: e,
    winwidth: 636,
    submitcall: this.close,
    cancelcall: this.cancel
})
}
});
(a = HSApp.Util.Core.define("hsw.plugin.customizedmodeling")).Tutorial = function() {
},
a.Tutorial.prototype.showHelp = function(e) {

    ! function(e) {

        if (!$.cookie(u)  ||  e) {

            var t = React.createElement(g, {

                callback: function() {

                    $.cookie(u, !0)
                }
        });
    ReactDOM.render(t, document.querySelector(".popupcontainer"))
}
}(e)
}
}
