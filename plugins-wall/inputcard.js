/**
 * Module: InputCard
 * Original ID: 606055
 * Exports: InputCard
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.InputCard = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
n(529404),
(t.InputCard = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t), (n = c(this, t, [e])).state = void 0;
        var i = e.data.value;
        "string"  ==  typeof i  &&  (i = parseFloat(i));
        var o = n.getfloorlan(i),
        r = o.unitType,
        l = o.displayDigits,
        s = o.includeUnit,
        u = o.tunningStep,
        d = o.textExpression;
        return n.state = {

            value: d,
            lastValue: d + "",
            invalid: !1,
            unitType: r,
            displayDigits: l,
            includeUnit: s,
            tunningStep: u
        }, n
}
return (0, s.default)(t, e), (0, o.default)(t, [{

        key: "getfloorlan",
        value: function(e, t) {

            var n = HSApp.App.getApp().floorplan,
            i = this.props.data.options.unitType  ||  n.displayLengthUnit,
            a = void 0  ! ==   this.props.data.options.displayDigits ? this.props.data.options.displayDigits : n.displayLengthPrecisionDigits;
            return t  &&  (i = t.data.options.unitType  ||  i, a = void 0  ! ==   t.data.options.displayDigits ? t.data.options.displayDigits : a), {

                unitType: i,
                displayDigits: a,
                textExpression: Number.isFinite(e) ? HSApp.Util.UnitFormater.toLengthDisplayString(e, i, a, !1) : "--"
            }
    }
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    var t = e.data.value;
    "string"  ==  typeof t  &&  (t = parseFloat(t));
    var n = this.getfloorlan(t, e),
    i = n.unitType,
    a = n.displayDigits,
    o = n.includeUnit,
    r = n.tunningStep,
    l = n.textExpression;
    this.state = {

        value: l,
        invalid: !1,
        unitType: i,
        displayDigits: a,
        includeUnit: o,
        tunningStep: r
    }
}
}, {

key: "onValueChange",
value: function(e) {

    var t = this,
    n = e.target.value,
    i = !1,
    a = /^\s*([+-])?\s*(?:(\d+(?:\.\d+)?)\s*['`])?\s*(?:(?:(\d+(?:\.\d+)?)|(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+))\s*(?:"|''|``))?\s*$/;
    /^(\d+)\.{
        0, 1
    }(\d+)$/.test(n)  &&  ""  ! ==   n  ||  "in"   == =  this.state.unitType ? "string"  ==  typeof n  &&  "in"  ! ==   this.state.unitType ? n = parseFloat(n) : "in"  ! ==   this.state.unitType  ||  n.match(a)  ||  (i = !0) : i = !0;
var o = HSApp.Util.ParseUtil.tryGetLengthDatabaseUnitValue(n, this.state.unitType);
if ("in"   == =  this.state.unitType  &&  n.match(a)) {

    var r = a.exec(n);
    r  &&  (o = HSApp.Util.ParseUtil.tryGetLengthDatabaseUnitValue((r[2] ? 12 * Number(r[2]) : 0) + (r[3] ? Number(r[3]) : 0), this.state.unitType))
}
i  ||  this.isValueInRange(o)  ||  (i = !0), "in"   == =  this.state.unitType  &&  this.isValueInRange(o)  &&  n.match(a)  &&  (i = !1), this.setState({

    value: n,
    invalid: i
}, (function() {

i ? n = t.state.lastValue : t.props.data  &&  t.props.data.onValueChange  &&  t.props.data.onValueChange(parseFloat(o))
}))
}
}, {

key: "isValueInRange",
value: function(e) {

    if ("string"  ==  typeof e  &&  (e = parseFloat(e)), !this.props.data.options.range) return !0;
    var t = this.props.data.options.range;
    if (void 0  ! ==   t.min) {

        var n = parseFloat(t.min);
        if (HSCore.Util.Math.nearlyEquals(e, n)) return !0;
        if (e < n) return !1
    }
if (void 0  ! ==   t.max) {

    var i = parseFloat(t.max);
    if (HSCore.Util.Math.nearlyEquals(e, i)) return !0;
    if (e > i) return !1
}
return !0
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = t.className,
    i = t.title,
    a = t.additionalTitle,
    o = t.subTitle,
    r = t.inputTip,
    l = this.state,
    s = l.value,
    c = l.invalid,
    u = "setting-window-input-card-wrapper ";
    n  &&  (u  +=  n);
    var d = "input-card-input-item ";
    return c  &&  (d  +=  "input-car-input-item-invalid"), React.createElement("div", {

        className: u
    }, React.createElement("div", {

    className: "input-card-left-part"
}, React.createElement("div", {

className: "input-card-title"
}, React.createElement("span", {

className: "input-card-title-main"
}, i), a  &&  React.createElement("span", {

className: "input-card-title-additional"
}, a)), o  &&  React.createElement("span", {

className: "input-card-sub-title"
}, o)), React.createElement("div", {

className: "input-card-right-part"
}, r  &&  React.createElement("span", {

className: "input-card-range-tip"
}, r), React.createElement("input", {

className: d,
placeholder: ResourceManager.getString("save_defaultTitle_placeholder"),
onChange: function(t) {

    return e.onValueChange(t)
},
value: s
}), c  &&  React.createElement("span", {

className: "input-card-input-invalid-tips"
}, t.options  &&  t.options.invaildTips)))
}
}])
}(React.Component)).defaultProps = {

data: {

    title: "欢迎窗口",
    additionalTitle: "(1500 - 2000mm)",
    subTitle: "设置邮件提醒可在渲染完成以后通知您",
    className: "",
    options: {

        value: 123,
        range: {

            min: 0,
            max: 100
        }
},
lastValue: 0,
onValueChange: function() {
}
}
}
}
