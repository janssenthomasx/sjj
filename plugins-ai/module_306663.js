/**
 * Module: module_306663
 * Original ID: 306663
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(526209)),
u = a(n(316862)),
p = a(n(792800));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}(t.default = function(e) {

function t(e) {

    var n;
    return (0, o.default)(this, t), (n = d(this, t, [e])).state = {

        width: e.needReverse ? e.data.profileHeight : e.data.profileWidth,
        height: e.needReverse ? e.data.profileWidth : e.data.profileHeight,
        moldingPath: e.data.profile,
        offsetX: e.data.offsetX,
        offsetY: e.data.offsetY,
        profileSizeX: e.data.profileSizeX,
        profileSizeY: e.data.profileSizeY
    }, n.app = HSApp.App.getApp(), n.cmdMgr = n.app.cmdManager, n.profileData = e.data.profileData, n.dirSelectedItem = e.data.flipNormal ? 1 : 0, n.mirSelectedUtem = e.data.flipHorizontal ? 1 : 0, n._onMoldingFieldChange = n._onMoldingFieldChange.bind(n), n
}
return (0, s.default)(t, e), (0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.props.moldingFieldChangeSignal.listen(this._onMoldingFieldChange)
        }
}, {

key: "componentWillUnmount",
value: function() {

    this.props.moldingFieldChangeSignal.unlisten(this._onMoldingFieldChange)
}
}, {

key: "_onMoldingFieldChange",
value: function(e) {

    var t = e.data,
    n = t.offsetX,
    a = t.offsetY;
    n  &&  this.setState({

        offsetX: n
    }), a  &&  this.setState({

    offsetY: -a
})
}
}, {

key: "_renderMoldingLocation",
value: function() {

    var e = "M".concat(-80, ", ", 0, " L").concat(80, ", ", 0, " M").concat(77, ", ", 2, " L").concat(80, ", ", 0, ", L").concat(77, ", ").concat(-2, "Z"),
    t = "M".concat(0, ", ", 80, " L", 0, ", ").concat(-80, " M").concat(-2, ", ").concat(-77, " L", 0, ", ").concat(-80, " L", 2, ", ").concat(-77, "Z");
    return React.createElement("g", {

        stroke: "rgb(151, 151, 151)",
        strokeWidth: "1"
    }, React.createElement("path", {

    d: e
}), React.createElement("path", {

d: t
}))
}
}, {

key: "_renderMoldingIcon",
value: function() {

    var e, t, n = this.state.height / this.state.width;
    this.state.width  >=  this.state.height ? (e = 36, t = 36 * n) : this.state.width < this.state.height  &&  (t = 36, e = 36 / n);
    var a = 1   == =  this.mirSelectedUtem ? -e : e,
    o = 1   == =  this.dirSelectedItem ? -t : t;
    if (this.profileData.contentType) {

        var i = new HSCatalog.ContentType(this.profileData.contentType);
        i  &&  i.isTypeOf(HSCatalog.ContentTypeEnum.Baseboard  ||  i.isTypeOf(HSCatalog.ContentTypeEnum.Decoline))  &&  (o = 1   == =  this.dirSelectedItem ? t : -t)
    }
var r = Math.abs(a) / (1e3 * this.state.width),
l = Math.abs(o) / (1e3 * this.state.height),
s = r * this.state.offsetX,
c = l * this.state.offsetY,
u = this.props.data.profileData.seekId,
p = "";
return p = "".concat(this.state.moldingPath, "94373f9a-589d-46bd-b62d-6f881d551992"   == =  u  ||  "596c5b90-895f-4c53-883f-97d4cd2985b1"   == =  u ? "Z" : "L0.0, 0.0Z"), React.createElement("g", {

    stroke: "rgb(151, 151, 151)",
    strokeWidth: "0.05",
    fill: "none",
    transform: "translate(".concat(s, ", ").concat(c, ") scale(").concat(a, ", ").concat(o, ")")
}, React.createElement("path", {

d: p,
style: {

    transform: "rotate(90deg)"
}
}))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.entity,
    a = t.isSmartMolding,
    o = t.isXYFlip,
    i = t.moldingId,
    r = t.ceilingProfileType,
    l = t.data;
    t.needReverse;
    this.dirSelectedItem = (a  &&  !o ? l.flipHorizontal : l.flipNormal) ? 1 : 0, this.mirSelectedUtem = (a  &&  !o ? l.flipNormal : l.flipHorizontal) ? 1 : 0;
    var s = {

        value: e.state.offsetX  ||  0,
        className: " mold-panel-slider-bar",
        options: {

            rules: {

                range: {

                    max: 400,
                    min: -400
                }
        },
    readOnly: !1
},
onValueChangeStart: function() {

    if (a) {

        var t = e.cmdMgr.createCommand(HSFPConstants.CommandType.EditParametricCeiling, [n, r]);
        e.cmdMgr.execute(t)
    } else {

    var o = e.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [n, i]);
    e.cmdMgr.execute(o)
}
e.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(t) {

    var i = t,
    l = Math.min(200 * e.state.width, 10);
    Math.abs(i) < l  &&  0  ! ==   i  &&  (i = 0), e.setState({

        offsetX: i
    });
var s = i / 10;
if (a) {

    var c = _.cloneDeep(n.metadata.parameters),
    u = c[r];
    u  &&  (o ? u.offsetX = s : u.offsetY = s), e.cmdMgr.receive("ceilingchanging", {

        parameters: c
    })
} else e.cmdMgr.receive("ceilingchanging", {

offsetX: s
})
},
onValueChangeEnd: function(t) {

    var i = t / 10;
    if (a) {

        var l = _.cloneDeep(n.metadata.parameters),
        s = l[r];
        s  &&  (o ? s.offsetX = i : s.offsetY = i), e.cmdMgr.receive("ceilingchangeend", {

            parameters: l
        })
} else e.cmdMgr.receive("ceilingchangeend");
e.cmdMgr.complete()
}
},
c = {

    value: e.state.offsetY,
    className: " mold-panel-slider-bar",
    options: {

        rules: {

            range: {

                max: 400,
                min: -400
            }
    },
readOnly: !1
},
onValueChangeStart: function() {

    if (a) {

        var t = e.cmdMgr.createCommand(HSFPConstants.CommandType.EditParametricCeiling, [n, r]);
        e.cmdMgr.execute(t)
    } else {

    var o = e.cmdMgr.createCommand(HSFPConstants.CommandType.EditCustomizedMolding, [n, i]);
    e.cmdMgr.execute(o)
}
e.cmdMgr.receive("ceilingchangebegin")
},
onValueChange: function(t) {

    var i = t,
    l = Math.min(200 * e.state.height, 10);
    Math.abs(i) < l  &&  0  ! ==   i  &&  (i = 0), e.setState({

        offsetY: i
    });
var s = -i / 10;
if (a) {

    var c = _.cloneDeep(n.metadata.parameters),
    u = c[r];
    u  &&  (o ? u.offsetY = s : u.offsetX = s), e.cmdMgr.receive("ceilingchanging", {

        parameters: c
    })
} else e.cmdMgr.receive("ceilingchanging", {

offsetY: s
})
},
onValueChangeEnd: function(t) {

    var i = -t / 10;
    if (a) {

        var l = _.cloneDeep(n.metadata.parameters),
        s = l[r];
        s  &&  (o ? s.offsetY = i : s.offsetX = i), e.cmdMgr.receive("ceilingchangeend", {

            parameters: l
        })
} else e.cmdMgr.receive("ceilingchangeend");
e.cmdMgr.complete()
}
};
return React.createElement("div", {

    className: "panel-body panel-molding-body"
}, React.createElement("div", {

className: "panel-molding-context"
}, React.createElement("div", {

className: "panel-molding-contnt"
}, React.createElement("div", {

className: "panel-molding-location"
}, React.createElement("svg", {

xmlns: "http://www.w3.org/2000/svg",
version: "1.1",
style: {

    width: "160",
    height: "160"
},
viewBox: "-80 -80 160 160"
}, this._renderMoldingLocation(), this._renderMoldingIcon()))), React.createElement("div", {

className: "panel-molding-slider-x"
}, React.createElement(u.default, {

data: s
})), React.createElement("div", {

className: "panel-molding-slider-y"
}, React.createElement(p.default, {

data: c
}))))
}
}])
}(React.Component)).propTypes = {

data: c.default.object.isRequired,
entity: c.default.object.isRequired,
isSmartMolding: c.default.bool.isRequired,
isXYFlip: c.default.bool.isRequired,
moldingId: c.default.string.isRequired,
ceilingProfileType: c.default.string.isRequired,
moldingFieldChangeSignal: c.default.object.isRequired
}
}
