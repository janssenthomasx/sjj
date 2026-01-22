/**
 * Module: module_135841
 * Original ID: 135841
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(526209)),
i = a(n(186503)),
r = a(n(428411)),
l = a(n(425950)),
s = a(n(76765)),
c = a(n(295558)),
d = a(n(877103)),
u = a(n(891728)),
p = [s.default,
    c.default,
    d.default,
    u.default],
g = (0, i.default)({

    propTypes: {

        next: o.default.func.isRequired
    },
getInitialState: function() {

    return {

        currentGuideIndex: 0
    }
},
data: [{

        icon: "customizedModeling_cad_guideline_01.png",
        tip: "plugin_customizedModeling_cad_guide1"
    }, {

    icon: "customizedModeling_cad_guideline_02.png",
    tip: "plugin_customizedModeling_cad_guide2"
}, {

icon: "customizedModeling_cad_guideline_03.png",
tip: "plugin_customizedModeling_cad_guide3"
}, {

icon: "customizedModeling_cad_guideline_04.png",
tip: "plugin_customizedModeling_cad_guide4"
}],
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
    a = this.data[this.state.currentGuideIndex],
    o = p[this.state.currentGuideIndex];
    return React.createElement("div", {

        className: "diyUserguide"
    }, React.createElement("div", {

    className: "guideContainer"
}, React.createElement("div", {

className: "arrow",
style: {

    backgroundImage: "url(" + r.default+")"
},
onClick: this.pageUp,
disabled: t
}), React.createElement("div", {

className: "guide",
ref: "guide"
}, React.createElement("div", {

className: "icon",
style: {

    backgroundImage: "url(" + o + ")"
}
}), React.createElement("div", {

className: "tip"
}, ResourceManager.getString(a.tip)), React.createElement("ul", {

className: "stateGroup"
}, this.data.map((function(t, n) {

var a = n   == =  e.state.currentGuideIndex ? "active" : "";
return React.createElement("li", {

    key: n,
    className: a
})
})))), React.createElement("div", {

className: "arrow",
style: {

    backgroundImage: "url(" + l.default+")"
},
onClick: this.pageDown,
disabled: n
})))
}
});
t.default = g
}
