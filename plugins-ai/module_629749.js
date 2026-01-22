/**
 * Module: module_629749
 * Original ID: 629749
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(420799)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
u = a(n(304883)),
p = a(n(45426)),
d = a(n(892166)),
g = n(500992);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var h = function(e) {

    function t(e) {

        var n;
        (0, i.default)(this, t),
        (n = f(this, t, [e])).items = [],
        n.selectChange = void 0,
        n.name = void 0,
        n.selectMap = void 0,
        n.textMap = void 0,
        n.needRefresh = void 0,
        n._onItemChange = function(e, t) {

            var a = e.tagFieldName,
            o = e.tagOptions,
            i = t.id;
            n.state.selectMap[a] = [i],
            n.setState({

                selectMap: n.state.selectMap
            }, (function() {

            if (n.state.selectChange) {

                if (n.state.selectChange(a, [i]), !o) return;
                o.forEach((function(e) {

                    e.optionValue  ==  i  &&  e.needInput  &&  (n.state.selectMap[e.inputField] ? n.state.selectChange(e.inputField, n.state.selectMap[e.inputField]) : n.state.selectChange(e.inputField, e.inputValue))
                }))
        }
}))
},
n._onMultiChoiceChange = function(e, t) {

    var a = Object.assign(n.state.selectMap, {

        name: t
    });
n.setState({

    selectMap: a
}, (function() {

n.state.selectChange  &&  n.state.selectChange(e, t)
}))
},
n._onTextChange = function(e, t) {

    var a = n.state.textMap;
    a[e] = t.currentTarget.value,
    n.setState({

        textMap: a
    })
},
n.getOptions = function(e) {

    var t = [];
    if (Array.isArray(e)) e.forEach((function(e) {

        t.push.apply(t, (0, o.default)(n.getOptions(e)))
    }));
else {

    var a = e.optionValue,
    i = e.dispName;
    t.push({

        id: a,
        name: i
    })
}
return t
},
n.renderSingle = function(e, t) {

    var a = [],
    o = [],
    i = [],
    r = 0;
    e.tagOptions.forEach((function(t) {

        Array.isArray(t) ? (t.forEach((function(t) {

            t.optionValue  ==  n.state.selectMap[e.tagFieldName[r]]  &&  (o.push(t.optionValue), i.push(t))
        })), r++) : t.optionValue  ==  n.state.selectMap[e.tagFieldName][0]  &&  (i = [], o.push(t.optionValue), i = t)
}));
var l,
s = [],
c = !0;
if (Array.isArray(e.tagFieldName)) e.tagFieldName.forEach((function(a, i) {

    if (c) {

        var r = u.default.createElement(g.Select, {

            dropdownClassName: "content-tag-select-popup",
            className: a + " content-tag-select",
            defaultValue: o[i],
            onChange: function(a) {

                var o = t.find((function(e) {

                    return e.id   == =  a
                }));
            n._onItemChange(e, o)
        }
}, t.map((function(e) {

return u.default.createElement(g.Option, {

    key: e.id,
    value: e.id,
    title: e.name
}, e.name)
})));
s.push(r)
}
"door_hole_tag"  ==  a  &&  "none"  ==  n.state.selectMap[a]  &&  (c = !1)
}));
else {

    var p = u.default.createElement(g.Select, {

        dropdownClassName: "content-tag-select-popup",
        className: e.tagFieldName + " content-tag-select",
        defaultValue: o[0],
        onChange: function(a) {

            var o = t.find((function(e) {

                return e.id   == =  a
            }));
        n._onItemChange(e, o)
    }
}, t.map((function(e) {

return u.default.createElement(g.Option, {

    key: e.id,
    value: e.id,
    title: e.name
}, e.name)
})));
s.push(p)
}
if ("ceiling_make_type"  ==  e.tagFieldName[0]  &&  (l = u.default.createElement("div", {

    className: "clear"
}, u.default.createElement("span", {

className: "type"
}, ResourceManager.getString("right_property_tag_field_make_type_tag")), u.default.createElement("span", {

className: "stack"
}, ResourceManager.getString("right_property_tag_field_stack_level")))), i  &&  i.needInput) {

var d = i.inputValue  ||  0,
f = !!i.needOriginValue,
m = "window_hole_tag"   == =  e.tagFieldName,
h = {

    unit: "auto"   == =  i.inputUnit ? HSApp.App.getApp().floorplan.displayLengthUnit : "",
    label: i.inputFieldLabel,
    hideLabel: m,
    name: i.inputField,
    className: " tagInput " + e.tagFieldName + "_input",
    options: {

        showTunningButtons: !1,
        rules: {

            range: {

                min: 0,
                max: 1e3
            },
        positiveOnly: !0
    },
includeUnit: !0,
readOnly: !1,
needOriginValue: f
},
value: 1e3 * d,
onValueChange: function(e) {

    n.state.selectChange  &&  n.state.selectChange(i.inputField, e / 1e3)
}
};
a.push(u.default.createElement("div", {

    className: "tagDialogItem tagDialogItemSingle"
}, u.default.createElement("div", {

className: "label"
}, e.label), u.default.createElement("div", {

className: "comp"
}, s.map((function(e) {

return e
})), l, u.default.createElement(g.NumberInput, h))))
} else a.push(u.default.createElement("div", {

className: "tagDialogItem tagDialogItemSingle"
}, u.default.createElement("div", {

className: "label"
}, e.label), u.default.createElement("div", {

className: "comp"
}, s.map((function(e) {

return e
})), l)));
return a
},
n.renderMulti = function(e, t) {

    var a = [],
    o = {

        items: t,
        selectKeys: e.selectKeys,
        selectChange: n._onMultiChoiceChange,
        name: e.tagFieldName
    };
return a.push(u.default.createElement("div", {

    className: "tagDialogItem tagDialogItemMulti"
}, u.default.createElement("div", {

className: "tagDialogItemLabelMulti"
}, e.label + ":"), u.default.createElement(d.default, {

data: o
}))),
a
},
n.renderInput = function(e) {

    var t = [],
    a = "";
    return e.tagFieldValue  &&  (a = e.tagFieldValue),
    n.state.textMap[e.tagFieldName]  &&  (a = n.state.textMap[e.tagFieldName]),
    ""  !=  a ? t.push(u.default.createElement("div", {

        className: "tagDialogItem "
    }, u.default.createElement("div", {

    className: "tagDialogItemLabel"
}, e.label + ":"), u.default.createElement("input", {

type: "text",
onBlur: function(t) {

    n.state.selectChange  &&  n.state.selectChange(e.tagFieldName, t.currentTarget.value)
},
value: a,
onChange: function(t) {

    n._onTextChange(e.tagFieldName, t)
}
}))) : t.push(u.default.createElement("div", {

className: "tagDialogItem "
}, u.default.createElement("div", {

className: "tagDialogItemLabel"
}, e.label + ":"), u.default.createElement("input", {

type: "text",
onBlur: function(t) {

    n.state.selectChange  &&  n.state.selectChange(e.tagFieldName, t.currentTarget.value)
}
}))),
t
};
var a = n.props.data,
r = a.items,
l = a.name,
s = a.selectChange,
c = {
};
return n.needRefresh = !0,
r.forEach((function(e) {

    Array.isArray(e.tagFieldName) ? e.tagFieldName.forEach((function(t, n) {

        c[t] = e.selectKeys[n], s  &&  s(t, e.selectKeys[n])
    })) : (c[e.tagFieldName] = e.selectKeys, s  &&  s(e.tagFieldName, e.selectKeys))
})),
n.state = {

    items: r,
    selectChange: s,
    name: l,
    selectMap: c,
    textMap: {
    }
},
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            var t = e.data,
            n = t.items,
            a = t.selectChange,
            o = t.name,
            i = {
            };
        n.forEach((function(e) {

            Array.isArray(e.tagFieldName) ? e.tagFieldName.forEach((function(t, n) {

                i[t] = e.selectKeys[n]
            })) : i[e.tagFieldName] = e.selectKeys
    })), this.setState({

    items: n,
    selectChange: a,
    name: o,
    selectMap: i
})
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state.items,
    n = [];
    return t.forEach((function(t) {

        var a = e.getOptions(t.tagOptions);
        t.tagOptionType  ==  p.default.Single ? n.push(e.renderSingle(t, a)) : t.tagOptionType  ==  p.default.Multi ? n.push(e.renderMulti(t, a)) : t.tagOptionType  ==  p.default.Input  &&  n.push(e.renderInput(t))
    })), u.default.createElement("div", {

    className: "tagDialogContent"
}, n)
}
}])
}(u.default.Component);
t.default = h
}
