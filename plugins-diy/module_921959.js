/**
 * Module: module_921959
 * Original ID: 921959
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(194243)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
d = a(n(304883)),
u = a(n(944245)),
p = a(n(376316)),
g = n(635589),
f = a(n(276033));

function h(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function y(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, _() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = y(this, t, [e])).provincefield = void 0,
        n.cityfield = void 0,
        n.districtfield = void 0,
        n.style = void 0,
        n.neighborhoodfield = void 0,
        n.neighborhoodHints = void 0,
        n.bedroomnum = void 0,
        n.livingroom = void 0,
        n.bathroom = void 0,
        n.designName = void 0,
        n.designNameHints = void 0,
        n.designInfoHints = void 0,
        n.result = void 0,
        n.projects = void 0,
        n.firstInputDesignName = void 0,
        n.projectid = void 0,
        n.addressData = void 0,
        n.styles = void 0,
        n.clearLoadingStatusTimer = void 0,
        n.cities = void 0,
        n.districts = void 0,
        n.provinces = void 0,
        n.onAddressChanged = function() {

            var e = n.neighborhoodfield.current;
            if (e) {

                var t = n.computedNameLength(e.value),
                a = n._hasSpace(e.value);
                n.setState({

                    currentAddressLength: t,
                    checkAddress: t < 129  &&  !a
                }),
            n.onAddressTipsChanged(t, a)
        }
},
n.onAddressTipsChanged = function(e, t) {

    t ? n.setState({

        addressLengthMessage: ResourceManager.getString("save_title_error_space_tips")
    }) : e > 128 ? n.setState({

    addressLengthMessage: ResourceManager.getString("save_address_error_more_tips")
}) : n.setState({

addressLengthMessage: ResourceManager.getString("save_defaultAddress_tips")
})
},
n.handleAddressFieldsChange = function(e) {

    var t = n.computedNameLength(e.target.value),
    a = n._hasSpace(e.target.value);
    n.setState({

        currentAddressLength: t,
        checkAddress: t < 129  &&  !a
    }),
n.onAddressTipsChanged(t, a)
},
n.clearLoadingStatusTimer = null,
n.provincefield = d.default.createRef(),
n.cityfield = d.default.createRef(),
n.districtfield = d.default.createRef(),
n.style = d.default.createRef(),
n.neighborhoodfield = d.default.createRef(),
n.bedroomnum = d.default.createRef(),
n.livingroom = d.default.createRef(),
n.bathroom = d.default.createRef(),
n.designName = d.default.createRef(),
n.designNameHints = d.default.createRef(),
n.designInfoHints = d.default.createRef(),
n.state = {

    isLoading: !0,
    checkDesignName: !0,
    checkDescription: !0,
    currentDesignNameLength: 0,
    nameLengthMessage: ResourceManager.getString("save_defaultTitle_tips").replace("{
        min
    }", 3).replace("{
    max
}", 100),
checkAddress: !0,
currentAddressLength: 0,
addressLengthMessage: ResourceManager.getString("save_defaultAddress_tips"),
documentStatus: n.props.documentStatus
},
n.onItemClicked = n.onItemClicked.bind(n),
n.getItemByValue = n.getItemByValue.bind(n),
n.setValueFromApi = n.setValueFromApi.bind(n),
n.getFormData = n.getFormData.bind(n),
n.onDesignNameChanged = n.onDesignNameChanged.bind(n),
n.computedNameLength = n.computedNameLength.bind(n),
n.onTitleTipsChanged = n.onTitleTipsChanged.bind(n),
n.handleFieldsChange = n.handleFieldsChange.bind(n),
n.disableLocation = n.disableLocation.bind(n),
n.enabledForm = n.enabledForm.bind(n),
n.checkRequired = n.checkRequired.bind(n),
n.checkDesignInfo = n.checkDesignInfo.bind(n),
n.saveDesignHandler = n.saveDesignHandler.bind(n),
n.domNode = n.domNode.bind(n),
n.onChangeRadioPrivacy = n.onChangeRadioPrivacy.bind(n),
n.close = n.close.bind(n),
n.result = [],
n.projects = [],
n.firstInputDesignName = !0,
n.result.push(u.default.loadAddressData()),
HSApp.Config.USE_NATIVE_SIGNIN  ||  (n.result.push(u.default.loadStyleData()), n.projectid = u.default.getAcsProjectId()  ||  "0"),
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            Promise.all(this.result).then((function(t) {

                var n = t[0] ? t[0] : [],
                a = t[1] ? t[1] : [],
                o = t[2] ? t[2] : [];
                e.addressData = n, e.styles = a  ||  [], e.provinces = n.provinces;
                var i = u.default.getAddress();
                e.cities = i  &&  i.provinceId ? n.cityMap[i.provinceId] : n.cityMap[e.provinces[0].id], e.districts = i  &&  i.cityId ? n.districtMap[i.cityId] : n.districtMap[e.cities[0].id];
                var r = [{

                        id: "0",
                        name: ResourceManager.getString("editDesign_my_design")
                    }];
            e.projects = r.concat(o), e.projects.forEach((function(t) {

                e.projectid  &&  t.id   == =  e.projectid  &&  "0"  ! ==   e.projectid  &&  (e.setValueFromApi(t), e.disableLocation())
            }));
        var l = u.default.tempDesign;
        if (g.HSCore.Util.Object.isEmpty(l)) {

            var s = $.extend(!0, {
            }, u.default.getDesignMeta().toObject());
        e.setValueFromApi(s)
    } else e.setValueFromApi(l.attributes);
e.projects = e.projects.filter((function(e) {

    if (0   == =  e.status  ||  "0"   == =  e.id) return e
})), e.setState({

isLoading: !1
}), e.props.checkDesignInfoValidity  &&  e.checkDesignInfo()
})).catch((function(t) {

e.projects = [{

        id: "0",
        name: ResourceManager.getString("editDesign_my_design")
    }], e.setState({

isLoading: !1
}), u.default.logger.error(t);
var n = "EditDesign My Design failed";
HSApp.App.getApp().errorLogger.push(n, {

    errorStack: new Error(n),
    description: n,
    errorInfo: {

        info: t,
        path: {

            file: "homestyler-tools-web/web/plugin/editdesign/ezhomeform.tsx",
            functionName: "componentDidMount()"
        }
}
})
})), ResourceManager.injectSVGImage("span.injecticon"), this.state.isLoading  &&  !this.clearLoadingStatusTimer  &&  (this.clearLoadingStatusTimer = setTimeout((function() {

if (e.state.isLoading) {

    e.setState({

        isLoading: !1
    });
var t = ResourceManager.getString("backend_api_timeout");
LiveHint.show(t, null, null, {

    status: LiveHint.statusEnum.warning,
    canclose: !0
})
}
}), 3e4))
}
}, {

key: "componentWillUnmount",
value: function() {

    clearTimeout(this.clearLoadingStatusTimer)
}
}, {

key: "onItemClicked",
value: function(e, t) {

    var n = this.provincefield.current,
    a = this.cityfield.current,
    o = this.districtfield.current,
    i = this.neighborhoodfield.current,
    r = this.addressData;
    switch (e) {

        case "province":
        n  &&  n.selectedText.current  &&  n.selectedText.current.classList.add("dark-color"), this.cities = r.cityMap[t.id], this.districts = r.districtMap[this.cities[0].id], a  &&  a.setDefaultValue(ResourceManager.getString("save_options_city")), o  &&  o.setDefaultValue(ResourceManager.getString("save_options_district")), i  &&  (i.value = ResourceManager.getString("save_options_neighborhood"));
        break;
        case "city":
        a  &&  a.selectedText.current  &&  a.selectedText.current.classList.add("dark-color"), this.districts = r.districtMap[t.id], o  &&  o.setDefaultValue(ResourceManager.getString("save_options_district")), i  &&  (i.value = ResourceManager.getString("save_options_neighborhood"));
        break;
        case "district":
        o  &&  o.selectedText.current  &&  o.selectedText.current.classList.add("dark-color"), i  &&  (i.value = ResourceManager.getString("save_options_neighborhood"))
    }
this.forceUpdate()
}
}, {

key: "_hasSpace",
value: function(e) {

    return /^\s+|\s+$/.test(e)
}
}, {

key: "getItemByValue",
value: function(e, t) {

    var n, a = this.addressData;

    function o(t) {

        return t.id  !=  +e  &&  t.name  ! ==   e  ||  (n = t), n
    }
switch (t) {

    case "province":
    a.provinces.some(o);
    break;
    case "city":
    Object.keys(a.cityMap).some((function(e) {

        return a.cityMap[e].some(o)
    }));
break;
case "district":
Object.keys(a.districtMap).some((function(e) {

    return a.districtMap[e].some(o)
}));
break;
case "style":
this.styles.forEach((function(t) {

    t.code  !=  e  &&  t.name  !=  e  ||  (n = t)
}))
}
return n
}
}, {

key: "setValueFromApi",
value: function(e) {

    var t = this.designName.current,
    n = this.bedroomnum.current,
    a = this.livingroom.current,
    i = this.bathroom.current,
    r = this.neighborhoodfield.current;
    if (g.HSCore.Util.Object.isEmpty(e)) return null;
    var l, s, c, d, p = "",
    f = e.address  ||  {
    },
h = e.basicAttributes  ||  {
};
t  &&  (t.value = e.name  ||  u.default.getDesignMeta().get("designName"));
var m = e.attributes;
"string"  ==  typeof m.province ? l = this.getItemByValue(m.province, "province") : (l = ResourceManager.getString("save_options_province"), f.provinceId  &&  (l = {

    id: f.provinceId,
    name: f.provinceName
})), "string"  ==  typeof m.city ? s = this.getItemByValue(m.city, "city") : (s = ResourceManager.getString("save_options_city"), f.cityId  &&  (s = {

id: f.cityId,
name: f.cityName
})), "string"  ==  typeof m.district ? c = this.getItemByValue(m.district, "district") : (c = ResourceManager.getString("save_options_district"), f.districtId  &&  (c = {

id: f.districtId,
name: f.districtName
})), d = "string"  ==  typeof m.style ? this.getItemByValue(m.style, "style") : h.style  &&  h.style.code ? h.style : {

code: "emptyStyle",
name: ResourceManager.getString("model_roomtype_OtherRoom")
}, "string"  ==  typeof f.neighbor  &&  ""  ! ==   f.neighbor ? (p = f.neighbor, r  &&  (r.value = p)) : m.neighbor  &&  "object"   == =  (0, o.default)(m.neighbor)  &&  m.neighbor.name ? (p = m.neighbor.name, r  &&  (r.value = m.neighbor)) : p = ResourceManager.getString("save_options_neighborhood"), p  &&  this.setState({

currentAddressLength: this.computedNameLength(p)
}), this.provincefield.current  &&  this.provincefield.current.setDefaultValue(l), this.cityfield.current  &&  this.cityfield.current.setDefaultValue(s), this.districtfield.current  &&  this.districtfield.current.setDefaultValue(c), this.style.current  &&  this.style.current.setDefaultValue(d), void 0  ! ==   h.bedroomNum  &&  ""  ! ==   h.bedroomNum  &&  n  &&  (n.value = h.bedroomNum), void 0  ! ==   h.livingroomNum  &&  ""  ! ==   h.livingroomNum  &&  a  &&  (a.value = h.livingroomNum), void 0  ! ==   h.bathroomNum  &&  ""  ! ==   h.bathroomNum  &&  i  &&  (i.value = h.bathroomNum), t  &&  this.setState({

currentDesignNameLength: this.computedNameLength(t.value)
})
}
}, {

key: "getFormData",
value: function() {

    var e, t, n, a, o = this.designName.current,
    i = this.bedroomnum.current,
    r = this.livingroom.current,
    l = this.bathroom.current,
    s = this.neighborhoodfield.current,
    c = this.style.current,
    d = "",
    p = "0";
    o  &&  (e = o.value);
    var g = this.provincefield.current  &&  this.provincefield.current.getCurrentItem()  ||  "",
    f = this.cityfield.current  &&  this.cityfield.current.getCurrentItem()  ||  "",
    h = this.districtfield.current  &&  this.districtfield.current.getCurrentItem()  ||  "";
    return s  &&  (t = s.value), c  &&  (d = c.getCurrentItem()  ||  ""), i  &&  (n = i.value  ||  0), r  &&  (a = r.value  ||  0), l  &&  (p = l.value  ||  0), {

        name: e,
        status: this.state.documentStatus,
        address: {

            neighbor: t,
            provinceId: g  &&  g.id ? g.id : "",
            provinceName: g  &&  g.name ? g.name : "",
            cityId: f  &&  f.id ? f.id : "",
            cityName: f  &&  f.name ? f.name : "",
            districtId: h  &&  h.id ? h.id : "",
            districtName: h  &&  h.name ? h.name : ""
        },
    basicAttributes: {

        bedroomNum: n,
        livingroomNum: a,
        bathroomNum: p,
        style: d,
        area: u.default.getfloorplanarea(),
        grossFloorArea: u.default.getFloorplanGrossFloorArea(),
        grossInternalArea: u.default.getFloorplanGrossInternalArea()
    }
}
}
}, {

key: "onDesignNameChanged",
value: function() {

    var e = this.designName.current,
    t = 0;
    if (this.firstInputDesignName = !1, e) {

        t = this.computedNameLength(e.value);
        var n = /^\s+|\s+$/.test(e.value);
        this.setState({

            currentDesignNameLength: t,
            checkDesignName: t < 101  &&  t > 2  &&  !n
        }), this.onTitleTipsChanged(t, n)
}
}
}, {

key: "onTitleTipsChanged",
value: function(e, t) {

    t ? this.setState({

        nameLengthMessage: ResourceManager.getString("save_title_error_space_tips")
    }) : e < 3 ? this.setState({

    nameLengthMessage: ResourceManager.getString("save_title_error_less_tips").replace("{
        min
    }", 3)
}) : e > 100 ? this.setState({

nameLengthMessage: ResourceManager.getString("save_title_error_more_tips").replace("{
    max
}", 100)
}) : this.setState({

nameLengthMessage: ResourceManager.getString("save_defaultTitle_tips").replace("{
    min
}", 3).replace("{
max
}", 100)
})
}
}, {

key: "handleFieldsChange",
value: function(e) {

    var t = this.computedNameLength(e.target.value),
    n = /^\s+|\s+$/.test(e.target.value);
    this.setState({

        currentDesignNameLength: t,
        checkDesignName: this.firstInputDesignName  ||  t < 101  &&  t > 2  &&  !n
    }), !this.firstInputDesignName  &&  this.onTitleTipsChanged(t, n)
}
}, {

key: "disableLocation",
value: function() {

    var e = this.provincefield.current,
    t = this.cityfield.current,
    n = this.districtfield.current,
    a = this.neighborhoodfield.current;
    e  &&  e.disabled(), t  &&  t.disabled(), n  &&  n.disabled(), a  &&  (a.disabled = !0)
}
}, {

key: "enabledForm",
value: function() {

    var e = this.provincefield.current,
    t = this.cityfield.current,
    n = this.districtfield.current,
    a = this.bedroomnum.current,
    o = this.livingroom.current,
    i = this.bathroom.current,
    r = this.neighborhoodfield.current,
    l = this.style.current;
    e  &&  e.enabled(), t  &&  t.enabled(), n  &&  n.enabled(), r  &&  (r.disabled = !1), l  &&  l.enabled(), a  &&  (a.disabled = !1), o  &&  (o.disabled = !1), i  &&  (i.disabled = !1)
}
}, {

key: "computedNameLength",
value: function(e) {

    var t, n = 0,
    a = h(e);
    try {

        for (a.s(); !(t = a.n()).done;) {

            var o = t.value;
            o.charCodeAt(0) > 127  ||  94   == =  o.charCodeAt(0) ? n  +=  2 : n++
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
return n
}
}, {

key: "checkRequired",
value: function() {

    var e = this.designName.current,
    t = !0;
    if (e) {

        var n = this.computedNameLength(e.value),
        a = /^\s+|\s+$/.test(e.value);
        this.firstInputDesignName = !1, t = n > 2  &&  n < 101  &&  !a, this.setState({

            checkDesignName: n > 2  &&  n < 101  &&  !a
        }), this.onTitleTipsChanged(n, a)
}
var o = this.neighborhoodfield.current;
if (o) {

    var i = this.computedNameLength(o.value),
    r = this._hasSpace(o.value);
    (i > 128  ||  r)  &&  (t = !1), this.setState({

        checkAddress: i < 129  &&  !r
    }), this.onAddressTipsChanged(i, r)
}
return this.checkDesignInfo()  &&  t
}
}, {

key: "checkDesignInfo",
value: function() {

    var e = this.bedroomnum.current,
    t = this.livingroom.current,
    n = this.bathroom.current,
    a = !0,
    o = "0",
    i = "0",
    r = "0",
    l = this.props.checkDesignInfoValidity;
    e  &&  (o = e.value), t  &&  (i = t.value), n  &&  (r = n.value);
    var s = parseInt(o),
    c = parseInt(i),
    d = parseInt(r),
    u = f.default.findDOMNode(this.bedroomnum.current),
    p = f.default.findDOMNode(this.livingroom.current),
    g = f.default.findDOMNode(this.bathroom.current),
    h = l  &&  0   == =  s,
    m = l  &&  0   == =  c,
    y = l  &&  0   == =  d;
    return (isNaN(d)  ||  y)  &&  (l  ||  r) ? (a = !1, g.classList.add("error"), l  &&  g.focus()) : g.classList.remove("error"), (isNaN(c)  ||  m)  &&  (l  ||  i) ? (a = !1, p.classList.add("error"), l  &&  p.focus()) : p.classList.remove("error"), (isNaN(s)  ||  h)  &&  (l  ||  o) ? (a = !1, u.classList.add("error"), l  &&  u.focus()) : u.classList.remove("error"), l  &&  (a ? f.default.findDOMNode(this.designInfoHints.current).classList.remove("design-info-error-hints-show") : f.default.findDOMNode(this.designInfoHints.current).classList.add("design-info-error-hints-show")), a
}
}, {

key: "saveDesignHandler",
value: function() {

    var e = this;
    if (!this.checkRequired()) return !1;
    var t = this.getFormData();
    u.default.saveChanges(this.props.assetid, t).then((function() {

        e.props.onSave(e.getFormData()), f.default.unmountComponentAtNode(document.querySelector(".popupcontainer"))
    }))
}
}, {

key: "domNode",
value: function() {

    return f.default.findDOMNode(this)
}
}, {

key: "onChangeRadioPrivacy",
value: function(e) {

    this.setState({

        documentStatus: e
    })
}
}, {

key: "close",
value: function() {

    var e = document.querySelector(".popupcontainer");
    this.props.onCancel(), f.default.unmountComponentAtNode(e)
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.dropdown({

        refname: this.provincefield,
        data: this.provinces,
        title: ResourceManager.getString("save_options_province"),
        name: "province",
        classname: "province",
        onchanged: this.onItemClicked
    }),
n = this.props.dropdown({

    refname: this.cityfield,
    data: this.cities,
    title: ResourceManager.getString("save_options_city"),
    name: "city",
    classname: "city",
    onchanged: this.onItemClicked
}),
a = this.props.dropdown({

    refname: this.districtfield,
    data: this.districts,
    title: ResourceManager.getString("save_options_district"),
    name: "district",
    classname: "district",
    onchanged: this.onItemClicked
}),
o = this.props.dropdown({

    refname: this.style,
    data: this.styles,
    title: ResourceManager.getString("save_genre_placeholder"),
    name: "style",
    classname: "style",
    onchanged: function() {
    }
}),
i = HSApp.UI.LoadingWidget.getReactElement({

    panelclass: "panelcenter",
    covercolor: "rgba(255, 255, 255, 0.4)"
}),
r = adskUser.getBenefitMeta("whiteLabel", "shareViewerUrl"),
l = "ea"   == =  HSApp.Config.VERSION  ||  (null  ==  r ? void 0 : r.defaultPublic);
this.state.isLoading  ||  (i = "");
var s = g.HSCore.Doc.DocumentStatus,
c = {

    buttonArr: [{

            isChecked: this.state.documentStatus   == =  s.Public,
            txt: ResourceManager.getString("privacy_public") + ("fp"   == =  HSApp.Config.TENANT ? "[Beta]" : "")
        }, {

        isChecked: this.state.documentStatus   == =  s.Private,
        txt: ResourceManager.getString("privacy_private")
    }],
onCheck: function(t) {

    var n = [s.Public, s.Private];
    e.onChangeRadioPrivacy(n[t])
}
};
return d.default.createElement("div", {

    className: "designform"
}, i, d.default.createElement("div", {

className: "mainfields"
}, d.default.createElement("div", {

className: "form-title form-row"
}, d.default.createElement("label", {

className: "form-label"
}, d.default.createElement("span", {

className: "label-required"
}, "*"), ResourceManager.getString("save_defaultTitle")), d.default.createElement("div", {

className: "form-row-content "
}, d.default.createElement("input", {

onBlur: this.onDesignNameChanged,
onChange: this.handleFieldsChange,
placeholder: ResourceManager.getString("save_defaultTitle_placeholder"),
className: this.state.checkDesignName ? "form-title-input" : "form-title-input error",
type: "text",
ref: this.designName,
name: "designName",
autoComplete: "off"
}), d.default.createElement("div", {

ref: this.designNameHints,
className: this.state.checkDesignName ? "design-name-length" : "design-name-length error-hints"
}, d.default.createElement("span", null, this.state.nameLengthMessage), d.default.createElement("span", null, this.state.currentDesignNameLength, "/100")))), !l  &&  d.default.createElement("div", {

className: "form-privacy form-row"
}, d.default.createElement("label", {

className: "form-label"
}, ResourceManager.getString("setting_privacy")), d.default.createElement("div", {

className: "form-row-content"
}, d.default.createElement(p.default, {

data: c
}))), d.default.createElement("div", {

className: "form-genre form-row"
}, d.default.createElement("label", {

className: "form-label"
}, ResourceManager.getString("save_genre")), d.default.createElement("div", {

className: "form-row-content"
}, o)), d.default.createElement("div", {

className: "form-house-template form-row"
}, d.default.createElement("label", {

className: "form-label"
}, ResourceManager.getString("toolbar_toggleHouseTemplate")), d.default.createElement("div", {

className: "form-row-content"
}, d.default.createElement("div", {

className: "form-house-template-first-line"
}, d.default.createElement("span", {

className: "form-house-template-first-line-item bedroom"
}, d.default.createElement("input", {

className: "microfield",
type: "text",
maxLength: 1,
ref: this.bedroomnum
}), d.default.createElement("label", {

className: "defaulttext"
}, ResourceManager.getString("save_options_bedroom"))), d.default.createElement("span", {

className: "form-house-template-first-line-item livingroom"
}, d.default.createElement("input", {

className: "microfield",
type: "text",
maxLength: 1,
ref: this.livingroom
}), d.default.createElement("label", {

className: "defaulttext"
}, ResourceManager.getString("save_options_livingroom"))), d.default.createElement("span", {

className: "form-house-template-first-line-item bathroom"
}, d.default.createElement("input", {

className: "microfield",
type: "text",
maxLength: 1,
ref: this.bathroom
}), d.default.createElement("label", {

className: "defaulttext"
}, ResourceManager.getString("save_options_bathroom")))), d.default.createElement("div", {

ref: this.designInfoHints,
className: "design-info-error-hints"
}, ResourceManager.getString("editDesign_input_room_type")))), d.default.createElement("div", {

className: "form-address form-row"
}, d.default.createElement("label", {

className: "form-label"
}, ResourceManager.getString("save_address")), d.default.createElement("div", {

className: "form-row-content"
}, "ezhome"   == =  HSApp.Config.TENANT  &&  d.default.createElement("div", {

className: "form-address-firstline"
}, d.default.createElement("span", {

className: "provinceselect"
}, t), d.default.createElement("span", {

className: "cityselect"
}, n), d.default.createElement("span", {

className: "districtselect"
}, a)), d.default.createElement("div", {

className: "neighborhood"
}, d.default.createElement("input", {

onBlur: this.onAddressChanged,
onChange: this.handleAddressFieldsChange,
placeholder: ResourceManager.getString("save_options_neighborhood"),
className: this.state.checkAddress ? "form-title-input" : "form-title-input error",
type: "text",
ref: this.neighborhoodfield,
autoComplete: "off"
}), d.default.createElement("div", {

ref: this.neighborhoodHints,
className: this.state.checkAddress ? "form-address-length" : "form-address-length error-hints"
}, d.default.createElement("span", null, this.state.addressLengthMessage), d.default.createElement("span", null, this.state.currentAddressLength, "/128")))))), d.default.createElement("div", {

className: "actionbuttons"
}, d.default.createElement("div", {

onClick: this.close,
ref: "cancelbutton",
className: "cancel-design"
}, ResourceManager.getString("cancel")), d.default.createElement("div", {

onClick: this.saveDesignHandler,
ref: "savebutton",
className: "save-design"
}, ResourceManager.getString("save_save"))))
}
}])
}(d.default.Component)
}
